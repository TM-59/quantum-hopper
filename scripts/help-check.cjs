// Compares the numbers and button names on the how-to-play page (web/help_text.mjs) with the game's sources.
// Run: node scripts/help-check.cjs
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
/** @param {string} file */
const read = (file) => readFileSync(join(root, file), 'utf8');
/** @param {string} name */
const constant = (name) => {
  const found = read('src/farside.c').match(new RegExp(`#define ${name}[\\s\\\\]+([0-9.]+)`));
  assert(found, `src/farside.c has no ${name}`);
  return String(Number(found[1]));
};

(async () => {
  const { text, icons } = await import('../web/help_text.mjs');
  const words = read('web/i18n.mjs') + read('web/story.mjs');
  for (const lang of /** @type {const} */ (['ja', 'en'])) {
    const page = text[lang].lose.join(' ');
    for (const name of ['BAD_HOURS', 'GEN_WAIT'])
      assert(
        page.includes(`${constant(name)} ${lang === 'ja' ? '時間' : 'hour'}`),
        `${lang}: ${name} is ${constant(name)}, not on the page`,
      );
    assert.equal(text[lang].loop.length, icons.length, `${lang}: one picture per step`);
  }
  assert.match(read('src/farside.h'), /F_NIGHTS = 5/, 'the page says five nights');
  // Every button and label the page names must exist under that name in the dictionaries.
  for (const name of [
    '波束を送る',
    '通過(実測)',
    '障壁の高さ V',
    '物語「向こう側」を遊ぶ',
    '一発撃つ',
    'この設定で封をする',
    '今夜の幅',
    'この設定の合計',
    'Launch the packet',
    'TRANSMITTED',
    'Barrier height V',
    'Play The Far Side',
    'Fire a shot',
    'Seal this setting',
    'AT THIS SETTING',
  ])
    assert(words.includes(`'${name}'`), `no button or label is called ${name}`);
  console.log('PASS help page matches the game');
})();
