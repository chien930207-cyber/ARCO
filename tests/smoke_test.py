"""Dependency-free Python smoke tests for ARCO data banks, translations, and assets."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CJK_RE = re.compile(r'[\u3400-\u9fff]')
PLACEHOLDER_RE = re.compile(r'\{\d+\}')
NORM_RE = re.compile(r'[A-Za-z0-9][A-Za-z0-9\s\u00b0\u00b7\u2013\u2014\u2192\u266d\u266f\u00d7/.,+#=\-:;()\[\]<>%]*')


def parse_js_assignment(path: Path, prefix: str) -> dict:
    raw = path.read_text(encoding='utf-8').strip()
    assert raw.startswith(prefix), f'{path.name} missing prefix {prefix}'
    body = raw[len(prefix):]
    if body.endswith(';'):
        body = body[:-1]
    return json.loads(body)


def norm(text: str) -> tuple[str, list[str]]:
    vals: list[str] = []

    def repl(m: re.Match[str]) -> str:
        vals.append(m.group(0).strip())
        return '{' + str(len(vals) - 1) + '}'

    return NORM_RE.sub(repl, text), vals


def collect_questions(node: object, out: list[dict]) -> None:
    if isinstance(node, dict):
        if isinstance(node.get('options'), list) and 'correct' in node:
            out.append(node)
        else:
            for v in node.values():
                collect_questions(v, out)
    elif isinstance(node, list):
        for v in node:
            collect_questions(v, out)


def collect_cjk(node: object, out: set[str]) -> None:
    if isinstance(node, str) and CJK_RE.search(node):
        out.add(node)
    elif isinstance(node, dict):
        for v in node.values():
            collect_cjk(v, out)
    elif isinstance(node, list):
        for v in node:
            collect_cjk(v, out)


def main() -> int:
    curriculum = parse_js_assignment(ROOT / 'data' / 'curriculum.js', 'window.ARCO_DATA=')
    duel = parse_js_assignment(ROOT / 'data' / 'duel-bank.js', 'window.ARCO_DUEL_DATA=')
    legacy = parse_js_assignment(ROOT / 'data' / 'legacy-questions.js', 'window.ARCO_LEGACY_QUESTIONS=')
    en_pack = parse_js_assignment(
        ROOT / 'data' / 'locale-en.js',
        'window.ARCO_LOCALE_PACKS=window.ARCO_LOCALE_PACKS||{};window.ARCO_LOCALE_PACKS["en"]=',
    )
    de_pack = parse_js_assignment(
        ROOT / 'data' / 'locale-de.js',
        'window.ARCO_LOCALE_PACKS=window.ARCO_LOCALE_PACKS||{};window.ARCO_LOCALE_PACKS["de"]=',
    )

    assert len(curriculum['levels']) == 100
    assert sum(len(l['questions']) for l in curriculum['levels']) == 1000
    assert len(duel['questions']) == 3000
    assert len({q['id'] for q in duel['questions']}) == 3000
    assert len(legacy) > 0

    for q in duel['questions']:
        assert len(q['options']) == 4
        assert len(set(q['options'])) == 4
        assert q['correct'] == 0
        assert q['tier'] == (q['level'] - 1) // 20 + 1

    questions: list[dict] = []
    collect_questions(curriculum, questions)
    collect_questions(duel, questions)
    assert len(questions) == 4000

    cjk_strings: set[str] = set()
    collect_cjk(curriculum, cjk_strings)
    collect_cjk(duel, cjk_strings)

    for lang, pack in [('en', en_pack), ('de', de_pack)]:
        direct = pack['direct']
        patterns = pack['patterns']

        for k, v in patterns.items():
            assert sorted(PLACEHOLDER_RE.findall(k)) == sorted(PLACEHOLDER_RE.findall(v)), (lang, k, v)

        def translate(s: str) -> str:
            t = s.strip()
            if t in direct:
                return direct[t]
            key, vals = norm(t)
            if key in patterns:
                return PLACEHOLDER_RE.sub(lambda m: vals[int(m.group(0)[1:-1])], patterns[key])
            return s

        for q in questions:
            seen: dict[str, str] = {}
            for opt in q['options']:
                tr = translate(opt)
                if tr in seen and seen[tr] != opt:
                    raise AssertionError(f'Option collision in {lang} {q["id"]}: {seen[tr]!r} vs {opt!r} -> {tr!r}')
                seen[tr] = opt

    # Check CSS & JS do not embed giant WebP base64 or reference missing assets
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    css = (ROOT / 'arco-styles-r4.css').read_text(encoding='utf-8')
    js = (ROOT / 'arco-runtime-r4.js').read_text(encoding='utf-8')
    assert '<meta name="arco-ga-id"' in html
    assert 'window.ArcoAnalytics' in js
    assert 'data:image/webp;base64,' not in css
    assert 'data:image/webp;base64,' not in js
    for art in ['piano.webp', 'score.webp', 'city.webp', 'duel.webp']:
        assert f'./assets/art/{art}' in css
        assert f'./assets/art/{art}' in js
        assert (ROOT / 'assets' / 'art' / art).read_bytes()[:4] == b'RIFF'

    print(f'PASS smoke_test: 100 levels, 4000 questions, {len(cjk_strings)} CJK strings, en/de packs, WebP assets')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
