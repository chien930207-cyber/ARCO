/* ARCO cross-origin data migration receiver.
 * Safely merges local learning progress and preferences from the old
 * GitHub Pages origin (via postMessage, URL hash, portable transfer code, or
 * .json file) without overwriting higher progress on the new site.
 */
(function (root) {
  'use strict';

  const doc = root.document;
  if (!doc) return;

  const APP_ID = 'arco-migration';
  const VERSION = 1;
  const CODE_PREFIX = 'ARCO-MIGRATE-V1:';
  const PROD_SOURCE_ORIGIN = 'https://chien930207-cyber.github.io';
  const DONE_SESSION_KEY = 'arco-migrate-done';
  const SKIP_KEYS = new Set(['arco.reset.epoch.v1', 'arco.engagement.daily.v1.lock']);
  const PRIMARY_KEY = 'arco.learning.visual.v1';
  const LEGACY_KEY = 'arco.learning.v1';

  const STRINGS = {
    'zh-TW': {
      modalTitle: '匯入舊網址的學習紀錄',
      modalDesc: '貼上在舊網址複製的「搬家代碼」，或選擇下載的 .json 紀錄檔；匯入會與現有進度安全合併，不會覆蓋較高成績。',
      pasteBtn: '一鍵從剪貼簿貼上並匯入',
      divider: '— 或手動貼上代碼／選擇檔案 —',
      placeholder: '在此貼上 ARCO-MIGRATE-V1:... 搬家代碼',
      codeLabel: '搬家代碼',
      submitCode: '匯入貼上的代碼',
      fileBtn: '選擇紀錄檔（.json）匯入',
      cancelRoute: '先回到 ARCO 練習室',
      cancel: '取消',
      importingTitle: '正在匯入學習紀錄…',
      importingMsg: '請稍候，正在安全合併至本機進度。',
      failTitle: '匯入失敗',
      failMsg: '請確認貼上的是完整的搬家代碼，或選擇 ARCO 匯出的 .json 檔案。',
      emptyClip: '剪貼簿目前是空的，請先回舊網址點「複製搬家代碼」。',
      manualPasteHint: '請長按上方輸入框點「貼上」，再按「匯入貼上的代碼」。',
      emptyInput: '請先在輸入框貼上搬家代碼。',
      fileErr: '無法讀取檔案：',
      retry: '請重試',
      recvTitle: '正在接收舊網址的學習紀錄…',
      recvMsg: '請保持這個視窗開啟，完成後會自動回到練習室。',
      fallbackTitle: '改用搬家代碼或紀錄檔匯入',
      fallbackMsg: '沒有自動收到舊網址資料（iOS 主畫面 App 或隱私設定會隔離跨網域視窗）。請貼上搬家代碼或選擇 .json 檔案匯入。',
      errTitle: '搬移紀錄時發生錯誤',
      errMsg: '你可以改用搬家代碼或下載的 .json 檔案重新匯入，原本在舊網址的資料仍完整保留。',
      hashTitle: '正在匯入搬家紀錄…',
      hashMsg: '請稍候，正在安全合併至本機進度。',
      hashFailTitle: '網址匯入失敗',
      hashFailMsg: '請改用搬家代碼或下載的 .json 檔案匯入，舊網址的紀錄不會遺失。',
      donePrefix: '✅ 已從舊網址成功匯入學習紀錄 ',
      prefsFallback: '（含設定與偏好）',
      passed: n => '已通過 ' + n + ' 級',
      wrong: n => n + ' 題課程錯題',
      duelWrong: n => n + ' 題對戰錯題',
      practices: n => n + ' 個實作',
      sep: '、',
      openParen: '（',
      closeParen: '）',
      gotIt: '知道了',
      invalidFmt: '無效的 ARCO 搬家紀錄格式',
      noDecomp: '此瀏覽器不支援解壓縮搬家代碼，請改用 .json 檔案匯入',
      emptyRaw: '請先貼上搬家代碼或選擇 .json 檔案'
    },
    en: {
      modalTitle: 'Import legacy site data',
      modalDesc: 'Paste the transfer code copied from the old site, or choose a downloaded .json file. Records are safely merged without overwriting higher scores.',
      pasteBtn: 'Paste from clipboard & import',
      divider: '— Or paste code manually / choose file —',
      placeholder: 'Paste ARCO-MIGRATE-V1:... transfer code here',
      codeLabel: 'Transfer code',
      submitCode: 'Import pasted code',
      fileBtn: 'Choose backup file (.json)',
      cancelRoute: 'Return to ARCO studio',
      cancel: 'Cancel',
      importingTitle: 'Importing your progress…',
      importingMsg: 'Please wait while your records are safely merged.',
      failTitle: 'Import failed',
      failMsg: 'Make sure you pasted the complete transfer code, or select an ARCO-exported .json file.',
      emptyClip: 'Your clipboard is empty. Copy the transfer code on the old site first.',
      manualPasteHint: 'Tap and hold the box above to paste, then click Import pasted code.',
      emptyInput: 'Please paste a transfer code into the box first.',
      fileErr: 'Could not read file: ',
      retry: 'Please try again',
      recvTitle: 'Receiving progress from old site…',
      recvMsg: 'Keep this window open. You will return to the studio automatically when finished.',
      fallbackTitle: 'Import via transfer code or file',
      fallbackMsg: 'Could not receive data automatically (iOS Home Screen apps or privacy settings isolate cross-origin windows). Paste a transfer code or pick a .json file instead.',
      errTitle: 'Error transferring records',
      errMsg: 'Please retry using a transfer code or downloaded .json file. Your original data on the old site remains untouched.',
      hashTitle: 'Importing transferred progress…',
      hashMsg: 'Please wait while your records are safely merged.',
      hashFailTitle: 'URL import failed',
      hashFailMsg: 'Please use a transfer code or .json file instead. Your data on the old site is safe.',
      donePrefix: '✅ Imported progress from the old site ',
      prefsFallback: '(settings & preferences)',
      passed: n => n + ' levels passed',
      wrong: n => n + ' course mistakes',
      duelWrong: n => n + ' duel mistakes',
      practices: n => n + ' workshops',
      sep: ', ',
      openParen: '(',
      closeParen: ')',
      gotIt: 'Got it',
      invalidFmt: 'Invalid ARCO migration payload format',
      noDecomp: 'This browser cannot decompress transfer codes. Please import a .json file instead.',
      emptyRaw: 'Please paste a transfer code or select a .json file first.'
    }
  };

  function getLang() {
    if (root.ArcoI18n?.locale === 'en') return 'en';
    try {
      if (root.localStorage.getItem('arco.locale.v1') === 'en') return 'en';
    } catch (_) {}
    return 'zh-TW';
  }
  function T(k) { return (STRINGS[getLang()] || STRINGS['zh-TW'])[k]; }

  function isLocalHost(hostname) {
    return hostname === '127.0.0.1' || hostname === 'localhost' || hostname === '[::1]';
  }

  function isAllowedOrigin(origin) {
    if (typeof origin !== 'string' || !origin) return false;
    if (origin === PROD_SOURCE_ORIGIN) return true;
    if (isLocalHost(root.location.hostname)) {
      try {
        const u = new URL(origin);
        return u.protocol === 'http:' && (u.hostname === '127.0.0.1' || u.hostname === 'localhost');
      } catch (_) {
        return false;
      }
    }
    return false;
  }

  function ownsKey(k) {
    if (typeof k !== 'string' || SKIP_KEYS.has(k)) return false;
    return /^arco\.(?:learning\.|backup\.before\.|duel\.preferences\.|visual\.preferences\.|locale\.|tutorial\.|music\.|engagement\.)/.test(k);
  }

  function safeParse(str) {
    if (typeof str !== 'string' || !str) return null;
    try { return JSON.parse(str); } catch (_) { return null; }
  }

  function mergeScoreMap(dst, src) {
    const out = { ...(dst && typeof dst === 'object' ? dst : {}) };
    if (src && typeof src === 'object') {
      for (let i = 1; i <= 100; i += 1) {
        const v = src[i];
        if (Number.isInteger(v) && v >= 0 && v <= 10) {
          const cur = Number.isInteger(out[i]) ? out[i] : -1;
          if (v > cur) out[i] = v;
        }
      }
    }
    return out;
  }

  function mergeMistakeBucket(dst, src) {
    const out = {};
    const add = (id, entry) => {
      if (typeof id !== 'string' || !id || id.length > 64 || !entry || typeof entry !== 'object') return;
      const misses = Math.min(999, Math.max(1, Math.trunc(Number(entry.misses) || 1)));
      const last = Math.max(0, Number(entry.last) || 0);
      const streak = Math.min(2, Math.max(0, Math.trunc(Number(entry.streak) || 0)));
      const choice = Number.isInteger(entry.choice) && entry.choice >= 0 && entry.choice < 4 ? entry.choice : null;
      const token = typeof entry.token === 'string' ? entry.token.slice(0, 160) : '';
      const prev = out[id];
      if (!prev) {
        out[id] = { misses, last, streak, choice, ...(token ? { token } : {}) };
        return;
      }
      out[id] = {
        misses: Math.max(prev.misses, misses),
        last: Math.max(prev.last, last),
        streak: Math.max(prev.streak, streak),
        choice: last >= prev.last ? (choice !== null ? choice : prev.choice) : (prev.choice !== null ? prev.choice : choice),
        ...(token || prev.token ? { token: last >= prev.last ? (token || prev.token) : (prev.token || token) } : {})
      };
    };
    if (dst && typeof dst === 'object') {
      for (const [id, entry] of Object.entries(dst)) add(id, entry);
    }
    if (src && typeof src === 'object') {
      for (const [id, entry] of Object.entries(src)) add(id, entry);
    }
    return out;
  }

  function mergePractices(dst, src) {
    const out = {};
    for (let i = 1; i <= 100; i += 1) {
      const a = dst?.[i];
      const b = src?.[i];
      if (!a && !b) continue;
      out[i] = {
        verified: Boolean(a?.verified || b?.verified),
        at: Math.max(Number(a?.at) || 0, Number(b?.at) || 0),
        steps: [0, 1, 2].map(j => Boolean(a?.steps?.[j] || b?.steps?.[j]))
      };
    }
    return out;
  }

  function mergeVisited(dst, src) {
    const out = {};
    for (let i = 1; i <= 100; i += 1) {
      if (dst?.[i] === true || src?.[i] === true) out[i] = true;
    }
    return out;
  }

  function mergeAttempts(dst, src) {
    const map = new Map();
    const push = a => {
      if (!a || !Number.isInteger(a.level) || a.level < 1 || a.level > 100) return;
      if (!Number.isInteger(a.score) || a.score < 0 || a.score > 10) return;
      const at = Number(a.at) || 0;
      const key = `${at}:${a.level}:${a.score}`;
      if (!map.has(key)) map.set(key, { level: a.level, score: a.score, test: a.test === true, at });
    };
    if (Array.isArray(dst)) dst.forEach(push);
    if (Array.isArray(src)) src.forEach(push);
    return [...map.values()].sort((a, b) => a.at - b.at).slice(-300);
  }

  function mergeLearningState(existing, incoming) {
    const base = existing && typeof existing === 'object' ? existing : {};
    const inc = incoming && typeof incoming === 'object' ? incoming : {};
    const exPath = base.learningPath === 'placement' || base.learningPath === 'from-first' ? base.learningPath : null;
    const inPath = inc.learningPath === 'placement' || inc.learningPath === 'from-first' ? inc.learningPath : null;
    const learningPath = exPath === 'placement' || inPath === 'placement' ? 'placement' : (exPath || inPath || null);

    let placement = base.placement || null;
    if (inc.placement && Number.isInteger(inc.placement.start) && inc.placement.start >= 1 && inc.placement.start <= 100) {
      if (!placement || inc.placement.start > (Number(placement.start) || 0)) {
        placement = { ...inc.placement };
      }
    }

    const exName = typeof base.name === 'string' ? base.name.trim().slice(0, 12) : '';
    const inName = typeof inc.name === 'string' ? inc.name.trim().slice(0, 12) : '';
    const exLast = Number.isInteger(base.lastLevel) && base.lastLevel >= 1 && base.lastLevel <= 100 ? base.lastLevel : 1;
    const inLast = Number.isInteger(inc.lastLevel) && inc.lastLevel >= 1 && inc.lastLevel <= 100 ? inc.lastLevel : 1;

    const seenSet = new Set([
      ...(Array.isArray(base.placementSeen) ? base.placementSeen.filter(x => typeof x === 'string') : []),
      ...(Array.isArray(inc.placementSeen) ? inc.placementSeen.filter(x => typeof x === 'string') : [])
    ]);

    return {
      version: 3,
      onboardingSeen: Boolean(base.onboardingSeen || inc.onboardingSeen),
      learningPath,
      placement,
      placementRecord: base.placementRecord || inc.placementRecord || null,
      placementSeen: [...seenSet].slice(-1000),
      practices: mergePractices(base.practices, inc.practices),
      testMode: false,
      best: mergeScoreMap(base.best, inc.best),
      testBest: mergeScoreMap(base.testBest, inc.testBest),
      wrong: mergeMistakeBucket(base.wrong, inc.wrong),
      duelWrong: mergeMistakeBucket(base.duelWrong, inc.duelWrong),
      attempts: mergeAttempts(base.attempts, inc.attempts),
      lastLevel: exLast === 1 && inLast > 1 ? inLast : Math.max(exLast, inLast),
      volume: Number.isFinite(base.volume) ? base.volume : (Number.isFinite(inc.volume) ? inc.volume : 0.28),
      sfx: typeof base.sfx === 'boolean' ? base.sfx : (inc.sfx !== false),
      name: exName || inName,
      visited: mergeVisited(base.visited, inc.visited)
    };
  }

  function mergeJsonStore(key, rawValue) {
    const storage = root.localStorage;
    const existingRaw = storage.getItem(key);
    if (key === 'arco.duel.preferences.v230') {
      const ex = safeParse(existingRaw) || {};
      const inc = safeParse(rawValue) || {};
      const seen = [...new Set([...(Array.isArray(ex.seen) ? ex.seen : []), ...(Array.isArray(inc.seen) ? inc.seen : [])].filter(x => typeof x === 'string' && x.length <= 64))].slice(-1200);
      storage.setItem(key, JSON.stringify({ ...inc, ...ex, seen }));
      return;
    }
    if (key === 'arco.engagement.v1') {
      const ex = safeParse(existingRaw) || {};
      const inc = safeParse(rawValue) || {};
      const seen = [...new Set([...(Array.isArray(ex.seen) ? ex.seen : []), ...(Array.isArray(inc.seen) ? inc.seen : [])])];
      const pendingMap = new Map();
      for (const p of [...(Array.isArray(ex.pending) ? ex.pending : []), ...(Array.isArray(inc.pending) ? inc.pending : [])]) {
        if (p && p.end !== undefined) pendingMap.set(String(p.end), p);
      }
      storage.setItem(key, JSON.stringify({
        version: 1,
        seen,
        pending: [...pendingMap.values()],
        shareUrl: ''
      }));
      return;
    }
    if (existingRaw === null || existingRaw === '') {
      storage.setItem(key, rawValue);
    }
  }

  function countStats(merged, keysImported) {
    const passedLevels = Object.values(merged?.best || {}).filter(v => Number.isInteger(v) && v >= 8).length;
    const wrongCount = Object.keys(merged?.wrong || {}).length;
    const duelWrongCount = Object.keys(merged?.duelWrong || {}).length;
    const practicesCount = Object.values(merged?.practices || {}).filter(p => p && p.verified).length;
    const nickname = typeof merged?.name === 'string' ? merged.name : '';
    return { passedLevels, wrongCount, duelWrongCount, practicesCount, nickname, keysImported };
  }

  function validatePayload(payload) {
    if (!payload || typeof payload !== 'object') return false;
    if (payload.app === APP_ID && payload.version === VERSION && payload.localStorage && typeof payload.localStorage === 'object') {
      return true;
    }
    if (['arco-progress-v1', 'arco-progress-v2', 'arco-progress-v3'].includes(payload.format) && payload.state && typeof payload.state === 'object') {
      return true;
    }
    return false;
  }

  async function importPayload(payload) {
    if (!validatePayload(payload)) {
      throw new Error(T('invalidFmt'));
    }
    const storage = root.localStorage;
    const existingPrimary = safeParse(storage.getItem(PRIMARY_KEY)) || safeParse(storage.getItem(LEGACY_KEY)) || {};
    let merged = null;
    let keysImported = 0;

    if (payload.app === APP_ID) {
      const ls = payload.localStorage;
      const incomingLearning = safeParse(ls[PRIMARY_KEY]) || safeParse(ls[LEGACY_KEY]);
      if (incomingLearning) {
        merged = mergeLearningState(existingPrimary, incomingLearning);
        storage.setItem(PRIMARY_KEY, JSON.stringify(merged));
        keysImported += 1;
      }
      for (const [k, v] of Object.entries(ls)) {
        if (!ownsKey(k) || typeof v !== 'string') continue;
        if (k === PRIMARY_KEY || k === LEGACY_KEY || k.startsWith('arco.backup.before.')) continue;
        try {
          mergeJsonStore(k, v);
          keysImported += 1;
        } catch (_) {}
      }
    } else {
      merged = mergeLearningState(existingPrimary, payload.state);
      storage.setItem(PRIMARY_KEY, JSON.stringify(merged));
      keysImported = 1;
    }

    return countStats(merged || safeParse(storage.getItem(PRIMARY_KEY)) || {}, keysImported);
  }

  function base64UrlToBytes(str) {
    const clean = str.replace(/\s+/g, '');
    const padded = clean.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((clean.length + 3) % 4);
    const bin = root.atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function gunzipBase64UrlToJson(b64) {
    const bytes = base64UrlToBytes(b64);
    if (typeof root.DecompressionStream !== 'function') {
      throw new Error(T('noDecomp'));
    }
    const ds = new root.DecompressionStream('gzip');
    const stream = new Blob([bytes]).stream().pipeThrough(ds);
    const text = await new Response(stream).text();
    return JSON.parse(text);
  }

  async function decodeTransferText(rawText) {
    const text = String(rawText || '').trim();
    if (!text) throw new Error(T('emptyRaw'));
    if (text.toUpperCase().startsWith(CODE_PREFIX)) {
      const b64 = text.slice(CODE_PREFIX.length).trim();
      return gunzipBase64UrlToJson(b64);
    }
    if (text.startsWith('#arco-migrate=')) {
      return gunzipBase64UrlToJson(text.slice('#arco-migrate='.length));
    }
    if (text.startsWith('#arco-migrate-raw=')) {
      return JSON.parse(decodeURIComponent(text.slice('#arco-migrate-raw='.length)));
    }
    return JSON.parse(text);
  }

  function cleanRedirectUrl() {
    const u = new URL(root.location.href);
    u.searchParams.delete('migrate');
    if (/^#arco-migrate(?:-raw)?=/.test(u.hash)) u.hash = '';
    return u.href;
  }

  function saveDoneAndReload(stats) {
    try {
      root.ArcoAnalytics?.track?.('migration_complete', {
        passed_levels: stats.passedLevels || 0,
        wrong_count: stats.wrongCount || 0,
        duel_wrong_count: stats.duelWrongCount || 0
      });
    } catch (_) {}
    try {
      root.sessionStorage.setItem(DONE_SESSION_KEY, JSON.stringify(stats));
    } catch (_) {}
    root.location.replace(cleanRedirectUrl());
  }

  async function importFromText(rawText) {
    const payload = await decodeTransferText(rawText);
    const stats = await importPayload(payload);
    saveDoneAndReload(stats);
    return stats;
  }

  function ensureStyles() {
    if (doc.getElementById('arco-migrate-style')) return;
    const style = doc.createElement('style');
    style.id = 'arco-migrate-style';
    style.textContent = [
      '#arcoMigrateOverlay{position:fixed;inset:0;z-index:9999;background:rgba(6,12,24,.92);backdrop-filter:blur(8px);display:grid;place-items:center;padding:20px;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif;color:#f7f4eb}',
      '#arcoMigrateCard{width:min(440px,100%);max-height:calc(100dvh - 40px);overflow-y:auto;background:#121e2d;border:1px solid #736047;border-radius:20px;padding:28px 24px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.55)}',
      '#arcoMigrateCard h2{margin:0 0 10px;font-family:Georgia,"Noto Serif TC",serif;font-size:22px;font-weight:700;color:#eed4a6}',
      '#arcoMigrateCard p{margin:0 0 14px;font-size:14px;line-height:1.7;color:#c7d1dc}',
      '#arcoMigCodeInput{width:100%;box-sizing:border-box;min-height:84px;margin:6px 0 10px;padding:10px 12px;border-radius:10px;border:1px solid #485b74;background:#0b1524;color:#f3eee3;font-family:ui-monospace,Consolas,monospace;font-size:12px;line-height:1.5;resize:vertical}',
      '#arcoMigStatus{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:#3a2714;border:1px solid #c9944c;color:#f6dfba;font-size:13px;line-height:1.6;text-align:left}',
      '#arcoMigStatus[hidden]{display:none}',
      '.arco-mig-actions{display:flex;flex-direction:column;gap:10px;margin-top:14px}',
      '.arco-mig-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:46px;padding:10px 16px;border-radius:10px;border:1px solid #52647a;background:#1a2b40;color:#f7f4eb;font-size:14px;font-weight:600;cursor:pointer;text-decoration:none}',
      '.arco-mig-btn:hover{border-color:#d4af7c;background:#233750}',
      '.arco-mig-btn.primary{background:linear-gradient(120deg,#edd1a2,#c49c68);border-color:#d4af7c;color:#101c2b;font-weight:700}',
      '.arco-mig-btn.primary:hover{background:#f1dab2}',
      '.arco-mig-btn.ghost{background:transparent;border-color:transparent;color:#aab7c6;min-height:40px;font-size:13px}',
      '.arco-mig-btn.ghost:hover{color:#eed4a6;background:transparent}',
      '.arco-mig-divider{margin:6px 0 2px;font-size:12px;color:#8fa0b2}',
      '.arco-mig-spinner{width:34px;height:34px;margin:0 auto 16px;border:3px solid #26374b;border-top-color:#d4af7c;border-radius:50%;animation:arcoMigSpin .85s linear infinite}',
      '@keyframes arcoMigSpin{to{transform:rotate(360deg)}}',
      '#arcoMigrateBanner{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9500;max-width:min(540px,calc(100vw - 24px));display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;background:#122335;border:1px solid #d4af7c;color:#f7f4eb;font-size:13px;line-height:1.55;box-shadow:0 14px 36px rgba(0,0,0,.48)}',
      '#arcoMigrateBanner button{flex-shrink:0;background:transparent;border:1px solid #d4af7c80;color:#eed4a6;border-radius:8px;padding:5px 11px;font-size:12px;font-weight:700;cursor:pointer}'
    ].join('');
    doc.head.appendChild(style);
  }

  function removeOverlay() {
    doc.getElementById('arcoMigrateOverlay')?.remove();
  }

  function showLoadingOverlay(title, message) {
    ensureStyles();
    let overlay = doc.getElementById('arcoMigrateOverlay');
    if (!overlay) {
      overlay = doc.createElement('div');
      overlay.id = 'arcoMigrateOverlay';
      overlay.innerHTML = '<div id="arcoMigrateCard"></div>';
      doc.body.appendChild(overlay);
    }
    const card = overlay.querySelector('#arcoMigrateCard');
    card.innerHTML = '<div class="arco-mig-spinner"></div><h2 id="arcoMigTitle"></h2><p id="arcoMigMsg"></p>';
    card.querySelector('#arcoMigTitle').textContent = title;
    card.querySelector('#arcoMigMsg').textContent = message;
  }

  function openImportModal(options) {
    ensureStyles();
    const isRouteMode = !!options?.routeMode;
    let overlay = doc.getElementById('arcoMigrateOverlay');
    if (!overlay) {
      overlay = doc.createElement('div');
      overlay.id = 'arcoMigrateOverlay';
      overlay.innerHTML = '<div id="arcoMigrateCard"></div>';
      doc.body.appendChild(overlay);
    }
    const card = overlay.querySelector('#arcoMigrateCard');
    card.replaceChildren();

    const title = doc.createElement('h2');
    title.textContent = options?.title || T('modalTitle');
    const desc = doc.createElement('p');
    desc.textContent = options?.message || T('modalDesc');

    const statusEl = doc.createElement('div');
    statusEl.id = 'arcoMigStatus';
    statusEl.hidden = true;
    const setStatus = text => {
      statusEl.textContent = text || '';
      statusEl.hidden = !text;
    };

    const actions = doc.createElement('div');
    actions.className = 'arco-mig-actions';

    const pasteBtn = doc.createElement('button');
    pasteBtn.type = 'button';
    pasteBtn.id = 'arcoMigPasteBtn';
    pasteBtn.className = 'arco-mig-btn primary';
    pasteBtn.textContent = T('pasteBtn');

    const divLabel = doc.createElement('div');
    divLabel.className = 'arco-mig-divider';
    divLabel.textContent = T('divider');

    const textarea = doc.createElement('textarea');
    textarea.id = 'arcoMigCodeInput';
    textarea.rows = 3;
    textarea.placeholder = T('placeholder');
    textarea.setAttribute('aria-label', T('codeLabel'));

    const submitCodeBtn = doc.createElement('button');
    submitCodeBtn.type = 'button';
    submitCodeBtn.id = 'arcoMigCodeSubmit';
    submitCodeBtn.className = 'arco-mig-btn';
    submitCodeBtn.textContent = T('submitCode');

    const fileInput = doc.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json,application/json';
    fileInput.hidden = true;

    const fileBtn = doc.createElement('button');
    fileBtn.type = 'button';
    fileBtn.id = 'arcoMigFileBtn';
    fileBtn.className = 'arco-mig-btn';
    fileBtn.textContent = T('fileBtn');

    const cancelBtn = doc.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'arco-mig-btn ghost';
    cancelBtn.textContent = isRouteMode ? T('cancelRoute') : T('cancel');

    const runImport = async raw => {
      try {
        showLoadingOverlay(T('importingTitle'), T('importingMsg'));
        await importFromText(raw);
      } catch (err) {
        openImportModal({
          routeMode: isRouteMode,
          title: T('failTitle'),
          message: T('failMsg')
        });
        const s = doc.getElementById('arcoMigStatus');
        if (s && err?.message) {
          s.textContent = err.message;
          s.hidden = false;
        }
      }
    };

    pasteBtn.addEventListener('click', async () => {
      if (root.navigator?.clipboard?.readText) {
        try {
          const text = await root.navigator.clipboard.readText();
          if (text && text.trim()) {
            await runImport(text);
            return;
          }
          setStatus(T('emptyClip'));
          return;
        } catch (_) {}
      }
      textarea.focus();
      setStatus(T('manualPasteHint'));
    });

    submitCodeBtn.addEventListener('click', () => {
      const val = textarea.value.trim();
      if (!val) {
        textarea.focus();
        setStatus(T('emptyInput'));
        return;
      }
      runImport(val);
    });

    fileBtn.addEventListener('click', () => {
      fileInput.value = '';
      fileInput.click();
    });

    fileInput.addEventListener('change', async () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        await runImport(text);
      } catch (err) {
        setStatus(T('fileErr') + (err?.message || T('retry')));
      }
    });

    cancelBtn.addEventListener('click', () => {
      if (isRouteMode) {
        root.location.replace(cleanRedirectUrl());
      } else {
        removeOverlay();
      }
    });

    actions.append(pasteBtn, divLabel, textarea, submitCodeBtn, fileInput, fileBtn, cancelBtn);
    card.append(title, desc, actions, statusEl);
  }

  function startPostMessageReceiver() {
    showLoadingOverlay(T('recvTitle'), T('recvMsg'));
    let finished = false;
    let attempts = 0;
    const targetOpenerOrigin = isLocalHost(root.location.hostname) ? '*' : PROD_SOURCE_ORIGIN;

    const ping = () => {
      if (finished || !root.opener) return;
      try {
        root.opener.postMessage({ type: 'arco-migrate-ready', version: VERSION }, targetOpenerOrigin);
      } catch (_) {}
    };

    const timer = root.setInterval(() => {
      attempts += 1;
      if (finished) {
        root.clearInterval(timer);
        return;
      }
      if (!root.opener || attempts > 25) {
        root.clearInterval(timer);
        openImportModal({
          routeMode: true,
          title: T('fallbackTitle'),
          message: T('fallbackMsg')
        });
        return;
      }
      ping();
    }, 400);

    root.addEventListener('message', async event => {
      if (finished) return;
      if (!isAllowedOrigin(event.origin)) return;
      const data = event.data;
      if (!data || data.type !== 'arco-migrate-payload') return;
      finished = true;
      root.clearInterval(timer);
      try {
        const stats = await importPayload(data.payload);
        try {
          event.source?.postMessage({ type: 'arco-migrate-ack', ok: true, stats }, event.origin);
        } catch (_) {}
        saveDoneAndReload(stats);
      } catch (err) {
        try {
          event.source?.postMessage({ type: 'arco-migrate-ack', ok: false, error: String(err?.message || err) }, event.origin);
        } catch (_) {}
        openImportModal({
          routeMode: true,
          title: T('errTitle'),
          message: T('errMsg')
        });
      }
    });

    ping();
  }

  function maybeShowDoneBanner() {
    let raw = null;
    try {
      raw = root.sessionStorage.getItem(DONE_SESSION_KEY);
      if (raw) root.sessionStorage.removeItem(DONE_SESSION_KEY);
    } catch (_) {
      return;
    }
    if (!raw) return;
    const stats = safeParse(raw);
    if (!stats) return;
    ensureStyles();
    const parts = [];
    if (stats.passedLevels > 0) parts.push(T('passed')(stats.passedLevels));
    if (stats.wrongCount > 0) parts.push(T('wrong')(stats.wrongCount));
    if (stats.duelWrongCount > 0) parts.push(T('duelWrong')(stats.duelWrongCount));
    if (stats.practicesCount > 0) parts.push(T('practices')(stats.practicesCount));
    const detail = parts.length ? T('openParen') + parts.join(T('sep')) + T('closeParen') : T('prefsFallback');
    const banner = doc.createElement('div');
    banner.id = 'arcoMigrateBanner';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');
    const msg = doc.createElement('span');
    msg.textContent = T('donePrefix') + detail;
    const close = doc.createElement('button');
    close.type = 'button';
    close.textContent = T('gotIt');
    close.addEventListener('click', () => banner.remove());
    banner.append(msg, close);
    doc.body.appendChild(banner);
    root.setTimeout(() => {
      if (banner.isConnected) banner.remove();
    }, 12000);
  }

  async function boot() {
    const params = new URLSearchParams(root.location.search);
    const hash = root.location.hash || '';

    if (hash.startsWith('#arco-migrate=') || hash.startsWith('#arco-migrate-raw=')) {
      showLoadingOverlay(T('hashTitle'), T('hashMsg'));
      try {
        await importFromText(hash);
      } catch (_) {
        openImportModal({
          routeMode: true,
          title: T('hashFailTitle'),
          message: T('hashFailMsg')
        });
      }
      return;
    }

    const migrateMode = params.get('migrate');
    if (migrateMode === '1') {
      startPostMessageReceiver();
      return;
    }
    if (migrateMode === 'file') {
      openImportModal({ routeMode: true });
      return;
    }

    maybeShowDoneBanner();
  }

  root.ArcoMigrate = Object.freeze({
    openImportModal,
    importFromText,
    decodeTransferText,
    importPayload,
    ownsKey
  });

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
