# M4: a dusk observatory for one wave packet

2026-11-01. Direction: flat gouache dusk landscape (warm sky, violet ridges, teal water) behind
a dark plotting band, with one small observer character. Computed curves use the
Okabe–Ito colour-blind-safe pair: orange for the reflected part, sky blue for the transmitted part,
cream for the barrier and reddish purple for the mean energy.

## Before and after

The original terminal renderer draws the density as `#` columns and the barrier as `=` on the
bottom line, with no axes, units or legend. `docs/images/before-terminal.jpg` captures the
actual `--snapshot` output, which is still available, as are the GIF, CSV and SVG outputs.

The browser view draws the density computed by the same C solver (WebAssembly), split at the
barrier, with an x axis in ħ = m = 1 units, a left |ψ|² axis, a right V axis, Re ψ, the
packet's mean energy, and live transmitted / reflected / theory / norm readouts. The painting
does not determine anything: it sits behind a darkened band and the label on the scene says so.

## Generated assets: 5 generated, 2 accepted

Generator: Stable Diffusion 1.5 through stable-diffusion.cpp on the CPU of a local machine
(no API key, no paid service), 24 steps, CFG 7. Original designs; no third-party image, sound
or font files. Every generated image was inspected by eye before deciding.

Negative prompt for all: `text, letters, watermark, logo, signature, words, frame, border,
people, human, blurry, deformed, extra limbs`.

| Candidate | Seed, size | Decision |
|---|---|---|
| bg-a | 11, 768×448 | Rejected: calm layered ridges, but the top and bottom edges show a pale border strip and the palette is flat grey-blue; the curves had less contrast over it. |
| bg-b | 23, 768×448 | **Accepted** as `assets/art/observatory.jpg`: warm dusk sky, violet ridge line, teal water, dark foreground. No text or marks. Shaved 3 px top/bottom, resized to 1024 px wide, JPEG q84 (45,360 B). Drawn as the scene background. |
| hero-a | 5, 448×448 | Rejected: character pushed to the right edge, one arm cut off, holding an unclear object. |
| hero-b | 17, 448×448 | **Accepted** as `assets/art/hopper-sprite.png` ("Hop"): a teal one-eyed observer on a small stand, coherent shapes, no text. Resized to 256×256 PNG (58,187 B). Drawn as the guide portrait and as a round marker on the highest point of the computed density. |
| hero-c | 29, 448×448 | Rejected: friendly blue robot, but the face is malformed (one large eye plus two tiny scribbled eyes). |

Background prompt: `wide gouache painting of a quiet night observatory valley, deep indigo sky,
soft glowing teal and amber ripples of light flowing across a dark calm lake, distant mountains,
empty center sky, calm, painterly texture, muted palette, original design, no logos, no text`.

Character prompt: `cute small round explorer robot character, full body, big round glowing eyes,
single antenna with a tiny light, teal and cream body, small feet, friendly, standing, centered,
plain white background, gouache children's book illustration, original design, no logos, no text`.
The accepted image does not follow the prompt literally (single eye, coloured background); it was
kept because it reads as an "observer", fits the palette and has no defects. It is drawn inside a
circle, so no transparency is needed.

## Evolving title-banner stages (`assets/art/title-stage-0.jpg` – `title-stage-4.jpg`)

Derived locally via Pillow relighting from the accepted gouache observatory painting
`assets/art/observatory.jpg` (no external assets, no API keys, no paid services). All five images
preserve the exact ridge silhouette, lake horizon, and gouache brushwork of `observatory.jpg` while
advancing the sky and water lighting across five cumulative Records milestones:

| Stage | Threshold | File | Visual mood |
|---|---|---|---|
| 0 | 0% | `assets/art/title-stage-0.jpg` | Frostbound midnight: deep navy sky, dark silent ridges, muted slate-teal water. |
| 1 | 18% | `assets/art/title-stage-1.jpg` | Cold indigo dusk: indigo sky with luminous cyan-teal lake shimmer waking below. |
| 2 | 45% | `assets/art/title-stage-2.jpg` | Violet twilight: amethyst ridges, magenta-rose sky, warm peach band emerging. |
| 3 | 75% | `assets/art/title-stage-3.jpg` | Coral ridge dawn: rich coral-amber sky over sunlit violet hills and glowing lake. |
| 4 | 100% | `assets/art/title-stage-4.jpg` | Full golden sunrise: radiant sunlit gold sky flooding the ridge and shimmering water. |

