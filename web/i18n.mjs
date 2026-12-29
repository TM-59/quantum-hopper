// The observatory's words in English and Japanese (#67). The story keeps its own lines in story.mjs; this
// dictionary covers the observatory around it. A key with no Japanese entry falls back to English, and the
// element is marked lang="en" so a Japanese page never announces English text as Japanese.

/** @typedef {'en' | 'ja'} Lang */

/** @type {Record<Lang, Record<string, string>>} */
export const OBS = {
  en: {
    eyebrow: 'A TUNNELLING OBSERVATORY',
    about: 'How it works',
    mute: 'Mute music',
    play: 'Play music',
    barrier: '01 / THE BARRIER',
    two: '02 / TWO BARRIERS',
    slits: '03 / TWO SLITS',
    notes: 'FIELD NOTES',
    howto: 'How to play',
    records: 'Records',
    'howto-title': 'Step-by-step cards',
    'howto-close': 'Close',
    'howto-lead':
      'Each walk-through again, step by step. Practise again shows its card once more; it never runs, dials or seals anything, and nothing is saved.',
    'howto-read': 'read in this tab',
    'howto-unread': 'not read yet',
    'howto-practise': 'Practise again',
    'lesson-observe': '01 · The barrier',
    'lesson-story': 'The Far Side · one night',
    'lesson-resonance': '02 · Two barriers',
    'lesson-slits': '03 · Two slits',
    h1a: 'Send a wave.',
    h1b: 'Let half of it through.',
    hop: 'keeps the observatory. A wave packet cannot be split by hand — only by the barrier you build. Tune its place and height, then launch.',
    backdrop: 'Painted backdrop and Hop are decoration · curves are the computed density',
    goal: 'Half through — within ±2 %',
    'reach-half': 'HALF THROUGH',
    'reach-half-sub': '{p} % passed the barrier · within ±2 % of half',
    'rs-reach': '{p} % THROUGH',
    'rs-reach-sub': 'as the packet theory says ({t} %) · within 1 %',
    'sl-reach': 'FRINGES',
    'sl-reach-sub': 'the far screen is complete · spacing {s} · visibility {v} %',
    'key-reflected': 'reflected |ψ|² (x < barrier)',
    'key-transmitted': 'transmitted |ψ|² (x > barrier)',
    'key-barrier': 'barrier V (right axis)',
    'key-energy': 'mean energy ⟨E⟩',
    'tm-tr': 'TRANSMITTED',
    'tm-re': 'REFLECTED',
    'tm-th': 'THEORY T',
    'tm-norm': 'NORM ∫|ψ|²',
    'your-barrier': 'YOUR BARRIER',
    place: 'Place it.',
    raise: 'Raise it.',
    height: 'Barrier height V',
    'packet-e': 'packet ⟨E⟩ ≈ 0.50',
    position: 'Barrier position x',
    'control-note':
      'Width is fixed at 2. Units: ħ = m = 1. Moving the barrier after the packet has passed changes nothing that already happened.',
    'k-launch': 'launch',
    'k-pause': 'pause',
    watch: 'OR WATCH AN EXPERIMENT',
    standard: 'Standard barrier V = 0.6',
    half: 'Exactly half (theory)',
    'theory-t': 'theory T',
    'fn1-h': 'Below the top, still through.',
    fn1: "The packet's mean energy (0.50) is below a barrier of 0.6, yet about a third of it comes out on the far side. Raise the barrier and the transmitted share falls quickly; lower it and most of the packet passes.",
    'fn2-h': 'The same solver as the terminal game',
    fn2: 'Crank–Nicolson on 3,900 points (Δx = 0.1, Δt = 0.05), solved in C and compiled to WebAssembly. JavaScript only draws and reads inputs. The painting and Hop are illustrations: Hop rests on the highest point of the density, which is not a measured particle position.',
    'foot-solver': '/ C11 Schrödinger solver',
    foot: 'Probability is conserved. Patience is optional.',
    'mode-0': 'MANUAL BARRIER',
    'mode-1': 'STANDARD BARRIER',
    'mode-2': 'EXACTLY HALF',
    'note-0':
      'Your barrier, your packet. Launch it and read the split on the right of the barrier.',
    'note-1':
      "Height 0.6 sits above the packet's mean energy of about 0.50. Classically nothing passes; the computed share is about 35 %. Controls are locked during the experiment.",
    'note-2':
      'The height is found by bisection on the exact barrier formula so that theory gives 50 %. The solver is not told the answer. Controls are locked during the experiment.',
    'st-half': 'Split complete · {p} % through — that is half',
    'st-done': 'Split complete · {p} % through',
    'st-paused': 'Paused',
    'st-ready': 'Ready to launch',
    'st-way': 'The packet is on its way',
    'st-meet': 'Meeting the barrier',
    launch: 'Launch the packet',
    pause: 'Pause',
    resume: 'Resume',
    chart: 'How much has tunnelled',
    'plot-note':
      "Time in units of ħ/E · the dashed line is the exact barrier formula averaged over the packet's momenta",
    'ax-x': 'position x (ħ = m = 1)',
    'ax-t': 'time t [ħ/E units]',
    'ax-p': 'P [%]',
    'rs-h': 'Two walls can be',
    'rs-h-em': 'clearer than one.',
    'rs-intro':
      'Two barriers of height V = 1 and width 1, four apart. At a few energies the wave runs back and forth between them in step and the pair lets the whole wave through; between those energies the pair is darker than either wall alone. Choose an energy and send a packet, or put a wave between the walls and time its escape.',
    'rs-k-before': 'before the pair (x < 0)',
    'rs-k-well': 'between the barriers (1 ≤ x < 5)',
    'rs-k-beyond': 'beyond the pair (x ≥ 6)',
    'rs-k-barriers': 'barriers V = 1',
    'rs-k-energy': 'packet energy E',
    'rs-k-levels': 'resonance energies E₁, E₂',
    'rs-t-tr': 'THROUGH',
    'rs-t-well': 'BETWEEN THE WALLS',
    'rs-t-th': 'THEORY, THIS PACKET',
    'rs-t-plane': 'PLANE WAVE T(E)',
    'rs-your': 'YOUR ENERGY',
    'rs-find': 'Find the',
    'rs-door': 'open door.',
    'rs-energy': 'Packet energy E',
    'rs-top': 'barrier top V = 1',
    'rs-send': 'Send a packet at E',
    'rs-dims': 'width 1 · gap 4 · σ = 20',
    'rs-tune': 'OR TUNE TO A RESONANCE',
    'rs-release': 'Release a wave from the well',
    'rs-curve-h': 'Transmission against energy',
    'rs-c-plane': 'plane wave T(E)',
    'rs-c-packet': 'this packet (σ = 20)',
    'rs-c-runs': 'your runs',
    'rs-curve-note':
      'Transfer matrices in C · energy in units of ħ = m = 1 · Γ is the full width at half maximum, τ = ħ/Γ the lifetime',
    'rs-time-h': 'Where the probability is, over time',
    'rs-tk-well': 'between the walls',
    'rs-tk-beyond': 'beyond the pair',
    'rs-tk-theory': 'theory',
    'rs-time-note': 'Logarithmic scale: a straight falling line is an exponential decay',
    'rs-mode-0': 'PACKET AT ONE ENERGY',
    'rs-mode-1': 'RELEASED FROM THE WELL',
    'rs-res': 'Resonance {n}: E{s} = {e}',
    'rs-note-0':
      'The packet (σ = 20) holds a spread of energies; only the part inside the resonance line passes, so even on resonance about half gets through.',
    'rs-note-1':
      'The lowest standing wave of the gap leaks out through both walls. Its tail decays as exp(−Γ₁t) with Γ₁ = {g}: the lifetime ħ/Γ₁ is {tau}, the width of the first resonance line.',
    'rs-hold': 'Hold the run',
    'rs-continue': 'Continue the run',
    'rs-ax-x': 'position x',
    'rs-ax-top': '|ψ|², top {v}',
    'rs-ax-zoom-top': '|ψ|² top {v}',
    'rs-ax-zoom': 'close-up x',
    'rs-ax-t': 'T [%]',
    'rs-ax-e': 'energy E',
    'rs-ax-p': 'P [%], log scale',
    'rs-ax-time': 'time t',
    'sl-h': 'One wave, two openings,',
    'sl-h-em': 'stripes.',
    'sl-intro':
      'The same Schrödinger equation in two dimensions. A packet of wavelength λ meets a wall with two slits of width a, d apart. Each slit sends out its own wave; where the two arrive in step the screen is bright, where they arrive half a wavelength apart it is dark. Close one slit, or watch which slit the wave took, and the stripes go.',
    'sl-k-phase': '|ψ|² bright · colour = phase of ψ',
    'sl-k-wall': 'wall V = 60, 0.8 thick',
    'sl-k-screen': 'screen, measured from the wave',
    'sl-k-fraunhofer': 'Fraunhofer, slits lit by the packet',
    'sl-k-textbook': 'textbook cos² · sinc² (even light)',
    'sl-k-particle': 'particles, one at a time',
    'sl-t-spacing': 'FRINGE SPACING',
    'sl-theory': 'theory',
    'sl-t-vis': 'VISIBILITY',
    'sl-theory2': 'theory',
    'sl-t-through': 'THROUGH THE SLITS',
    'sl-t-particles': 'PARTICLES',
    'sl-on-screen': 'on the screen',
    'sl-your': 'YOUR SLITS',
    'sl-set': 'Set the gap.',
    'sl-count-h': 'Count the stripes.',
    'sl-lambda': 'Wavelength λ',
    'sl-sep': 'Slit separation d',
    'sl-centre': 'centre to centre',
    'sl-width': 'Slit width a',
    'sl-between': 'at least 1 of wall between',
    'sl-scramble': 'Random phase on slit B, ±Φ',
    'sl-coherence': 'coherence sin Φ / Φ',
    'sl-send': 'Send the wave',
    'sl-grid': '256 × 256 grid · Δx 0.2',
    'sl-occ': 'OPEN, CLOSE OR WATCH',
    'sl-both': 'Both slits open',
    'sl-close-b': 'Close slit B',
    'sl-close-a': 'Close slit A',
    'sl-watch': 'Watch which slit',
    'sl-fire': 'Fire particles again',
    'sl-p-h': 'Particles, one at a time',
    'sl-p-dot': 'one detected particle',
    'sl-p-line': 'the measured intensity, scaled to the count',
    'sl-p-note':
      "Each landing point is drawn from the measured intensity by Born's rule with a counter-based draw in C (seed, particle number); the spread across the strip is decoration",
    'sl-mode-0': 'BOTH SLITS OPEN',
    'sl-mode-1': 'SLIT B CLOSED',
    'sl-mode-2': 'SLIT A CLOSED',
    'sl-mode-3': 'WATCHING WHICH SLIT',
    'sl-note-3':
      'Each run through slit B gets a random phase from [−Φ, Φ]. The cross term is multiplied by sin Φ / Φ = {c}: at Φ = π it is gone and the screen is the sum of the two one-slit patterns.',
    'sl-note-0':
      'Bright fringes every L tan(asin(λ/d)) = {s} on the screen (λL/d = {f}); the one-slit envelope has its first zero at sin θ = λ/a.',
    'sl-note-1':
      'One slit open: a single broad envelope and no fringes. The light below the slit leans the wave toward the dim side, which Fraunhofer leaves out.',
    'sl-hold': 'Hold the run',
    'sl-continue': 'Continue the run',
    'sl-ax-wave': '|ψ|², colour = phase of ψ',
    'sl-ax-screen': 'screen at L = {l}',
    'sl-ax-int': 'intensity →',
    'sl-ax-count': '{n} particles',
    'sl-ax-y': 'screen position y',
  },
  ja: {
    eyebrow: 'トンネル効果の観測所',
    about: 'しくみ',
    mute: '音楽を消す',
    play: '音楽を流す',
    barrier: '01 / 障壁',
    two: '02 / 二重障壁',
    slits: '03 / 二重スリット',
    notes: '観測メモ',
    howto: '遊び方',
    records: '記録',
    'howto-title': '手順の札',
    'howto-close': '閉じる',
    'howto-lead':
      '導入をもう一度、段ごとに読めます。「もう一度練習」は札をもう一度出すだけで、送る・ダイヤル・封は何もせず、何も保存しません。',
    'howto-read': 'このタブで読んだ',
    'howto-unread': 'まだ読んでいない',
    'howto-practise': 'もう一度練習',
    'lesson-observe': '01 · 障壁',
    'lesson-story': '向こう側 · 一夜',
    'lesson-resonance': '02 · 二重障壁',
    'lesson-slits': '03 · 二重スリット',
    h1a: '波を送る。',
    h1b: '半分だけ通そう。',
    hop: 'は観測所の番人。波束は手では分けられず、あなたが作る障壁だけが分ける。置き場所と高さを決めて、送り出そう。',
    backdrop: '描いた背景と Hop は飾り · 曲線は計算した密度',
    goal: '半分が通った — ±2 % 以内',
    'reach-half': 'ちょうど半分',
    'reach-half-sub': '{p} % が障壁を通過 · 半分の ±2 % 以内',
    'rs-reach': '{p} % が通過',
    'rs-reach-sub': '波束の理論({t} %)のとおり · 1 % 以内',
    'sl-reach': '縞が出た',
    'sl-reach-sub': '遠くの幕ができあがった · 間隔 {s} · 見え方 {v} %',
    'key-reflected': '反射した |ψ|²(x < 障壁)',
    'key-transmitted': '通り抜けた |ψ|²(x > 障壁)',
    'key-barrier': '障壁 V(右の目盛り)',
    'key-energy': '平均エネルギー ⟨E⟩',
    'tm-tr': '通過(実測)',
    'tm-re': '反射(実測)',
    'tm-th': '理論 T',
    'tm-norm': '全確率 ∫|ψ|²',
    'your-barrier': 'あなたの障壁',
    place: '置いて、',
    raise: '高くする。',
    height: '障壁の高さ V',
    'packet-e': '波束の ⟨E⟩ ≈ 0.50',
    position: '障壁の位置 x',
    'control-note':
      '幅は 2 で固定。単位は ħ = m = 1。波束が通り過ぎた後に障壁を動かしても、もう起きたことは変わらない。',
    'k-launch': '送る',
    'k-pause': '止める',
    watch: 'または実験を見る',
    standard: '標準の障壁 V = 0.6',
    half: 'ちょうど半分(理論)',
    'theory-t': '理論 T',
    'fn1-h': '山より低くても、通り抜ける。',
    fn1: '波束の平均エネルギー(0.50)は高さ 0.6 の障壁より低いのに、約 3 分の 1 が向こう側に出る。障壁を高くすると通る割合はすぐ下がり、低くすると波束の大半が通る。',
    'fn2-h': '端末版と同じソルバ',
    fn2: '3,900 点(Δx = 0.1、Δt = 0.05)の Crank–Nicolson を C で解き、WebAssembly にした。JavaScript は描画と入力だけ。絵と Hop は飾りで、Hop は密度の一番高い所に乗るだけ。粒子を測った位置ではない。',
    'foot-solver': '/ C11 のシュレーディンガー方程式ソルバ',
    foot: '確率は保存される。待つかどうかは自由。',
    'mode-0': '手動の障壁',
    'mode-1': '標準の障壁',
    'mode-2': 'ちょうど半分',
    'note-0': 'あなたの障壁、あなたの波束。送り出して、障壁の右側に分かれた量を読もう。',
    'note-1':
      '高さ 0.6 は波束の平均エネルギー約 0.50 より上。古典的には何も通らないが、計算では約 35 % が通る。実験の間は操作できない。',
    'note-2':
      '障壁の厳密な式に二分法を当て、理論が 50 % になる高さを決める。ソルバには答えを教えない。実験の間は操作できない。',
    'st-half': '分かれ終わった · {p} % が通過 — ちょうど半分',
    'st-done': '分かれ終わった · {p} % が通過',
    'st-paused': '一時停止',
    'st-ready': '送り出す準備ができた',
    'st-way': '波束が進んでいる',
    'st-meet': '障壁に当たっている',
    launch: '波束を送る',
    pause: '止める',
    resume: '再開',
    chart: 'どれだけ通り抜けたか',
    'plot-note': '時間は ħ/E の単位 · 点線は障壁の厳密な式を波束の運動量で平均した値',
    'ax-x': '位置 x(ħ = m = 1)',
    'ax-t': '時間 t [ħ/E 単位]',
    'ax-p': 'P [%]',
    'rs-h': '2 枚の壁が',
    'rs-h-em': '1 枚より透けることがある。',
    'rs-intro':
      '高さ V = 1・幅 1 の障壁 2 枚を 4 離して置く。いくつかのエネルギーでは波が壁の間を拍子をそろえて往復し、2 枚で波の全部を通す。そのあいだのエネルギーでは、2 枚はどちらか 1 枚よりも暗い。エネルギーを選んで波束を送るか、壁の間に波を置いて抜け出す時間を測ろう。',
    'rs-k-before': '2 枚の手前(x < 0)',
    'rs-k-well': '壁の間(1 ≤ x < 5)',
    'rs-k-beyond': '2 枚の向こう(x ≥ 6)',
    'rs-k-barriers': '障壁 V = 1',
    'rs-k-energy': '波束のエネルギー E',
    'rs-k-levels': '共鳴のエネルギー E₁・E₂',
    'rs-t-tr': '通過(実測)',
    'rs-t-well': '壁の間(実測)',
    'rs-t-th': 'この波束の理論',
    'rs-t-plane': '平面波の T(E)',
    'rs-your': 'あなたのエネルギー',
    'rs-find': '開いている',
    'rs-door': '扉を探す。',
    'rs-energy': '波束のエネルギー E',
    'rs-top': '障壁の上端 V = 1',
    'rs-send': 'E で波束を送る',
    'rs-dims': '幅 1 · 間 4 · σ = 20',
    'rs-tune': 'または共鳴に合わせる',
    'rs-release': '壁の間から波を放つ',
    'rs-curve-h': 'エネルギーと透過',
    'rs-c-plane': '平面波の T(E)',
    'rs-c-packet': 'この波束(σ = 20)',
    'rs-c-runs': 'あなたの走り',
    'rs-curve-note': 'C の転送行列 · エネルギーは ħ = m = 1 の単位 · Γ は半値全幅、τ = ħ/Γ は寿命',
    'rs-time-h': '確率がどこにあるか(時間ごと)',
    'rs-tk-well': '壁の間',
    'rs-tk-beyond': '2 枚の向こう',
    'rs-tk-theory': '理論',
    'rs-time-note': '対数の目盛り: まっすぐ下がる線は指数の減衰',
    'rs-mode-0': '1 つのエネルギーの波束',
    'rs-mode-1': '壁の間から放った波',
    'rs-res': '共鳴 {n}: E{s} = {e}',
    'rs-note-0':
      '波束(σ = 20)はエネルギーに幅を持つ。共鳴の線の内側の分だけが通るので、共鳴でも通るのは約半分。',
    'rs-note-1':
      '壁の間の一番低い定在波が、両方の壁から漏れ出す。尾は exp(−Γ₁t) で減り、Γ₁ = {g}。寿命 ħ/Γ₁ は {tau} で、1 番目の共鳴の線の幅に当たる。',
    'rs-hold': '止める',
    'rs-continue': '続ける',
    'rs-ax-x': '位置 x',
    'rs-ax-top': '|ψ|²、上端 {v}',
    'rs-ax-zoom-top': '|ψ|² 上端 {v}',
    'rs-ax-zoom': '拡大した x',
    'rs-ax-t': 'T [%]',
    'rs-ax-e': 'エネルギー E',
    'rs-ax-p': 'P [%](対数)',
    'rs-ax-time': '時間 t',
    'sl-h': '1 つの波、2 つの穴、',
    'sl-h-em': 'そして縞。',
    'sl-intro':
      '同じシュレーディンガー方程式を 2 次元で解く。波長 λ の波束が、幅 a のスリット 2 つを d 離して開けた壁に当たる。それぞれのスリットから波が出て、そろって届く所は画面が明るく、半波長ずれて届く所は暗い。片方を閉じるか、どちらを通ったかを見張ると、縞は消える。',
    'sl-k-phase': '|ψ|² が明るさ · 色 = ψ の位相',
    'sl-k-wall': '壁 V = 60、厚さ 0.8',
    'sl-k-screen': '画面(波から計算)',
    'sl-k-fraunhofer': 'Fraunhofer(波束が照らすスリット)',
    'sl-k-textbook': '教科書の cos² · sinc²(一様な光)',
    'sl-k-particle': '粒子(1 個ずつ)',
    'sl-t-spacing': '縞の間隔',
    'sl-theory': '理論',
    'sl-t-vis': '縞の濃さ',
    'sl-theory2': '理論',
    'sl-t-through': 'スリットを通った割合',
    'sl-t-particles': '粒子',
    'sl-on-screen': '個が画面に',
    'sl-your': 'あなたのスリット',
    'sl-set': '間隔を決めて、',
    'sl-count-h': '縞を数える。',
    'sl-lambda': '波長 λ',
    'sl-sep': 'スリットの間隔 d',
    'sl-centre': '中心から中心',
    'sl-width': 'スリットの幅 a',
    'sl-between': '間の壁は 1 以上',
    'sl-scramble': 'スリット B に乱れた位相 ±Φ',
    'sl-coherence': '可干渉度 sin Φ / Φ',
    'sl-send': '波を送る',
    'sl-grid': '256 × 256 の格子 · Δx 0.2',
    'sl-occ': '開ける・閉じる・見張る',
    'sl-both': '両方のスリットを開ける',
    'sl-close-b': 'スリット B を閉じる',
    'sl-close-a': 'スリット A を閉じる',
    'sl-watch': 'どちらを通ったか見張る',
    'sl-fire': '粒子をもう一度撃つ',
    'sl-p-h': '粒子、1 個ずつ',
    'sl-p-dot': '検出した粒子 1 個',
    'sl-p-line': '測った明るさ(数に合わせて拡大)',
    'sl-p-note':
      '着地点は、測った明るさから Born の規則で C の計数器(seed・粒子番号)が引く。帯の横の散らばりは飾り',
    'sl-mode-0': '両方のスリットが開いている',
    'sl-mode-1': 'スリット B を閉じた',
    'sl-mode-2': 'スリット A を閉じた',
    'sl-mode-3': 'どちらを通ったか見張っている',
    'sl-note-3':
      'スリット B を通る走りごとに [−Φ, Φ] の乱れた位相が付く。交差の項は sin Φ / Φ = {c} 倍になり、Φ = π で消えて、画面は片方ずつの模様の和になる。',
    'sl-note-0':
      '明るい縞は画面の上で L tan(asin(λ/d)) = {s} ごと(λL/d = {f})。1 つのスリットの包絡線は sin θ = λ/a で最初に 0 になる。',
    'sl-note-1':
      'スリット 1 つ: 広い包絡線が 1 つで縞は無い。スリットの下の光が波を暗い側へ傾けるが、Fraunhofer はそれを入れていない。',
    'sl-hold': '止める',
    'sl-continue': '続ける',
    'sl-ax-wave': '|ψ|²、色 = ψ の位相',
    'sl-ax-screen': 'L = {l} の画面',
    'sl-ax-int': '明るさ →',
    'sl-ax-count': '粒子 {n} 個',
    'sl-ax-y': '画面の位置 y',
  },
};

