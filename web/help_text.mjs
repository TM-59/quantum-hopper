// Words and pictures of the how-to-play page. The numbers come from src/farside.c (scripts/help-check.cjs compares them).
const WAVE = '#7fd6e8';
const WALL = '#ffb36a';
const FAR = '#8fe39a';
const WORDS = '#e8ecff';
const RED = '#ff8f8f';
/** @param {number} x @param {string} c @param {number} h */
const hump = (x, c, h) =>
  `<path d="M${x - 9} 32c5 0 5-${h} 9-${h}s4 ${h} 9 ${h}" fill="none" stroke="${c}" stroke-width="2.5"/>`;
/** @param {number} top */
const wall = (top) =>
  `<rect x="30" y="${top}" width="5" height="${32 - top}" fill="${WALL}"/><path d="M4 32h56" stroke="${WORDS}" stroke-width="1"/>`;

export const icons = [
  `<rect x="8" y="7" width="48" height="17" rx="4" fill="none" stroke="${WORDS}" stroke-width="2"/><path d="M14 13h36M14 18h24" stroke="${WORDS}" stroke-width="2"/><rect x="14" y="28" width="36" height="8" rx="3" fill="${WALL}"/>`,
  `${wall(16)}<path d="M48 26V8M43 13l5-5 5 5M43 21l5 5 5-5" fill="none" stroke="${WORDS}" stroke-width="2.5"/>`,
  `${wall(14)}${hump(14, WAVE, 20)}<path d="M20 8h28M43 4l5 4-5 4" fill="none" stroke="${WAVE}" stroke-width="2"/>`,
  `${wall(14)}<g fill="${FAR}"><circle cx="42" cy="26" r="2.5"/><circle cx="49" cy="20" r="2.5"/><circle cx="55" cy="27" r="2.5"/></g><g fill="${RED}"><circle cx="10" cy="24" r="2.5"/><circle cx="18" cy="19" r="2.5"/><circle cx="23" cy="27" r="2.5"/></g>`,
  `<circle cx="32" cy="20" r="14" fill="none" stroke="${FAR}" stroke-width="3"/><path d="M25 20l5 6 10-11" fill="none" stroke="${FAR}" stroke-width="3"/>`,
];

export const text = {
  ja: {
    goal: [
      '壁の高さを決めて波を送り、狙った割合だけを向こう側へ通す。',
      '物語「向こう側」では、毎晩の割合に合う高さを見つけて封をする。5 つの夜を終えると結末になる。',
    ],
    first: [
      '「波束を送る」を押し、「通過(実測)」が何 % になるか見る。',
      '「障壁の高さ V」を変えて、もう一度送る。高いほど通りにくい。',
      '「物語「向こう側」を遊ぶ」を押し、話を読んで答えを押す。',
    ],
    loop: [
      '話を読み、今夜の割合を知る',
      '壁の高さを変える',
      '「一発撃つ」で粒を飛ばす',
      '通った割合を、今夜の幅と比べる',
      '幅に入ったら封をして、次の夜へ',
    ],
    controls: [
      ['壁を高く・低くする', 'W・S', '「+」「−」か、つまみを動かす'],
      ['波を送る・撃つ', 'スペース', '「波束を送る」「一発撃つ」'],
      ['封をする(物語)', 'E', '「この設定で封をする」'],
      ['壁の場所を変える(物語の外)', 'A・D', 'つまみを動かす'],
      ['一時停止(物語の外)', 'P', '「一時停止」「再開」'],
    ],
    lose: [
      'ゲームオーバーは無い。同じ夜を、合うまで続けられる。',
      '幅の外で封をすると失敗に数え、0.5 時間が過ぎる。',
      '電池が空になると、1 時間かけて発電機で充電する。最後の夜は、日が当たるまで待つ。',
      '何も保存しない。頁を閉じると最初からになる。',
    ],
    unique: [
      ['波束', 'ひとかたまりの波。壁に当たると、一部が通り抜け、残りがはね返る。'],
      ['障壁', '波の前に立つ壁。V の値が高さ。'],
      ['今夜の幅', '向こう側へ通したい割合の範囲。'],
      ['この設定の合計', '今の高さで撃った分を全部足した割合。何発か撃つほど確かになる。'],
      ['封', '今の高さを、その夜の答えとして記録する事。'],
    ],
  },
  en: {
    goal: [
      'Set the height of a wall, send a wave, and let just the right share of it through.',
      'In the story, The Far Side, find the height that fits each night and seal it. Five nights lead to the ending.',
    ],
    first: [
      'Press Launch the packet and see what percentage is TRANSMITTED.',
      'Change Barrier height V and launch again. A higher wall lets less through.',
      'Press Play The Far Side, read the talk and press an answer.',
    ],
    loop: [
      "Read the talk and learn tonight's share",
      'Change the height of the wall',
      'Press Fire a shot to send particles',
      "Compare the share that got through with tonight's band",
      'Inside the band? Seal it and go on to the next night',
    ],
    controls: [
      ['Raise or lower the wall', 'W or S', '+ or −, or drag the slider'],
      ['Launch or fire', 'Space', 'Launch the packet or Fire a shot'],
      ['Seal (story)', 'E', 'Seal this setting'],
      ['Move the wall (outside the story)', 'A or D', 'Drag the slider'],
      ['Pause (outside the story)', 'P', 'Pause or Resume'],
    ],
    lose: [
      'There is no game over. You can keep trying the same night until it fits.',
      'Sealing outside the band counts as a failure and costs 0.5 hours.',
      'An empty battery costs 1 hour on the generator. On the last night you wait for the sun instead.',
      'Nothing is saved. Closing the page starts over.',
    ],
    unique: [
      [
        'Packet',
        'One bundle of waves. At the wall part of it gets through and the rest bounces back.',
      ],
      ['Barrier', 'The wall in front of the wave. V is its height.'],
      ["Tonight's band", 'The range of shares you want on the far side.'],
      [
        'At this setting',
        'All shots fired at this height added together. More shots make it more certain.',
      ],
      ['Seal', "Write the current height down as that night's answer."],
    ],
  },
};
