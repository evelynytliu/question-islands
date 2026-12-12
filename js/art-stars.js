/* 問號群島 · 星空島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西，名字都加 stars- 或 stars 前綴：
   角色（守星星的咕咕婆婆、小問的小狗麻糬）、場景（山坡夜空、星星塔、小問的房間、回憶裡的公園）、
   道具（麻糬座、相簿照片、生命圈卡片、想念罐）、貼紙、徽章「口袋星星」、島內地圖、群島地圖上的島。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const strip = s => s.replace(/<\/?svg[^>]*>/g, '');
  // 固定的亂數：每次畫出來的星星都在同一個位置
  const rnd = seed => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const sparkle = (x, y, r = 6, c = '#F3D99A') => `<path transform="translate(${x} ${y})" d="M0 ${-r} Q${r * .18} ${-r * .18} ${r} 0 Q${r * .18} ${r * .18} 0 ${r} Q${-r * .18} ${r * .18} ${-r} 0 Q${-r * .18} ${-r * .18} 0 ${-r} Z" fill="${c}"/>`;
  const star5 = (x, y, r, fill, extra = '') => {
    const p = Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, rr = i % 2 ? r * .45 : r; return `${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; });
    return `<path d="M${p.join(' L')} Z" fill="${fill}" ${extra}/>`;
  };

  /* ---------- 咕咕婆婆：守星星的老貓頭鷹，圍著有星星的芥末黃圍巾。lamp：提著小燈 ---------- */
  function owl(o = {}) {
    const lamp = o.lamp
      ? '<g transform="translate(82 78)"><circle cx="10" cy="22" r="16" fill="#F3D99A" opacity=".45"/><path d="M10 0 V8" stroke="#8A6E4B" stroke-width="2"/><path d="M2 10 H18 L16 32 H4 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.2" stroke-linejoin="round"/><path d="M6 10 L5 32 M14 10 L15 32" stroke="#C99E3A" stroke-width="1"/><rect x="0" y="6" width="20" height="5" rx="2" fill="#5E6F93" stroke="#2F2E38" stroke-width="1"/></g>'
      : '';
    return `<svg viewBox="0 0 120 140" role="img" aria-label="咕咕婆婆">
  <ellipse cx="60" cy="134" rx="32" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M46 128 l-4 6 M50 128 v7 M54 128 l4 6 M66 128 l-4 6 M70 128 v7 M74 128 l4 6" stroke="#E9A23F" stroke-width="3" stroke-linecap="round"/>
  <path d="M30 128 C18 96 24 62 60 58 C96 62 102 96 90 128 Z" fill="#9C8A74"/>
  <ellipse cx="60" cy="100" rx="21" ry="25" fill="#EFE4CF"/>
  <path d="M50 90 l3 4 l3 -4 M62 90 l3 4 l3 -4 M46 102 l3 4 l3 -4 M58 102 l3 4 l3 -4 M70 102 l3 4 l3 -4 M52 114 l3 4 l3 -4 M64 114 l3 4 l3 -4" fill="none" stroke="#C9B79A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M30 80 C20 96 22 116 32 126 C38 112 40 96 38 82 Z" fill="#86745F"/>
  <path d="M90 80 C100 96 98 116 88 126 C82 112 80 96 82 82 Z" fill="#86745F"/>
  ${lamp}
  <path d="M38 22 L34 6 L50 18 Z M82 22 L86 6 L70 18 Z" fill="#86745F" stroke="#2F2E38" stroke-width="1.1" stroke-linejoin="round"/>
  <circle cx="60" cy="42" r="28" fill="#9C8A74"/>
  <circle cx="48" cy="42" r="13" fill="#EFE4CF"/><circle cx="72" cy="42" r="13" fill="#EFE4CF"/>
  <circle cx="48" cy="43" r="7.5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2"/><circle cx="72" cy="43" r="7.5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2"/>
  <circle cx="49" cy="45" r="4.4" fill="#2F2E38"/><circle cx="73" cy="45" r="4.4" fill="#2F2E38"/>
  <circle cx="50.5" cy="43.5" r="1.4" fill="#FBF7EE"/><circle cx="74.5" cy="43.5" r="1.4" fill="#FBF7EE"/>
  <path d="M40 40 Q48 33 56 40 Z M64 40 Q72 33 80 40 Z" fill="#9C8A74"/>
  <path d="M40 40 Q48 34 56 40 M64 40 Q72 34 80 40" fill="none" stroke="#2F2E38" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M56 50 L60 58 L64 50 Q60 48 56 50 Z" fill="#E9A23F" stroke="#2F2E38" stroke-width="1.1" stroke-linejoin="round"/>
  <circle cx="40" cy="52" r="3.6" fill="#D9826A" opacity=".35"/><circle cx="80" cy="52" r="3.6" fill="#D9826A" opacity=".35"/>
  <path d="M34 66 Q60 80 86 66 L86 76 Q60 90 34 76 Z" fill="#E9C15F"/>
  <path d="M74 74 L80 98 L70 96 L68 78 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1" stroke-linejoin="round"/>
  ${star5(46, 74, 3.4, '#FBF7EE')}${star5(60, 78, 3.4, '#FBF7EE')}${star5(74, 74, 3.4, '#FBF7EE')}${star5(75, 88, 2.6, '#FBF7EE')}
  ${mis('<path d="M30 128 C18 96 24 62 56 58"/><path d="M34 26 A28 28 0 0 1 86 26"/><path d="M34 66 Q60 80 86 66"/>')}
  </svg>`;
  }

  /* ---------- 麻糬：白白圓圓的小狗，一隻咖啡色的耳朵，紅色項圈掛星星吊牌
     o.age: 'born' 剛出生（閉著眼睛、縮成一團）、'pup' 小狗、'old' 變老（嘴邊的毛白白的）；o.glow：回憶裡的光 ---------- */
  function dogInner(o = {}) {
    const old = o.age === 'old', born = o.age === 'born';
    const muzzle = old ? '#D9D3C7' : '#FBF7EE';
    if (born) {
      return `<ellipse cx="60" cy="86" rx="30" ry="4" fill="rgba(47,46,56,.10)"/>
      <ellipse cx="58" cy="70" rx="26" ry="16" fill="#FBF7EE"/>
      <circle cx="78" cy="62" r="13" fill="#FBF7EE"/>
      <path d="M70 52 C64 54 62 62 66 66 C70 62 72 58 70 52 Z" fill="#B07A4E"/>
      <path d="M80 62 q3 2 6 0" fill="none" stroke="#2F2E38" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="90" cy="66" rx="2.4" ry="1.8" fill="#2F2E38"/>
      <circle cx="80" cy="69" r="2.4" fill="#D9826A" opacity=".4"/>
      <path d="M34 72 q-6 -8 2 -12" fill="none" stroke="#2F2E38" stroke-width="1.2" stroke-linecap="round"/>
      ${mis('<path d="M34 70 C34 58 48 54 60 55"/><path d="M68 54 A13 13 0 0 1 91 60"/>', 1.1)}`;
    }
    return `${o.glow ? '<circle cx="64" cy="56" r="50" fill="#F3D99A" opacity=".35"/>' : ''}
      <ellipse cx="62" cy="94" rx="36" ry="4" fill="rgba(47,46,56,.10)"/>
      <path d="M30 62 C14 58 14 40 26 38 C34 37 36 46 30 50" fill="none" stroke="#FBF7EE" stroke-width="8" stroke-linecap="round"/>
      <path d="M30 62 C14 58 14 40 26 38 C34 37 36 46 30 50" fill="none" stroke="#2F2E38" stroke-width="1.2" stroke-linecap="round" transform="translate(-2 -2)" opacity=".8"/>
      <ellipse cx="56" cy="68" rx="30" ry="21" fill="#FBF7EE"/>
      <path d="M40 80 V92 Q40 95 44 95 H48 Q51 95 51 92 V82 M66 82 V92 Q66 95 70 95 H74 Q77 95 77 92 V80" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="82" cy="42" r="21" fill="#FBF7EE"/>
      <path d="M64 30 C54 32 52 50 58 56 C64 50 68 42 66 32 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.1"/>
      <path d="M96 26 C108 28 110 46 104 52 C98 46 94 38 96 28 Z" fill="#B07A4E" stroke="#2F2E38" stroke-width="1.1"/>
      <ellipse cx="92" cy="50" rx="11" ry="8" fill="${muzzle}"/>
      ${old ? '<path d="M70 34 q4 -3 8 0 M86 32 q4 -3 8 0" fill="none" stroke="#B9B2A4" stroke-width="2" stroke-linecap="round"/>' : ''}
      ${old ? '<path d="M73 41 q3 2 6 0 M88 40 q3 2 6 0" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/>'
        : '<circle cx="76" cy="40" r="2.8" fill="#2F2E38"/><circle cx="91" cy="39" r="2.8" fill="#2F2E38"/><circle cx="77" cy="39" r=".9" fill="#FBF7EE"/><circle cx="92" cy="38" r=".9" fill="#FBF7EE"/>'}
      <ellipse cx="99" cy="47" rx="3.6" ry="2.8" fill="#2F2E38"/>
      <path d="M92 54 Q96 58 100 54" fill="none" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round"/>
      ${o.age === 'pup' ? '<path d="M94 56 q2 7 6 2 Z" fill="#E88A8A" stroke="#2F2E38" stroke-width="1"/>' : ''}
      <circle cx="74" cy="50" r="3.4" fill="#D9826A" opacity=".35"/>
      <path d="M64 58 Q78 66 94 60" fill="none" stroke="#D9826A" stroke-width="4" stroke-linecap="round"/>
      ${star5(80, 68, 4.6, '#E9C15F', 'stroke="#2F2E38" stroke-width=".9"')}
      ${o.sock ? '<path d="M100 56 l12 -2 l2 10 l-6 4 l-3 -6 l-5 1 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1"/><path d="M101 58 l11 -2" stroke="#FBF7EE" stroke-width="1.4"/>' : ''}
      ${mis('<path d="M26 70 C26 54 42 47 58 47"/><path d="M61 36 A21 21 0 0 1 103 38"/>', 1.2)}`;
  }
  const dog = (o = {}) => `<svg viewBox="0 0 120 100" role="img" aria-label="小狗麻糬">${dogInner(o)}</svg>`;

  /* ---------- 星空 ---------- */
  function starField(seed, n, w = 724, h = 200) {
    const r = rnd(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = r() * h, rr = .7 + r() * 1.5, op = (.45 + r() * .55).toFixed(2);
      s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(1)}" fill="#F7F1E5" opacity="${op}"/>`;
    }
    return s;
  }
  const NIGHT = ['#1E2645', '#3E4A6B'];
  const sky = (id, top, bot) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="724" height="320" fill="url(#${id})"/>`;
  const milky = '<g opacity=".09" fill="#F7F1E5"><ellipse cx="360" cy="90" rx="380" ry="34" transform="rotate(-14 360 90)"/><ellipse cx="380" cy="86" rx="300" ry="18" transform="rotate(-14 360 90)"/></g>';
  const moon = (x, y, cut = '#1E2645') => `<circle cx="${x}" cy="${y}" r="17" fill="#F7F1E5"/><circle cx="${x + 8}" cy="${y - 5}" r="15" fill="${cut}"/>`;

  // 野餐墊
  const blanket = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 14 L40 0 H170 L196 18 L150 34 H18 Z" fill="#D9826A"/><path d="M40 0 L18 34 M83 0 L66 34 M126 0 L112 34 M170 0 L150 34 M10 10 H186 M4 24 H176" stroke="#FBF7EE" stroke-width="3" opacity=".55"/><path d="M0 14 L40 0 H170 L196 18 L150 34 H18 Z" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-2 -2)" opacity=".8"/></g>`;
  // 星星塔：圓圓的觀星屋，屋頂開一條縫，望遠鏡伸出來
  const tower = (x, y, s = 1, lit = true) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M86 -6 L136 -56" stroke="#5E6F93" stroke-width="12" stroke-linecap="round"/><path d="M128 -48 L140 -60" stroke="${INK}" stroke-width="13" stroke-linecap="round" opacity=".25"/>
    <rect x="10" y="40" width="150" height="100" fill="#EFE4CF"/>
    <path d="M0 44 Q85 -50 170 44 Z" fill="#7B8FB0"/><path d="M76 -2 Q85 -6 94 -2 L94 44 H76 Z" fill="#3B4A6B"/>
    <path d="M20 30 Q50 6 80 0 M150 30 Q124 8 96 1" fill="none" stroke="#5E6F93" stroke-width="2"/>
    <rect x="66" y="80" width="38" height="60" rx="18" fill="${lit ? '#F3D99A' : '#8A6E4B'}" stroke="#8A6E4B" stroke-width="3"/>
    <circle cx="36" cy="80" r="11" fill="${lit ? '#F3D99A' : '#A9B4CF'}" stroke="#8A6E4B" stroke-width="3"/><circle cx="134" cy="80" r="11" fill="${lit ? '#F3D99A' : '#A9B4CF'}" stroke="#8A6E4B" stroke-width="3"/>
    ${star5(85, 18, 7, '#E9C15F', `stroke="${INK}" stroke-width="1"`)}
    <path d="M10 40 H160 V140 H10 Z M0 44 Q85 -50 170 44" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)" stroke-linejoin="round"/></g>`;
  // 望遠鏡（腳架）
  const scope = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M20 30 L6 62 M20 30 L34 62 M20 30 V62" stroke="#8A6E4B" stroke-width="3" stroke-linecap="round"/><g transform="rotate(-32 20 26)"><rect x="-4" y="18" width="46" height="14" rx="4" fill="#5E6F93" stroke="${INK}" stroke-width="1.2"/><rect x="38" y="15" width="10" height="20" rx="3" fill="#E9C15F" stroke="${INK}" stroke-width="1.2"/></g></g>`;

  function sceneHill(sk) {
    const id = 'stars-sk-hill' + sk;
    return sky(id, NIGHT[0], NIGHT[1]) + milky + starField(7, 90) + moon(612, 56) +
      sparkle(150, 40, 6) + sparkle(520, 110, 5) + sparkle(260, 150, 4) +
      '<path d="M0 200 C120 168 220 190 330 176 C440 162 560 182 724 166 V320 H0 Z" fill="#2E3A5C"/>' +
      '<path d="M0 238 C160 220 300 236 420 228 C540 220 640 232 724 226 V320 H0 Z" fill="#3F5A55"/>' +
      '<path d="M0 238 C160 220 300 236 420 228 C540 220 640 232 724 226" fill="none" stroke="#2F2E38" stroke-width="1.2" opacity=".5"/>' +
      '<path d="M60 270 l6 -10 l6 10 M210 292 l5 -9 l5 9 M470 280 l6 -10 l6 10 M620 300 l5 -9 l5 9 M340 304 l5 -8 l5 8" fill="none" stroke="#6E8F7E" stroke-width="2" stroke-linecap="round"/>' +
      blanket(200, 248) + scope(610, 176, 1.1);
  }
  function sceneTower(sk) {
    const id = 'stars-sk-tower' + sk;
    return sky(id, NIGHT[0], NIGHT[1]) + milky + starField(21, 80) + moon(170, 50) + sparkle(330, 30, 6) + sparkle(250, 120, 4) +
      '<path d="M0 236 H724 V320 H0 Z" fill="#4E5E73"/><path d="M0 236 H724" stroke="#2F2E38" stroke-width="1.2" opacity=".5"/>' +
      '<path d="M40 266 h26 M150 294 h20 M300 280 h28 M560 300 h22 M660 262 h22" stroke="#6F7E92" stroke-width="2" stroke-linecap="round"/>' +
      tower(420, 104, 1.1);
  }
  // 小問的房間：窗外是傍晚（sk=2）或夜晚（sk=3），麻糬的小床空空的
  function sceneRoom(sk) {
    const id = 'stars-sk-room' + sk, night = sk === 3;
    const wall = night ? '#CFC3B0' : '#EFE1C6';
    const win = `<rect x="110" y="40" width="160" height="116" fill="url(#${id})"/>${starField(31, 14, 160, 70).replace(/cx="(\d+)"/g, (m, v) => `cx="${110 + Number(v)}"`).replace(/cy="(\d+)"/g, (m, v) => `cy="${44 + Number(v)}"`)}
      ${sparkle(236, 66, 6)}<path d="M190 40 V156 M110 98 H270" stroke="#8A6E4B" stroke-width="5"/><rect x="110" y="40" width="160" height="116" fill="none" stroke="#8A6E4B" stroke-width="8"/>
      <rect x="110" y="40" width="160" height="116" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-4 -4)"/>
      <path d="M96 30 Q120 90 104 170 L88 170 Q100 90 84 30 Z M284 30 Q260 90 276 170 L292 170 Q280 90 296 30 Z" fill="#D9826A" opacity=".85"/>`;
    const frame = `<g transform="translate(420 56) rotate(3)"><rect width="84" height="70" fill="#FBF7EE" stroke="#8A6E4B" stroke-width="5"/><rect x="8" y="8" width="68" height="54" fill="#DDEEEA"/><g transform="translate(14 12) scale(.5)">${dogInner({})}</g><rect width="84" height="70" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-3 -3)"/></g>`;
    const hook = '<g transform="translate(560 70)"><circle cx="0" cy="0" r="4" fill="#8A6E4B"/><path d="M0 2 C-14 30 -6 70 10 92 C18 104 30 100 26 88" fill="none" stroke="#D9826A" stroke-width="4" stroke-linecap="round"/><rect x="20" y="84" width="12" height="8" rx="2" fill="#8A6E4B"/></g>';
    const bed = `<g transform="translate(440 214)"><ellipse cx="70" cy="30" rx="78" ry="22" fill="#C98F4E"/><ellipse cx="70" cy="24" rx="60" ry="14" fill="#A9D8D3"/><path d="M22 22 q16 -6 30 2 q14 -8 30 0" fill="none" stroke="#FBF7EE" stroke-width="3" opacity=".7"/><ellipse cx="70" cy="30" rx="78" ry="22" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-2.5 -2.5)"/><circle cx="140" cy="36" r="9" fill="#E9C15F" stroke="${INK}" stroke-width="1.1"/><path d="M133 32 q7 4 14 0" stroke="#B8533D" stroke-width="1.4" fill="none"/></g>`;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night ? '#1E2645' : '#7B6E9E'}"/><stop offset="1" stop-color="${night ? '#3E4A6B' : '#E9A98B'}"/></linearGradient></defs>
      <rect width="724" height="320" fill="${wall}"/>${win}${frame}${hook}
      <path d="M0 238 H724 V320 H0 Z" fill="#C9AE86"/><path d="M0 238 H724" stroke="#2F2E38" stroke-width="1.2" opacity=".5"/><path d="M0 270 H724 M0 300 H724" stroke="#B3966C" stroke-width="1.4"/>
      ${bed}
      <g transform="translate(330 0)"><path d="M0 0 V36" stroke="#2F2E38" stroke-width="1.4"/><path d="M-20 52 Q0 28 20 52 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.3"/><ellipse cx="0" cy="58" rx="46" ry="12" fill="#F3D99A" opacity="${night ? '.6' : '.35'}"/></g>
      ${night ? '<rect width="724" height="320" fill="#1E2340" opacity=".18"/>' : ''}`;
  }
  // 回憶裡的公園：暖暖的、有一點霧，四周淡淡的光暈
  function sceneMemory(sk) {
    const id = 'stars-sk-mem' + sk, v = 'stars-vig' + sk;
    const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V40" stroke="#8A6E4B" stroke-width="6"/><circle cx="0" cy="-10" r="30" fill="#9CC3A0"/><circle cx="-18" cy="4" r="20" fill="#8DB993"/><circle cx="18" cy="2" r="22" fill="#A7CBA8"/></g>`;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E3C2"/><stop offset="1" stop-color="#FBF1DE"/></linearGradient>
      <radialGradient id="${v}" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#FBF7EE" stop-opacity="0"/><stop offset="1" stop-color="#F3D99A" stop-opacity=".75"/></radialGradient></defs>
      <rect width="724" height="320" fill="url(#${id})"/>
      <circle cx="600" cy="70" r="30" fill="#F3D99A"/><circle cx="600" cy="70" r="46" fill="#F3D99A" opacity=".3"/>
      <path d="M0 210 C140 190 300 214 440 200 C560 190 650 204 724 198 V320 H0 Z" fill="#BFD7A6"/>
      ${tree(150, 168, .9)}${tree(470, 160, 1.05)}${tree(560, 178, .7)}
      <path d="M0 242 H724 V320 H0 Z" fill="#B3CF98"/><path d="M0 242 C200 236 500 248 724 240" fill="none" stroke="#2F2E38" stroke-width="1.1" opacity=".35"/>
      <path d="M-10 300 C200 262 420 290 734 254" fill="none" stroke="#E6D3B0" stroke-width="20" opacity=".7"/>
      ${[[90, 70], [240, 110], [360, 60], [420, 140], [520, 90], [640, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#FBF7EE" opacity=".8"/>`).join('')}
      <rect width="724" height="320" fill="url(#${v})"/>`;
  }
  const SCENES = { hill: sceneHill, tower: sceneTower, room: sceneRoom, memory: sceneMemory };
  const baseBg = A.bg;
  A.bg = (kind, sk = 0) => {
    const k = /^stars-(\w+)$/.exec(kind || '');
    if (!k || !SCENES[k[1]]) return baseBg(kind, sk);
    return `<svg class="bg" viewBox="62 0 600 320" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${SCENES[k[1]](sk)}</svg>`;
  };

  /* ---------- 星座：點的座標（300×200），照順序連 ---------- */
  const SHAPES = {
    dog: { pts: [[52, 104], [70, 76], [98, 70], [122, 88], [162, 80], [204, 88], [236, 112], [222, 140], [160, 150], [96, 144]], close: true, tail: [[236, 112], [262, 84]] },
    cat: { pts: [[90, 160], [70, 100], [84, 46], [118, 82], [182, 82], [216, 46], [230, 100], [210, 160]], close: true },
    heart: { pts: [[150, 70], [118, 40], [80, 46], [64, 84], [92, 128], [150, 172], [208, 128], [236, 84], [220, 46], [182, 40]], close: true },
    fish: { pts: [[40, 100], [92, 58], [160, 52], [214, 86], [258, 54], [258, 146], [214, 114], [160, 148], [92, 142]], close: true },
    star: { pts: Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 36 : 84; return [Math.round(150 + Math.cos(a) * r), Math.round(108 + Math.sin(a) * r)]; }), close: true },
    house: { pts: [[76, 170], [76, 92], [150, 34], [224, 92], [224, 170]], close: true }
  };
  // 星座圖（給舞台上的道具、小遊戲的示範）：lines 畫出連好的線
  function constellation(shape = 'dog', o = {}) {
    const S = SHAPES[shape] || SHAPES.dog, n = o.upto == null ? S.pts.length : o.upto;
    const seg = [];
    for (let i = 1; i < Math.min(n, S.pts.length); i++) seg.push([S.pts[i - 1], S.pts[i]]);
    if (S.close && n >= S.pts.length) seg.push([S.pts[S.pts.length - 1], S.pts[0]]);
    if (S.tail && n >= S.pts.length) seg.push(S.tail);
    const dots = S.pts.concat(S.tail ? [S.tail[1]] : []);
    return `<svg viewBox="0 0 300 200" aria-hidden="true">
      ${o.bg ? `<rect width="300" height="200" rx="16" fill="#26304F"/>${starField(5 + shape.length, 26, 300, 200)}` : ''}
      ${seg.map(([a, b]) => `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="#F3D99A" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>`).join('')}
      ${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#F3D99A" opacity=".22"/><circle cx="${x}" cy="${y}" r="4" fill="#FBF7EE"/>`).join('')}</svg>`;
  }

  /* ---------- 麻糬的相簿照片 ---------- */
  const PHOTO_BG = { born: '#F6DDD3', pup: '#DDEEEA', grown: '#F3E3B0', baby: '#E4E1F0', old: '#EFE4CF' };
  function albumPhoto(k) {
    let inner = '';
    if (k === 'born') inner = `<ellipse cx="60" cy="78" rx="48" ry="12" fill="#C9AE86"/><path d="M14 76 Q30 60 60 62 Q90 60 106 76" fill="#E6D3B0"/><g transform="translate(8 6) scale(.85)">${dogInner({ age: 'born' })}</g>`;
    else if (k === 'pup') inner = `<path d="M0 78 H120 V100 H0 Z" fill="#B3CF98"/><circle cx="102" cy="74" r="7" fill="#D9826A" stroke="${INK}" stroke-width="1"/><path d="M96 72 q6 4 12 0" stroke="#FBF7EE" stroke-width="1.4" fill="none"/><g transform="translate(14 22) scale(.62)">${dogInner({ age: 'pup' })}</g>`;
    else if (k === 'grown') inner = `<path d="M0 80 H120 V100 H0 Z" fill="#C9AE86"/><g transform="translate(6 10) scale(.8)">${dogInner({ sock: true })}</g>`;
    else if (k === 'baby') inner = `<path d="M0 80 H120 V100 H0 Z" fill="#C9AE86"/><g transform="translate(62 50)"><ellipse cx="22" cy="20" rx="26" ry="14" fill="#A9D8D3" stroke="${INK}" stroke-width="1"/><circle cx="6" cy="14" r="9" fill="#F3D7BF" stroke="${INK}" stroke-width="1"/><path d="M-2 10 Q6 2 14 10 Z" fill="#D9826A"/><path d="M3 15 q1.5 1 3 0" stroke="${INK}" stroke-width="1" fill="none"/></g><g transform="translate(-2 18) scale(.66)">${dogInner({})}</g>`;
    else inner = `<path d="M0 80 H120 V100 H0 Z" fill="#C9AE86"/><ellipse cx="62" cy="82" rx="50" ry="12" fill="#C98F4E"/><ellipse cx="62" cy="78" rx="40" ry="8" fill="#A9D8D3"/><g transform="translate(6 12) scale(.8)">${dogInner({ age: 'old' })}</g>`;
    return `<svg viewBox="0 0 120 100" aria-hidden="true"><rect width="120" height="100" fill="${PHOTO_BG[k] || '#FBF7EE'}"/>${inner}</svg>`;
  }

  /* ---------- 生命圈卡片的小圖 ---------- */
  const leaf = (c = '#7FAE8A', r = 0) => `<path d="M30 46 C14 40 12 20 30 10 C48 20 46 40 30 46 Z" fill="${c}" stroke="${INK}" stroke-width="1.4" transform="rotate(${r} 30 30)"/><path d="M30 44 V14" stroke="${INK}" stroke-width="1" opacity=".5" transform="rotate(${r} 30 30)"/>`;
  const RING = {
    seed: `<ellipse cx="30" cy="48" rx="22" ry="6" fill="#C9AE86"/><ellipse cx="30" cy="36" rx="8" ry="11" fill="#8A6E4B" stroke="${INK}" stroke-width="1.4"/><path d="M27 30 q3 -3 6 0" stroke="#C9AE86" stroke-width="1.4" fill="none"/>`,
    sprout: `<ellipse cx="30" cy="50" rx="22" ry="6" fill="#C9AE86"/><path d="M30 48 V28" stroke="#4F7F5C" stroke-width="3"/><path d="M30 30 C20 30 16 22 18 16 C26 16 30 22 30 30 Z M30 28 C40 28 44 20 42 14 C34 14 30 20 30 28 Z" fill="#7FAE8A" stroke="${INK}" stroke-width="1.2"/>`,
    flower: `<path d="M30 54 V30" stroke="#4F7F5C" stroke-width="3"/><path d="M30 44 q-10 -2 -12 -8 q8 0 12 6" fill="#7FAE8A"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="30" cy="12" rx="6" ry="9" fill="#F0B9A3" stroke="${INK}" stroke-width="1.1" transform="rotate(${a} 30 22)"/>`).join('')}<circle cx="30" cy="22" r="5" fill="#E9C15F" stroke="${INK}" stroke-width="1.1"/>`,
    fruit: `<path d="M30 14 V8" stroke="#8A6E4B" stroke-width="2.4"/><path d="M31 10 q8 -6 12 0 q-6 4 -12 0" fill="#7FAE8A"/><circle cx="30" cy="34" r="18" fill="#D9826A" stroke="${INK}" stroke-width="1.4"/><ellipse cx="25" cy="36" rx="3" ry="4.4" fill="#8A6E4B"/><ellipse cx="35" cy="36" rx="3" ry="4.4" fill="#8A6E4B"/><path d="M18 26 q4 -6 10 -7" stroke="#FBF7EE" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    leaftree: `<path d="M4 18 Q30 10 56 16" stroke="#8A6E4B" stroke-width="4" stroke-linecap="round" fill="none"/>${leaf('#7FAE8A', 180).replace(/translate\([^)]*\)/, '')}`,
    fallen: `<ellipse cx="30" cy="50" rx="24" ry="6" fill="#C9AE86"/>${leaf('#C98F4E', 70)}`,
    soil: `<path d="M4 54 Q30 22 56 54 Z" fill="#8A6E4B" stroke="${INK}" stroke-width="1.4"/><circle cx="22" cy="44" r="2" fill="#C98F4E"/><circle cx="36" cy="40" r="2" fill="#C98F4E"/><path d="M28 50 q4 -4 8 0 q4 4 8 0" stroke="#E88A8A" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    sapling: `<ellipse cx="30" cy="52" rx="22" ry="5" fill="#8A6E4B"/><path d="M30 50 V24" stroke="#8A6E4B" stroke-width="3"/><circle cx="30" cy="20" r="13" fill="#7FAE8A" stroke="${INK}" stroke-width="1.3"/><circle cx="20" cy="28" r="7" fill="#6A9A76"/><circle cx="40" cy="27" r="7" fill="#6A9A76"/>`,
    egg: `${leaf('#7FAE8A', 90)}<ellipse cx="26" cy="28" rx="4" ry="5" fill="#FBF7EE" stroke="${INK}" stroke-width="1.1"/><ellipse cx="35" cy="30" rx="4" ry="5" fill="#FBF7EE" stroke="${INK}" stroke-width="1.1"/>`,
    worm: `<path d="M8 44 H52" stroke="#8A6E4B" stroke-width="3" stroke-linecap="round"/>${[12, 20, 28, 36, 44].map((x, i) => `<circle cx="${x}" cy="${36 - (i % 2) * 2}" r="6" fill="#9CC37A" stroke="${INK}" stroke-width="1.1"/>`).join('')}<circle cx="47" cy="34" r="1.4" fill="${INK}"/>`,
    pupa: `<path d="M30 6 V12" stroke="#8A6E4B" stroke-width="2"/><path d="M30 12 C40 18 40 42 30 52 C20 42 20 18 30 12 Z" fill="#C9AE86" stroke="${INK}" stroke-width="1.4"/><path d="M24 26 h12 M23 34 h14 M25 42 h10" stroke="#8A6E4B" stroke-width="1.2"/>`,
    fly: `<path d="M30 20 V46" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M29 24 C14 6 2 18 10 30 C4 40 18 48 29 36 Z M31 24 C46 6 58 18 50 30 C56 40 42 48 31 36 Z" fill="#E9A23F" stroke="${INK}" stroke-width="1.3"/><circle cx="16" cy="22" r="3" fill="#FBF7EE"/><circle cx="44" cy="22" r="3" fill="#FBF7EE"/><path d="M30 20 l-5 -8 M30 20 l5 -8" stroke="${INK}" stroke-width="1.2"/>`
  };
  const ringArt = k => `<svg viewBox="0 0 60 60" aria-hidden="true">${RING[k] || ''}</svg>`;

  /* ---------- 想念罐：n 顆星星，越多越亮 ---------- */
  const JAR_SPOTS = [[50, 92], [34, 80], [66, 82], [48, 70], [30, 62], [68, 64], [52, 52], [38, 44], [62, 42]];
  function jar(n = 0, max = 6) {
    const lit = Math.min(1, n / Math.max(1, max));
    return `<svg viewBox="0 0 100 120" aria-hidden="true">
      <circle cx="50" cy="72" r="${30 + lit * 22}" fill="#F3D99A" opacity="${(.12 + lit * .5).toFixed(2)}"/>
      <path d="M26 30 H74 V36 Q86 42 86 60 V100 Q86 112 74 112 H26 Q14 112 14 100 V60 Q14 42 26 36 Z" fill="#DDEEEA" fill-opacity=".55"/>
      ${JAR_SPOTS.slice(0, n).map(([x, y], i) => star5(x, y, 7 + (i % 3), ['#F3D99A', '#E9C15F', '#FBF7EE'][i % 3], `stroke="${INK}" stroke-width=".8"`)).join('')}
      <path d="M26 30 H74 V36 Q86 42 86 60 V100 Q86 112 74 112 H26 Q14 112 14 100 V60 Q14 42 26 36 Z" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M22 60 Q22 46 30 42" fill="none" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <rect x="22" y="18" width="56" height="14" rx="4" fill="#C98F4E" stroke="${INK}" stroke-width="1.6"/>
      <path d="M30 18 V32 M40 18 V32 M50 18 V32 M60 18 V32 M70 18 V32" stroke="#8A5A2E" stroke-width="1"/></svg>`;
  }

  /* ---------- 想法貼紙（星空島） ---------- */
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    'stars-feel': { c: '#F6DDD3', n: '說出心情', why: '說出心裡的感覺。難過、想念、暖暖的，都可以說。', i: `<path d="M50 76 C28 62 22 48 28 38 C34 28 46 30 50 40 C54 30 66 28 72 38 C78 48 72 62 50 76 Z" fill="#FBF7EE" ${ST}/><circle cx="42" cy="48" r="2.2" fill="#2F2E38"/><circle cx="58" cy="48" r="2.2" fill="#2F2E38"/><path d="M44 57 Q50 61 56 57" fill="none" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/><path d="M40 53 q-2 5 0 7 q2 -2 0 -7 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1"/>` },
    'stars-draw': { c: '#3B4A6B', n: '畫出想念', why: '用星星連成一個圖，說出它讓你想起誰。', i: `<path d="M26 64 L40 38 L58 46 L74 30" fill="none" stroke="#F3D99A" stroke-width="2.6" stroke-linecap="round"/>${[[26, 64], [40, 38], [58, 46], [74, 30]].map(([x, y]) => star5(x, y, 7, '#FBF7EE', 'stroke="#2F2E38" stroke-width="1.4"')).join('')}<path d="M58 66 l16 -6 l-4 16 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/>` },
    'stars-life': { c: '#F3D99A', n: '看見一生', why: '把一個生命從開始到結束，排成一條路。', i: `<path d="M18 60 H82" ${ST}/><path d="M76 54 L84 60 L76 66" fill="none" ${ST}/>${[[24, 6], [42, 8.5], [60, 11]].map(([x, r]) => `<circle cx="${x}" cy="${48 - r}" r="${r}" fill="#FBF7EE" ${ST}/>`).join('')}<circle cx="76" cy="40" r="9" fill="#E6D3B0" ${ST}/>` },
    'stars-back': { c: '#DDE6EE', n: '往前問', why: '一直往前問：那之前呢？再之前呢？', i: `<circle cx="70" cy="50" r="10" fill="#FBF7EE" ${ST}/><circle cx="46" cy="50" r="7" fill="#FBF7EE" ${ST}/><circle cx="28" cy="50" r="4.5" fill="#FBF7EE" ${ST}/><path d="M22 34 Q50 18 78 34" fill="none" ${ST}/><path d="M22 34 L30 30 M22 34 L26 42" ${ST}/><text x="70" y="55" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="14" font-weight="700" fill="#B8533D">?</text>` },
    'stars-ring': { c: '#7FAE8A', n: '接力圈', why: '看見一件事結束的地方，也可能有新的開始。', i: `<path d="M50 24 A26 26 0 1 1 26 42" fill="none" stroke="#FBF7EE" stroke-width="6" stroke-linecap="round"/><path d="M50 24 A26 26 0 1 1 26 42" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round" transform="translate(-1.5 -1.5)"/><path d="M20 34 L26 44 L34 36" fill="none" ${ST}/><path d="M50 62 C40 58 40 46 50 40 C60 46 60 58 50 62 Z" fill="#E9C15F" ${ST}/>` },
    'stars-miss': { c: '#E4E1F0', n: '好好想念', why: '想念的時候，難過和溫暖，都可以放在心裡。', i: `<g transform="translate(22 14) scale(.56)">${strip(jar(5, 5))}</g>` },
    'stars-if': { c: '#F0B9A3', n: '想像實驗', why: '想像一個不一樣的世界，看看會發生什麼事。', i: `<path d="M28 60 C18 60 18 44 30 44 C30 30 50 26 56 38 C66 30 82 40 76 52 C84 58 76 68 66 64 L36 64 C32 66 28 64 28 60 Z" fill="#FBF7EE" ${ST}/><path d="M38 52 C38 44 48 44 50 52 C52 60 62 60 62 52 C62 44 52 44 50 52 C48 60 38 60 38 52 Z" fill="none" stroke="#B8533D" stroke-width="2.6"/><circle cx="30" cy="74" r="3.6" fill="#FBF7EE" ${ST}/>` },
    'stars-word': { c: '#A9D8D3', n: '一句心裡話', why: '對想念的人或動物，說一句心裡話；不想說，也可以放在心裡。', i: `<path d="M24 28 h52 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-30 l-12 10 v-10 h-10 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8z" fill="#FBF7EE" ${ST}/>${star5(50, 47, 11, '#E9C15F', 'stroke="#2F2E38" stroke-width="1.8" stroke-linejoin="round"')}` },
    'stars-badge': { c: '#3B4A6B', n: '口袋星星', why: '點亮星空島的燈塔。', badge: true, art: 'starsBadge' }
  });

  // 徽章：口袋星星（想念的時候，它會發光）
  function starsBadge() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：口袋星星">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#5E6F93" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="50" cy="50" r="36" fill="#2E3A5C"/>
      ${starField(3, 16, 64, 64).replace(/cx="(\d+)"/g, (m, v) => `cx="${18 + Number(v)}"`).replace(/cy="(\d+)"/g, (m, v) => `cy="${18 + Number(v)}"`)}
      <circle cx="50" cy="52" r="24" fill="#F3D99A" opacity=".3"/>
      ${star5(50, 52, 22, '#E9C15F', 'stroke="#2F2E38" stroke-width="1.8" stroke-linejoin="round"')}
      <text x="50" y="60" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="18" font-weight="700" fill="#B8533D">?</text>
      ${sparkle(76, 28, 5, '#FBF7EE')}${sparkle(26, 70, 4, '#FBF7EE')}
      <circle cx="50" cy="50" r="36" fill="none" stroke="#2F2E38" stroke-width="1.6" transform="translate(-2.5 -2.5)"/>
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'starsBadge') ? starsBadge() : baseSticker(id);

  /* ---------- 島內地圖（art.js 的 islandMap 會讀 ART.mapThemes） ---------- */
  const mtree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#8A6E4B" stroke-width="2.4"/><circle cx="0" cy="-4" r="${r}" fill="#5E7F7A"/><circle cx="-2" cy="-6" r="${r}" fill="none" stroke="#2F2E38" stroke-opacity=".55" stroke-width="1.1"/></g>`;
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    stars: { land: '#A7B1D1', hill: '#8F9AC0', deco: `${mtree(64, 236)}${mtree(330, 140)}${mtree(306, 440, 8)}${mtree(44, 410, 7)}${mtree(176, 382, 6)}
      <g transform="translate(272 300) scale(.42)">${tower(0, 60, 1, false)}</g>
      <g transform="translate(80 120) scale(.4)">${blanket(0, 0)}</g>
      <g transform="translate(100 420) scale(.5)">${scope(0, 0)}</g>
      <g transform="translate(250 452) scale(.32)">${strip(constellation('dog'))}</g>
      ${sparkle(60, 170, 6)}${sparkle(350, 240, 5)}${sparkle(150, 300, 4)}${sparkle(320, 96, 5)}${sparkle(40, 340, 4)}${sparkle(200, 230, 4, '#FBF7EE')}` }
  });

  /* ---------- 群島地圖上的島：暮色藍（tone: 'stars-dusk'）、望遠鏡和星星（landmark: 'stars-scope'） ---------- */
  const baseIsland = A.island;
  A.island = (shape, tone, landmark) => {
    if (tone !== 'stars-dusk' && landmark !== 'stars-scope') return baseIsland(shape, tone, landmark);
    let s = baseIsland(shape, tone === 'stars-dusk' ? 'green' : tone, landmark === 'stars-scope' ? 'none' : landmark);
    if (tone === 'stars-dusk') s = s.replace(/#7FAE8A/g, '#8E9CC2').replace(/#6A9A76/g, '#7483AE').replace(/#4F7F5C/g, '#5E7F7A');
    if (landmark === 'stars-scope' && tone !== 'locked') s = s.replace(/<\/svg>\s*$/, `<g transform="translate(58 6)">${scope(0, -2, .62)}${star5(30, 4, 6, '#E9C15F', `stroke="${INK}" stroke-width="1"`)}${sparkle(6, 8, 3.4, '#FBF7EE')}</g></svg>`);
    return s;
  };

  Object.assign(A, { starsOwl: owl, starsDog: dog, starsConstellation: constellation, starsShapes: SHAPES, starsPhoto: albumPhoto, starsRing: ringArt, starsJar: jar, starsBadge, starsStar: star5 });
})();
