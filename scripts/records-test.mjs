// Automated tests for Quantum Wave Hopper's Records catalog, redaction, persistence,
// 5-stage title progression, and real-WASM 100% (17/17) playthrough reachability.
// Run: node scripts/records-test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import createWave from '../dist/physics.mjs';
import { RECORDS_I18N } from '../web/i18n.mjs';
import {
  CATALOG,
  cardCell,
  computePercent,
  computeTitleStage,
  createRecordsStore,
  parseStored,
  SEALED_CELL,
  STORAGE_KEY,
  TITLE_STAGES,
} from '../web/records.mjs';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');

function makeMemoryStorage(/** @type {Record<string, string>} */ initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    /** @param {string} k */
    getItem: (k) => (map.has(k) ? (map.get(k) ?? null) : null),
    /** @param {string} k @param {string} v */
    setItem: (k, v) => {
      map.set(k, v);
    },
  };
}

// 1. Catalog & localization completeness
assert.equal(CATALOG.length, 17, 'expected 17 records');
assert.equal(new Set(CATALOG.map((c) => c.id)).size, CATALOG.length, 'duplicate record ID');
assert.equal(TITLE_STAGES.length, 5, 'expected 5 evolving title stages');
for (const lang of /** @type {const} */ (['en', 'ja'])) {
  const dict = RECORDS_I18N[lang];
  assert(!('stages' in dict), `${lang}: unused stage text dictionary must be absent`);
  for (const item of CATALOG) {
    const copy = dict.items[item.id];
    assert(copy?.title && copy.desc && copy.hint, `${lang}: missing copy for ${item.id}`);
    assert(!copy.hint.includes(copy.title), `${lang}: hint leaks title for ${item.id}`);
    assert(!copy.hint.includes(copy.desc), `${lang}: hint leaks desc for ${item.id}`);
  }
}

// 2. Percent bounds (0%, any 1 missing <= 99%, 100%) and monotonic stages
assert.equal(computePercent(0, CATALOG.length), 0);
assert.equal(computePercent(CATALOG.length, CATALOG.length), 100);
for (let k = 1; k < CATALOG.length; k += 1) {
  const p = computePercent(k, CATALOG.length);
  assert(p >= 1 && p <= 99, `expected 1..99 for ${k}/${CATALOG.length}, got ${p}`);
}
let prevStage = 0;
for (let k = 0; k <= CATALOG.length; k += 1) {
  const st = computeTitleStage(k, CATALOG.length);
  assert(st >= prevStage, `non-monotonic stage at ${k}: ${st} < ${prevStage}`);
  prevStage = st;
}
assert.equal(computeTitleStage(0, CATALOG.length), 0);
assert.equal(computeTitleStage(CATALOG.length, CATALOG.length), TITLE_STAGES.length - 1);

// 3. Strict locked redaction & the shape of a locked card
{
  const fresh = createRecordsStore(makeMemoryStorage());
  for (const lang of /** @type {const} */ (['en', 'ja'])) {
    const vm = fresh.viewModel(lang);
    assert.equal(vm.percent, 0);
    assert.equal(vm.unlocked, 0);
    assert.equal(vm.stage, 0);
    assert(!('stageLabel' in vm), `${lang}: viewModel must not expose stage label text`);
    const serialized = JSON.stringify(vm);
    assert(
      !/(?:stage\s*\d|\u6bb5\u968e\s*\d|frostbound|indigo dusk|violet twilight|coral ridge|golden sunrise)/i.test(
        serialized,
      ),
      `${lang}: viewModel must not contain stage numbers or names`,
    );
    for (const item of CATALOG) {
      const copy = RECORDS_I18N[lang].items[item.id];
      assert(!serialized.includes(copy.title), `${lang}: locked viewModel leaked title ${item.id}`);
      assert(!serialized.includes(copy.desc), `${lang}: locked viewModel leaked desc ${item.id}`);
      const at = CATALOG.indexOf(item);
      assert.equal(cardCell(item.id, true), at, `${item.id}: an open card shows its own picture`);
      assert.equal(
        cardCell(item.id, false),
        item.id.startsWith('ending-') ? SEALED_CELL : at,
        `${item.id}: the shape of a locked card, and no shape for an ending`,
      );
    }
  }
}

// 4. Persistence: corrupt JSON fallback & unknown-ID preservation
assert.deepEqual(parseStored('not-json{{{'), []);
assert.deepEqual(parseStored(null), []);
{
  const storage = makeMemoryStorage({
    [STORAGE_KEY]: JSON.stringify({ version: 1, unlocked: ['night-1', 'future-record-99'] }),
  });
  const store = createRecordsStore(storage);
  assert.equal(store.viewModel('en').unlocked, 1, 'unknown IDs must not inflate count');
  store.unlock('night-2');
  const saved = parseStored(storage.getItem(STORAGE_KEY));
  assert(saved.includes('future-record-99'), 'unknown ID must be preserved on write');
  assert(saved.includes('night-1') && saved.includes('night-2'));
}

