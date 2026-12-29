// Persistent Records archive & 5-stage progress-evolving title banner for Quantum Wave Hopper.
// Pure DOM + localStorage layer: never touches C solver state, RNG, bench traces, or session coaches.
import { RECORDS_I18N } from './i18n.mjs';

export const STORAGE_KEY = 'quantum-hopper.records.v1';

/** @typedef {'en' | 'ja'} Lang */
/** @typedef {'story' | 'observatory'} ShelfId */
/**
 * @typedef {object} RecordDef
 * @property {string} id
 * @property {ShelfId} shelf
 * @property {string} icon
 */

/** @type {readonly { id: ShelfId }[]} */
export const SHELVES = [{ id: 'story' }, { id: 'observatory' }];

/** @type {readonly RecordDef[]} */
export const CATALOG = [
  { id: 'night-1', shelf: 'story', icon: 'moon' },
  { id: 'night-2', shelf: 'story', icon: 'quarter' },
  { id: 'night-3', shelf: 'story', icon: 'radio' },
  { id: 'night-4', shelf: 'story', icon: 'frost' },
  { id: 'night-5', shelf: 'story', icon: 'dawn' },
  { id: 'choice-burn', shelf: 'story', icon: 'flame' },
  { id: 'choice-keep', shelf: 'story', icon: 'book' },
  { id: 'ending-whole', shelf: 'story', icon: 'counter' },
  { id: 'ending-cells', shelf: 'story', icon: 'cell' },
  { id: 'clean-nights', shelf: 'story', icon: 'seal' },
  { id: 'obs-half', shelf: 'observatory', icon: 'split' },
  { id: 'obs-standard', shelf: 'observatory', icon: 'wall' },
  { id: 'obs-bisection', shelf: 'observatory', icon: 'target' },
  { id: 'res-peak', shelf: 'observatory', icon: 'peak' },
  { id: 'res-release', shelf: 'observatory', icon: 'decay' },
  { id: 'slits-fringes', shelf: 'observatory', icon: 'stripes' },
  { id: 'slits-watch', shelf: 'observatory', icon: 'eye' },
];

const KNOWN_IDS = new Set(CATALOG.map((item) => item.id));

/** @type {readonly { stage: number, minPct: number, src: string }[]} */
export const TITLE_STAGES = [
  { stage: 0, minPct: 0, src: 'art/title-stage-0.jpg' },
  { stage: 1, minPct: 18, src: 'art/title-stage-1.jpg' },
  { stage: 2, minPct: 45, src: 'art/title-stage-2.jpg' },
  { stage: 3, minPct: 75, src: 'art/title-stage-3.jpg' },
  { stage: 4, minPct: 100, src: 'art/title-stage-4.jpg' },
];

/**
 * Compute integer completion percentage: 0 when empty, 100 only when all known records are unlocked,
 * and clamped to at most 99 whenever any single record remains locked.
 * @param {number} unlockedCount
 * @param {number} totalCount
 */
export function computePercent(unlockedCount, totalCount) {
  if (totalCount <= 0 || unlockedCount <= 0) return 0;
  if (unlockedCount >= totalCount) return 100;
  return Math.min(99, Math.max(1, Math.floor((unlockedCount * 100) / totalCount)));
}

/**
 * Determine the monotonic title stage index (0..4) for a given unlocked count.
 * @param {number} unlockedCount
 * @param {number} totalCount
 */
export function computeTitleStage(unlockedCount, totalCount = CATALOG.length) {
  const pct = computePercent(unlockedCount, totalCount);
  let stage = 0;
  for (const row of TITLE_STAGES) {
    if (pct >= row.minPct) stage = row.stage;
  }
  return stage;
}

/**
 * Parse stored JSON safely, keeping unknown IDs intact for forward compatibility.
 * @param {string | null | undefined} raw
 * @returns {string[]}
 */
