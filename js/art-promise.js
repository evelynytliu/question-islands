/* 問號群島 · 約定島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西，名字都加 promise 前綴：
   角色（章魚結結阿姨）、場景、道具（風箏、熱氣球、約定柱、時鐘、天平）、貼紙、徽章、島內地圖、群島地圖上的島。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const strip = s => s.replace(/<\/?svg[^>]*>/g, '');
  const BLUE = '#9DB5D2', BLUE_D = '#839DC0';
  const OCTO = '#E59C8C', OCTO_D = '#CF8473';

  /* ---------- 結結阿姨：開打結舖的章魚，頭上綁著芥末黃頭巾（打了一個蝴蝶結）----------
     rope：拿著一捆繩子；wave：舉起一隻腳打招呼；sad：有一點失望 */
  function promiseOcto(o = {}) {
    const leg = (d, w = 11) => `<path d="${d}" fill="none" stroke="${OCTO}" stroke-width="${w}" stroke-linecap="round"/>`;
    const dots = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#F6DDD3"/>`).join('');
    const wave = o.wave
      ? leg('M98 78 C112 70 118 54 112 40 C110 34 104 34 104 40') + dots([[110, 60], [114, 50]])
      : leg('M96 86 C114 92 122 108 116 120 C112 126 106 122 108 116');
    const rope = o.rope
      ? `<g transform="translate(14 86)"><ellipse cx="14" cy="14" rx="15" ry="13" fill="none" stroke="#C9AE86" stroke-width="5"/><ellipse cx="14" cy="14" rx="9" ry="8" fill="none" stroke="#B3966C" stroke-width="4"/><path d="M27 20 C34 30 30 40 22 42" fill="none" stroke="#C9AE86" stroke-width="3.4" stroke-linecap="round"/></g>`
      : '';
    const eyes = o.sad
      ? '<path d="M47 56 Q52 59 57 56 M73 56 Q78 59 83 56" fill="none" stroke="#2F2E38" stroke-width="2.2" stroke-linecap="round"/>'
      : '<ellipse cx="52" cy="56" rx="4" ry="5" fill="#2F2E38"/><ellipse cx="78" cy="56" rx="4" ry="5" fill="#2F2E38"/><circle cx="53.4" cy="54.2" r="1.4" fill="#FBF7EE"/><circle cx="79.4" cy="54.2" r="1.4" fill="#FBF7EE"/>';
    const mouth = o.sad ? '<path d="M58 72 Q65 68 72 72" fill="none" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/>'
      : '<path d="M58 69 Q65 75 72 69" fill="none" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/>';
    return `<svg viewBox="0 0 130 140" role="img" aria-label="章魚結結阿姨">
  <ellipse cx="65" cy="134" rx="44" ry="5" fill="rgba(47,46,56,.10)"/>
  ${leg('M40 86 C22 96 12 112 20 124 C24 130 32 128 30 120')}
  ${leg('M50 92 C44 108 42 124 52 130 C58 133 62 126 56 122')}
  ${leg('M65 94 C66 110 70 124 80 128 C86 130 88 122 82 120')}
  ${leg('M80 92 C90 104 98 118 108 122 C114 124 116 116 110 114')}
  ${wave}
  ${dots([[26, 112], [24, 122], [46, 112], [48, 124], [69, 112], [76, 124], [92, 110], [102, 118]])}
  ${rope}
  <path d="M27 60 C24 26 44 12 65 12 C86 12 106 26 103 60 C101 82 86 96 65 96 C44 96 29 82 27 60 Z" fill="${OCTO}"/>
  <path d="M36 30 Q44 20 56 18" fill="none" stroke="#F6DDD3" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  <path d="M30 44 C40 30 90 30 100 44 L100 52 C88 40 42 40 30 52 Z" fill="#E9C15F"/>
  <path d="M34 46 l2 5 M48 40 l1 5 M82 40 l-1 5 M96 46 l-2 5" stroke="#C99E3A" stroke-width="1.2" stroke-linecap="round"/>
  <g transform="translate(98 44)"><path d="M0 0 C-4 -12 10 -14 10 -4 Z M0 0 C10 -2 14 10 4 10 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.1" stroke-linejoin="round"/><circle cx="1" cy="0" r="3" fill="#D9AD48" stroke="#2F2E38" stroke-width="1"/></g>
  ${eyes}
  <circle cx="44" cy="68" r="5" fill="${OCTO_D}" opacity=".7"/><circle cx="86" cy="68" r="5" fill="${OCTO_D}" opacity=".7"/>
  ${mouth}
  ${mis('<path d="M27 60 C24 26 44 12 65 12 C86 12 106 26 103 60 C101 82 86 96 65 96"/><path d="M40 86 C22 96 12 112 20 124"/>', 1.4)}
  </svg>`;
  }

  /* ---------- 道具 ---------- */
  // 慢慢的風箏：芥末黃菱形，尾巴有三個小蝴蝶結
  const kiteInner = (c = '#E9C15F') => `<path d="M40 4 L70 40 L40 82 L10 40 Z" fill="${c}"/><path d="M40 4 L40 82 M10 40 H70" stroke="#C99E3A" stroke-width="2"/>
    <path d="M40 22 L54 40 L40 60 L26 40 Z" fill="#D9826A"/>
    <path d="M40 82 C30 96 50 106 38 120" fill="none" stroke="#2F2E38" stroke-width="1.4"/>
    ${[[35, 92], [44, 104], [37, 116]].map(([x, y], i) => `<path d="M${x} ${y} l-6 -4 v8 Z M${x} ${y} l6 -4 v8 Z" fill="${['#A9D8D3', '#D9826A', '#7FAE8A'][i]}" stroke="#2F2E38" stroke-width=".8"/>`).join('')}
    <path d="M40 4 L70 40 L40 82 L10 40 Z" fill="none" stroke="#2F2E38" stroke-width="1.4" stroke-linejoin="round" transform="translate(-2.5 -2.5)"/>`;
  const promiseKite = (c) => `<svg viewBox="0 0 80 124" aria-hidden="true">${kiteInner(c)}</svg>`;
  // 放風箏：風箏加一條長長的線（line：線往左下拉到哪裡）
  const promiseKiteFly = () => `<svg viewBox="0 0 200 170" aria-hidden="true"><path d="M146 84 C110 110 60 130 4 166" fill="none" stroke="#2F2E38" stroke-width="1.2" stroke-dasharray="2 2"/><g transform="translate(110 0) scale(.9)">${kiteInner()}</g></svg>`;

  // 熱氣球：珊瑚和芥末黃的條紋，下面一個藤籃（heads：籃子裡探出小問和快快的頭）
  function balloonInner(heads) {
    return `<path d="M60 4 C100 4 116 38 108 70 C100 98 78 108 72 118 H48 C42 108 20 98 12 70 C4 38 20 4 60 4 Z" fill="#D9826A"/>
    <path d="M60 4 C46 30 44 84 54 118 H66 C76 84 74 30 60 4 Z" fill="#E9C15F"/>
    <path d="M28 18 C14 44 20 84 40 108 L46 112 C34 84 30 46 40 12 Z M92 18 C106 44 100 84 80 108 L74 112 C86 84 90 46 80 12 Z" fill="#FBF7EE"/>
    <path d="M60 4 C100 4 116 38 108 70 C100 98 78 108 72 118 H48 C42 108 20 98 12 70 C4 38 20 4 60 4 Z" fill="none" stroke="#2F2E38" stroke-width="1.5" transform="translate(-2.5 -2.5)"/>
    <path d="M48 118 L46 136 M72 118 L74 136 M56 118 L56 136 M64 118 L64 136" stroke="#8A6E4B" stroke-width="1.4"/>
    ${heads ? `<circle cx="52" cy="134" r="6.5" fill="#F3D7BF"/><path d="M44 132 C44 124 58 123 60 131 C54 134 48 134 44 132 Z" fill="#D9826A"/>
      <circle cx="69" cy="134" r="6" fill="#D9826A"/><path d="M64 130 L62 124 L67 128 Z M74 130 L76 124 L71 128 Z" fill="#D9826A"/><circle cx="67" cy="133" r="1" fill="#2F2E38"/><circle cx="71" cy="133" r="1" fill="#2F2E38"/>` : ''}
    <rect x="44" y="136" width="32" height="20" rx="3" fill="#C9AE86"/><path d="M44 142 H76 M44 148 H76 M52 136 V156 M60 136 V156 M68 136 V156" stroke="#A88F68" stroke-width="1.2"/>
    <rect x="44" y="136" width="32" height="20" rx="3" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-2 -2)"/>`;
  }
  const promiseBalloon = (heads = false) => `<svg viewBox="0 0 120 160" aria-hidden="true">${balloonInner(heads)}</svg>`;

  // 繩結：還沒做到的約定是一個「結」，做到了就綁成「蝴蝶結」
  const knot = (x, y, c = '#D9826A', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -3 C-4 -9 4 -9 9 -3 C4 3 -4 3 -9 -3 Z" fill="${c}" stroke="${INK}" stroke-width="1.1"/><path d="M-2 0 L-5 10 M2 0 L5 10" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-3" r="3" fill="${c}" stroke="${INK}" stroke-width="1"/></g>`;
  const bow = (x, y, c = '#E9C15F', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C-6 -10 -16 -8 -14 0 C-16 8 -6 10 0 0 Z M0 0 C6 -10 16 -8 14 0 C16 8 6 10 0 0 Z" fill="${c}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/><path d="M-1 2 L-6 14 M1 2 L6 14" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle r="3.2" fill="${c}" stroke="${INK}" stroke-width="1"/></g>`;

  // 約定柱：一根綁滿結和蝴蝶結的木柱（mine：再加上小問剛打的那個結）
  const postG = (x, y, s = 1, mine = false) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-10" y="0" width="20" height="178" rx="4" fill="#B3966C"/><path d="M-4 10 V170 M4 20 V166" stroke="#8A6E4B" stroke-width="1.4"/>
    <path d="M-16 -4 H16 L12 6 H-12 Z" fill="#8A6E4B"/><circle cx="0" cy="-10" r="7" fill="#E9C15F" stroke="${INK}" stroke-width="1.2"/>
    <rect x="-10" y="0" width="20" height="178" rx="4" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/>
    ${knot(-10, 24, '#D9826A')}${bow(10, 40, '#E9C15F')}${knot(10, 62, '#7FAE8A')}${bow(-10, 82, '#A9D8D3')}${bow(10, 104, '#F0B9A3')}${knot(-10, 124, '#9DB5D2')}${bow(10, 146, '#E9C15F')}
    ${mine ? knot(-10, 156, '#B8533D', 1.25) : ''}
    <path d="M-30 178 H30" stroke="#8A6E4B" stroke-width="5" stroke-linecap="round"/></g>`;
  const promisePost = (mine = false) => `<svg viewBox="-40 -24 80 210" aria-hidden="true">${postG(0, 0, 1, mine)}</svg>`;
  const promiseKnot = (c) => `<svg viewBox="-14 -14 28 30" aria-hidden="true">${knot(0, 0, c || '#B8533D')}</svg>`;

  // 「結」和「蝴蝶結」：結結阿姨解釋約定柱的小卡
  const promiseKnotCard = () => `<svg viewBox="0 0 260 170" aria-hidden="true"><g transform="rotate(-2 130 85)">
    <rect x="8" y="8" width="244" height="154" rx="6" fill="#FBF7EE"/><rect x="8" y="8" width="244" height="154" rx="6" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/>
    <rect x="100" y="2" width="60" height="14" fill="rgba(233,193,95,.85)" transform="rotate(-3 130 9)"/>
    ${knot(66, 70, '#D9826A', 2.6)}<text x="66" y="128" text-anchor="middle" font-family="Huninn,sans-serif" font-size="16" fill="${INK}">答應了</text><text x="66" y="150" text-anchor="middle" font-family="Huninn,sans-serif" font-size="16" fill="#B8533D">打一個結</text>
    <path d="M110 74 H150" stroke="#B8533D" stroke-width="3" stroke-linecap="round"/><path d="M144 66 L154 74 L144 82" fill="none" stroke="#B8533D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${bow(196, 66, '#E9C15F', 2.4)}<text x="196" y="128" text-anchor="middle" font-family="Huninn,sans-serif" font-size="16" fill="${INK}">做到了</text><text x="196" y="150" text-anchor="middle" font-family="Huninn,sans-serif" font-size="16" fill="#B8533D">綁成蝴蝶結</text>
  </g></svg>`;

  // 時鐘（等的人）：min 是分鐘，0 就是整點
  const promiseClock = (min = 0, hour = 3) => {
    const ma = min * 6, ha = (hour % 12) * 30 + min / 2;
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="52" r="42" fill="#FBF7EE"/><circle cx="50" cy="52" r="42" fill="none" stroke="#D9826A" stroke-width="6"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<circle cx="${50 + Math.sin(a) * 34}" cy="${52 - Math.cos(a) * 34}" r="${i % 3 ? 1.6 : 2.8}" fill="${INK}"/>`; }).join('')}
      <path d="M50 52 V32" stroke="${INK}" stroke-width="4.4" stroke-linecap="round" transform="rotate(${ha} 50 52)"/>
      <path d="M50 52 V22" stroke="#B8533D" stroke-width="3" stroke-linecap="round" class="promise-mhand" transform="rotate(${ma} 50 52)"/>
      <circle cx="50" cy="52" r="4" fill="${INK}"/>
      <circle cx="50" cy="52" r="42" fill="none" stroke="${INK}" stroke-width="1.4" transform="translate(-2.5 -2.5)"/>
    </svg>`;
  };

  // 天平（約定天平）：tilt 是度數，負的 = 左邊（約定）比較重
  const promiseScale = (tilt = 0) => `<svg viewBox="0 0 300 190" aria-hidden="true">
    <path d="M150 40 V170 M110 176 H190" stroke="#8A6E4B" stroke-width="8" stroke-linecap="round"/>
    <path d="M118 176 L150 150 L182 176 Z" fill="#B3966C" stroke="${INK}" stroke-width="1.2"/>
    <g class="promise-beam" style="transform:rotate(${tilt}deg);transform-origin:150px 40px">
      <rect x="30" y="35" width="240" height="10" rx="5" fill="#C9AE86" stroke="${INK}" stroke-width="1.3"/>
      <g class="promise-pan l" style="transform:rotate(${-tilt}deg);transform-origin:46px 40px"><path d="M46 40 L18 100 M46 40 L74 100" stroke="${INK}" stroke-width="1.2"/><path d="M8 100 H84 Q80 118 46 118 Q12 118 8 100 Z" fill="#A9D8D3" stroke="${INK}" stroke-width="1.3"/></g>
      <g class="promise-pan r" style="transform:rotate(${-tilt}deg);transform-origin:254px 40px"><path d="M254 40 L226 100 M254 40 L282 100" stroke="${INK}" stroke-width="1.2"/><path d="M216 100 H292 Q288 118 254 118 Q220 118 216 100 Z" fill="#F0B9A3" stroke="${INK}" stroke-width="1.3"/></g>
    </g>
    <circle cx="150" cy="40" r="7" fill="#E9C15F" stroke="${INK}" stroke-width="1.3"/>
  </svg>`;

  // 從熱氣球往下看：海邊有一個小小的慢慢，抱著風箏等
  const promiseLookDown = () => `<svg viewBox="0 0 240 170" aria-hidden="true"><g transform="rotate(2 120 85)">
    <rect x="10" y="8" width="220" height="154" rx="6" fill="#A9D8D3"/>
    <path d="M10 92 C70 80 150 104 230 88 V162 H10 Z" fill="#EFE0C0"/>
    <path d="M30 120 q6 -3 12 0 M180 140 q6 -3 12 0 M60 40 q6 -3 12 0 M170 50 q6 -3 12 0" stroke="${INK}" stroke-opacity=".3" stroke-width="1.2" fill="none"/>
    <path d="M150 110 C180 120 200 140 214 160" stroke="#C9AE86" stroke-width="10" opacity=".7" fill="none"/>
    <g transform="translate(112 106)"><ellipse cx="0" cy="8" rx="9" ry="6" fill="#7FAE8A" stroke="${INK}" stroke-width="1"/><circle cx="9" cy="4" r="3.6" fill="#A9D8D3" stroke="${INK}" stroke-width="1"/>
      <g transform="translate(-14 -6) scale(.18)">${kiteInner()}</g></g>
    <circle cx="112" cy="112" r="22" fill="none" stroke="#B8533D" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="120" y="152" text-anchor="middle" font-family="Iansui,sans-serif" font-size="14" fill="#B8533D">是慢慢！</text>
    <rect x="10" y="8" width="220" height="154" rx="6" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/></g></svg>`;

  /* ---------- 場景 ---------- */
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V40" stroke="#8A6E4B" stroke-width="6"/><circle cx="0" cy="-10" r="26" fill="#7FAE8A"/><circle cx="-14" cy="4" r="16" fill="#6A9A76"/><circle cx="-3" cy="-13" r="26" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".6"/></g>`;
  const ropeCoil = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="18" ry="14" fill="none" stroke="#C9AE86" stroke-width="6"/><ellipse cx="0" cy="0" rx="10" ry="8" fill="none" stroke="#B3966C" stroke-width="5"/><path d="M14 8 C22 18 18 28 10 30" fill="none" stroke="#C9AE86" stroke-width="4" stroke-linecap="round"/></g>`;
  const shop = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="20" width="150" height="90" fill="#F3E3C8"/><path d="M-14 26 L75 -18 L164 26 Z" fill="${BLUE}"/><path d="M-14 26 L75 -18 L164 26" fill="none" stroke="${BLUE_D}" stroke-width="3"/>
    <rect x="18" y="44" width="46" height="34" fill="#F3D99A" stroke="#8A6E4B" stroke-width="3"/><path d="M41 44 V78" stroke="#8A6E4B" stroke-width="2"/>
    <rect x="90" y="48" width="38" height="62" fill="#8A6E4B"/><circle cx="120" cy="80" r="2.4" fill="#E9C15F"/>
    ${ropeCoil(-6, 64, .9)}${ropeCoil(160, 70, .8)}
    <rect x="26" y="0" width="98" height="24" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.3"/>
    <text x="75" y="17" text-anchor="middle" font-family="Huninn,sans-serif" font-size="15" fill="#B8533D">打結舖</text>
    ${bow(14, 12, '#E9C15F', .8)}${bow(136, 12, '#D9826A', .8)}
    <path d="M0 20 H150 V110 H0 Z M-14 26 L75 -18 L164 26" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)" stroke-linejoin="round"/></g>`;
  const garland = (y) => `<path d="M62 ${y} Q362 ${y + 34} 662 ${y}" fill="none" stroke="#8A6E4B" stroke-width="1.6"/>` +
    Array.from({ length: 9 }, (_, i) => { const t = (i + .5) / 9, x = 62 + t * 600, yy = y + 34 * 4 * t * (1 - t) * .5 + 4; return i % 2 ? bow(x, yy, ['#E9C15F', '#A9D8D3', '#F0B9A3'][i % 3], .8) : knot(x, yy, ['#D9826A', '#7FAE8A', '#9DB5D2'][i % 3], .9); }).join('');
  const shell = (x, y, c = '#F0B9A3') => `<path transform="translate(${x} ${y})" d="M0 8 Q8 -6 16 8 Z" fill="${c}" stroke="${INK}" stroke-width="1"/>`;
  const tuft = (x, y) => `<path transform="translate(${x} ${y})" d="M0 0 L-4 -12 M0 0 L0 -15 M0 0 L5 -11" stroke="#6A9A76" stroke-width="2.4" stroke-linecap="round"/>`;
  const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 20 C-2 12 6 8 12 10 C14 2 26 0 32 6 C40 2 50 8 48 16 C56 18 56 26 48 28 L4 28 C-4 28 -4 20 0 20 Z" fill="#FBF7EE" opacity=".95"/>`;

  const SCENES = {
    // 廣場：約定柱在中間偏右，打結舖在右邊（舞台座標 = 畫面座標 - 62）
    square: sky => garland(24) + tree(110, 150, .9) + shop(500, 126, 1.05) + postG(400, 60, 1) + tuft(200, 260) + tuft(560, 290),
    // 打結舖裡面
    shop: sky => {
      const night = sky === 3;
      return `<rect width="724" height="320" fill="#EFE3CC"/><path d="M0 238 H724 V320 H0 Z" fill="#C9AE86"/><path d="M0 238 H724" stroke="${INK}" stroke-width="1.2" opacity=".5"/><path d="M0 270 H724 M0 300 H724" stroke="#B3966C" stroke-width="1.4"/>
      <rect x="110" y="40" width="130" height="96" fill="${night ? '#3E4A6B' : '#E9F1EC'}"/>${night ? '<circle cx="200" cy="70" r="12" fill="#F7F1E5"/>' : ''}<path d="M175 40 V136 M110 88 H240" stroke="#8A6E4B" stroke-width="5"/><rect x="110" y="40" width="130" height="96" fill="none" stroke="#8A6E4B" stroke-width="8"/><rect x="110" y="40" width="130" height="96" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-4 -4)"/>
      <rect x="430" y="70" width="200" height="10" fill="#8A6E4B"/><rect x="430" y="140" width="200" height="10" fill="#8A6E4B"/>
      ${ropeCoil(462, 52, .9)}${ropeCoil(512, 54, .8)}${ropeCoil(566, 52, .9)}${ropeCoil(610, 56, .7)}
      ${knot(458, 126, '#D9826A', 1.2)}${bow(500, 122, '#E9C15F', 1.1)}${knot(546, 126, '#7FAE8A', 1.2)}${bow(590, 122, '#A9D8D3', 1.1)}
      ${garland(10)}${night ? '<rect width="724" height="320" fill="#1E2340" opacity=".14"/>' : ''}`;
    },
    // 海邊：沙灘大一點，放風箏的地方
    beach: sky => `<path d="M0 214 H724 V320 H0 Z" fill="${sky === 3 ? '#8C8273' : '#EFE0C0'}"/><path d="M0 214 C120 206 240 220 360 212 C480 204 600 218 724 210" fill="none" stroke="#FBF7EE" stroke-width="6" opacity=".8"/>
      <path d="M520 214 C560 170 680 168 724 190 V214 Z" fill="#D9C79E"/>${tuft(560, 196)}${tuft(600, 186)}${tuft(650, 192)}
      ${shell(150, 284)}${shell(470, 300, '#E9C15F')}${shell(620, 268)}`,
    // 天空：熱氣球飛在約定島上面（籃子裡是小問和快快）
    sky: sky => `<rect y="150" width="724" height="170" fill="${['#E9F1EC', '#F4E3C8', '#EFD3B2', '#6C6F8E'][sky] || '#E9F1EC'}"/>
      <path d="M0 250 H724 V320 H0 Z" fill="#A9D8D3"/><path d="M190 286 C220 262 330 258 380 270 C430 262 520 270 520 290 C470 306 240 308 190 286 Z" fill="${BLUE}"/><path d="M190 286 C220 262 330 258 380 270 C430 262 520 270 520 290" fill="none" stroke="${INK}" stroke-width="1" opacity=".6"/>
      <path d="M352 270 V258" stroke="#8A6E4B" stroke-width="2"/>${cloud(110, 120, 1.2)}${cloud(520, 170, 1)}${cloud(80, 220, .8)}
      <g transform="translate(330 20) scale(1.35)">${balloonInner(true)}</g>`
  };
  const baseBg = A.bg;
  A.bg = (kind, sky = 0) => {
    const k = /^promise-/.test(kind) && kind.slice(8);
    if (!k || !SCENES[k]) return baseBg(kind, sky);
    return baseBg(kind, sky).replace(/<\/svg>\s*$/, SCENES[k](sky) + '</svg>');
  };

  /* ---------- 選擇卡上的小圖示 ---------- */
  const ic = (bg, inner) => `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="${bg}"/>${inner}</svg>`;
  Object.assign(A.icons, {
    'promise-keep': ic('#F3E3B0', `<g transform="translate(16 6) scale(.3)">${kiteInner()}</g>`),
    'promise-go': ic('#F6DDD3', `<g transform="translate(15 6) scale(.27)">${balloonInner(false)}</g>`),
    'promise-ask': ic('#DDEEEA', `<path d="M10 16 h20 a5 5 0 0 1 5 5 v8 a5 5 0 0 1 -5 5 h-10 l-6 5 v-5 h-4 a5 5 0 0 1 -5 -5 v-8 a5 5 0 0 1 5 -5z" fill="#FBF7EE" stroke="${INK}" stroke-width="1.8"/><path d="M26 26 h18 a5 5 0 0 1 5 5 v7 a5 5 0 0 1 -5 5 h-2 v5 l-6 -5 h-10 a5 5 0 0 1 -5 -5 v-7 a5 5 0 0 1 5 -5z" fill="#E9C15F" stroke="${INK}" stroke-width="1.8"/><text x="35" y="39" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="11" font-weight="700" fill="#B8533D">?</text>`)
  });

  /* ---------- 想法貼紙（約定島） ---------- */
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    'promise-knot': { c: '#F3D99A', n: '記在心上', why: '答應之前想一想，說好了，就把它記在心上。', i: `<path d="M20 52 C34 40 44 40 50 50 C56 60 66 60 80 48" fill="none" stroke="#D9826A" stroke-width="6" stroke-linecap="round"/><path d="M20 52 C34 40 44 40 50 50 C56 60 66 60 80 48" fill="none" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round" transform="translate(-2 -2)"/><circle cx="50" cy="50" r="9" fill="#B8533D" ${ST}/>` },
    'promise-plan': { c: '#A9D8D3', n: '先看看', why: '答應之前先看看，自己做不做得到。', i: `<rect x="24" y="26" width="52" height="50" rx="5" fill="#FBF7EE" ${ST}/><path d="M24 40 H76" ${ST}/><path d="M36 20 V32 M64 20 V32" ${ST}/><rect x="31" y="47" width="12" height="9" fill="#E9C15F"/><rect x="57" y="47" width="12" height="9" fill="#D9826A"/><path d="M33 64 l4 5 l7 -9" fill="none" stroke="#4F7F5C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` },
    'promise-remind': { c: '#F6DDD3', n: '好好提醒', why: '發現別人忘了約定，用好好的方式提醒他。', i: `<path d="M26 32 h38 a7 7 0 0 1 7 7 v14 a7 7 0 0 1 -7 7 h-20 l-11 9 v-9 h-7 a7 7 0 0 1 -7 -7 v-14 a7 7 0 0 1 7 -7z" fill="#FBF7EE" ${ST}/>${'<path d="M40 46 C36 42 37 38 40 38 C42 38 43 40 44 41 C45 40 46 38 48 38 C51 38 52 42 48 46 L44 50 Z" fill="#D9826A"/>'}<path d="M74 28 l6 -6 M78 38 h8" stroke="#B8533D" stroke-width="2.6" stroke-linecap="round"/>` },
    'promise-weigh': { c: '#E9C15F', n: '秤一秤', why: '把約定和理由放上天平，想想哪一邊比較重。', i: `<path d="M50 26 V74 M36 76 H64" ${ST}/><path d="M24 40 L76 32" ${ST}/><path d="M24 40 L16 58 H32 Z" fill="#A9D8D3" ${ST}/><path d="M76 32 L68 48 H84 Z" fill="#F0B9A3" ${ST}/><circle cx="50" cy="36" r="4" fill="#B8533D" ${ST}/>` },
    'promise-wait': { c: '#DDE6EE', n: '等的人', why: '站到等的人那邊，想想他心裡在想什麼。', i: `<circle cx="50" cy="48" r="22" fill="#FBF7EE" ${ST}/><path d="M50 48 V34 M50 48 L60 54" ${ST}/><circle cx="50" cy="48" r="2.6" fill="#2F2E38"/><path d="M30 78 q5 -4 10 0 q5 -4 10 0 q5 -4 10 0 q5 -4 10 0" fill="none" stroke="#7B8FB0" stroke-width="2.4" stroke-linecap="round"/>` },
    'promise-mend': { c: '#7FAE8A', n: '補回來', why: '沒做到的約定，說清楚，再想辦法補回來。', i: `<path d="M18 50 H42" stroke="#D9826A" stroke-width="7" stroke-linecap="round"/><path d="M58 50 H82" stroke="#A9D8D3" stroke-width="7" stroke-linecap="round"/><g transform="translate(50 50)"><path d="M0 0 C-6 -12 -18 -9 -15 0 C-18 9 -6 12 0 0 Z M0 0 C6 -12 18 -9 15 0 C18 9 6 12 0 0 Z" fill="#E9C15F" ${ST}/><circle r="4" fill="#E9C15F" ${ST}/></g>` },
    'promise-badge': { c: '#F3D99A', n: '約定結', why: '點亮約定島的燈塔。', badge: true, art: 'promiseBadge' }
  });

  // 徽章：約定結（兩條繩子打成的蝴蝶結，一條是你的，一條是朋友的）
  function promiseBadge() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：約定結">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#B8533D" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M14 66 C26 62 36 58 46 52" fill="none" stroke="#D9826A" stroke-width="6" stroke-linecap="round"/>
      <path d="M86 66 C74 62 64 58 54 52" fill="none" stroke="#7B9FC4" stroke-width="6" stroke-linecap="round"/>
      <path d="M50 48 C42 30 22 32 24 46 C22 60 42 62 50 48 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M50 48 C58 30 78 32 76 46 C78 60 58 62 50 48 Z" fill="#7B9FC4" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M47 52 L40 74 M53 52 L60 74" stroke="#E9C15F" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="48" r="7" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.6"/>
      <path d="M30 40 Q34 34 40 34" fill="none" stroke="#FBF7EE" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'promiseBadge') ? promiseBadge() : baseSticker(id);

  /* ---------- 群島地圖上的島：淡藍色（tone: 'promise-blue'）、約定柱地標（landmark: 'promise-post'） ---------- */
  const baseIsland = A.island;
  A.island = (shape, tone, landmark) => {
    if (tone !== 'promise-blue' && landmark !== 'promise-post') return baseIsland(shape, tone, landmark);
    let s = baseIsland(shape, tone === 'promise-blue' ? 'green' : tone, landmark === 'promise-post' ? 'none' : landmark);
    if (tone === 'promise-blue') s = s.replace(/#7FAE8A/g, BLUE).replace(/#6A9A76/g, BLUE_D);
    if (landmark === 'promise-post' && tone !== 'locked') s = s.replace(/<\/svg>\s*$/, `${postG(70, 20, .2)}</svg>`);
    return s;
  };

  /* ---------- 島內地圖 ---------- */
  const mtree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#8A6E4B" stroke-width="2.4"/><circle cx="0" cy="-4" r="${r}" fill="#6A9A76"/><circle cx="-2" cy="-6" r="${r}" fill="none" stroke="${INK}" stroke-opacity=".55" stroke-width="1.1"/></g>`;
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    promise: { land: BLUE, hill: BLUE_D, deco: `${mtree(56, 400, 7)}${mtree(300, 450, 8)}${mtree(350, 300, 7)}${mtree(130, 120, 7)}${mtree(310, 100, 8)}${mtree(190, 380, 6)}
      ${postG(200, 236, .26)}
      <g transform="translate(290 286) scale(.36)">${shop(0, 0)}</g>
      <g transform="translate(36 220) scale(.3)">${kiteInner()}</g>
      ${bow(110, 470, '#E9C15F', .8)}${knot(330, 180, '#D9826A', .8)}${bow(160, 300, '#A9D8D3', .7)}` }
  });

  Object.assign(A, { promiseOcto, promiseKite, promiseKiteFly, promiseBalloon, promisePost, promiseKnot, promiseKnotCard, promiseClock, promiseScale, promiseLookDown, promiseBadge });
})();