// 5. Real compiled WASM playthrough reaching 100% (17/17)
const wasmBinary = readFileSync(join(ROOT, 'dist', 'physics.wasm'));
const engine = await createWave({ wasmBinary });
const store = createRecordsStore(makeMemoryStorage());

/**
 * Drive all five nights of The Far Side on the real C solver with chosen frost & cells options.
 * @param {number} seed
 * @param {0 | 1} frostChoice
 * @param {0 | 1} cellsChoice
 */
function playStoryRun(seed, frostChoice, cellsChoice) {
  engine._fw_reset(seed);
  const readFs = () => ({
    night: engine._fw_value(0),
    scene: engine._fw_value(1),
    failures: engine._fw_value(6),
    target: engine._fw_value(14),
    tol: engine._fw_value(15),
    ending: engine._fw_value(21),
    frost: engine._fw_value(22),
  });

  for (let guard = 0; guard < 600; guard += 1) {
    const fs = readFs();
    store.sync({ story: true, fs });
    if (fs.night >= 5) return fs;
    if (fs.scene >= 0) {
      let opt = 0;
      if (fs.scene === 1) opt = frostChoice; // FS_FROST
      if (fs.scene === 4) opt = cellsChoice; // FS_FALL
      assert.equal(engine._fw_answer(opt), 0, `scene ${fs.scene} answer ${opt}`);
      continue;
    }
    // Choose the dial step whose solver share sits inside tonight's target band.
    let bestStep = 0;
    let bestErr = 999;
    for (let step = 0; step <= 30; step += 1) {
      const err = Math.abs(engine._fw_share(step) - fs.target);
      if (err < bestErr) {
        bestErr = err;
        bestStep = step;
      }
    }
    engine._fw_dial(bestStep);
    // Fire until we have a reading, then seal (re-firing if Agnes says not yet or battery resets).
    engine._fw_fire();
    const res = engine._fw_seal();
    assert(res !== 3, `unexpected failed check at night ${fs.night} step ${bestStep}`);
  }
  throw new Error('story run did not finish within guard limit');
}

// Route A: Burn logbooks + keep counter whole + 0 failures
const runA = playStoryRun(20261230, 0, 0);
assert.equal(runA.night, 5);
assert.equal(runA.ending, 0);
assert.equal(runA.failures, 0);

// Route B: Keep logbooks + take counter cells
const runB = playStoryRun(20261231, 1, 1);
assert.equal(runB.night, 5);
assert.equal(runB.ending, 1);

// Observatory 01: manual half-through, standard (mode 1), bisection (mode 2)
{
  const runObs = (/** @type {number} */ mode, /** @type {number | null} */ customHeight = null) => {
    assert.equal(engine._qw_reset(mode), 0);
    if (customHeight !== null) engine._qw_controls(0, customHeight);
    engine._qw_launch();
    while (!engine._qw_value(17)) engine._qw_step(40);
    store.sync({
      story: false,
      obs: {
        done: engine._qw_value(17),
        mode: engine._qw_value(11),
        pRight: engine._qw_value(8),
      },
    });
  };
  runObs(0, engine._qw_half_height());
  runObs(1);
  runObs(2);
}

// Observatory 02: double barrier resonance peak + well release
{
  assert.equal(engine._rs_reset(0), 0);
  const e1 = engine._rs_value(14);
  engine._rs_energy(e1);
  while (!engine._rs_value(18)) engine._rs_step(200);
  store.sync({
    res: {
      done: engine._rs_value(18),
      mode: engine._rs_value(1),
      pRight: engine._rs_value(11),
      tPacket: engine._rs_value(13),
    },
  });

  assert.equal(engine._rs_reset(1), 0);
  while (!engine._rs_value(18)) engine._rs_step(200);
  store.sync({
    res: {
      done: engine._rs_value(18),
      mode: engine._rs_value(1),
      pRight: engine._rs_value(11),
      tPacket: engine._rs_value(13),
    },
  });
}

// Observatory 03: double slit fringes (mode 0) + watched path (mode 3)
for (const mode of [0, 3]) {
  assert.equal(engine._sl_reset(mode), 0);
  while (!engine._sl_value(10)) engine._sl_step(20);
  engine._sl_measure();
  store.sync({
    slits: {
      done: engine._sl_value(10),
      mode: engine._sl_value(1),
    },
  });
}

const finalVm = store.viewModel('en');
assert.equal(
  finalVm.unlocked,
  CATALOG.length,
  `expected ${CATALOG.length}/${CATALOG.length}, missing: ${CATALOG.filter(
    (c) => !store.unlockedIds().includes(c.id),
  )
    .map((c) => c.id)
    .join(', ')}`,
);
assert.equal(finalVm.percent, 100);
assert.equal(finalVm.stage, TITLE_STAGES.length - 1);

console.log(
  `PASS records: ${finalVm.unlocked}/${finalVm.total} catalog, bounds, redaction, persistence, 5 stages, real WASM 100%`,
);
