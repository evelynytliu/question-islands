/* 問號群島 · 木匠島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西：
   角色（河狸木匠刨刨師傅、喜鵲市集管理員阿算）、場景、道具、貼紙、徽章、群島地圖上的島、島內地圖。
   所有新名字都加 carpenter 前綴，不改 art.js。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const strip = s => s.replace(/<\/?svg[^>]*>/g, '');

  /* ---------- 道具 ---------- */
  // 木頭小鳥：不會飛、不會叫，站在小木台上。worn = 被摸得舊舊的
  const birdInner = (worn = false) => `<ellipse cx="32" cy="45" rx="22" ry="3" fill="rgba(47,46,56,.12)"/>
    <rect x="15" y="36" width="34" height="7" rx="2" fill="#8A6E4B" stroke="${INK}" stroke-width="1.2"/>
    <path d="M30 36 V30" stroke="#8A6E4B" stroke-width="3"/>
    <path d="M14 22 L2 15 L5 29 Z" fill="${worn ? '#C9A06E' : '#D9A86A'}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="28" cy="24" rx="16" ry="10" fill="${worn ? '#C9A06E' : '#D9A86A'}" stroke="${INK}" stroke-width="1.2"/>
    <circle cx="45" cy="15" r="8" fill="${worn ? '#C9A06E' : '#D9A86A'}" stroke="${INK}" stroke-width="1.2"/>
    <path d="M52.5 13.5 L61 16 L52.5 18.5 Z" fill="#E9C15F" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>
    <circle cx="47" cy="13.5" r="1.7" fill="${INK}"/>
    <path d="M20 23 Q28 31 36 23" fill="none" stroke="#8A5A2E" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M18 18 q6 -2 10 0 M30 28 q4 1 7 -1" fill="none" stroke="#B3762E" stroke-width="1" stroke-linecap="round" opacity=".7"/>`;
  const woodBird = (worn = false) => `<svg viewBox="0 0 64 48" aria-hidden="true">${birdInner(worn)}</svg>`;

  // 小小椅子：只有一顆草莓高
  const tinyChair = () => `<svg viewBox="0 0 50 56" aria-hidden="true">
    <ellipse cx="25" cy="52" rx="18" ry="3" fill="rgba(47,46,56,.12)"/>
    <path d="M12 6 V30 M34 6 V30" stroke="#B3762E" stroke-width="4" stroke-linecap="round"/>
    <path d="M12 10 H34 M12 18 H34" stroke="#C98F4E" stroke-width="3"/>
    <rect x="8" y="28" width="32" height="7" rx="2" fill="#D9A86A" stroke="${INK}" stroke-width="1.2"/>
    <path d="M12 35 V50 M36 35 V50" stroke="#B3762E" stroke-width="4" stroke-linecap="round"/>
    <path d="M12 6 V30 M34 6 V30 M8 28 H40" fill="none" stroke="${INK}" stroke-width="1.1" transform="translate(-2 -2)" opacity=".8"/></svg>`;

  // 會唱歌的盒子：盒子上有洞，風吹過就「嗚嗚」地唱
  const windBox = (sing = true) => `<svg viewBox="0 0 64 60" aria-hidden="true">
    ${sing ? `<path d="M46 14 q6 -4 4 -10 M52 20 q8 -3 8 -10" fill="none" stroke="#3F6F79" stroke-width="1.6" stroke-linecap="round"/><text x="8" y="12" font-family="Huninn,sans-serif" font-size="12" fill="#B8533D">♪</text><text x="54" y="34" font-family="Huninn,sans-serif" font-size="11" fill="#B8533D">♪</text>` : ''}
    <rect x="8" y="18" width="42" height="36" rx="3" fill="#C98F4E" stroke="${INK}" stroke-width="1.3"/>
    <path d="M8 26 H50" stroke="#8A5A2E" stroke-width="1.3"/>
    <circle cx="18" cy="38" r="4" fill="#5A3E26"/><circle cx="30" cy="42" r="3" fill="#5A3E26"/><circle cx="41" cy="36" r="4.4" fill="#5A3E26"/>
    <path d="M12 48 q6 -2 12 0 M30 50 q6 -2 12 0" stroke="#B3762E" stroke-width="1" fill="none"/>
    <rect x="8" y="18" width="42" height="36" rx="3" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-2.5 -2.5)" opacity=".8"/></svg>`;

  // 一綑船槳
  const oarsInner = (n = 5) => Array.from({ length: n }, (_, i) => {
    const x = 14 + i * 13, r = (i - (n - 1) / 2) * 4;
    return `<g transform="rotate(${r} ${x} 86)"><path d="M${x} 86 V26" stroke="#B3762E" stroke-width="4" stroke-linecap="round"/><path d="M${x - 6} 26 Q${x} 2 ${x + 6} 26 Q${x} 32 ${x - 6} 26 Z" fill="#D9A86A" stroke="${INK}" stroke-width="1.2"/></g>`;
  }).join('') + '<path d="M6 70 H84" stroke="#B8533D" stroke-width="4"/>';
  const oars = (n = 5) => `<svg viewBox="0 0 90 92" aria-hidden="true">${oarsInner(n)}</svg>`;

  // 路邊的石頭；lift = 掀起來，看到下面螞蟻的家
  const stone = (lift = false) => `<svg viewBox="0 0 140 96" aria-hidden="true">
    <path d="M6 78 H134" stroke="#B3966C" stroke-width="2"/>
    ${lift ? `<path d="M22 78 Q70 60 118 78" fill="#C9AE86" stroke="${INK}" stroke-width="1.2"/>
      <path d="M58 78 V70 Q66 62 74 70 V78 Z" fill="#8A6E4B" stroke="${INK}" stroke-width="1"/><circle cx="71" cy="74" r="1" fill="#E9C15F"/>
      ${[[36, 76], [46, 73], [90, 74], [100, 76], [82, 72]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="1.8" fill="${INK}"/><circle cx="3" r="1.5" fill="${INK}"/><circle cx="-3" r="1.5" fill="${INK}"/></g>`).join('')}
      <g transform="translate(70 30) rotate(-14)"><path d="M-46 8 C-44 -18 44 -22 48 6 C40 18 -38 20 -46 8 Z" fill="#9C9A92" stroke="${INK}" stroke-width="1.3"/><path d="M-20 -6 q10 -4 18 0" stroke="#C8C5BC" stroke-width="2" fill="none"/></g>
      <path d="M40 8 l-4 -6 M70 4 V-2 M100 8 l4 -6" stroke="#B8533D" stroke-width="1.6" stroke-linecap="round"/>`
    : `<path d="M22 78 C22 44 118 40 118 78 Z" fill="#9C9A92" stroke="${INK}" stroke-width="1.3"/><path d="M44 58 q12 -6 24 0" stroke="#C8C5BC" stroke-width="2.4" fill="none"/>
      <path d="M22 78 C22 44 118 40 118 78" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-2.5 -2.5)" opacity=".8"/>`}</svg>`;

  // 換個用法：阿算「沒用堆」裡的東西
  const ITEMS = {
    bucket: `<path d="M14 18 H58 L52 64 H20 Z" fill="#C98F4E" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><path d="M16 30 H56 M18 48 H54" stroke="#8A5A2E" stroke-width="2"/><ellipse cx="36" cy="18" rx="22" ry="5" fill="#8A5A2E" stroke="${INK}" stroke-width="1.2"/><circle cx="30" cy="56" r="3.4" fill="${INK}"/><path d="M30 60 q-1 6 1 10" stroke="#A9D8D3" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    oar: `<g transform="rotate(-24 40 40)"><path d="M40 72 V30" stroke="#B3762E" stroke-width="5" stroke-linecap="round"/><path d="M34 30 L38 24 L42 28 L46 22 L46 30 Z" fill="#D9A86A" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/></g><g transform="translate(46 6) rotate(30)"><path d="M0 22 Q6 -4 14 20 L10 16 L6 22 L2 17 Z" fill="#D9A86A" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/></g>`,
    leaf: `<path d="M10 60 C6 30 30 8 66 10 C70 40 50 64 10 60 Z" fill="#7FAE8A" stroke="${INK}" stroke-width="1.4"/><path d="M12 58 C30 44 46 28 64 12 M28 46 L24 30 M40 36 L52 40 M48 28 L44 16" fill="none" stroke="#4F7F5C" stroke-width="1.6" stroke-linecap="round"/>`,
    sock: `<path d="M26 8 H48 V40 Q48 46 54 50 L62 56 Q70 64 60 70 Q54 74 46 68 L28 54 Q22 48 24 40 Z" fill="#F0B9A3" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><path d="M26 8 H48 V16 H26 Z" fill="#B8533D"/><path d="M28 24 H46 M28 32 H46" stroke="#FBF7EE" stroke-width="3"/><circle cx="58" cy="62" r="3" fill="#F7F1E5" stroke="${INK}" stroke-width="1"/>`,
    bowl: `<path d="M8 30 H64 Q62 62 36 62 Q10 62 8 30 Z" fill="#A9D8D3" stroke="${INK}" stroke-width="1.4"/><ellipse cx="36" cy="30" rx="28" ry="6" fill="#DDEEEA" stroke="${INK}" stroke-width="1.2"/><path d="M40 31 L36 40 L42 46 L38 58" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 42 q6 4 12 2" stroke="#FBF7EE" stroke-width="2" fill="none"/>`
  };
  const item = k => `<svg viewBox="0 0 72 76" aria-hidden="true">${ITEMS[k] || ''}</svg>`;

  // 有用機裡的東西（點一下，就被收進機器）
  const THINGS = {
    flower: `<path d="M30 52 V30" stroke="#4F7F5C" stroke-width="3"/><path d="M30 44 q-10 -2 -12 -10 q10 0 12 8" fill="#7FAE8A"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="30" cy="16" rx="6" ry="9" fill="#F0B9A3" stroke="${INK}" stroke-width="1" transform="rotate(${a} 30 24)"/>`).join('')}<circle cx="30" cy="24" r="5" fill="#E9C15F" stroke="${INK}" stroke-width="1"/>`,
    rainbow: `${['#D9826A', '#E9C15F', '#7FAE8A', '#A9D8D3'].map((c, i) => `<path d="M${6 + i * 5} 48 A${24 - i * 5} ${24 - i * 5} 0 0 1 ${54 - i * 5} 48" fill="none" stroke="${c}" stroke-width="5"/>`).join('')}<path d="M2 50 q6 -8 14 -2 q6 -6 12 2 Z M36 50 q6 -8 12 -2 q8 -4 10 4 Z" fill="#FBF7EE" stroke="${INK}" stroke-width="1"/>`,
    joke: `<path d="M8 12 H52 a6 6 0 0 1 6 6 V36 a6 6 0 0 1 -6 6 H26 L16 52 V42 H8 a6 6 0 0 1 -6 -6 V18 a6 6 0 0 1 6 -6 Z" fill="#FBF7EE" stroke="${INK}" stroke-width="1.4"/><text x="30" y="34" text-anchor="middle" font-family="Huninn,sans-serif" font-size="15" fill="#B8533D">哈哈</text>`,
    candle: `<path d="M8 40 H52 V54 H8 Z" fill="#F0B9A3" stroke="${INK}" stroke-width="1.3"/><path d="M8 40 Q14 46 20 40 Q26 46 32 40 Q38 46 44 40 Q48 44 52 40" fill="#FBF7EE" stroke="${INK}" stroke-width="1"/><rect x="27" y="22" width="6" height="18" fill="#A9D8D3" stroke="${INK}" stroke-width="1"/><path d="M30 10 Q36 18 30 22 Q24 18 30 10 Z" fill="#E9C15F" stroke="#B8533D" stroke-width="1"/>`,
    story: `<path d="M6 14 H28 Q30 14 30 16 V52 Q30 50 28 50 H6 Z M54 14 H32 Q30 14 30 16 V52 Q30 50 32 50 H54 Z" fill="#FBF7EE" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><path d="M11 24 H25 M11 31 H25 M35 24 H49 M35 31 H49" stroke="#C9AE86" stroke-width="2"/><path d="M42 40 l2 -5 l2 5 l5 0 l-4 3 l2 5 l-5 -3 l-5 3 l2 -5 l-4 -3 Z" fill="#E9C15F"/>`,
    bird: `<g transform="translate(-2 6) scale(.95)">${birdInner()}</g>`
  };
  const thing = k => `<svg viewBox="0 0 60 60" aria-hidden="true">${THINGS[k] || ''}</svg>`;

  // 有用機：阿算發明的機器，把「沒用的東西」收進去
  const machine = (n = 0) => `<svg viewBox="0 0 160 130" aria-hidden="true">
    <path d="M20 40 L50 10 H74 L58 40 Z" fill="#C9C3B5" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="18" y="40" width="124" height="74" rx="8" fill="#E6D3B0" stroke="${INK}" stroke-width="1.4"/>
    <rect x="36" y="54" width="60" height="24" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/>
    <text x="66" y="71" text-anchor="middle" font-family="Huninn,sans-serif" font-size="13" fill="#B8533D">有用機</text>
    <circle cx="118" cy="62" r="9" fill="#E9C15F" stroke="${INK}" stroke-width="1.2"/><path d="M118 62 L124 56" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${40 + i * 12}" cy="96" r="4" fill="${i < n ? '#B8533D' : '#FBF7EE'}" stroke="${INK}" stroke-width="1"/>`).join('')}
    <rect x="110" y="20" width="14" height="20" fill="#9C9A92" stroke="${INK}" stroke-width="1.2"/>
    ${n ? `<path d="M117 16 q-6 -6 0 -10 q6 -4 2 -8" fill="none" stroke="#9C9A92" stroke-width="3" stroke-linecap="round" opacity=".7"/>` : ''}
    <rect x="28" y="114" width="14" height="10" fill="#8A6E4B"/><rect x="118" y="114" width="14" height="10" fill="#8A6E4B"/>
    <rect x="18" y="40" width="124" height="74" rx="8" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-3 -3)" opacity=".8"/></svg>`;

  // 歪歪的大樹（山坡上，大家在樹下休息）
  const bigTree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M70 160 C60 130 84 110 70 86 C58 66 78 50 92 40 L104 46 C92 58 80 70 92 90 C104 112 86 132 96 160 Z" fill="#8A6E4B"/>
    <path d="M84 70 C70 64 56 66 44 58 M92 88 C108 82 120 70 132 66" fill="none" stroke="#8A6E4B" stroke-width="9" stroke-linecap="round"/>
    <circle cx="80" cy="104" r="5" fill="#5A3E26"/><circle cx="90" cy="64" r="4" fill="#5A3E26"/>
    <path d="M74 120 q6 4 12 0 M80 142 q4 3 9 0" stroke="#5A3E26" stroke-width="1.4" fill="none"/>
    <circle cx="30" cy="40" r="40" fill="#6A9A76"/><circle cx="96" cy="14" r="50" fill="#7FAE8A"/><circle cx="160" cy="40" r="42" fill="#6A9A76"/><circle cx="110" cy="56" r="34" fill="#7FAE8A"/>
    <path d="M70 160 C60 130 84 110 70 86 C58 66 78 50 92 40 M104 46 C92 58 80 70 92 90 C104 112 86 132 96 160" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)" opacity=".8"/>
    <path d="M-8 44 A40 40 0 0 1 56 8 A50 50 0 0 1 140 -6 A42 42 0 0 1 200 40" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)" opacity=".6"/></g>`;

  // 刨刨的木工房（外面看）
  const workshop = (x, y, s = 1, lit = false) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="30" width="110" height="70" fill="#D9A86A"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M0 ${42 + i * 13} H110" stroke="#B3762E" stroke-width="1.4"/>`).join('')}
    <path d="M-10 34 L55 0 L120 34 Z" fill="#7FAE8A"/>
    <rect x="14" y="48" width="32" height="26" fill="${lit ? '#F3D99A' : '#DDEEEA'}" stroke="#8A5A2E" stroke-width="3"/>
    <rect x="66" y="52" width="28" height="48" fill="#8A5A2E"/><circle cx="88" cy="78" r="2" fill="#E9C15F"/>
    <rect x="26" y="12" width="58" height="16" rx="2" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/>
    <text x="55" y="24.5" text-anchor="middle" font-family="Huninn,sans-serif" font-size="11" fill="#B8533D">刨刨木工</text>
    <path d="M0 30 H110 V100 H0 Z M-10 34 L55 0 L120 34" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)" stroke-linejoin="round"/></g>`;

  // 市集攤位
  const stall = (x, y, s, title, roof) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M8 30 V110 M172 30 V110" stroke="#8A6E4B" stroke-width="6"/>
    <path d="M-6 30 H186 L174 6 H6 Z" fill="${roof}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-6 + i * 32} 30 q16 12 32 0" fill="${i % 2 ? '#FBF7EE' : roof}" stroke="${INK}" stroke-width="1"/>`).join('')}
    <rect x="0" y="74" width="180" height="36" fill="#C9A06E" stroke="${INK}" stroke-width="1.3"/>
    <path d="M0 84 H180" stroke="#8A5A2E" stroke-width="1.4"/>
    <rect x="44" y="-16" width="92" height="20" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/>
    <text x="90" y="-1" text-anchor="middle" font-family="Huninn,sans-serif" font-size="13" fill="#B8533D">${title}</text></g>`;

  // 刨刨的地上：木屑一捲一捲
  const shavings = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#D9A86A" stroke-width="3" stroke-linecap="round">
    <path d="M0 0 q8 -10 14 0 q-6 6 -10 0"/><path d="M24 6 q10 -12 18 0 q-8 6 -12 0"/><path d="M50 -2 q8 -8 14 2"/></g>`;

  /* ---------- 角色 ---------- */
  // 刨刨師傅：河狸木匠。珊瑚色頭巾、芥末黃圍裙、耳朵上夾一支鉛筆。
  // o.hold = 'bird' | 'box' | 'oar'；o.tired = 眼睛快閉起來；o.wow = 嘴巴張開
  function beaver(o = {}) {
    const eyes = o.tired
      ? '<path d="M47 45 Q51 48 55 45 M65 45 Q69 48 73 45" fill="none" stroke="#2F2E38" stroke-width="1.8" stroke-linecap="round"/>'
      : '<circle cx="51" cy="44" r="2.7" fill="#2F2E38"/><circle cx="69" cy="44" r="2.7" fill="#2F2E38"/><circle cx="51.9" cy="43" r=".9" fill="#FBF7EE"/><circle cx="69.9" cy="43" r=".9" fill="#FBF7EE"/>';
    const mouth = o.wow
      ? '<ellipse cx="60" cy="62" rx="3.4" ry="3.8" fill="#2F2E38"/>'
      : '<path d="M54 58 Q60 62 66 58" fill="none" stroke="#2F2E38" stroke-width="1.5" stroke-linecap="round"/>';
    const hold = o.hold === 'bird' ? `<g transform="translate(38 84) scale(.68)">${birdInner()}</g>`
      : o.hold === 'box' ? `<g transform="translate(40 80) scale(.62)">${strip(windBox(false))}</g>`
      : o.hold === 'oar' ? `<g transform="translate(66 34) rotate(18)"><path d="M0 0 V80" stroke="#B3762E" stroke-width="4" stroke-linecap="round"/><path d="M-7 58 Q0 92 7 58 Z" fill="#D9A86A" stroke="${INK}" stroke-width="1.2"/></g>` : '';
    return `<svg viewBox="0 0 120 140" role="img" aria-label="河狸刨刨師傅">
  <ellipse cx="60" cy="136" rx="34" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M80 116 C96 108 118 112 116 126 C114 138 92 136 80 128 Z" fill="#6B5238"/>
  <path d="M90 116 L104 134 M100 114 L112 128 M86 124 L110 118 M84 130 L112 126" stroke="#8A6E4B" stroke-width="1.2"/>
  <ellipse cx="46" cy="132" rx="11" ry="5" fill="#6B5238"/><ellipse cx="74" cy="132" rx="11" ry="5" fill="#6B5238"/>
  <path d="M32 132 C24 100 30 74 60 70 C90 74 96 100 88 132 Z" fill="#A0724E"/>
  <ellipse cx="60" cy="110" rx="18" ry="20" fill="#E6D3B0"/>
  <path d="M42 90 H78 L81 128 Q60 134 39 128 Z" fill="#E9C15F"/>
  <path d="M46 90 L42 74 M74 90 L78 74" stroke="#C99E3A" stroke-width="2.4"/>
  <rect x="52" y="104" width="16" height="12" rx="2" fill="none" stroke="#C99E3A" stroke-width="1.6"/>
  <path d="M56 104 V96" stroke="#B8533D" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="42" cy="100" rx="7" ry="9" fill="#8A5A3A"/><ellipse cx="78" cy="100" rx="7" ry="9" fill="#8A5A3A"/>
  ${hold}
  <circle cx="40" cy="28" r="6.5" fill="#8A5A3A"/><circle cx="80" cy="28" r="6.5" fill="#8A5A3A"/>
  <circle cx="60" cy="48" r="24" fill="#A0724E"/>
  <path d="M37 38 Q60 18 83 38 L81 30 Q60 12 39 30 Z" fill="#D9826A"/>
  <path d="M82 32 L94 28 L90 38 Z" fill="#D9826A"/>
  <g transform="translate(76 18) rotate(30)"><rect width="4" height="20" fill="#E9C15F" stroke="#2F2E38" stroke-width=".8"/><path d="M0 20 L2 25 L4 20 Z" fill="#2F2E38"/></g>
  <ellipse cx="60" cy="56" rx="14" ry="10" fill="#E6D3B0"/>
  ${eyes}
  <path d="M46 38.5 Q51 36.5 55 38 M65 38 Q69 36.5 74 38.5" fill="none" stroke="#5A3E26" stroke-width="1.4" stroke-linecap="round"/>
  <ellipse cx="60" cy="52" rx="4.6" ry="3.2" fill="#2F2E38"/>
  ${mouth}
  <rect x="56" y="${o.wow ? 57 : 59.5}" width="8" height="7" rx="1.2" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/><path d="M60 ${o.wow ? 57 : 59.5} v7" stroke="#2F2E38" stroke-width=".8"/>
  <circle cx="45" cy="54" r="3.6" fill="#D9826A" opacity=".35"/><circle cx="75" cy="54" r="3.6" fill="#D9826A" opacity=".35"/>
  ${mis('<path d="M32 132 C24 100 30 74 56 70"/><path d="M37 40 A24 24 0 0 1 83 40"/><path d="M80 116 C96 108 118 112 116 126"/>')}
  </svg>`;
  }

  // 阿算：喜鵲，有用市集的管理員。拿一把尺，什麼都想量一量。
  // o.sorry = 低著頭；o.hold = 'bird'（拿出那隻舊舊的木頭小鳥）
  function magpie(o = {}) {
    const sorry = !!o.sorry;
    const headG = `<circle cx="50" cy="44" r="17" fill="#3B3A48"/>
      <path d="M35 41 L16 46 L35 51 Z" fill="#2F2E38"/><path d="M18 46 L34 46.5" stroke="#5A5966" stroke-width="1"/>
      <circle cx="45" cy="40" r="5" fill="#FBF7EE"/>${sorry ? '<path d="M42 41 Q45 43 48 41" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/>' : '<circle cx="44.6" cy="40.4" r="2.6" fill="#2F2E38"/><circle cx="45.4" cy="39.4" r=".8" fill="#FBF7EE"/>'}
      <circle cx="53" cy="50" r="3.2" fill="#D9826A" opacity=".55"/>
      <path d="M56 28 L60 20 L62 29" fill="#3B3A48" stroke="#3B3A48" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="50" cy="44" r="17" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-2.5 -2.5)" opacity=".7"/>`;
    const head = sorry ? `<g transform="rotate(20 50 58) translate(2 8)">${headG}</g>` : headG;
    const ruler = sorry ? '' : `<g transform="translate(20 60) rotate(-28)"><rect x="0" y="0" width="9" height="46" rx="1" fill="#E9C15F" stroke="${INK}" stroke-width="1.1"/>${[6, 12, 18, 24, 30, 36, 42].map((y, i) => `<path d="M0 ${y} H${i % 2 ? 3 : 5}" stroke="${INK}" stroke-width=".9"/>`).join('')}</g>`;
    const hold = o.hold === 'bird' ? `<g transform="translate(22 70) scale(.62)">${birdInner(true)}</g>` : '';
    return `<svg viewBox="0 0 120 130" role="img" aria-label="喜鵲阿算">
  <ellipse cx="66" cy="124" rx="30" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M58 104 V120 M72 104 V120" stroke="#5A5966" stroke-width="3" stroke-linecap="round"/>
  <path d="M51 121 H63 M66 121 H78" stroke="#5A5966" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M84 92 L118 108 L112 118 L80 102 Z" fill="#3B3A48"/><path d="M88 96 L114 110" stroke="#5E8CA8" stroke-width="3"/>
  <ellipse cx="64" cy="86" rx="28" ry="22" fill="#3B3A48"/>
  <path d="M42 84 C42 100 54 108 66 108 C78 108 84 98 80 88 C70 94 52 94 42 84 Z" fill="#FBF7EE"/>
  <path d="M40 88 C36 72 38 60 42 52 L60 54 C56 64 56 74 60 82 Z" fill="#3B3A48"/>
  <path d="M64 70 C80 64 100 74 98 92 C88 98 74 96 64 88 Z" fill="#5E8CA8"/>
  <path d="M70 80 Q82 76 92 82" stroke="#FBF7EE" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M44 60 Q54 66 62 60 L61 67 Q53 72 45 67 Z" fill="#E9C15F"/>
  ${ruler}${hold}
  ${head}
  ${mis('<path d="M92 98 C86 108 74 110 62 109 C50 108 42 100 40 88"/><path d="M84 92 L118 108 L112 118"/>')}
  </svg>`;
  }

  /* ---------- 場景 ---------- */
  const wallIn = (sky, id) => {
    const night = sky === 3;
    return `<rect width="724" height="320" fill="${night ? '#B79C78' : '#EBD5B0'}"/>` +
      [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M0 ${30 + i * 30} H724" stroke="${night ? '#9C8262' : '#D9BF94'}" stroke-width="2"/>`).join('') +
      `<path d="M0 238 H724 V320 H0 Z" fill="#C9A06E"/><path d="M0 238 H724" stroke="${INK}" stroke-width="1.2" opacity=".5"/><path d="M0 270 H724 M0 300 H724" stroke="#B3866A" stroke-width="1.4"/>` +
      `<rect x="120" y="40" width="130" height="96" fill="url(#${id})"/>${night ? '<circle cx="216" cy="70" r="12" fill="#F7F1E5"/>' : ''}<path d="M185 40 V136 M120 88 H250" stroke="#8A5A2E" stroke-width="5"/><rect x="120" y="40" width="130" height="96" fill="none" stroke="#8A5A2E" stroke-width="8"/><rect x="120" y="40" width="130" height="96" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-4 -4)"/>`;
  };
  const SCENES = {
    // 有用市集：左邊是「有用攤」，右邊是刨刨的攤位，上面掛著市集的牌子
    market: () => `<path d="M100 30 Q362 70 640 30" fill="none" stroke="#8A6E4B" stroke-width="1.6"/>` +
      `<g transform="translate(296 34) rotate(-2)"><rect width="132" height="28" rx="4" fill="#FBF7EE" stroke="${INK}" stroke-width="1.3"/><text x="66" y="20" text-anchor="middle" font-family="Huninn,sans-serif" font-size="17" fill="#B8533D">有用市集</text></g>` +
      [130, 190, 250, 470, 530, 590].map((x, i) => `<path d="M${x} ${36 + Math.round(18 * Math.sin((x - 100) / 540 * Math.PI))} l8 14 l8 -14 Z" fill="${['#E9C15F', '#D9826A', '#A9D8D3'][i % 3]}"/>`).join('') +
      stall(110, 108, .9, '有用攤', '#A9D8D3') +
      `<g transform="translate(130 150) scale(.7)">${oarsInner(5)}</g>` +
      `<g transform="translate(212 152) scale(.44)">${ITEMS.bucket}</g><g transform="translate(240 156) scale(.4)">${ITEMS.bucket}</g>` +
      stall(410, 108, .95, '刨刨木工', '#E9C15F') +
      `<g transform="translate(424 152) scale(.52)">${strip(tinyChair())}</g>` +
      `<g transform="translate(486 146) scale(.62)">${strip(windBox())}</g>` +
      `<g transform="translate(556 156) scale(.66)">${birdInner()}</g>`,
    // 木工房裡面
    shop: (sky, id) => wallIn(sky, id) +
      `<g transform="translate(330 60)"><rect width="200" height="12" rx="2" fill="#8A6E4B"/>` +
      `<g transform="translate(14 12)"><path d="M0 0 V10" stroke="${INK}" stroke-width="1.4"/><path d="M-6 10 H40 L34 34 H-6 Z" fill="#C9C3B5" stroke="${INK}" stroke-width="1.2"/><rect x="-14" y="10" width="10" height="26" rx="3" fill="#B3762E"/></g>` +
      `<g transform="translate(78 12)"><path d="M10 0 V10" stroke="${INK}" stroke-width="1.4"/><rect x="0" y="10" width="20" height="10" fill="#9C9A92" stroke="${INK}" stroke-width="1.2"/><rect x="8" y="20" width="5" height="34" fill="#B3762E"/></g>` +
      `<g transform="translate(124 12)"><path d="M14 0 V10" stroke="${INK}" stroke-width="1.4"/><rect x="0" y="10" width="34" height="12" rx="3" fill="#D9A86A" stroke="${INK}" stroke-width="1.2"/><rect x="10" y="4" width="8" height="8" rx="2" fill="#8A5A2E"/></g>` +
      `<g transform="translate(176 12)"><path d="M6 0 V10" stroke="${INK}" stroke-width="1.4"/><rect x="0" y="10" width="12" height="42" fill="#E9C15F" stroke="${INK}" stroke-width="1"/></g></g>` +
      `<rect x="300" y="178" width="290" height="16" rx="3" fill="#B3762E"/><rect x="312" y="194" width="14" height="50" fill="#8A5A2E"/><rect x="564" y="194" width="14" height="50" fill="#8A5A2E"/>` +
      `<rect x="300" y="178" width="290" height="16" rx="3" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-2.5 -2.5)"/>` +
      `<g transform="translate(320 140) scale(.6)">${strip(tinyChair())}</g><g transform="translate(372 132) scale(.7)">${strip(windBox(sky !== 3))}</g><g transform="translate(436 142) scale(.62)">${birdInner()}</g>` +
      shavings(140, 286, 1.2) + shavings(380, 300) + shavings(600, 280, .9),
    // 山坡上的大樹
    hill: () => `<path d="M0 232 C160 160 460 150 724 220 V320 H0 Z" fill="#9CC39E"/><path d="M0 232 C160 160 460 150 724 220" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".5"/>` +
      bigTree(400, 22, 1) + `<g transform="translate(150 196) scale(.5)"><rect x="0" y="0" width="190" height="14" rx="3" fill="#C9AE86"/><rect x="14" y="14" width="10" height="34" fill="#8A6E4B"/><rect x="166" y="14" width="10" height="34" fill="#8A6E4B"/></g>` +
      [[120, 262], [300, 290], [620, 270]].map(([x, y]) => `<path d="M${x} ${y} q4 -8 8 0 M${x + 6} ${y} q4 -10 8 0" stroke="#4F7F5C" stroke-width="2" fill="none" stroke-linecap="round"/>`).join(''),
    // 起風的晚上：海浪很大，木工房的窗台上放著唱歌的盒子
    storm: sky => `<path d="M0 170 H724 V250 H0 Z" fill="#4A5A76"/>` +
      [[60, 190], [200, 210], [360, 186], [520, 206], [640, 192]].map(([x, y]) => `<path d="M${x} ${y} q16 -16 32 0 q16 -16 32 0" fill="none" stroke="#DDEEEA" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`).join('') +
      `<path d="M0 248 H724 V320 H0 Z" fill="#7A6E5E"/>` +
      workshop(430, 120, 1.3, true) + `<g transform="translate(456 152) scale(.5)">${strip(windBox(true))}</g>` +
      Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 53) % 724} ${(i * 37) % 160 + 10} l-8 18" stroke="#DDEEEA" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`).join('') +
      `<path d="M80 110 q30 -10 60 0 M90 124 q40 -12 80 0" fill="none" stroke="#DDEEEA" stroke-width="2" stroke-linecap="round" opacity=".6"/>`,
    // 碼頭：一排一排的船槳
    dock: sky => `<path d="M0 160 H724 V250 H0 Z" fill="${sky === 3 ? '#4A5A76' : '#A9D8D3'}"/>` +
      `<path d="M0 250 H724 V320 H0 Z" fill="#C9AE86"/><path d="M0 254 H724 M0 280 H724 M0 304 H724" stroke="#A88F68" stroke-width="2"/>` +
      `<g transform="translate(120 150)"><path d="M0 40 L130 40 L114 62 L16 62 Z" fill="#D9826A" stroke="${INK}" stroke-width="1.3"/></g>` +
      `<g transform="translate(470 156)"><path d="M0 40 L110 40 L96 60 L14 60 Z" fill="#7FAE8A" stroke="${INK}" stroke-width="1.3"/></g>` +
      [300, 360, 420].map((x, i) => `<g transform="translate(${x} ${150 + i * 4}) scale(.9)">${oarsInner(5)}</g>`).join('')
  };
  const baseBg = A.bg;
  A.bg = (kind, sky = 0) => {
    const k = /^carpenter-(\w+)$/.exec(kind || '');
    if (!k || !SCENES[k[1]]) return baseBg(kind, sky);
    const svg = baseBg(kind, sky), id = 'sk' + kind + sky;
    return svg.replace(/<\/svg>\s*$/, SCENES[k[1]](sky, id) + '</svg>');
  };

  /* ---------- 想法貼紙（木匠島） ---------- */
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    'carpenter-look': { c: '#F3D99A', n: '再看一眼', why: '覺得沒用的東西，多看一眼，找到大家喜歡它的地方。', i: `<g transform="translate(20 26) scale(.95)">${birdInner()}</g><path d="M74 24 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/>` },
    'carpenter-forwho': { c: '#A9D8D3', n: '對誰有用', why: '想一想：有用，是對誰有用？什麼時候有用？', i: `<path d="M24 70 C24 40 76 36 76 70 Z" fill="#C8C5BC" ${ST}/><path d="M44 70 V60 Q50 54 56 60 V70 Z" fill="#8A6E4B" ${ST}/><circle cx="34" cy="74" r="2.4" fill="#2F2E38"/><circle cx="66" cy="74" r="2.4" fill="#2F2E38"/><path d="M24 74 H76" ${ST}/>` },
    'carpenter-newuse': { c: '#7FAE8A', n: '換個用法', why: '一樣東西，換個用法想，就變得不一樣。', i: `<path d="M32 48 H68 L64 76 H36 Z" fill="#C98F4E" ${ST}/><ellipse cx="50" cy="48" rx="18" ry="4" fill="#8A5A2E" ${ST}/><path d="M50 46 V28" ${ST}/>${[0, 90, 180, 270].map(a => `<ellipse cx="50" cy="20" rx="5" ry="7" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1.6" transform="rotate(${a} 50 27)"/>`).join('')}<circle cx="50" cy="27" r="4" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.6"/>` },
    'carpenter-imagine': { c: '#F0B9A3', n: '想像看看', why: '想像一個不一樣的世界，看看會發生什麼事。', i: `<path d="M28 60 C18 60 18 44 30 44 C30 30 50 26 56 38 C66 30 82 40 76 52 C84 58 76 68 66 64 L36 64 C32 66 28 64 28 60 Z" fill="#FBF7EE" ${ST}/><circle cx="30" cy="74" r="3.6" fill="#FBF7EE" ${ST}/><path d="M38 56 Q52 44 66 56 Z" fill="#7FAE8A" stroke="#2F2E38" stroke-width="1.6"/><path d="M52 50 V42 L58 45 L52 47" fill="#D9826A" stroke="#2F2E38" stroke-width="1.4"/>` },
    'carpenter-kindword': { c: '#F6DDD3', n: '回一句好話', why: '有人說出不好意思的事，你回他一句好話。', i: `<path d="M24 28 h52 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-30 l-12 10 v-10 h-10 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8z" fill="#FBF7EE" ${ST}/><path d="M50 60 C38 52 36 44 40 40 C43 37 48 38 50 43 C52 38 57 37 60 40 C64 44 62 52 50 60 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.8" stroke-linejoin="round"/>` },
    'carpenter-badge': { c: '#E6D3B0', n: '木頭小鳥', why: '點亮木匠島的燈塔。', badge: true, art: 'carpenterBadge' }
  });

  // 徽章：木頭小鳥（不會飛，可是大家都捨不得）
  function carpenterBadge() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：木頭小鳥">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#B3762E" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="50" cy="50" r="34" fill="#F3E3C8"/>
      <path d="M22 66 q8 -10 14 0 q-6 6 -10 0 M64 70 q10 -12 18 0" fill="none" stroke="#D9A86A" stroke-width="2.4" stroke-linecap="round"/>
      <g transform="translate(18 24)">${birdInner()}</g>
      <path d="M76 22 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="50" cy="50" r="34" fill="none" stroke="#2F2E38" stroke-width="1.6" transform="translate(-2.5 -2.5)"/>
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'carpenterBadge') ? carpenterBadge() : baseSticker(id);

  /* ---------- 選擇卡上的小圖示 ---------- */
  Object.assign(A.icons, {
    'carpenter-oar': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><g transform="translate(8 6) scale(.46)">${oarsInner(3)}</g></svg>`,
    'carpenter-keep': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F3E3B0"/><g transform="translate(9 14) scale(.6)">${birdInner()}</g></svg>`,
    'carpenter-both': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><g transform="translate(6 8) scale(.36)">${oarsInner(2)}</g><g transform="translate(22 20) scale(.48)">${birdInner()}</g></svg>`
  });

  /* ---------- 島內地圖（art.js 的 islandMap 會讀 ART.mapThemes） ---------- */
  const mtree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 10 C-3 4 3 2 0 -2" stroke="#8A6E4B" stroke-width="2.6" fill="none"/><circle cx="0" cy="-5" r="${r}" fill="#6A9A76"/><circle cx="-2" cy="-7" r="${r}" fill="none" stroke="#2F2E38" stroke-opacity=".55" stroke-width="1.1"/></g>`;
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    carpenter: { land: '#DDB585', hill: '#C99A68', deco: `${mtree(64, 236)}${mtree(330, 140)}${mtree(306, 440, 8)}${mtree(44, 410, 7)}${mtree(176, 380, 6)}${mtree(120, 96, 7)}
      <g transform="translate(276 300) scale(.5)">${workshop(0, 0)}</g>
      <g transform="translate(70 110) scale(.32)">${stall(0, 20, 1, '有用市集', '#E9C15F')}</g>
      <g transform="translate(280 112) scale(.22)">${bigTree(0, 40)}</g>
      <g transform="translate(96 440) scale(.5)">${birdInner()}</g>
      ${shavings(220, 470, .6)}${shavings(40, 300, .5)}
      <g transform="translate(340 360) scale(.4)">${oarsInner(3)}</g>` }
  });

  /* ---------- 群島地圖上的島：木頭色（tone: 'carpenter-wood'）、歪歪大樹地標（landmark: 'carpenter-tree'） ---------- */
  const baseIsland = A.island;
  A.island = (shape, tone, landmark) => {
    if (tone !== 'carpenter-wood' && landmark !== 'carpenter-tree') return baseIsland(shape, tone, landmark);
    let s = baseIsland(shape, tone === 'carpenter-wood' ? 'green' : tone, landmark === 'carpenter-tree' ? 'none' : landmark);
    if (tone === 'carpenter-wood') s = s.replace(/#7FAE8A/g, '#D7A979').replace(/#6A9A76/g, '#C08E5E').replace(/#4F7F5C/g, '#6A9A76');
    if (landmark === 'carpenter-tree' && tone !== 'locked') s = s.replace(/<\/svg>\s*$/, `<g transform="translate(58 6)"><path d="M12 36 C8 28 16 24 12 16 C10 12 14 8 16 6" fill="none" stroke="#8A6E4B" stroke-width="3.4" stroke-linecap="round"/><circle cx="8" cy="8" r="8" fill="#6A9A76"/><circle cx="18" cy="4" r="9" fill="#7FAE8A"/><circle cx="26" cy="10" r="7" fill="#6A9A76"/><path d="M0 8 A8 8 0 0 1 14 -2 A9 9 0 0 1 32 8" fill="none" stroke="#2F2E38" stroke-width="1" opacity=".7"/></g></svg>`);
    return s;
  };

  Object.assign(A, { carpenterBeaver: beaver, carpenterMagpie: magpie, carpenterBird: woodBird, carpenterChair: tinyChair, carpenterBox: windBox, carpenterOars: oars, carpenterStone: stone, carpenterItem: item, carpenterThing: thing, carpenterMachine: machine, carpenterBadge });
})();
