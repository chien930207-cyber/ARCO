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
    assert not (ROOT / 'data' / 'locale-de.js').exists(), 'German locale file must be deleted'
    en_pack = parse_js_assignment(
        ROOT / 'data' / 'locale-en.js',
        'window.ARCO_LOCALE_PACKS=window.ARCO_LOCALE_PACKS||{};window.ARCO_LOCALE_PACKS["en"]=',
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
    collect_cjk(legacy, cjk_strings)

    for lang, pack in [('en', en_pack)]:
        direct = pack['direct']
        patterns = pack['patterns']

        for k, v in direct.items():
            assert v.strip() and not CJK_RE.search(v), f'Empty or CJK value in {lang} direct: {k!r} -> {v!r}'
            if '×2' in k:
                assert 'x3' not in v.lower() and '×3' not in v, f'Wrong boss multiplier in {lang}: {k!r} -> {v!r}'

        for k, v in patterns.items():
            assert v.strip() and not CJK_RE.search(v), f'Empty or CJK value in {lang} pattern: {k!r} -> {v!r}'
            assert sorted(PLACEHOLDER_RE.findall(k)) == sorted(PLACEHOLDER_RE.findall(v)), (lang, k, v)

        def translate(s: str) -> str:
            t = s.strip()
            if t in direct:
                return direct[t]
            key, vals = norm(t)
            if key in patterns:
                return PLACEHOLDER_RE.sub(lambda m: vals[int(m.group(0)[1:-1])], patterns[key])
            return s

        for s in cjk_strings:
            tr = translate(s)
            assert tr.strip() and not CJK_RE.search(tr), f'Untranslated {lang} data string: {s!r} -> {tr!r}'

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
    sw = (ROOT / 'sw.js').read_text(encoding='utf-8')
    assert '<meta name="arco-ga-id"' in html
    assert 'window.ArcoAnalytics' in js
    assert 'data:image/webp;base64,' not in css
    assert 'data:image/webp;base64,' not in js
    assert 'locale-de.js' not in js and 'locale-de.js' not in sw
    assert "'de'" not in js and '"de"' not in js and 'Deutsch' not in js
    assert 'lang=de' not in css and 'lang="de"' not in css
    for art in ['piano.webp', 'score.webp', 'city.webp', 'duel.webp']:
        assert f'./assets/art/{art}' in css
        assert f'./assets/art/{art}' in js
        assert (ROOT / 'assets' / 'art' / art).read_bytes()[:4] == b'RIFF'

    qr_js = (ROOT / 'data' / 'qr.js').read_text(encoding='utf-8')
    assert 'window.ArcoQR' in qr_js
    assert 'toSvg' in qr_js and 'toCanvas' in qr_js
    for token in ['qr:', 'duel-share', 'duel-qr', 'duel-invite-join', 'duel-scope-tier', 'duel-room-tier', 'arco-duel-qr-dialog']:
        assert token in js, f'Missing duel share token in runtime: {token}'
    for forbidden in ['id="duel-mode"', 'line.me/R/share', 'duel-copy-link', 'arco-duel-share-dialog']:
        assert forbidden not in js, f'Removed duel UI token still present in runtime: {forbidden}'
    assert '.duel-qr-stage' in css and '.duel-invite-banner' in css and '.duel-difficulty-box' in css
    assert "'data/qr.js'" in sw
    assert "'data/migrate.js'" in sw, 'sw.js must precache data/migrate.js'
    assert 'skipWaiting' in sw, 'sw.js must call skipWaiting so returning tabs receive updates'
    assert 'controllerchange' in js, 'runtime must reload idle tabs on SW controllerchange'
    assert 'https://arco-tw.pages.dev/' in html, 'index.html must use arco-tw.pages.dev canonical/OG URLs'
    assert 'https://chien930207-cyber.github.io/ARCO/' not in html, 'index.html must not contain legacy GitHub Pages URL'
    build_py = (ROOT / 'build.py').read_text(encoding='utf-8')
    assert 'https://chien930207-cyber.github.io/ARCO/' not in build_py, 'build.py must not contain legacy GitHub Pages URL'
    assert (ROOT / '404.html').is_file(), '404.html fallback missing'
    assert (ROOT / '_headers').is_file(), '_headers missing'
    assert (ROOT / 'robots.txt').is_file(), 'robots.txt missing'
    assert (ROOT / 'sitemap.xml').is_file(), 'sitemap.xml missing'
    assert (ROOT / 'THIRD_PARTY_NOTICES.txt').is_file(), 'THIRD_PARTY_NOTICES.txt missing'
    manifest = json.loads((ROOT / 'site.webmanifest').read_text(encoding='utf-8'))
    assert manifest.get('launch_handler', {}).get('client_mode') == 'focus-existing', 'manifest launch_handler missing'
    assert 'allow_google_signals: false' in js and 'allow_ad_personalization_signals: false' in js, 'GA4 privacy flags missing'
    assert 'allow_google_signals:false' in html and 'allow_ad_personalization_signals:false' in html, 'head gtag privacy flags missing'
    assert 'review-sort-filter' in js, 'Mistake notebook SRS sort selector missing'
    migrate_js = (ROOT / 'data' / 'migrate.js').read_text(encoding='utf-8')
    assert 'root.ArcoMigrate' in migrate_js and 'arco-migration' in migrate_js and 'Import legacy site data' in migrate_js
    assert 'migrate-import' in js, 'Settings must expose migrate-import action'

    # Verify latest 7-item optimization batch invariants
    cur_raw = (ROOT / 'data' / 'curriculum.js').read_text(encoding='utf-8')
    db_raw = (ROOT / 'data' / 'duel-bank.js').read_text(encoding='utf-8')
    for typo in ['变成', '和声', '音阶', '对比', '心裡数', '两个', '两個']:
        assert typo not in cur_raw, f'Simplified typo {typo!r} in curriculum.js'
        assert typo not in db_raw, f'Simplified typo {typo!r} in duel-bank.js'
        assert typo not in js, f'Simplified typo {typo!r} in arco-runtime-r4.js'

    cur_diag_map = {
        q['id']: q['diagram']
        for lvl in curriculum['levels']
        for q in lvl['questions']
        if q.get('diagram')
    }
    cur_visual_count = sum(
        1 for lvl in curriculum['levels'] for q in lvl['questions'] if q.get('diagram') or q.get('staff')
    )
    assert cur_visual_count >= 80, f'Expected >=80 visual notation questions, got {cur_visual_count}'
    db_by_id = {q['id']: q for q in duel['questions']}
    for qid, diag in cur_diag_map.items():
        if qid in db_by_id:
            assert db_by_id[qid].get('diagram') == diag, f'Diagram mismatch in duel-bank for {qid}'

    markup_start = js.index('function markup(){')
    markup_end = js.index('function mount(){', markup_start)
    assert 'class="new-tag"' not in js[markup_start:markup_end], 'Language menu must not show stale NEW tag'
    assert 'duel-scope-drawer' not in js, 'Duplicate duel scope drawer should be removed'
    for required_js in ['duel-shared-scope', 'practice-piano', 'is-two-octave', 'rhythm-grid-wrap', 'lesson-mobile-bar', 'lesson-pager', 'review-chapter-filter', 'review-weak-strip', 'review-mastery']:
        assert required_js in js, f'Missing upgraded token {required_js} in runtime'
    for required_css in ['.duel-shared-scope', '.practice-piano', '.is-two-octave', '.rhythm-grid-wrap', '.lesson-mobile-bar', '.lesson-pager', '.review-toolbar', '.review-weak-strip', '.review-mastery']:
        assert required_css in css, f'Missing upgraded selector {required_css} in CSS'

    # Phase 1 regression assertions
    for q in questions:
        assert all('0.5 個' not in o for o in q['options']), f'Nonsensical 0.5 distractor in {q["id"]}: {q["options"]}'
    for bad_data in ['隻差', '0.666667', 'IV–I是？', 'V–vi是？']:
        assert bad_data not in cur_raw, f'Bad data token {bad_data!r} in curriculum.js'
        assert bad_data not in db_raw, f'Bad data token {bad_data!r} in duel-bank.js'
    assert 'v2.3.3' not in js, 'Stale v2.3.3 string still present in runtime'
    assert en_pack['direct'].get('1 個') == '1', f"Expected direct['1 個']=='1', got {en_pack['direct'].get('1 個')!r}"
    for k, v in en_pack['direct'].items():
        assert '、' not in v, f'Leaked CJK comma in EN direct: {k!r} -> {v!r}'
    for k, v in en_pack['patterns'].items():
        assert '、' not in v, f'Leaked CJK comma in EN pattern: {k!r} -> {v!r}'
    for dead in ['第 10 題魔王 ×3', '得分 = 基分 × 速度 × 連對；魔王題再乘 3。', '全範圍 1–100 級 · 3,000 題隨機抽選 · 最後魔王題 ×3', '× 3 魔王', '魔王題 ×3']:
        assert dead not in en_pack['direct'], f'Dead boss x3 key still present: {dead!r}'

    ui_new_keys = [
        '需要細選章節或特定級數？', '前往下方自訂題庫 ↓', '點選琴鍵或按鍵盤 A–K，聽見音與音的距離。',
        '核心觀念', '進階理解', '實戰應用', '補充重點', '上一級', '課程快速操作', '切換鄰近課程',
        '已為第一級', '已為最後一級', '全部章節', '依章節篩選錯題', '最常出錯章節', '顯示全部',
        '篩選結果目前沒有錯題。', '連續答對 2 次即可移出錯題本，也可手動標記已弄懂。',
        '連續答對 2 次，已移出錯題本。', '連續答對 1 / 2 次，下次再答對即可移出錯題本。',
        '一秒記法', '直接作答', '立即下一題', '立即查看結果', '復原', '重聽示範', '重新測驗（保留進度）',
    ]
    for k in ui_new_keys:
        v = en_pack['direct'].get(k, '')
        assert v.strip() and not CJK_RE.search(v), f'Missing/invalid English UI translation: {k!r} -> {v!r}'

    # Phase 2 & 3 invariants
    from collections import Counter
    from fractions import Fraction
    ws_count = sum(1 for lvl in curriculum['levels'] if lvl.get('showWorkshop'))
    assert ws_count >= 70, f'Expected >=70 active workshops, got {ws_count}'
    quiz_audio_count = sum(1 for lvl in curriculum['levels'] for q in lvl['questions'] if q.get('audio'))
    assert quiz_audio_count >= 35, f'Expected >=35 quiz questions with audio, got {quiz_audio_count}'
    assert '♯♯' not in cur_raw and '♭♭' not in cur_raw, 'Stacked double accidental left in curriculum.js'
    assert '♯♯' not in db_raw and '♭♭' not in db_raw, 'Stacked double accidental left in duel-bank.js'
    for lvl in curriculum['levels'][70:]:
        assert lvl['example']['prompt'] != lvl['questions'][0]['prompt'], f"L{lvl['id']} example still spoils Q1"
    for lvl in curriculum['levels'][35:70]:
        assert lvl.get('quickRule'), f"L{lvl['id']} missing quickRule"
    for lid in list(range(1, 4)) + list(range(9, 36)):
        assert curriculum['levels'][lid - 1].get('teaching'), f'L{lid} missing teaching[] headings'
    assert 'A♭7' in curriculum['levels'][91]['workshop']['prompt'], 'L92 workshop should use A♭7'

    note_re = re.compile(r'^[A-G][♯♭𝄪𝄫#b]*$')
    unit_re = re.compile(r'^(\d+(?:/\d+|\.\d+)?)(\s*(?:秒|拍|BPM|Hz|%))?$')
    for q in duel['questions']:
        if q.get('origin') != 'extension':
            continue
        opts = q['options']
        if all(note_re.fullmatch(o.strip()) for o in opts):
            cnt = Counter(o.strip()[0] for o in opts)
            assert max(cnt.values()) <= 2, f'3-same-letter giveaway in {q["id"]}: {opts}'
        if all(unit_re.fullmatch(o.strip()) for o in opts):
            vals = [Fraction(unit_re.fullmatch(o.strip()).group(1)) for o in opts]
            ans = vals[q['correct']]
            assert not (ans > 0 and ans / 2 in vals and ans * 2 in vals), f'0.5x/2x giveaway in {q["id"]}: {opts}'
        if q['level'] == 97 and all(re.fullmatch(r'\d+(?:/\d+|\.\d+)?\s*BPM', o.strip()) for o in opts):
            vals = [Fraction(o.strip().split()[0]) for o in opts]
            ans = vals[q['correct']]
            assert all(v == ans or abs(v - ans) > 1 for v in vals), f'+-1 BPM giveaway in {q["id"]}: {opts}'
    for marker in ['/* Original script block 15 . */', '/* Original script block 16 . */', ' const CJK=', ' function localizeNode']:
        assert marker in js, f'Missing CI slice marker: {marker}'

    print(f'PASS smoke_test: 100 levels, {ws_count} workshops, {quiz_audio_count} audio Qs, 4000 questions, {cur_visual_count} visual notation Qs, {len(cjk_strings)} CJK strings (en verified, de removed), WebP assets, duel QR/share, UX upgrades')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