export function parseStored(raw) {
  if (!raw || typeof raw !== 'string') return [];
  try {
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object' && Array.isArray(parsed.unlocked)
        ? parsed.unlocked
        : [];
    /** @type {string[]} */
    const out = [];
    const seen = new Set();
    for (const entry of list) {
      if (typeof entry !== 'string' || !entry || seen.has(entry)) continue;
      seen.add(entry);
      out.push(entry);
    }
    return out;
  } catch {
    return [];
  }
}

/**
 * Serialize unlocked IDs into the storage payload.
 * @param {readonly string[]} ids
 */
export function serializeStored(ids) {
  return JSON.stringify({ version: 1, unlocked: [...ids] });
}

/**
 * Pure geometric inline SVG glyph (no emoji, no external fonts).
 * @param {string} kind
 * @param {boolean} locked
 */
export function iconSvg(kind, locked) {
  const stroke = locked ? '#8d99b8' : '#7fd8ff';
  const accent = locked ? '#606c8a' : '#f2c14e';
  if (locked) {
    return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><rect x="3" y="3" width="30" height="30" rx="7" fill="#121830" stroke="#2f3a66" stroke-width="1.5"/><path d="M13 17v-3.5a5 5 0 0 1 10 0V17" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/><rect x="10.5" y="16.5" width="15" height="11" rx="2.5" fill="#1d2648" stroke="${stroke}" stroke-width="1.8"/><circle cx="18" cy="21.5" r="1.6" fill="${accent}"/><path d="M18 23v2.4" stroke="${accent}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  }
  /** @type {Record<string, string>} */
  const shapes = {
    moon: `<path d="M22.5 11a8 8 0 1 0 3 14.5 6.8 6.8 0 1 1-3-14.5Z" fill="${accent}" stroke="${stroke}" stroke-width="1.4"/>`,
    quarter: `<circle cx="18" cy="18" r="8" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M18 10a8 8 0 0 1 8 8h-8Z" fill="${accent}"/>`,
    radio: `<circle cx="18" cy="22" r="3" fill="${accent}"/><path d="M13 17a7 7 0 0 1 10 0M10 13.5a11 11 0 0 1 16 0" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    frost: `<path d="M18 9v18M10.2 13.5l15.6 9M25.8 13.5l-15.6 9" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="18" r="2.5" fill="${accent}"/>`,
    dawn: `<path d="M8 23h20" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/><path d="M12 23a6 6 0 0 1 12 0" fill="${accent}"/><path d="M18 10v3.5M11.5 13l2 2M24.5 13l-2 2" stroke="${accent}" stroke-width="1.8" stroke-linecap="round"/>`,
    flame: `<path d="M18 9c4 4 6.5 7 6.5 11a6.5 6.5 0 1 1-13 0c0-4 2.5-7 6.5-11Z" fill="${accent}" stroke="${stroke}" stroke-width="1.4"/>`,
    book: `<rect x="10" y="10" width="16" height="16" rx="2" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M18 10v16M13 15h3M20 15h3M13 19h3M20 19h3" stroke="${accent}" stroke-width="1.6" stroke-linecap="round"/>`,
    counter: `<rect x="9" y="11" width="18" height="14" rx="3" fill="none" stroke="${stroke}" stroke-width="2"/><circle cx="15" cy="18" r="3" fill="${accent}"/><path d="M21 15h3M21 18h3M21 21h3" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round"/>`,
    cell: `<rect x="10" y="13" width="15" height="10" rx="2" fill="none" stroke="${stroke}" stroke-width="2"/><rect x="25" y="16" width="2.5" height="4" rx="1" fill="${stroke}"/><path d="M14 16v4M18 16v4" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>`,
    seal: `<circle cx="18" cy="18" r="8.5" fill="none" stroke="${accent}" stroke-width="2"/><path d="M14 18.5l2.8 2.8L22.5 15" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    split: `<rect x="16.5" y="10" width="3" height="16" fill="${accent}"/><path d="M8 22c3-8 6-8 8.5 0M19.5 22c2.5-8 5.5-8 8.5 0" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    wall: `<rect x="15.5" y="10" width="5" height="16" rx="1" fill="${accent}"/><path d="M8 23h20" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>`,
    target: `<circle cx="18" cy="18" r="8" fill="none" stroke="${stroke}" stroke-width="1.8"/><circle cx="18" cy="18" r="4" fill="none" stroke="${accent}" stroke-width="1.8"/><circle cx="18" cy="18" r="1.6" fill="${accent}"/>`,
    peak: `<rect x="12" y="11" width="2.5" height="14" fill="${accent}"/><rect x="21.5" y="11" width="2.5" height="14" fill="${accent}"/><path d="M8 23c4-1 5.5-10 10-10s6 9 10 10" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`,
    decay: `<path d="M10 11v15h16" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/><path d="M12 12c2.5 7 6.5 10.5 13 12" fill="none" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>`,
    stripes: `<path d="M11 10v16M15.5 10v16M20.5 10v16M25 10v16" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/><path d="M18 11v14" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>`,
    eye: `<path d="M8.5 18c3-5.2 6.5-7 9.5-7s6.5 1.8 9.5 7c-3 5.2-6.5 7-9.5 7s-6.5-1.8-9.5-7Z" fill="none" stroke="${stroke}" stroke-width="1.8"/><circle cx="18" cy="18" r="3" fill="${accent}"/>`,
  };
  return `<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><rect x="3" y="3" width="30" height="30" rx="7" fill="#172347" stroke="#42589a" stroke-width="1.5"/>${shapes[kind] ?? shapes.seal}</svg>`;
}

/**
 * Pure records store (works in Node tests and browser).
 * @param {Pick<Storage, 'getItem' | 'setItem'> | null} storage
 */
export function createRecordsStore(storage) {
  /** @type {string[]} */
  let storedIds = [];
  if (storage) {
    try {
      storedIds = parseStored(storage.getItem(STORAGE_KEY));
    } catch {
      storedIds = [];
    }
  }
  const unlockedSet = new Set(storedIds);
  /** @type {Set<() => void>} */
  const listeners = new Set();

  function persist() {
    if (!storage) return;
    try {
      storage.setItem(STORAGE_KEY, serializeStored(storedIds));
    } catch {
      // Storage disabled or quota exceeded; stay functional in memory.
    }
  }

  /** @param {string} id */
  function unlock(id) {
    if (!id || unlockedSet.has(id)) return false;
    unlockedSet.add(id);
    storedIds.push(id);
    persist();
    for (const fn of listeners) fn();
    return true;
  }

  /**
   * Evaluate live game snapshots and unlock any earned records.
   * @param {{
   *   story?: boolean,
   *   fs?: { night: number, frost: number, ending: number, failures: number } | null,
   *   obs?: { done: number, mode: number, pRight: number } | null,
   *   res?: { done: number, mode: number, pRight: number, tPacket: number } | null,
   *   slits?: { done: number, mode: number } | null,
   * }} snap
   */
  function sync(snap) {
    let changed = false;
    const { story, fs, obs, res, slits } = snap;
    if (story && fs) {
      if (fs.night >= 1) changed = unlock('night-1') || changed;
      if (fs.night >= 2) changed = unlock('night-2') || changed;
      if (fs.night >= 3) changed = unlock('night-3') || changed;
      if (fs.night >= 4) changed = unlock('night-4') || changed;
      if (fs.night >= 5) {
        changed = unlock('night-5') || changed;
        if (fs.ending === 0) changed = unlock('ending-whole') || changed;
        if (fs.ending === 1) changed = unlock('ending-cells') || changed;
        if (fs.failures === 0) changed = unlock('clean-nights') || changed;
      }
      if (fs.frost === 0) changed = unlock('choice-burn') || changed;
      if (fs.frost === 1) changed = unlock('choice-keep') || changed;
    }
    if (!story && obs && obs.done) {
      if (Math.abs(obs.pRight - 0.5) < 0.02) changed = unlock('obs-half') || changed;
      if (obs.mode === 1) changed = unlock('obs-standard') || changed;
      if (obs.mode === 2) changed = unlock('obs-bisection') || changed;
    }
    if (res?.done) {
      if (res.mode === 0 && res.tPacket > 0 && Math.abs(res.pRight / res.tPacket - 1) < 0.01) {
        changed = unlock('res-peak') || changed;
      }
      if (res.mode === 1) changed = unlock('res-release') || changed;
    }
    if (slits?.done) {
      if (slits.mode === 0) changed = unlock('slits-fringes') || changed;
      if (slits.mode === 3) changed = unlock('slits-watch') || changed;
    }
    return changed;
  }

  /**
   * Build the public, redaction-safe view model for a language.
   * Locked entries NEVER contain their real title or description.
   * @param {Lang} lang
   */
  function viewModel(lang) {
    const dict = RECORDS_I18N[lang] ?? RECORDS_I18N.en;
    const knownUnlocked = CATALOG.filter((item) => unlockedSet.has(item.id)).length;
    const total = CATALOG.length;
    const percent = computePercent(knownUnlocked, total);
    const stage = computeTitleStage(knownUnlocked, total);
    const stageMeta = TITLE_STAGES[stage] ?? TITLE_STAGES[0];
    const shelves = SHELVES.map((shelf) => {
      const items = CATALOG.filter((item) => item.shelf === shelf.id).map((item) => {
        const unlocked = unlockedSet.has(item.id);
        const text = dict.items[item.id];
        return {
          id: item.id,
          icon: item.icon,
          unlocked,
          title: unlocked ? text.title : '???',
          body: unlocked ? text.desc : text.hint,
        };
      });
      return {
        id: shelf.id,
        title: dict.shelves[shelf.id],
        unlocked: items.filter((item) => item.unlocked).length,
        total: items.length,
        items,
      };
    });
    return {
      unlocked: knownUnlocked,
      total,
      percent,
      stage,
      stageCount: TITLE_STAGES.length,
      stageSrc: stageMeta.src,
      stageLabel: dict.stages[stage] ?? '',
      shelves,
    };
  }

  return {
    unlock,
    sync,
    viewModel,
    unlockedIds: () => storedIds.filter((id) => KNOWN_IDS.has(id)),
    rawStoredIds: () => [...storedIds],
    onChange: (/** @type {() => void} */ fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

/**
 * Mount the Records modal and lazy-loaded 5-stage title banner in the browser.
 * @param {{
 *   getLang: () => Lang,
 *   heroEl: HTMLElement,
 *   artEl: HTMLElement,
 *   artNextEl: HTMLElement,
 *   stageNoteEl: HTMLElement,
 *   buttons: HTMLButtonElement[],
 * }} options
 */
export function mountRecords(options) {
  let storage = null;
  try {
    storage = window.localStorage;
  } catch {
    storage = null;
  }
  const store = createRecordsStore(storage);
  let activeStage = -1;
  /** @type {number | null} */
  let previewStageIndex = null;
  let open = false;
  /** @type {HTMLElement | null} */
  let opener = null;

  const overlay = document.createElement('div');
  overlay.id = 'qh-records';
  overlay.className = 'qhrec-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'qhrec-heading');
  overlay.hidden = true;
  document.body.append(overlay);

  /** @param {number} idx @param {boolean} animate */
  function applyStage(idx, animate) {
    const clamped = Math.max(0, Math.min(TITLE_STAGES.length - 1, idx));
    const src = TITLE_STAGES[clamped].src;
    options.heroEl.dataset.stage = String(clamped);
    const dict = RECORDS_I18N[options.getLang()] ?? RECORDS_I18N.en;
    options.stageNoteEl.textContent = dict.stages[clamped] ?? '';
    if (clamped === activeStage) return;
    if (!animate || activeStage < 0) {
      options.artEl.style.backgroundImage = `url("./${src}")`;
      options.artNextEl.classList.remove('fade-in');
      options.artNextEl.style.backgroundImage = '';
      activeStage = clamped;
      return;
    }
    options.artNextEl.style.backgroundImage = `url("./${src}")`;
    options.artNextEl.classList.add('fade-in');
    activeStage = clamped;
    window.setTimeout(() => {
      if (activeStage === clamped) {
        options.artEl.style.backgroundImage = `url("./${src}")`;
        options.artNextEl.classList.remove('fade-in');
      }
    }, 650);
  }

  function renderModal() {
    const lang = options.getLang();
    const dict = RECORDS_I18N[lang] ?? RECORDS_I18N.en;
    const vm = store.viewModel(lang);
    overlay.innerHTML = `
      <div class="qhrec-card">
        <div class="qhrec-head">
          <div class="qhrec-title-wrap">
            <h2 id="qhrec-heading" class="qhrec-heading">${dict.title}</h2>
            <div class="qhrec-meta">
              <strong class="qhrec-pct">${vm.percent}%</strong>
              <span class="qhrec-count">${vm.unlocked} / ${vm.total}</span>
              <span class="qhrec-stage">${vm.stageLabel}</span>
            </div>
          </div>
          <button type="button" class="qhrec-close">${dict.close}</button>
        </div>
        <div class="qhrec-bar" aria-hidden="true"><i style="width:${vm.percent}%"></i></div>
        <div class="qhrec-body">
          ${vm.shelves
            .map(
              (shelf) => `
            <section class="qhrec-shelf">
              <div class="qhrec-shelf-head">
                <h3 class="qhrec-shelf-title">${shelf.title}</h3>
                <span class="qhrec-shelf-count">${shelf.unlocked} / ${shelf.total}</span>
              </div>
              <div class="qhrec-grid">
                ${shelf.items
                  .map(
                    (item) => `
                  <article class="qhrec-item ${item.unlocked ? 'unlocked' : 'locked'}">
                    <div class="qhrec-icon">${iconSvg(item.icon, !item.unlocked)}</div>
                    <div class="qhrec-copy">
                      <h4 class="qhrec-item-title">${item.title}</h4>
                      <p class="qhrec-item-desc">${item.body}</p>
                    </div>
                  </article>`,
                  )
                  .join('')}
              </div>
            </section>`,
            )
            .join('')}
        </div>
      </div>`;
    const closeBtn = overlay.querySelector('.qhrec-close');
    if (closeBtn instanceof HTMLButtonElement) closeBtn.onclick = closeModal;
  }

  function refresh() {
    const lang = options.getLang();
    const vm = store.viewModel(lang);
    const dict = RECORDS_I18N[lang] ?? RECORDS_I18N.en;
    for (const btn of options.buttons) {
      btn.textContent = `${dict.button} (${vm.percent}%)`;
      btn.setAttribute('aria-label', `${dict.button} ${vm.unlocked}/${vm.total}`);
    }
    const targetStage = previewStageIndex ?? vm.stage;
    applyStage(targetStage, previewStageIndex === null && activeStage >= 0);
    if (open) renderModal();
  }

  /** @param {HTMLElement | null} [trigger] */
  function openModal(trigger = null) {
    opener = trigger;
    open = true;
    renderModal();
    overlay.hidden = false;
    const closeBtn = overlay.querySelector('.qhrec-close');
    if (closeBtn instanceof HTMLButtonElement) closeBtn.focus({ preventScroll: true });
  }

  function closeModal() {
    if (!open) return;
    open = false;
    overlay.hidden = true;
    if (opener) opener.focus({ preventScroll: true });
  }

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (open && event.key === 'Escape') {
      event.preventDefault();
      closeModal();
    }
  });
  for (const btn of options.buttons) {
    btn.onclick = () => openModal(btn);
  }
  store.onChange(refresh);
  refresh();

  return {
    sync: store.sync,
    refresh,
    open: () => openModal(null),
    close: closeModal,
    view: () => {
      const vm = store.viewModel(options.getLang());
      return {
        ...vm,
        open,
        previewStage: (/** @type {number | null} */ idx) => {
          previewStageIndex = idx;
          if (idx === null) refresh();
          else applyStage(idx, false);
        },
      };
    },
  };
}
