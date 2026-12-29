// Every page of every scene on a desktop and on a phone held both ways, in both languages (#133). Local only.
//   node scripts/voices-smoke.mjs [directory for screenshots]
// The C values that say which scene is open are replaced in the page, so no run has to be flown; make smoke
// flies whole runs. The words, the panel and the pictures are the real ones from dist/.

import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

/** Index in the list of _fw_value() (storyNames in web/app.mjs). */
const VALUE = { night: 0, scene: 1, ending: 21, frost: 22 };
/** @type {{ name: string, values: Record<number, number>, art: string }[]} */
const SCENES = [
  { name: 'dusk', values: { [VALUE.scene]: 0, [VALUE.night]: 0 }, art: 'scene-dusk' },
  { name: 'frost', values: { [VALUE.scene]: 1, [VALUE.night]: 1 }, art: 'observatory' },
  {
    name: 'radio-burned',
    values: { [VALUE.scene]: 2, [VALUE.night]: 2, [VALUE.frost]: 0 },
    art: 'observatory',
  },
  {
    name: 'radio-kept',
    values: { [VALUE.scene]: 2, [VALUE.night]: 2, [VALUE.frost]: 1 },
    art: 'observatory',
  },
  { name: 'letter', values: { [VALUE.scene]: 3, [VALUE.night]: 2 }, art: 'scene-letter' },
  { name: 'fall', values: { [VALUE.scene]: 4, [VALUE.night]: 4 }, art: 'scene-fall' },
  { name: 'dark', values: { [VALUE.scene]: 5, [VALUE.night]: 4 }, art: 'scene-dark' },
  {
    name: 'dawn-whole',
    values: { [VALUE.scene]: 6, [VALUE.night]: 5, [VALUE.ending]: 0 },
    art: 'scene-dawn',
  },
  {
    name: 'dawn-cells',
    values: { [VALUE.scene]: 6, [VALUE.night]: 5, [VALUE.ending]: 1 },
    art: 'scene-dawn',
  },
];
/** @type {[string, number, number][]} */
const SCREENS = [
  ['pc', 1280, 720],
  ['tall', 390, 844],
  ['wide', 812, 375],
];
const shots = process.argv[2];
if (shots) await mkdir(shots, { recursive: true });

/** @type {Record<string, string>} */
const types = {
  '.html': 'text/html',
  '.mjs': 'text/javascript',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.wasm': 'application/wasm',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
};
const root = path.resolve('dist');
const server = createServer(async (req, res) => {
  try {
    const name = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname.slice(1));
    const file = path.resolve(root, name || 'index.html');
    assert(file.startsWith(root + path.sep));
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(undefined)));
const address = server.address();
if (!address || typeof address === 'string') throw new Error('the server has no port');
const url = `http://127.0.0.1:${address.port}/`;
const forced = `import create from './physics.mjs?real';
export default async (...args) => {
  const engine = await create(...args), read = engine._fw_value;
  globalThis.forced = {};
  engine._fw_value = (i) => globalThis.forced[i] ?? read(i);
  return engine;
};`;

const browser = await chromium.launch();
let pages = 0;
/** @type {string[]} */
const problems = [];
/**
 * @param {string} lang
 * @param {[string, number, number]} screen
 * @param {boolean} pictures
 */
