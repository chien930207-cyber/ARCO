# Multilingual support (`zh-TW` / `en` / `de`)

ARCO supports Traditional Chinese (`zh-TW`, default), English (`en`), and German (`de`).

## How translations are bundled and loaded

- The default `zh-TW` UI text lives directly in the application modules and `data/curriculum.js`.
- English and German translation dictionaries are split into `data/locale-en.js` and `data/locale-de.js` (`window.ARCO_LOCALE_PACKS`) and loaded on demand by `ArcoLoader.locale()` when the user selects `en` or `de` (or already has one saved in `arco.locale.v1`).
- `ArcoI18n` translates displayed text nodes and accessible attributes (`aria-label`, `title`, `placeholder`, `alt`) without mutating canonical question IDs, answer indices, or stored progress.
- International note names `C D E F G A B` are preserved across all languages. For German readers, international `B` corresponds to German `H`, while `B♭` corresponds to German `B`.

## Editing & verifying translations

1. Update entries in `data/locale-en.js` (`window.ARCO_LOCALE_PACKS.en`) or `data/locale-de.js` (`window.ARCO_LOCALE_PACKS.de`). Keep `{0}`-style placeholders intact.
2. Run `python build.py --sync-sw` if cached shell assets changed.
3. Run `python tests/smoke_test.py` and `node tests/translation.test.cjs` to verify zero untranslated strings, zero option collisions, and matching placeholders.
