"""Validate the ARCO static release and assemble the publishable dist/ bundle.

Usage:
    python build.py              # Validate release integrity and SW cache hash
    python build.py --sync-sw    # Sync sw.js cache version to current asset hash
    python build.py --dist dist  # Validate and output clean GitHub Pages bundle
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RELEASE = 'root-preview-r4-20261020'
HOME = 'https://arco-tw.pages.dev/'

PUBLISH_FILES = [
    '.nojekyll',
    '404.html',
    '_headers',
    'robots.txt',
    'sitemap.xml',
    'THIRD_PARTY_NOTICES.txt',
    'index.html',
    'arco-styles-r4.css',
    'arco-runtime-r4.js',
    'sw.js',
    'site.webmanifest',
    'favicon.ico',
    'apple-touch-icon.png',
]
PUBLISH_DIRS = ['icons', 'assets', 'data']


class Metadata(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.meta: dict[str, list[str]] = {}
        self.files: set[str] = set()

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = dict(attrs)
        if tag == 'meta':
            key = a.get('property') or a.get('name')
            if key:
                self.meta.setdefault(key, []).append(a.get('content') or '')
        candidate = a.get('src') if tag == 'script' else a.get('href') if tag == 'link' else None
        if candidate and candidate.startswith('./'):
            self.files.add(candidate[2:].split('?', 1)[0])


TEXT_EXTS = {'.html', '.css', '.js', '.json', '.webmanifest', '.nojekyll', '.md', '.py'}


def compute_assets_hash(asset_paths: list[str]) -> str:
    h = hashlib.sha256()
    for rel in sorted(asset_paths):
        p = ROOT / rel
        if not p.is_file():
            raise ValueError(f'Missing SW asset: {rel}')
        data = p.read_bytes()
        if p.suffix.lower() in TEXT_EXTS or p.name == '.nojekyll':
            data = data.replace(b'\r\n', b'\n')
        if rel == 'index.html':
            data = re.sub(rb'\?v=arco-[0-9a-f]{12}', b'', data)
        h.update(rel.encode('utf-8'))
        h.update(b'\0')
        h.update(data)
    return h.hexdigest()[:12]


def sync_or_check_sw(sync: bool) -> str:
    sw_path = ROOT / 'sw.js'
    sw_text = sw_path.read_text(encoding='utf-8')
    m_assets = re.search(r"const ASSETS = \[(.*?)\];", sw_text, re.S)
    if not m_assets:
        raise ValueError('Cannot locate ASSETS array in sw.js')
    sw_assets = re.findall(r"'([^']+)'", m_assets.group(1))
    m_rt = re.search(r"const RUNTIME_DATA = new Set\(\[(.*?)\]\);", sw_text, re.S)
    rt_assets = re.findall(r"'([^']+)'", m_rt.group(1)) if m_rt else []
    digest = compute_assets_hash(sorted(set(sw_assets + rt_assets)))
    expected_cache = f"const CACHE = PREFIX + 'shell-{digest}';"
    m_cache = re.search(r"const CACHE = PREFIX \+ '[^']+';", sw_text)
    if not m_cache:
        raise ValueError('Cannot locate CACHE declaration in sw.js')
    if m_cache.group(0) != expected_cache:
        if sync:
            sw_text = sw_text[:m_cache.start()] + expected_cache + sw_text[m_cache.end():]
            sw_path.write_text(sw_text, encoding='utf-8')
            print('Updated sw.js cache key to shell-' + digest)
        else:
            raise ValueError(
                f'sw.js cache key is stale ({m_cache.group(0)}); run `python build.py --sync-sw`.'
            )
    # Sync or verify ?v=arco-<digest> cache-busting params on core CSS/JS in index.html
    index_path = ROOT / 'index.html'
    html = index_path.read_text(encoding='utf-8')
    version_tag = f'arco-{digest}'
    updated_html = re.sub(
        r'((?:href|src)="\./(?:arco-styles-r4\.css|data/curriculum\.js|data/migrate\.js|arco-runtime-r4\.js))(?:\?v=[^"]*)?(")',
        rf'\g<1>?v={version_tag}\g<2>',
        html,
    )
    if updated_html != html:
        if sync:
            index_path.write_text(updated_html, encoding='utf-8')
            print(f'Updated index.html asset versions to ?v={version_tag}')
        else:
            raise ValueError('index.html asset version query strings are stale; run `python build.py --sync-sw`.')
    return digest


def validate(sync_sw: bool = False) -> tuple[bytes, str]:
    raw = (ROOT / 'index.html').read_bytes()
    text = raw.decode('utf-8')
    data = Metadata()
    data.feed(text)

    for key in ['og:title', 'og:description', 'og:image', 'og:url', 'arco-share-release']:
        values = data.meta.get(key, [])
        if len(values) != 1 or not values[0]:
            raise ValueError('Missing/duplicate metadata: ' + key)
    if data.meta['arco-share-release'][0] != RELEASE:
        raise ValueError('Homepage belongs to another release.')
    if data.meta['og:url'][0] != HOME:
        raise ValueError('Open Graph must describe the normal homepage.')
    if raw.index(b'</head>') > 16384 or len(raw) > 65536:
        raise ValueError('The static homepage has grown beyond its preview budget.')

    data.files.update({'arco-styles-r4.css', 'arco-runtime-r4.js', 'data/curriculum.js', 'sw.js'})
    for name in sorted(data.files):
        file = ROOT / name
        if not file.is_file() or file.stat().st_size == 0:
            raise ValueError('Missing or empty release file: ' + name)

    image = data.meta['og:image'][0]
    if not image.startswith(HOME):
        raise ValueError('Logo must use the public ARCO origin.')
    logo = ROOT / image[len(HOME):]
    if not logo.is_file() or logo.read_bytes()[:8] != b'\x89PNG\r\n\x1a\n':
        raise ValueError('The existing public PNG logo is unavailable.')

    manifest = json.loads((ROOT / 'site.webmanifest').read_text(encoding='utf-8'))
    if manifest.get('id') != './' or manifest.get('start_url') != './' or manifest.get('scope') != './':
        raise ValueError('site.webmanifest id/start_url/scope must all be "./"')
    for item in manifest['icons']:
        if not (ROOT / item['src'].lstrip('./')).is_file():
            raise ValueError('Manifest icon missing: ' + item['src'])

    for art in ['piano.webp', 'score.webp', 'city.webp', 'duel.webp']:
        p = ROOT / 'assets' / 'art' / art
        if not p.is_file() or p.stat().st_size == 0:
            raise ValueError('Missing scene art asset: ' + str(p))

    for df in ['curriculum.js', 'duel-bank.js', 'legacy-questions.js', 'locale-en.js', 'qr.js', 'migrate.js']:
        p = ROOT / 'data' / df
        if not p.is_file() or p.stat().st_size == 0:
            raise ValueError('Missing data module: ' + str(p))

    css = (ROOT / 'arco-styles-r4.css').read_text(encoding='utf-8')
    if 'data:image/webp;base64,' in css:
        raise ValueError('arco-styles-r4.css still embeds base64 WebP images.')

    runtime = (ROOT / 'arco-runtime-r4.js').read_text(encoding='utf-8')
    if 'data:image/webp;base64,' in runtime:
        raise ValueError('arco-runtime-r4.js still embeds base64 WebP images.')
    for token in [
        'window.ArcoLoader',
        'window.ArcoAnalytics',
        'arco.learning.visual.v1',
        'arco.engagement.daily.v1',
        'INSTALL_AT=5*60*1000,SHARE_AT=10*60*1000',
        "s.integrity='sha384-",
        "s.crossOrigin='anonymous'",
        'const bossMultiplier=boss?2:1;',
    ]:
        if token not in runtime:
            raise ValueError('Missing production module/setting: ' + token)

    if 'arco-ga-id' not in data.meta:
        raise ValueError('Missing metadata: arco-ga-id')

    digest = sync_or_check_sw(sync_sw)
    return raw, digest


def inject_ga_id(dest: Path, ga_id: str) -> None:
    ga_id = ga_id.strip()
    if not ga_id:
        return
    if not re.fullmatch(r'G-[A-Z0-9]{6,16}', ga_id, re.I):
        raise ValueError('Invalid GA4 measurement ID (expected G-XXXXXXXXXX): ' + ga_id)
    index_path = dest / 'index.html'
    html = index_path.read_text(encoding='utf-8')
    updated, count = re.subn(
        r'(<meta\s+name="arco-ga-id"\s+content=")[^"]*(">)',
        rf'\g<1>{ga_id}\g<2>',
        html,
        count=1,
    )
    if count != 1:
        raise ValueError('Failed to inject GA4 measurement ID into dist/index.html')
    updated = re.sub(r"G-CKTCGPE9YJ", ga_id, updated)
    index_path.write_text(updated, encoding='utf-8')
    print('Injected GA4 Measurement ID into dist/index.html:', ga_id)


def build_dist(dest: Path, ga_id: str = '') -> None:
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True, exist_ok=True)
    for rel in PUBLISH_FILES:
        src = ROOT / rel
        if not src.is_file():
            raise ValueError('Missing publishable file: ' + rel)
        shutil.copy2(src, dest / rel)
    for rel_dir in PUBLISH_DIRS:
        src_dir = ROOT / rel_dir
        if not src_dir.is_dir():
            raise ValueError('Missing publishable directory: ' + rel_dir)
        shutil.copytree(src_dir, dest / rel_dir)
    inject_ga_id(dest, ga_id)
    total_bytes = sum(p.stat().st_size for p in dest.rglob('*') if p.is_file())
    print(f'Built {dest} ({total_bytes / 1024:.1f} KB across {sum(1 for p in dest.rglob("*") if p.is_file())} files)')


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Validate only (default).')
    parser.add_argument('--sync-sw', action='store_true', help='Update sw.js cache version from asset hash.')
    parser.add_argument('--dist', type=Path, help='Assemble clean publishable static site into this directory.')
    parser.add_argument('--ga-id', default='', help='Optional GA4 Measurement ID (G-XXXXXXXXXX) to inject into dist/index.html.')
    args = parser.parse_args()
    try:
        raw, digest = validate(sync_sw=args.sync_sw)
        print('ARCO release valid. SW shell hash:', digest)
        print('Homepage bytes:', len(raw), '| SHA-256:', hashlib.sha256(raw).hexdigest())
        if args.dist:
            dist_dir = args.dist if args.dist.is_absolute() else (ROOT / args.dist)
            build_dist(dist_dir, ga_id=args.ga_id)
        return 0
    except (OSError, UnicodeError, ValueError, KeyError) as error:
        print('ARCO validation failed: ' + str(error), file=sys.stderr)
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