async function read(lang, [screen, width, height], pictures) {
  const phone = screen !== 'pc';
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: phone,
    reducedMotion: 'reduce',
    hasTouch: phone,
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => problems.push(`${screen} ${lang}: ${error.message}`));
  /** @type {string[]} */
  const asked = [];
  page.on('request', (request) => {
    const art = /art\/((?:scene|face)-[\w-]+)\.jpg/.exec(request.url());
    if (art) asked.push(art[1]);
  });
  await page.route(/physics\.mjs$/, (route) =>
    route.fulfill({ contentType: 'text/javascript', body: forced }),
  );
  if (!pictures) await page.route(/art\/(scene|face)-/, (route) => route.abort());
  await page.goto(`${url}?lang=${lang}`);
  await page.waitForFunction(() => {
    const button = document.getElementById('story');
    return button instanceof HTMLButtonElement && !button.disabled;
  });
  assert.deepEqual(asked, [], 'a scene picture was part of the first load');
  await page.locator('#story').click();
  for (const scene of SCENES) {
    await page.evaluate((values) => {
      Object.assign(globalThis, { forced: values });
      document.getElementById('story')?.click();
    }, scene.values);
    if (pictures) {
      await page.waitForFunction(
        (art) => window.qwView?.snapshot?.reading?.art.endsWith(`${art}.jpg`),
        scene.art,
      );
      if (shots) await page.waitForTimeout(150);
    }
    for (;;) {
      if (pictures)
        await page.waitForFunction(() =>
          [...document.querySelectorAll('.voice-face')].every(
            (el) => el instanceof HTMLImageElement && el.complete && el.naturalWidth > 0,
          ),
        );
      const seen = await page.evaluate(() => {
        const height = innerHeight,
          stage = document.getElementById('story-scene')?.getBoundingClientRect(),
          text = document.getElementById('story-text');
        /** @type {string[]} */
        const bad = [];
        if (!stage || !text) throw new Error('no reading panel');
        if (text.scrollHeight > text.clientHeight + 1)
          bad.push(`words cut by ${text.scrollHeight - text.clientHeight}px`);
        const parts = [
          ...document.querySelectorAll(
            '.topbar, #story-options button, #story-log, #story-head > div, .voice-words',
          ),
        ];
        const boxes = parts.map((el) => el.getBoundingClientRect());
        for (const [i, el] of parts.entries()) {
          const r = boxes[i],
            what = (el.textContent ?? '').slice(0, 24);
          if (r.top < stage.top - 1 || r.bottom > Math.min(height, stage.bottom) + 1)
            bad.push(`"${what}" is off the screen (${Math.round(r.top)}-${Math.round(r.bottom)})`);
          // The words themselves: the tail of the speech frame stands outside its box on purpose.
          const words = document.createRange();
          words.selectNodeContents(el);
          if (words.getBoundingClientRect().right > r.right + 1)
            bad.push(`"${what}" is wider than its box`);
          if (el instanceof HTMLButtonElement && r.height < 44) bad.push(`"${what}" is under 44px`);
          if (parseFloat(getComputedStyle(el).fontSize) < 14) bad.push(`"${what}" is under 14px`);
          for (const [j, other] of boxes.entries())
            if (
              j > i &&
              r.left < other.right - 1 &&
              other.left < r.right - 1 &&
              r.top < other.bottom - 1 &&
              other.top < r.bottom - 1
            )
              bad.push(`"${what}" is over "${(parts[j].textContent ?? '').slice(0, 24)}"`);
        }
        const story = window.qwView?.snapshot?.reading;
        return {
          bad,
          at: story?.page ?? -1,
          last: story ? story.page === story.pages - 1 : false,
          names: document.querySelectorAll('#story-text .voice-name').length,
          kind: story?.kind ?? null,
        };
      });
      const where = `${screen}-${lang}-${scene.name}-${seen.at + 1}`;
      pages++;
      for (const bad of seen.bad) problems.push(`${where}: ${bad}`);
      if (seen.names !== (seen.kind === 'say' || seen.kind === 'voice' ? 1 : 0))
        problems.push(`${where}: ${seen.names} names on a ${seen.kind} page`);
      if (shots && pictures)
        await page.screenshot({
          path: path.join(shots, `${where}.jpg`),
          type: 'jpeg',
          quality: 80,
        });
      if (seen.last) break;
      await page.locator('#story-options .next').click();
      await page.waitForFunction(
        (at) => (window.qwView?.snapshot?.reading?.page ?? -1) > at,
        seen.at,
      );
    }
  }
  if (!pictures) {
    assert.equal(await page.locator('#story-scene.has-art').count(), 0);
    assert.equal(await page.locator('.voice-face').count(), 0);
  }
  await context.close();
}
try {
  for (const lang of ['en', 'ja']) for (const screen of SCREENS) await read(lang, screen, true);
  await read('en', SCREENS[2], false);
} finally {
  await browser.close();
  server.close();
}
for (const problem of problems) process.stderr.write(`${problem}\n`);
assert.equal(problems.length, 0, `${problems.length} problems on ${pages} pages`);
process.stdout.write(
  `voices smoke: ${pages} pages, words and buttons on screen, no overlap; without pictures too\n`,
);