/** @type {Lang} */
let current = 'en';
/** @type {((lang: Lang) => void)[]} */
const listeners = [];

export const getLang = () => current;

/**
 * The word for `key` in the current language, or the English word when it has no translation yet.
 * @param {string} key
 */
export function obs(key) {
  return OBS[current][key] ?? OBS.en[key] ?? key;
}

/**
 * The word for `key` with each {name} replaced by its value (numbers the C adapter computed).
 * @param {string} key
 * @param {Record<string, string>} values
 */
export function obsWith(key, values) {
  return obs(key).replace(/\{(\w+)\}/g, (whole, name) => values[name] ?? whole);
}

/**
 * Whether `key` has its own word in the current language (false: the English fallback is shown).
 * @param {string} key
 */
export const translated = (key) => key in OBS[current];

/**
 * Runs `listener` after every language switch (the two-barrier and two-slit panels redraw their own words).
 * @param {(lang: Lang) => void} listener
 */
export function onLang(listener) {
  listeners.push(listener);
}

/**
 * Words every [data-i18n] element; [data-i18n-aria] sets aria-label and title. Sections that wait for their
 * own child Issue carry [data-i18n-fallback] and are marked lang="en" while the page is Japanese.
 * @param {ParentNode} root
 */
function paint(root) {
  for (const el of root.querySelectorAll('[data-i18n]')) {
    if (!(el instanceof HTMLElement)) continue;
    const key = el.dataset.i18n ?? '';
    el.textContent = obs(key);
    fallback(el, !translated(key));
  }
  for (const el of root.querySelectorAll('[data-i18n-aria]')) {
    if (!(el instanceof HTMLElement)) continue;
    const key = el.dataset.i18nAria ?? '';
    el.setAttribute('aria-label', obs(key));
    el.title = obs(key);
  }
  for (const el of root.querySelectorAll('[data-i18n-fallback]'))
    if (el instanceof HTMLElement) fallback(el, true);
}

