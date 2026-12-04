'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const sandbox = { console };
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'data/curriculum.js'), 'utf8'), sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'data/duel-bank.js'), 'utf8'), sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'data/locale-en.js'), 'utf8'), sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'data/locale-de.js'), 'utf8'), sandbox);

const D = sandbox.ARCO_DATA;
const B = sandbox.ARCO_DUEL_DATA;
const PACKS = sandbox.ARCO_LOCALE_PACKS;

const runtime = fs.readFileSync(path.join(root, 'arco-runtime-r4.js'), 'utf8');
const core = runtime.slice(runtime.indexOf(' const CJK='), runtime.indexOf(' function localizeNode'));
const make = new Function('PACKS', 'locale', 'missing', core + ';return t');

const bank = [];
function qs(v) {
  if (!v || typeof v !== 'object') return;
  if (Array.isArray(v.options) && v.correct !== undefined) bank.push(v);
  else for (const x of Object.values(v)) if (typeof x === 'object') qs(x);
}
qs(D);
qs(B);

const all = new Set();
function collect(v) {
  if (typeof v === 'string' && /[\u3400-\u9fff]/.test(v)) all.add(v);
  else if (v && typeof v === 'object') Object.values(v).forEach(collect);
}
collect(D);
collect(B);

const errors = [];
const optionCollisions = [];
const badPatterns = [];

for (const lang of ['en', 'de']) {
  const t = make(PACKS, lang, new Set());
  for (const source of all) {
    const v = t(source);
    if (/[\u3400-\u9fff]/.test(v) || !v.trim()) errors.push({ lang, source, value: v });
  }
  for (const q of bank) {
    const seen = new Map();
    q.options.forEach(s => {
      const v = t(s);
      if (seen.has(v) && seen.get(v) !== s) optionCollisions.push({ lang, qid: q.id, a: seen.get(v), b: s, value: v });
      seen.set(v, s);
    });
  }
  for (const [s, val] of Object.entries(PACKS[lang].patterns)) {
    const a = [...s.matchAll(/\{\d+\}/g)].map(m => m[0]).sort().join();
    const b = [...val.matchAll(/\{\d+\}/g)].map(m => m[0]).sort().join();
    if (a !== b) badPatterns.push({ lang, s, a, b });
  }
}

console.log(JSON.stringify({ questions: bank.length, untranslated: errors.length, optionCollisions: optionCollisions.length, badPatterns: badPatterns.length }));
assert.equal(errors.length, 0, 'Untranslated strings found');
assert.equal(optionCollisions.length, 0, 'Option collisions found');
assert.equal(badPatterns.length, 0, 'Mismatched placeholders found');
