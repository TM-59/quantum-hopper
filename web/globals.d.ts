// The read-only hooks web/app.mjs puts on window once the solver has loaded; scripts/smoke.cjs reads them
// in the page (it waits for qwView before it reads anything else).
import type { Gate, QwView } from './app.mjs';
import type { mountRecords } from './records.mjs';
import type { startResonance } from './resonance.mjs';
import type { startSlits } from './slits.mjs';

declare global {
  type HelpLang = 'ja' | 'en';
  /** What web/help.js asks of the game; its header explains each entry. */
  interface HelpOptions {
    text: Record<HelpLang, object>;
    icons: string[];
    lang: () => string;
    setLang: (lang: HelpLang) => void;
    button: () => Element | null;
    pause: (on: boolean) => void;
    place: () => unknown;
    clock: () => number;
    play: () => void;
    extra?: { text: Record<HelpLang, string>; run: () => void }[];
  }
  interface Window {
    /** The shared how-to-play page (web/help.js). */
    readonly TmHelp: { mount(options: HelpOptions): { open(): void; close(): void } };
    qwView: QwView;
    rsView: ReturnType<typeof startResonance>;
    slView: ReturnType<typeof startSlits>;
    __tmGate: Gate;
    /** The Records archive & evolving title view (web/records.mjs). */
    readonly recordsView?: ReturnType<ReturnType<typeof mountRecords>['view']>;
    /** The music player (web/bgm.mjs) for scripts/bgm-smoke.cjs. */
    readonly musicView?: BgmView;
  }
  /** What the music player asks for and what it plays (web/bgm.mjs). */
  interface BgmView {
    cue: { track: string; gain: number };
    want: string | null;
    playing: string;
    gain: number;
    muted: boolean;
    unlocked: boolean;
    running: boolean;
    fetched: string[];
    loaded: string[];
    failed: string[];
    /** Output RMS in dBFS. */
    level: number;
  }
}