/**
 * Marks `el` lang="en" while the page is Japanese and `english` says its words are still the English fallback.
 * @param {HTMLElement} el
 * @param {boolean} english
 */
export function fallback(el, english) {
  if (current === 'en' || !english) el.removeAttribute('lang');
  else el.lang = 'en';
}

/**
 * Switches the observatory to `lang`: html lang, the dictionary words, the fallback marks, then the listeners.
 * Nothing is stored: a reload starts from the ?lang= of the address.
 * @param {Lang} lang
 */
export function setLang(lang) {
  current = lang;
  document.documentElement.lang = lang;
  paint(document);
  for (const listener of listeners) listener(lang);
}

/**
 * @typedef {object} RecordCopy
 * @property {string} title
 * @property {string} desc
 * @property {string} hint
 */
/**
 * @typedef {object} RecordsLocale
 * @property {string} button
 * @property {string} title
 * @property {string} close
 * @property {Record<'story' | 'observatory', string>} shelves
 * @property {string[]} stages
 * @property {Record<string, RecordCopy>} items
 */
/** @type {Record<Lang, RecordsLocale>} */
export const RECORDS_I18N = {
  en: {
    button: 'Records',
    title: 'Observatory Records',
    close: 'Close',
    shelves: {
      story: 'The Far Side',
      observatory: 'Wave Observatory',
    },
    stages: [
      'Stage 1/5 · Frostbound Midnight',
      'Stage 2/5 · Cold Indigo Dusk',
      'Stage 3/5 · Violet Twilight',
      'Stage 4/5 · Coral Ridge Dawn',
      'Stage 5/5 · Golden Sunrise',
    ],
    items: {
      'night-1': {
        title: 'First Night Sealed',
        desc: 'Completed the first calibration (half through) with Agnes reading the counter.',
        hint: 'Seal the first calibration on the ridge.',
      },
      'night-2': {
        title: 'Second Night Sealed',
        desc: 'Completed the quarter-share calibration through the winter frost.',
        hint: "Seal the second night's setting.",
      },
      'night-3': {
        title: 'Third Night Sealed',
        desc: 'Completed the seven-in-ten calibration after the institute radio call.',
        hint: "Seal the third night's setting after the radio call.",
      },
      'night-4': {
        title: 'Fourth Night Sealed',
        desc: 'Completed the one-in-eight calibration before the ice on the steps.',
        hint: "Seal the fourth night's setting before the ice.",
      },
      'night-5': {
        title: 'Dawn on the Ridge',
        desc: 'Sealed the fifth setting alone after the power line went dead.',
        hint: 'Finish the fifth calibration alone.',
      },
      'choice-burn': {
        title: 'Warm Stove',
        desc: 'Fed forty winters of logbooks to the stove to keep the copper warm.',
        hint: "Warm the chilled copper during the second morning's decision.",
      },
      'choice-keep': {
        title: 'Shelf of Forty Winters',
        desc: 'Kept the old volumes on the shelf to read prior years beside the dial.',
        hint: "Leave the old volumes untouched during the second morning's decision.",
      },
      'ending-whole': {
        title: 'Counter Carried Whole',
        desc: 'Brought Agnes her copper counter intact in the morning light.',
        hint: 'Reach sunrise with the instrument intact.',
      },
      'ending-cells': {
        title: 'Empty Brass Case',
        desc: 'Used the counter cells to finish the night and tapped the empty case twice.',
        hint: "Reach sunrise after borrowing the instrument's power.",
      },
      'clean-nights': {
        title: 'Steady Calibration',
        desc: 'Finished all five calibrations with zero rejected checks.',
        hint: 'Complete all five nights with zero rejected checks.',
      },
      'obs-half': {
        title: 'Split in Two',
        desc: 'Tuned a barrier so half of the wave packet crossed within ±2%.',
        hint: 'Send a manual packet so roughly 50% crosses the wall.',
      },
      'obs-standard': {
        title: 'Standard Wall',
        desc: 'Completed the V = 0.60 preset where roughly a third of the packet tunnels.',
        hint: 'Watch the preset V = 0.6 demonstration finish.',
      },
      'obs-bisection': {
        title: 'Bisected Height',
        desc: 'Completed the exact theoretical 50% transmission demonstration.',
        hint: 'Watch the theoretical 50% demonstration finish.',
      },
      'res-peak': {
        title: 'Open Corridor',
        desc: 'Matched the two-barrier packet transmission theory within 1%.',
        hint: 'In section 02, complete a packet run matching the packet curve.',
      },
      'res-release': {
        title: 'Well Decay',
        desc: 'Timed a trapped standing wave leaking exponentially through both walls.',
        hint: 'In section 02, release a standing wave trapped between both walls.',
      },
      'slits-fringes': {
        title: 'Bright Stripes',
        desc: 'Completed a two-slit wave run and formed the interference pattern on the screen.',
        hint: 'In section 03, complete a two-opening run until the far screen forms.',
      },
      'slits-watch': {
        title: 'Watched Path',
        desc: 'Completed a watched-slit run where phase scrambling erased the fringes.',
        hint: 'In section 03, complete a run with phase scrambling enabled.',
      },
    },
  },
  ja: {
    button: '記録',
    title: '観測所の記録',
    close: '閉じる',
    shelves: {
      story: '物語「向こう側」',
      observatory: '波の観測所',
    },
    stages: [
      '段階 1/5 · 霜の真夜中',
      '段階 2/5 · 藍の薄明',
      '段階 3/5 · 菫の黄昏',
      '段階 4/5 · 珊瑚の夜明け',
      '段階 5/5 · 金色の朝日',
    ],
    items: {
      'night-1': {
        title: '第一夜を封じた',
        desc: 'アグネスの二度読みのもと、最初の半分の較正を終えた。',
        hint: '尾根で最初の較正に封をする。',
      },
      'night-2': {
        title: '第二夜を封じた',
        desc: '冬の霜のなか、四分の一を通す設定を封じた。',
        hint: '二晩目の設定に封をする。',
      },
      'night-3': {
        title: '第三夜を封じた',
        desc: '研究所からの無線のあと、十のうち七を通す設定を封じた。',
        hint: '無線のあと、三晩目の設定に封をする。',
      },
      'night-4': {
        title: '第四夜を封じた',
        desc: '凍った階段の夜の前、八つに一つの設定を封じた。',
        hint: '氷の夜の前、四晩目の設定に封をする。',
      },
      'night-5': {
        title: '尾根の夜明け',
        desc: '送電線が切れたあと、五晩目の設定をひとりで封じた。',
        hint: '五晩目の較正をひとりで終える。',
      },
      'choice-burn': {
        title: '温かいストーブ',
        desc: '四十冬ぶんの日誌をストーブへくべ、銅の計数器を温めた。',
        hint: '二日目の朝の選択で冷えた銅を温める。',
      },
      'choice-keep': {
        title: '四十冬の棚',
        desc: '古い日誌を棚に残し、去年の設定を頼りに夜を越えた。',
        hint: '二日目の朝の選択で古い冊子を残す。',
      },
      'ending-whole': {
        title: 'まるごとの計数器',
        desc: '計数器を崩さず尾根を下り、朝のアグネスへ手渡した。',
        hint: '計器を崩さず朝を迎える。',
      },
      'ending-cells': {
        title: '空の真鍮箱',
        desc: '計数器の電池で五晩目を終え、空の箱を二度叩いた。',
        hint: '計器の電池を借りて朝を迎える。',
      },
      'clean-nights': {
        title: '揺るがぬ較正',
        desc: '五つの夜すべてを、検査の不合格ゼロで終えた。',
        hint: '五晩すべてを不合格なしで終える。',
      },
      'obs-half': {
        title: '半分を通す',
        desc: '障壁を調整し、波束のほぼ半分(±2% 以内)を通り抜けさせた。',
        hint: '手動の波束を送り、およそ半分を壁の向こうへ通す。',
      },
      'obs-standard': {
        title: '標準の壁',
        desc: '高さ V = 0.60 の標準実験で、約三分の一が通り抜ける様子を見届けた。',
        hint: '既定の V = 0.6 の実験を最後まで見届ける。',
      },
      'obs-bisection': {
        title: '二分法の高さ',
        desc: '理論透過率 50% の実験を最後まで見届けた。',
        hint: '理論 50% の実験を最後まで見届ける。',
      },
      'res-peak': {
        title: '開いた回廊',
        desc: '二重障壁で波束の理論透過率と 1% 以内で一致する走りを終えた。',
        hint: '02 の実験で波束の理論曲線と一致する走りを終える。',
      },
      'res-release': {
        title: '井戸からの減衰',
        desc: '二枚の壁の間に閉じ込めた定在波の指数減衰を見届けた。',
        hint: '02 の実験で二枚の壁の間から定在波を放つ。',
      },
      'slits-fringes': {
        title: '明るい干渉縞',
        desc: '二重スリットの両方を開き、遠くの幕に干渉縞を浮かび上がらせた。',
        hint: '03 の実験で二つの穴を開いたまま遠くの幕を完成させる。',
      },
      'slits-watch': {
        title: '見張られた経路',
        desc: '位相を乱す見張り観測を終え、縞が消える様子を確かめた。',
        hint: '03 の実験で位相を乱す観測モードを終える。',
      },
    },
  },
};