Only the single active stage image for the player's current completion ratio is fetched on startup;
later stages load lazily when unlocked.

## Limits

Hop is decoration. It rests on the tallest density bin, which is not a measured particle
position; the page and README say so. No human first-play evaluation, real mobile-device test
or real-GPU measurement. No publication or submission.

## The Far Side: scene pictures and portraits (#133)

5 key scenes have a picture of their own; the frost and the radio keep the observatory (`observatory.jpg`), and Hop speaks with the accepted `hopper-sprite.png`. All are original designs made for this game with the open model FLUX.2 [klein] 4B
(Apache-2.0) from the prompts below. There is no reference image, no third-party material and no named style or work.
Scenes 1152 × 656, portraits 768 × 768, 4 steps. The outer 3 % was cut off, the scenes were saved as progressive JPEG and the portraits are 256 × 256 crops.

Every scene prompt starts with "Painterly gouache concept art illustration," and ends with "Main subject in the centre of the frame, wide cinematic composition, dark calm lower edge. No text, no letters, no logo, no border." The portrait prompts end with "Head and shoulders portrait, centred, face fills the frame, plain dark teal background, painterly gouache illustration, original character design. No text, no letters, no logo, no border."

| File in `assets/art/` | Shown in | Prompt (the part of its own) | Seed |
| --- | --- | --- | --- |
| `scene-dusk.jpg` | The last week of the line | a small old observatory dome on a snowy mountain ridge at dusk, violet and teal sky, one power line on wooden poles leading down to a valley, a warm lamp in the doorway | 41 |
| `scene-letter.jpg` | The letter | sad quiet interior of a cold observatory at night, an old woman with a grey bun and a thick wool cardigan sits alone at a workbench holding an opened letter, a small copper box instrument beside her, one dim lamp, deep shadows | 52 |
| `scene-fall.jpg` | Ice on the steps | night in a snowstorm, steep stone steps covered with ice below an observatory dome, an ambulance with a red light waiting on the mountain road, long red reflections on the ice, no people | 41 |
| `scene-dark.jpg` | The line goes dead | dark interior of an observatory dome, every lamp is out, snow light through the slit of the dome, a small copper box instrument alone on a bench next to one battery, an empty chair, blue black shadows | 41 |
| `scene-dawn.jpg` | Dawn, both endings | sunrise over a snowy mountain ridge, golden light on a small observatory dome and its solar panels, a road winding down to a small town in the valley, long soft shadows, hopeful | 41 |
| `face-agnes.jpg` | Agnes | an old woman around seventy, grey hair in a bun, lined face, calm dry half smile, patient eyes, thick dark brown wool cardigan over a high collar jumper | 61 |
| `face-corvin.jpg` | Corvin | a polite man around forty with round glasses and a brown jacket, speaking into an old desk microphone | 41 |

Each picture was opened at full size before it was taken: hands, faces, stray letters and broken shapes. Not used: the letter with seed 41 (no letter in her hands to see), an earlier portrait of Agnes with seed 41 (an angry stare that is not hers) and seed 62.

None of them is part of the first load. A scene asks for its picture when it opens, the picture fades in when it has arrived, and the words never wait for it.
With the pictures blocked, the scene reads on the plain panel (`make voices-smoke` reads a run that way too).

## Cards of the records page (#133)

`assets/art/collection.webp` holds one picture per record on a transparent ground: 6 columns by 3 rows of 176 by 132 pixels, in the order of `CATALOG` in `web/records.mjs`, then one closed book.
The figures are cut out of art that is already in this game: the observatory (`scene-dusk.jpg`, `scene-fall.jpg`), Agnes, Corvin (`face-*.jpg`) and the hopper (`hopper-sprite.png`). The other cards are vector drawings made by hand for this sheet. No model run and no third-party picture was added.
A locked card is the same cell painted black by the style sheet, on light ground. The two endings show the closed book until they are open, because their shape would tell the ending.
The sheet loads when the page opens, not at the start. The markup of a locked card names no file, no record and no title.
