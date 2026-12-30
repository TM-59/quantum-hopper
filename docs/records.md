# Observatory Records and Evolving Title Banner

Quantum Wave Hopper stores persistent browser completion progress in `localStorage` under the
dedicated key `quantum-hopper.records.v1`. The archive is purely a browser presentation layer:
it never mutates C solver state (`src/`), random draws, bench traces, or session walk-throughs.

## Storage & Redaction

- Key: `quantum-hopper.records.v1` (`{ "version": 1, "unlocked": [...] }`)
- Corrupt or unavailable `localStorage` falls back cleanly to an empty in-memory record set.
- Unknown record IDs are preserved untouched on save and do not inflate completion counts.
- Every card has a picture (`collection.webp`, see `docs/art-direction.md`). A locked card shows the same picture as a solid
  black shape on light ground, with a small padlock, `???` and a
  non-spoiler hint; real titles and descriptions are excluded from the view model and DOM until
  unlocked. The two endings share a closed book as their shape until they are open.

## Shelves (17 Records)

### The Far Side (10 records)

| ID | Title | Unlock condition |
|---|---|---|
| `night-1` | First Night Sealed | Seal night 1 of The Far Side (`fs.night >= 1`). |
| `night-2` | Second Night Sealed | Seal night 2 (`fs.night >= 2`). |
| `night-3` | Third Night Sealed | Seal night 3 (`fs.night >= 3`). |
| `night-4` | Fourth Night Sealed | Seal night 4 (`fs.night >= 4`). |
| `night-5` | Dawn on the Ridge | Seal night 5 (`fs.night >= 5`). |
| `choice-burn` | Warm Stove | Choose to burn the old logbooks (`fs.frost === 0`). |
| `choice-keep` | Shelf of Forty Winters | Choose to keep the old logbooks (`fs.frost === 1`). |
| `ending-whole` | Counter Carried Whole | Reach dawn with the counter intact (`fs.ending === 0`). |
| `ending-cells` | Empty Brass Case | Reach dawn using the counter cells (`fs.ending === 1`). |
| `clean-nights` | Steady Calibration | Complete all five nights with zero failed checks (`fs.failures === 0`). |

### Wave Observatory (7 records)

| ID | Title | Unlock condition |
|---|---|---|
| `obs-half` | Split in Two | Complete a single-barrier run with `|P(x > barrier) - 0.50| < 0.02`. |
| `obs-standard` | Standard Wall | Complete the `V = 0.60` standard preset (`mode === 1`). |
| `obs-bisection` | Bisected Height | Complete the exact 50% bisection preset (`mode === 2`). |
| `res-peak` | Open Corridor | Complete a two-barrier packet run within 1% of packet theory. |
| `res-release` | Well Decay | Complete a two-barrier well-release run (`mode === 1`). |
| `slits-fringes` | Bright Stripes | Complete a two-slit run with both slits open (`mode === 0`). |
| `slits-watch` | Watched Path | Complete a two-slit run with phase scrambling enabled (`mode === 3`). |

## Evolving Title Banner Stages

The title banner (`#title-hero`) lazily loads only the single active image for the player's
current completion percentage. Progression is conveyed implicitly through the banner artwork alone;
no stage number or stage name text is rendered on screen, in `aria-label`, or in `title`.

| Stage | Threshold | Image | Mood |
|---|---|---|---|
| 0 | 0% | `art/title-stage-0.jpg` | Frostbound Midnight |
| 1 | 18% | `art/title-stage-1.jpg` | Cold Indigo Dusk |
| 2 | 45% | `art/title-stage-2.jpg` | Violet Twilight |
| 3 | 75% | `art/title-stage-3.jpg` | Coral Ridge Dawn |
| 4 | 100% | `art/title-stage-4.jpg` | Golden Sunrise |

## Verification

```sh
make web
node scripts/records-test.mjs
npm run lint
npm run typecheck
```
