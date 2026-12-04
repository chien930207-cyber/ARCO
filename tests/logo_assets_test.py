"""Validate icon references/decoding and manifest consistency."""
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from PIL import Image
from bs4 import BeautifulSoup
import json
import math

ROOT = Path(__file__).resolve().parents[1]
html = (ROOT / 'index.html').read_text(encoding='utf-8')
soup = BeautifulSoup(html, 'html.parser')

assert soup.select_one('meta[name="arco-icon-release"]')['content'] == 'gold-r3'
links = soup.select('head link[rel~="icon"],head link[rel="apple-touch-icon"],head link[rel="manifest"]')
assert len(links) == 4, len(links)
for el in links:
    href = el['href']
    assert not href.startswith(('data:', '/', 'http:', 'https:')), href
    path = ROOT / urlsplit(href).path.removeprefix('./')
    assert path.is_file(), path
    if el['rel'] == ['manifest']:
        continue
    if path.suffix == '.png':
        assert '-r3' in href, href
        with Image.open(path) as im:
            im.load()
            assert im.width == im.height
            assert el.get('sizes') == f'{im.width}x{im.height}'

m = json.loads((ROOT / 'site.webmanifest').read_text(encoding='utf-8'))
assert m['name'] == m['short_name'] == 'ARCO'
assert m['id'] == m['scope'] == m['start_url'] == './'
assert any(i.get('purpose') == 'maskable' for i in m['icons'])

for row in m['icons']:
    assert '-r3' in row['src']
    f = ROOT / urlsplit(row['src']).path.removeprefix('./')
    with Image.open(f) as im:
        im.load()
        assert row['sizes'] == f'{im.width}x{im.height}'
        assert im.mode == 'RGB', 'Icons must have an opaque background'
        if row.get('purpose') == 'maskable':
            points = [
                (x, y)
                for y in range(im.height)
                for x in range(im.width)
                if (lambda c: c[0] > 90 and c[0] > c[2] * 1.3)(im.getpixel((x, y)))
            ]
            radius = max(math.hypot(x - (im.width - 1) / 2, y - (im.height - 1) / 2) for x, y in points)
            assert radius <= 0.4 * im.width, (radius, 0.4 * im.width)

for base in ['https://example.test/', 'https://example.test/ARCO/', 'https://example.test/ARCO/index.html']:
    for el in links:
        u = urljoin(base, el['href'])
        parent = urljoin(base, './')
        assert u.startswith(parent), (u, parent)
    mu = urljoin(base, './site.webmanifest')
    assert urljoin(mu, m['id']) == urljoin(base, './')
    assert urljoin(mu, m['scope']) == urljoin(base, './')
    assert urljoin(mu, m['start_url']) == urljoin(base, './')
    for row in m['icons']:
        assert urljoin(mu, row['src']).startswith(urljoin(base, './'))

assert 'arco-gold-192-r3.png' in (ROOT / 'arco-runtime-r4.js').read_text(encoding='utf-8')
print('PASS logo assets and manifest checks')
