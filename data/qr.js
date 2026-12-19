'use strict';
(() => {
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    {
        let x = 1;
        for (let i = 0; i < 255; i++) {
            EXP[i] = x;
            LOG[x] = i;
            x <<= 1;
            if (x & 0x100)
                x ^= 0x11d;
        }
        for (let i = 255; i < 512; i++)
            EXP[i] = EXP[i - 255];
    }

    // ISO/IEC 18004 Error Correction Level M tables (Versions 1..10):
    // [totalCw, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignCoords]
    const VERSIONS = [
        null,
        [26, 10, 1, 16, 0, 0, []],
        [44, 16, 1, 28, 0, 0, [6, 18]],
        [70, 26, 1, 44, 0, 0, [6, 22]],
        [100, 18, 2, 32, 0, 0, [6, 26]],
        [134, 24, 2, 43, 0, 0, [6, 30]],
        [172, 16, 4, 27, 0, 0, [6, 34]],
        [196, 18, 4, 31, 0, 0, [6, 22, 38]],
        [242, 22, 2, 38, 2, 39, [6, 24, 42]],
        [292, 22, 3, 36, 2, 37, [6, 26, 46]],
        [346, 26, 4, 43, 1, 44, [6, 28, 50]]
    ];

    function gfMul(a, b) {
        return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
    }

    function rsGenPoly(ecLen) {
        let poly = [1];
        for (let i = 0; i < ecLen; i++) {
            const next = new Array(poly.length + 1).fill(0);
            const root = EXP[i];
            for (let j = 0; j < poly.length; j++) {
                next[j] ^= poly[j];
                next[j + 1] ^= gfMul(poly[j], root);
            }
            poly = next;
        }
        return Uint8Array.from(poly);
    }

    function rsRemainder(data, gen) {
        const ecLen = gen.length - 1;
        const rem = new Uint8Array(ecLen);
        for (let i = 0; i < data.length; i++) {
            const factor = data[i] ^ rem[0];
            rem.copyWithin(0, 1);
            rem[ecLen - 1] = 0;
            if (factor) {
                for (let j = 0; j < ecLen; j++)
                    rem[j] ^= gfMul(gen[j + 1], factor);
            }
        }
        return rem;
    }

    function bchFormat(mask) {
        // EC Level M format indicator is 00 (0)
        const data = mask & 7;
        let rem = data << 10;
        for (let i = 14; i >= 10; i--) {
            if ((rem >> i) & 1)
                rem ^= 0x537 << (i - 10);
        }
        return ((data << 10) | rem) ^ 0x5412;
    }

    function bchVersion(version) {
        let rem = version << 12;
        for (let i = 17; i >= 12; i--) {
            if ((rem >> i) & 1)
                rem ^= 0x1f25 << (i - 12);
        }
        return (version << 12) | rem;
    }

    function pickVersion(byteLength) {
        for (let v = 1; v < VERSIONS.length; v++) {
            const [, , g1b, g1d, g2b, g2d] = VERSIONS[v];
            const totalDataCw = g1b * g1d + g2b * g2d;
            const countBits = v >= 10 ? 16 : 8;
            const maxBytes = Math.floor((totalDataCw * 8 - 4 - countBits) / 8);
            if (byteLength <= maxBytes)
                return { version: v, totalDataCw, countBits };
        }
        throw Error('QR payload exceeds version 10 M capacity');
    }

    function buildCodewords(bytes, version, totalDataCw, countBits) {
        const bits = [];
        const pushBits = (val, len) => {
            for (let i = len - 1; i >= 0; i--)
                bits.push((val >> i) & 1);
        };
        pushBits(0b0100, 4);
        pushBits(bytes.length, countBits);
        for (let i = 0; i < bytes.length; i++)
            pushBits(bytes[i], 8);
        const capBits = totalDataCw * 8;
        const termLen = Math.min(4, capBits - bits.length);
        for (let i = 0; i < termLen; i++)
            bits.push(0);
        while (bits.length % 8 !== 0)
            bits.push(0);
        const padBytes = [0xec, 0x11];
        for (let p = 0; bits.length < capBits; p++)
            pushBits(padBytes[p & 1], 8);

        const dataCw = new Uint8Array(totalDataCw);
        for (let i = 0; i < totalDataCw; i++) {
            let b = 0;
            for (let k = 0; k < 8; k++)
                b = (b << 1) | bits[i * 8 + k];
            dataCw[i] = b;
        }

        const [, ecPerBlock, g1b, g1d, g2b, g2d] = VERSIONS[version];
        const gen = rsGenPoly(ecPerBlock);
        const blocks = [];
        const ecBlocks = [];
        let offset = 0;
        for (let i = 0; i < g1b; i++) {
            const slice = dataCw.subarray(offset, offset + g1d);
            blocks.push(slice);
            ecBlocks.push(rsRemainder(slice, gen));
            offset += g1d;
        }
        for (let i = 0; i < g2b; i++) {
            const slice = dataCw.subarray(offset, offset + g2d);
            blocks.push(slice);
            ecBlocks.push(rsRemainder(slice, gen));
            offset += g2d;
        }

        const all = [];
        const maxData = Math.max(g1d, g2d);
        for (let c = 0; c < maxData; c++) {
            for (let b = 0; b < blocks.length; b++) {
                if (c < blocks[b].length)
                    all.push(blocks[b][c]);
            }
        }
        for (let c = 0; c < ecPerBlock; c++) {
            for (let b = 0; b < ecBlocks.length; b++)
                all.push(ecBlocks[b][c]);
        }
        return Uint8Array.from(all);
    }

    function placeFunctionPatterns(version) {
        const size = 17 + 4 * version;
        const modules = new Uint8Array(size * size);
        const isFunc = new Uint8Array(size * size);
        const setFn = (r, c, v) => {
            if (r < 0 || r >= size || c < 0 || c >= size)
                return;
            const idx = r * size + c;
            modules[idx] = v ? 1 : 0;
            isFunc[idx] = 1;
        };
        const drawFinder = (r0, c0) => {
            for (let dr = -1; dr <= 7; dr++) {
                for (let dc = -1; dc <= 7; dc++) {
                    const r = r0 + dr, c = c0 + dc;
                    if (r < 0 || r >= size || c < 0 || c >= size)
                        continue;
                    const inside = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
                    const dark = inside && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
                    setFn(r, c, dark ? 1 : 0);
                }
            }
        };
        drawFinder(0, 0);
        drawFinder(0, size - 7);
        drawFinder(size - 7, 0);

        // Alignment patterns
        const align = VERSIONS[version][6];
        for (let i = 0; i < align.length; i++) {
            for (let j = 0; j < align.length; j++) {
                const ar = align[i], ac = align[j];
                if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= size - 8) || (ar >= size - 8 && ac <= 8))
                    continue;
                for (let dr = -2; dr <= 2; dr++) {
                    for (let dc = -2; dc <= 2; dc++) {
                        const dist = Math.max(Math.abs(dr), Math.abs(dc));
                        setFn(ar + dr, ac + dc, dist === 2 || dist === 0 ? 1 : 0);
                    }
                }
            }
        }

        // Timing patterns
        for (let i = 8; i <= size - 9; i++) {
            const v = (i & 1) === 0 ? 1 : 0;
            if (!isFunc[6 * size + i])
                setFn(6, i, v);
            if (!isFunc[i * size + 6])
                setFn(i, 6, v);
        }

        // Dark module
        setFn(size - 8, 8, 1);

        // Reserve format information areas
        for (let i = 0; i < 9; i++) {
            if (i !== 6) {
                setFn(8, i, 0);
                setFn(i, 8, 0);
            }
        }
        for (let i = 0; i < 8; i++)
            setFn(8, size - 8 + i, 0);
        for (let i = 0; i < 7; i++)
            setFn(size - 7 + i, 8, 0);
        // Dark module sits at (size - 8, 8); keep it dark
        setFn(size - 8, 8, 1);

        // Version information (V7+)
        if (version >= 7) {
            const vBits = bchVersion(version);
            for (let i = 0; i < 18; i++) {
                const bit = (vBits >> i) & 1;
                const a = Math.floor(i / 3);
                const b = size - 11 + (i % 3);
                setFn(a, b, bit);
                setFn(b, a, bit);
            }
        }

        return { size, modules, isFunc };
    }

    function placeDataBits(size, modules, isFunc, codewords) {
        const totalBits = codewords.length * 8;
        let bitIdx = 0;
        let upward = true;
        for (let right = size - 1; right >= 1; right -= 2) {
            if (right === 6)
                right = 5;
            for (let step = 0; step < size; step++) {
                const r = upward ? size - 1 - step : step;
                for (let dx = 0; dx < 2; dx++) {
                    const c = right - dx;
                    const idx = r * size + c;
                    if (isFunc[idx])
                        continue;
                    let bit = 0;
                    if (bitIdx < totalBits) {
                        bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
                        bitIdx++;
                    }
                    modules[idx] = bit;
                }
            }
            upward = !upward;
        }
    }

    function maskPredicate(mask, r, c) {
        switch (mask) {
            case 0: return ((r + c) & 1) === 0;
            case 1: return (r & 1) === 0;
            case 2: return c % 3 === 0;
            case 3: return (r + c) % 3 === 0;
            case 4: return (((r >> 1) + Math.floor(c / 3)) & 1) === 0;
            case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
            case 6: return ((((r * c) % 2) + ((r * c) % 3)) & 1) === 0;
            default: return ((((r + c) & 1) + ((r * c) % 3)) & 1) === 0;
        }
    }

    function writeFormatBits(size, grid, mask) {
        const fmt = bchFormat(mask);
        for (let k = 0; k <= 5; k++)
            grid[8 * size + k] = (fmt >> (14 - k)) & 1;
        grid[8 * size + 7] = (fmt >> 8) & 1;
        grid[8 * size + 8] = (fmt >> 7) & 1;
        grid[7 * size + 8] = (fmt >> 6) & 1;
        for (let k = 0; k <= 5; k++)
            grid[(5 - k) * size + 8] = (fmt >> (5 - k)) & 1;

        for (let k = 0; k < 7; k++)
            grid[(size - 1 - k) * size + 8] = (fmt >> (14 - k)) & 1;
        for (let k = 0; k < 8; k++)
            grid[8 * size + (size - 8 + k)] = (fmt >> (7 - k)) & 1;
    }

    function penaltyScore(size, grid) {
        let score = 0;
        // Rule 1 & Rule 3 along rows and columns
        for (let dir = 0; dir < 2; dir++) {
            for (let a = 0; a < size; a++) {
                let runColor = -1, runLen = 0;
                let hist = 0;
                for (let b = 0; b < size; b++) {
                    const v = dir === 0 ? grid[a * size + b] : grid[b * size + a];
                    if (v === runColor) {
                        runLen++;
                        if (runLen === 5)
                            score += 3;
                        else if (runLen > 5)
                            score += 1;
                    }
                    else {
                        runColor = v;
                        runLen = 1;
                    }
                    hist = ((hist << 1) | v) & 0x7ff;
                    if (b >= 10 && (hist === 0x5d0 || hist === 0x05d))
                        score += 40;
                }
            }
        }
        // Rule 2: 2x2 blocks of same color
        for (let r = 0; r < size - 1; r++) {
            for (let c = 0; c < size - 1; c++) {
                const v = grid[r * size + c];
                if (v === grid[r * size + c + 1] && v === grid[(r + 1) * size + c] && v === grid[(r + 1) * size + c + 1])
                    score += 3;
            }
        }
        // Rule 4: dark proportion
        let dark = 0;
        for (let i = 0; i < grid.length; i++)
            dark += grid[i];
        const k = Math.floor(Math.abs(dark * 100 / grid.length - 50) / 5);
        score += k * 10;
        return score;
    }

    function encode(text) {
        const bytes = new TextEncoder().encode(String(text ?? ''));
        const { version, totalDataCw, countBits } = pickVersion(bytes.length);
        const codewords = buildCodewords(bytes, version, totalDataCw, countBits);
        const { size, modules, isFunc } = placeFunctionPatterns(version);
        placeDataBits(size, modules, isFunc, codewords);

        let bestMask = 0, bestScore = Infinity, bestGrid = null;
        for (let mask = 0; mask < 8; mask++) {
            const candidate = new Uint8Array(modules);
            for (let r = 0; r < size; r++) {
                for (let c = 0; c < size; c++) {
                    const idx = r * size + c;
                    if (!isFunc[idx] && maskPredicate(mask, r, c))
                        candidate[idx] ^= 1;
                }
            }
            writeFormatBits(size, candidate, mask);
            const s = penaltyScore(size, candidate);
            if (s < bestScore) {
                bestScore = s;
                bestMask = mask;
                bestGrid = candidate;
            }
        }
        return { version, size, mask: bestMask, modules: bestGrid };
    }

    function toSvg(text, { margin = 4, dark = '#101c2b', light = '#ffffff', label = 'QR Code' } = {}) {
        const qr = encode(text);
        const total = qr.size + margin * 2;
        const cmds = [];
        for (let r = 0; r < qr.size; r++) {
            for (let c = 0; c < qr.size; c++) {
                if (qr.modules[r * qr.size + c])
                    cmds.push(`M${c + margin},${r + margin}h1v1h-1z`);
            }
        }
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${total} ${total}`);
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', label);
        svg.setAttribute('shape-rendering', 'crispEdges');
        svg.setAttribute('stroke', 'none');
        svg.setAttribute('stroke-width', '0');
        svg.style.stroke = 'none';
        svg.style.strokeWidth = '0';
        svg.dataset.qrVersion = String(qr.version);
        svg.dataset.qrSize = String(qr.size);

        const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        bg.setAttribute('width', String(total));
        bg.setAttribute('height', String(total));
        bg.setAttribute('fill', light);
        bg.setAttribute('stroke', 'none');
        bg.setAttribute('stroke-width', '0');

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', cmds.join(''));
        path.setAttribute('fill', dark);
        path.setAttribute('stroke', 'none');
        path.setAttribute('stroke-width', '0');

        svg.append(bg, path);
        return svg;
    }

    function toCanvas(canvas, text, { size = 600, margin = 4, dark = '#101c2b', light = '#ffffff', caption = '' } = {}) {
        const qr = encode(text);
        const total = qr.size + margin * 2;
        const scale = Math.max(4, Math.floor(size / total));
        const qrPixels = total * scale;
        const captionHeight = caption ? 72 : 0;
        const width = Math.max(size, qrPixels);
        const height = width + captionHeight;

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = light;
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = dark;
        const offsetX = Math.floor((width - qrPixels) / 2);
        const offsetY = Math.floor((width - qrPixels) / 2);
        for (let r = 0; r < qr.size; r++) {
            for (let c = 0; c < qr.size; c++) {
                if (qr.modules[r * qr.size + c])
                    ctx.fillRect(offsetX + (c + margin) * scale, offsetY + (r + margin) * scale, scale, scale);
            }
        }
        if (caption) {
            ctx.fillStyle = dark;
            ctx.font = '700 32px system-ui, -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(caption, width / 2, width + captionHeight / 2 - 6);
        }
        return qr;
    }

    window.ArcoQR = Object.freeze({ encode, toSvg, toCanvas });
})();
