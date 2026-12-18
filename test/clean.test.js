import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cleanHebrew } from '../src/index.js';

const cli = (input, args = []) => spawnSync(process.execPath, ['bin/ivrit-clean.js', ...args], { input, encoding: 'utf8' });

test('removes niqqud and trope in a pointed Hebrew phrase', () => {
  assert.equal(cleanHebrew('בְּרֵאשִׁ֖ית בָּרָ֣א'), 'בראשית ברא');
});
test('each Hebrew mark group can be preserved independently', () => {
  assert.equal(cleanHebrew('בָ֣', { niqqud: false }), 'בָ');
  assert.equal(cleanHebrew('בָ֣', { cantillation: false }), 'ב֣');
});
test('preserves Hebrew punctuation and editorial dots', () => {
  const s = 'א־ב׀ג׃ד׆הׄוׅ׳״';
  assert.equal(cleanHebrew(s), s);
});
test('default preserves directional controls', () => {
  assert.equal(cleanHebrew('\u2067שָׁ\u2069'), '\u2067ש\u2069');
});
test('opt-in removes Bidi_Control but keeps ZWJ and ZWNJ', () => {
  const bidi = '\u061c\u200e\u200f\u202a\u202b\u202c\u202d\u202e\u2066\u2067\u2068\u2069';
  assert.equal(cleanHebrew(`${bidi}a\u200c\u200db`, { bidiControls: true }), 'a\u200c\u200db');
});
test('NFC keeps accent content and non-Hebrew marks', () => {
  assert.equal(cleanHebrew('Cafe\u0301 عَلَم 12 😊'), 'Café عَلَم 12 😊');
});
test('is idempotent with mixed Unicode and empty input', () => {
  const input = '\u2067שָׁ\u2069 Cafe\u0301';
  const opts = { bidiControls: true };
  const cleaned = cleanHebrew(input, opts);
  assert.equal(cleanHebrew(cleaned, opts), cleaned);
  assert.equal(cleanHebrew(''), '');
});
test('rejects non-string input', () => assert.throws(() => cleanHebrew(42), TypeError));
test('CLI preserves UTF-8 BOM and CRLF and produces no added newline', () => {
  const result = cli('\uFEFFשָׁלוֹם\r\nעוֹלָם');
  assert.equal(result.status, 0);
  assert.equal(result.stdout, '\uFEFFשלום\r\nעולם');
});
test('CLI strips bidi only on request; can keep both groups of marks', () => {
  const result = cli('\u2067בָ֣\u2069', ['--strip-bidi', '--keep-niqqud', '--keep-cantillation']);
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'בָ֣');
});
test('CLI rejects malformed UTF-8 and unknown flags', () => {
  assert.equal(cli(Buffer.from([0xc3, 0x28])).status, 1);
  assert.equal(cli('', ['--missing']).status, 2);
});
