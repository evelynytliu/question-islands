/* 問號群島 · 美麗島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西，所有名字都加 beauty 前綴：
   角色（章魚畫家墨墨、鼴鼠花生婆婆、蟋蟀小提）、參賽作品、場景、貼紙、徽章「萬花筒」、島內地圖、群島地圖上的島。
   這座島比的是東西、聲音、作品和風景，不畫、不比任何角色的長相。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const inner = s => s.replace(/<\/?svg[^>]*>/g, '');

  /* ---------- 角色 ---------- */

  // 墨墨：章魚畫家，美美大賽的主辦人。芥末黃圍巾、觸手拿畫筆和調色盤。o.up：畫筆舉高
  function octo(o = {}) {
    const brush = o.up
      ? '<g transform="translate(92 34) rotate(20)"><rect x="-2" y="0" width="5" height="30" rx="2" fill="#C98F4E" stroke="#2F2E38" stroke-width="1"/><path d="M-3 0 Q0.5 -12 4 0 Z" fill="#B8533D" stroke="#2F2E38" stroke-width="1"/></g>'
      : '<g transform="translate(98 70) rotate(40)"><rect x="-2" y="0" width="5" height="30" rx="2" fill="#C98F4E" stroke="#2F2E38" stroke-width="1"/><path d="M-3 0 Q0.5 -12 4 0 Z" fill="#B8533D" stroke="#2F2E38" stroke-width="1"/></g>';
    const arm = o.up ? '<path d="M86 96 C100 86 98 64 92 50" fill="none" stroke="#C48DB7" stroke-width="9" stroke-linecap="round"/>'
      : '<path d="M86 100 C98 100 104 92 100 80" fill="none" stroke="#C48DB7" stroke-width="9" stroke-linecap="round"/>';
    return `<svg viewBox="0 0 120 140" role="img" aria-label="章魚畫家墨墨">
  <ellipse cx="60" cy="135" rx="40" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M30 104 C18 114 14 128 26 132 C34 134 34 124 30 120" fill="none" stroke="#C48DB7" stroke-width="10" stroke-linecap="round"/>
  <path d="M46 110 C40 122 42 134 52 134" fill="none" stroke="#C48DB7" stroke-width="10" stroke-linecap="round"/>
  <path d="M70 110 C76 122 74 134 64 134" fill="none" stroke="#C48DB7" stroke-width="10" stroke-linecap="round"/>
  <path d="M88 104 C100 114 104 128 92 132 C84 134 84 124 88 120" fill="none" stroke="#C48DB7" stroke-width="10" stroke-linecap="round"/>
  <path d="M30 104 C14 96 10 84 18 76" fill="none" stroke="#C48DB7" stroke-width="9" stroke-linecap="round"/>
  <g transform="translate(4 66) rotate(-14)"><ellipse cx="14" cy="10" rx="17" ry="11" fill="#E6D3B0" stroke="#2F2E38" stroke-width="1.2"/><circle cx="7" cy="7" r="3" fill="#D9826A"/><circle cx="15" cy="5" r="3" fill="#E9C15F"/><circle cx="23" cy="8" r="3" fill="#7FAE8A"/><circle cx="18" cy="14" r="3" fill="#7B8FB0"/><circle cx="7" cy="14" r="2.4" fill="#FBF7EE" stroke="#2F2E38" stroke-width=".8"/></g>
  ${arm}${brush}
  <path d="M24 98 C14 50 34 14 60 14 C86 14 106 50 96 98 C86 112 34 112 24 98 Z" fill="#D7A3C9"/>
  <path d="M34 50 C36 34 46 26 56 24" fill="none" stroke="#FBF7EE" stroke-width="4" stroke-linecap="round" opacity=".55"/>
  <circle cx="78" cy="34" r="3.2" fill="#E9C15F"/><circle cx="86" cy="46" r="2.4" fill="#7FAE8A"/><circle cx="42" cy="30" r="2.2" fill="#A9D8D3"/>
  <ellipse cx="47" cy="66" rx="7" ry="8" fill="#FBF7EE"/><ellipse cx="73" cy="66" rx="7" ry="8" fill="#FBF7EE"/>
  <circle cx="48" cy="67" r="3.6" fill="#2F2E38"/><circle cx="72" cy="67" r="3.6" fill="#2F2E38"/>
  <circle cx="49.2" cy="65.6" r="1.1" fill="#FBF7EE"/><circle cx="73.2" cy="65.6" r="1.1" fill="#FBF7EE"/>
  <path d="M52 80 Q60 86 68 80" fill="none" stroke="#2F2E38" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="38" cy="78" r="4" fill="#D9826A" opacity=".4"/><circle cx="82" cy="78" r="4" fill="#D9826A" opacity=".4"/>
  <path d="M26 92 Q60 108 94 92 L95 102 Q60 118 25 102 Z" fill="#E9C15F"/>
  <path d="M80 100 L88 120 L76 118 Z" fill="#E9C15F"/>
  <path d="M34 98 l2 5 M46 102 l1 5 M60 104 v5 M74 102 l-1 5 M86 98 l-2 5" stroke="#C99E3A" stroke-width="1.2" stroke-linecap="round"/>
  ${mis('<path d="M24 98 C14 50 34 14 60 14 C86 14 106 50 96 98"/>')}
  </svg>`;
  }

  // 花生婆婆：鼴鼠，眼睛不太好，用耳朵和手找美。圓眼鏡、珊瑚色毛線披肩、拄著拐杖。o.ear：手放在耳朵旁邊聽
  function mole(o = {}) {
    const hand = o.ear
      ? '<g transform="translate(78 40) rotate(-20)"><ellipse cx="8" cy="10" rx="10" ry="12" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1.1"/><path d="M2 2 l-2 -5 M7 0 l0 -6 M12 1 l2 -5" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round"/></g>'
      : '<g transform="translate(84 96)"><ellipse cx="6" cy="6" rx="10" ry="9" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1.1"/></g>';
    return `<svg viewBox="0 0 120 140" role="img" aria-label="鼴鼠花生婆婆">
  <ellipse cx="58" cy="135" rx="34" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M96 66 L100 134" stroke="#8A6E4B" stroke-width="4" stroke-linecap="round"/><path d="M90 66 Q96 58 104 64" fill="none" stroke="#8A6E4B" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="44" cy="132" rx="12" ry="5" fill="#F0B9A3"/><ellipse cx="72" cy="132" rx="12" ry="5" fill="#F0B9A3"/>
  <path d="M26 130 C16 96 26 58 58 54 C90 58 98 96 90 130 Z" fill="#7D6F72"/>
  <path d="M34 128 C30 104 40 86 58 86 C76 86 86 104 82 128 Z" fill="#A3979A"/>
  <path d="M24 74 Q58 100 92 74 L94 92 Q76 112 58 112 Q40 112 22 92 Z" fill="#D9826A"/>
  <path d="M32 84 l2 6 M44 92 l1 6 M58 96 v6 M72 92 l-1 6 M84 84 l-2 6" stroke="#B8533D" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M58 100 L52 116 L64 116 Z" fill="#D9826A"/>
  ${hand}
  <g transform="translate(20 96)"><ellipse cx="8" cy="6" rx="11" ry="9" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1.1"/></g>
  <ellipse cx="58" cy="44" rx="28" ry="26" fill="#7D6F72"/>
  <path d="M42 22 Q58 12 74 22" fill="none" stroke="#9A8C8F" stroke-width="4" stroke-linecap="round"/>
  <circle cx="47" cy="44" r="7.4" fill="#FBF7EE" fill-opacity=".35" stroke="#2F2E38" stroke-width="1.4"/>
  <circle cx="69" cy="44" r="7.4" fill="#FBF7EE" fill-opacity=".35" stroke="#2F2E38" stroke-width="1.4"/>
  <path d="M54.4 44 h7.2" stroke="#2F2E38" stroke-width="1.4"/>
  <path d="M44 45 Q47 47.5 50 45 M66 45 Q69 47.5 72 45" fill="none" stroke="#2F2E38" stroke-width="1.5" stroke-linecap="round"/>
  <ellipse cx="58" cy="60" rx="9" ry="7" fill="#E89A9A" stroke="#2F2E38" stroke-width="1.1"/>
  <ellipse cx="55.5" cy="58" rx="2.4" ry="1.4" fill="#FBF7EE" opacity=".7"/>
  <path d="M52 68 Q58 72 64 68" fill="none" stroke="#2F2E38" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M46 62 L32 60 M46 65 L33 67 M70 62 L84 60 M70 65 L83 67" stroke="#4E4446" stroke-width="1" stroke-linecap="round"/>
  <circle cx="40" cy="56" r="3.6" fill="#D9826A" opacity=".35"/><circle cx="76" cy="56" r="3.6" fill="#D9826A" opacity=".35"/>
  ${mis('<path d="M26 130 C16 96 26 58 58 54"/><path d="M32 30 A28 26 0 0 1 84 30"/>')}
  </svg>`;
  }

  // 小提：蟋蟀，拉一把小小的琴，唱「晚上的歌」。o.play：拉琴，旁邊飄出音符
  function cricket(o = {}) {
    const notes = o.play ? '<text x="70" y="22" font-family="Huninn,sans-serif" font-size="14" fill="#B8533D">♪</text><text x="80" y="10" font-family="Huninn,sans-serif" font-size="11" fill="#B8533D">♫</text>' : '';
    return `<svg viewBox="0 0 90 80" role="img" aria-label="蟋蟀小提">
  <ellipse cx="44" cy="76" rx="28" ry="3" fill="rgba(47,46,56,.10)"/>
  <path d="M30 56 L18 74 M40 60 L36 76 M54 60 L60 76 M62 54 L76 72" stroke="#4F7F5C" stroke-width="2.6" stroke-linecap="round"/>
  <ellipse cx="46" cy="50" rx="22" ry="14" fill="#7FAE8A"/>
  <path d="M30 44 C42 34 62 36 68 48 C56 54 40 54 30 44 Z" fill="#A9C99A"/>
  <path d="M36 46 Q50 40 62 47" fill="none" stroke="#4F7F5C" stroke-width="1"/>
  <circle cx="26" cy="38" r="11" fill="#7FAE8A"/>
  <circle cx="22" cy="36" r="2.4" fill="#2F2E38"/><circle cx="22.8" cy="35.2" r=".7" fill="#FBF7EE"/>
  <path d="M18 42 Q21 44 24 42" fill="none" stroke="#2F2E38" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M22 28 C16 14 8 8 2 6 M28 28 C30 14 38 6 46 4" fill="none" stroke="#4F7F5C" stroke-width="1.6" stroke-linecap="round"/>
  <g transform="translate(52 22) rotate(30)"><path d="M0 0 C-6 4 -6 12 0 14 C-6 16 -6 24 0 28 C6 24 6 16 0 14 C6 12 6 4 0 0 Z" fill="#C98F4E" stroke="#2F2E38" stroke-width="1"/><path d="M0 -6 V34" stroke="#2F2E38" stroke-width="1.2"/></g>
  ${o.play ? '<path d="M40 24 L66 40" stroke="#8A6E4B" stroke-width="1.6" stroke-linecap="round"/>' : ''}
  ${notes}
  ${mis('<path d="M24 50 C30 38 54 34 68 48"/>', 1.1)}
  </svg>`;
  }

  /* ---------- 參賽作品（美美大賽） ---------- */
  // 快快的藍彈珠
  const marbleInner = (s = 1) => `<g transform="scale(${s})"><circle cx="30" cy="30" r="22" fill="#6FA8C8"/><path d="M14 34 C22 20 34 40 46 24" fill="none" stroke="#E9C15F" stroke-width="4" stroke-linecap="round"/><path d="M18 22 C26 14 36 14 40 18" fill="none" stroke="#FBF7EE" stroke-width="4" stroke-linecap="round" opacity=".8"/><circle cx="38" cy="38" r="4" fill="#FBF7EE" opacity=".45"/><circle cx="30" cy="30" r="22" fill="none" stroke="${INK}" stroke-width="1.4" transform="translate(-2 -2)"/></g>`;
  // 慢慢的「灰灰的雨」：一幅灰色的畫，只有一把小小的黃傘
  const paintingInner = () => `<rect x="0" y="0" width="120" height="92" fill="#C9AE86"/><rect x="8" y="8" width="104" height="76" fill="#A7ADB5"/>
    <path d="M8 60 C34 54 70 62 112 56 V84 H8 Z" fill="#8D949D"/>
    ${Array.from({ length: 22 }, (_, i) => { const x = 14 + (i * 37) % 96, y = 12 + (i * 23) % 62; return `<path d="M${x} ${y} l-3 7" stroke="#E6E9EC" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>`; }).join('')}
    <path d="M70 62 Q78 52 86 62 Z" fill="#E9C15F" stroke="${INK}" stroke-width=".8"/><path d="M78 62 V70" stroke="${INK}" stroke-width="1"/>
    <ellipse cx="40" cy="74" rx="12" ry="2.4" fill="#B9C0C8" opacity=".8"/>
    <rect x="0" y="0" width="120" height="92" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/>`;
  // 被蟲咬了很多洞的葉子，陽光從洞裡穿過去
  const leafInner = (light = true) => `${light ? '<g fill="#F3D99A" opacity=".75"><circle cx="28" cy="72" r="4"/><circle cx="44" cy="80" r="3"/><circle cx="60" cy="74" r="4.4"/><circle cx="36" cy="88" r="2.6"/></g>' : ''}
    <path d="M10 56 C10 22 46 6 78 8 C78 40 50 64 10 56 Z" fill="#7FAE8A"/>
    <path d="M10 56 C30 44 50 30 72 14" fill="none" stroke="#4F7F5C" stroke-width="2"/>
    <g fill="${light ? '#FBF7EE' : '#E6D3B0'}"><circle cx="34" cy="34" r="4"/><circle cx="50" cy="24" r="3"/><circle cx="44" cy="44" r="3.6"/><circle cx="60" cy="32" r="2.6"/><circle cx="26" cy="48" r="2.4"/></g>
    <path d="M10 56 C10 22 46 6 78 8" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2 -2)"/>`;
  // 小提的歌：五線上的音符
  const songInner = () => `<rect x="0" y="0" width="110" height="70" rx="6" fill="#FBF7EE"/>${[16, 26, 36, 46, 56].map(y => `<path d="M8 ${y} H102" stroke="#C9AE86" stroke-width="1.2"/>`).join('')}
    ${[[22, 46], [38, 36], [54, 41], [70, 26], [86, 31]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.6" fill="${INK}" transform="rotate(-20 ${x} ${y})"/><path d="M${x + 4.4} ${y - 1} V${y - 20}" stroke="${INK}" stroke-width="1.4"/>`).join('')}
    <rect x="0" y="0" width="110" height="70" rx="6" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/>`;
  // 阿媽用了五十年的缺角杯子（10–13 歲的卡片會出現）
  const cupInner = () => `<path d="M10 14 H64 L60 58 Q37 66 14 58 Z" fill="#DDEEEA"/><path d="M64 22 C78 22 78 46 62 46" fill="none" stroke="#DDEEEA" stroke-width="6"/>
    <path d="M10 14 L18 14 L22 22 L28 14 H64" fill="none" stroke="${INK}" stroke-width="1.3"/><path d="M18 14 L22 22 L28 14 Z" fill="#E6D3B0"/>
    <path d="M24 32 q6 -6 12 0 q6 6 12 0" fill="none" stroke="#7B8FB0" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M10 14 L14 58 Q37 66 60 58 L64 14" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2 -2)"/>`;
  const THINGS = {
    marble: { vb: '0 0 60 60', s: () => marbleInner() },
    painting: { vb: '-4 -4 128 100', s: paintingInner },
    leaf: { vb: '0 0 90 96', s: () => leafInner(true) },
    song: { vb: '-4 -4 118 78', s: songInner },
    cup: { vb: '0 0 84 70', s: cupInner }
  };
  const thing = k => { const t = THINGS[k] || THINGS.marble; return `<svg viewBox="${t.vb}" aria-hidden="true">${t.s()}</svg>`; };
  // 放大看的作品卡（g.show 用）：米紙卡片、膠帶、下面寫名字
  const card = (k, label) => { const t = THINGS[k] || THINGS.marble; return `<svg viewBox="0 0 220 190" aria-hidden="true"><g transform="rotate(-2 110 95)">
    <rect x="12" y="10" width="196" height="170" rx="4" fill="#FBF7EE"/><rect x="12" y="10" width="196" height="170" rx="4" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/>
    <rect x="80" y="2" width="60" height="16" fill="rgba(233,193,95,.85)" transform="rotate(-3 110 10)"/>
    <svg x="40" y="24" width="140" height="118" viewBox="${t.vb}">${t.s()}</svg>
    <text x="110" y="166" text-anchor="middle" font-family="Iansui,sans-serif" font-size="17" fill="${INK}">${label || ''}</text></g></svg>`; };

  // 一個參賽作品的小架子（場景裡用）
  const stand = (x, y, k, s = 1) => { const t = THINGS[k]; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M8 60 L4 92 M52 60 L56 92" stroke="#8A6E4B" stroke-width="3"/><rect x="0" y="54" width="60" height="8" rx="2" fill="#C9AE86" stroke="${INK}" stroke-width="1"/>
    <svg x="4" y="0" width="52" height="54" viewBox="${t.vb}" preserveAspectRatio="xMidYMax meet">${t.s()}</svg></g>`; };

  // 獎盃、投票罐、彩帶
  const trophy = (c = '#E9C15F') => `<svg viewBox="0 0 60 70" aria-hidden="true"><path d="M16 6 H44 V22 Q44 38 30 40 Q16 38 16 22 Z" fill="${c}" stroke="${INK}" stroke-width="1.4"/><path d="M16 12 Q4 12 6 22 Q8 30 18 30 M44 12 Q56 12 54 22 Q52 30 42 30" fill="none" stroke="${INK}" stroke-width="1.4"/><path d="M26 40 H34 V52 H26 Z" fill="${c}" stroke="${INK}" stroke-width="1.2"/><rect x="16" y="52" width="28" height="10" rx="2" fill="#8A6E4B" stroke="${INK}" stroke-width="1.2"/><path d="M24 16 L30 10 L36 16 L30 30 Z" fill="#FBF7EE" opacity=".6"/></svg>`;
  // 投票罐：罐子上寫大大的票數，名字寫在罐子下面（手機上也看得清楚）
  const jar = (n, label) => `<svg viewBox="0 0 70 118" aria-hidden="true"><path d="M12 22 H58 V86 Q58 94 50 94 H20 Q12 94 12 86 Z" fill="#DDEEEA" fill-opacity=".7" stroke="${INK}" stroke-width="1.4"/><rect x="16" y="14" width="38" height="10" rx="2" fill="#C9AE86" stroke="${INK}" stroke-width="1.2"/>
    ${Array.from({ length: n }, (_, i) => `<path transform="translate(${18 + (i % 4) * 9} ${82 - Math.floor(i / 4) * 7})" d="M0 6 Q5 -2 10 6 Z" fill="${['#F0B9A3', '#E9C15F', '#FBF7EE'][i % 3]}" stroke="${INK}" stroke-width=".7"/>`).join('')}
    <text x="35" y="56" text-anchor="middle" font-family="Huninn,sans-serif" font-size="24" font-weight="700" fill="${INK}">${n}</text>
    <text x="35" y="112" text-anchor="middle" font-family="Huninn,sans-serif" font-size="${label.length > 3 ? 12 : 15}" fill="${INK}">${label}</text></svg>`;

  /* ---------- 畫畫說說：小畫框裡的東西 ---------- */
  const BITS = {
    moon: '<path d="M24 4 A20 20 0 1 0 40 30 A16 16 0 1 1 24 4 Z" fill="#F3D99A" stroke="#2F2E38" stroke-width="1.4"/>',
    star: '<path d="M22 2 L27 16 L42 16 L30 25 L35 40 L22 31 L9 40 L14 25 L2 16 L17 16 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.4" stroke-linejoin="round"/>',
    rain: '<path d="M6 20 C4 10 14 6 20 10 C24 2 38 4 38 14 C46 14 46 24 38 24 H8 C4 24 4 20 6 20 Z" fill="#B9C0C8" stroke="#2F2E38" stroke-width="1.3"/><path d="M12 30 l-2 6 M22 30 l-2 6 M32 30 l-2 6 M17 38 l-2 5 M27 38 l-2 5" stroke="#7B8FB0" stroke-width="2.4" stroke-linecap="round"/>',
    leaf: '<path d="M4 36 C4 14 26 4 40 4 C40 24 24 40 4 36 Z" fill="#7FAE8A" stroke="#2F2E38" stroke-width="1.3"/><path d="M4 36 C18 28 28 18 36 8" stroke="#4F7F5C" stroke-width="1.4" fill="none"/><circle cx="20" cy="22" r="2.4" fill="#FBF7EE"/><circle cx="28" cy="16" r="1.8" fill="#FBF7EE"/>',
    shell: '<path d="M4 34 Q22 -4 40 34 Z" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1.3"/><path d="M22 6 L22 34 M14 12 L10 34 M30 12 L34 34" stroke="#C9826A" stroke-width="1.3"/><rect x="16" y="34" width="12" height="5" rx="2" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1.1"/>',
    snail: '<path d="M2 38 H40 Q44 38 42 34 L36 30" fill="#E6D3B0" stroke="#2F2E38" stroke-width="1.3"/><circle cx="20" cy="24" r="13" fill="#C98F4E" stroke="#2F2E38" stroke-width="1.3"/><path d="M20 24 m-4 0 a4 4 0 1 1 8 0 a7 7 0 1 1 -12 2" fill="none" stroke="#8A5A2E" stroke-width="1.4"/><path d="M38 32 L40 22 M41 32 L46 24" stroke="#2F2E38" stroke-width="1.3" stroke-linecap="round"/>',
    flower: '<path d="M22 24 V42" stroke="#4F7F5C" stroke-width="2.4"/><path d="M22 36 Q30 30 34 34 Q28 40 22 38" fill="#7FAE8A"/>' + [0, 72, 144, 216, 288].map(a => `<ellipse cx="22" cy="10" rx="6" ry="8" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1.1" transform="rotate(${a} 22 18)"/>`).join('') + '<circle cx="22" cy="18" r="5" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.1"/>',
    rainbow: '<path d="M2 40 A20 20 0 0 1 42 40" fill="none" stroke="#D9826A" stroke-width="5"/><path d="M8 40 A14 14 0 0 1 36 40" fill="none" stroke="#E9C15F" stroke-width="5"/><path d="M14 40 A8 8 0 0 1 30 40" fill="none" stroke="#7FAE8A" stroke-width="5"/>'
  };
  const bit = k => `<svg viewBox="0 0 44 44" aria-hidden="true">${BITS[k] || ''}</svg>`;
  // 小畫框：bg 是紙的顏色，items 最多三樣，照數量排好
  const SLOTS = { 1: [[78, 46, 1.1]], 2: [[34, 50, 1], [124, 50, 1]], 3: [[18, 62, .9], [80, 26, .9], [142, 62, .9]] };
  function frame(bg = '#FBF7EE', items = [], title = '') {
    const pos = SLOTS[Math.min(items.length, 3)] || [];
    return `<svg viewBox="0 0 220 180" role="img" aria-label="小畫框${title ? '：' + title : ''}">
      <rect x="6" y="6" width="208" height="158" rx="4" fill="#C98F4E"/><rect x="6" y="6" width="208" height="158" rx="4" fill="none" stroke="${INK}" stroke-width="1.4" transform="translate(-3 -3)"/>
      <rect x="20" y="20" width="180" height="130" fill="${bg}" stroke="#8A5A2E" stroke-width="2"/>
      ${bg === '#3E4A6B' ? '<circle cx="40" cy="36" r="1.4" fill="#FBF7EE"/><circle cx="176" cy="44" r="1.2" fill="#FBF7EE"/><circle cx="120" cy="30" r="1" fill="#FBF7EE"/>' : ''}
      <g transform="translate(20 20)">${items.slice(0, 3).map((k, i) => { const [x, y, s] = pos[i]; return `<g transform="translate(${x} ${y}) scale(${s})">${BITS[k] || ''}</g>`; }).join('')}</g>
      ${title ? `<rect x="64" y="166" width="92" height="12" rx="2" fill="#E9C15F" stroke="${INK}" stroke-width=".8"/><text x="110" y="175.5" text-anchor="middle" font-family="Huninn,sans-serif" font-size="9" fill="${INK}">${xesc(title).slice(0, 40)}</text>` : ''}
    </svg>`;
  }
  const xesc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 場景 ---------- */
  const bunting = (y, n = 11) => `<path d="M62 ${y} Q362 ${y + 34} 662 ${y}" fill="none" stroke="#8A6E4B" stroke-width="1.4"/>` +
    Array.from({ length: n }, (_, i) => { const t = (i + .5) / n, x = 62 + t * 600, yy = y + 34 * 4 * t * (1 - t) * .5; return `<path d="M${x - 9} ${yy} L${x + 9} ${yy} L${x} ${yy + 16} Z" fill="${['#D9826A', '#E9C15F', '#A9D8D3', '#D7A3C9', '#7FAE8A'][i % 5]}" stroke="${INK}" stroke-width=".8"/>`; }).join('');
  const tent = (x, y, s = 1, label = '美美大賽') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 40 L110 -10 L220 40 Z" fill="#D9826A"/><path d="M110 -10 L66 40 M110 -10 L154 40" stroke="#FBF7EE" stroke-width="6" opacity=".7"/>
    <path d="M0 40 L110 -10 L220 40" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${i * 44} 40 Q${i * 44 + 22} 58 ${i * 44 + 44} 40 Z" fill="${i % 2 ? '#FBF7EE' : '#D9826A'}" stroke="${INK}" stroke-width=".9"/>`).join('')}
    <path d="M6 46 V150 M214 46 V150" stroke="#8A6E4B" stroke-width="5"/>
    <rect x="58" y="4" width="104" height="26" rx="4" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/>
    <text x="110" y="23" text-anchor="middle" font-family="Huninn,sans-serif" font-size="16" fill="#B8533D">${label}</text></g>`;
  const table = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="12" rx="2" fill="#B3966C"/><path d="M${x + 8} ${y + 12} V${y + 60} M${x + w - 8} ${y + 12} V${y + 60}" stroke="#8A6E4B" stroke-width="6"/><rect x="${x}" y="${y}" width="${w}" height="12" rx="2" fill="none" stroke="${INK}" stroke-width="1.1" transform="translate(-2 -2)"/>`;
  const molehill = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 20 Q24 -10 48 20 Z" fill="#9A7E58"/><path d="M0 20 Q24 -10 48 20" fill="none" stroke="${INK}" stroke-width="1.1" transform="translate(-2 -2)"/><circle cx="16" cy="10" r="1.6" fill="#6B5238"/><circle cx="30" cy="8" r="1.4" fill="#6B5238"/></g>`;
  const flowerAt = (x, y, c = '#F0B9A3', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V24" stroke="#4F7F5C" stroke-width="2"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-8" rx="4" ry="6" fill="${c}" transform="rotate(${a} 0 0)"/>`).join('')}<circle r="3.4" fill="#E9C15F"/></g>`;
  const chime = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 V120" stroke="#8A6E4B" stroke-width="4"/><path d="M0 6 H40" stroke="#8A6E4B" stroke-width="3"/>${[10, 20, 30].map((cx, i) => `<path d="M${cx} 6 V${18 + i * 6}" stroke="${INK}" stroke-width=".8"/><rect x="${cx - 2.5}" y="${18 + i * 6}" width="5" height="${18 - i * 3}" rx="2" fill="${['#A9D8D3', '#E9C15F', '#F0B9A3'][i]}" stroke="${INK}" stroke-width=".8"/>`).join('')}</g>`;
  const frameOnWall = (x, y, w, h, inner) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#C98F4E"/><rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="#FBF7EE"/><svg x="8" y="8" width="${w - 16}" height="${h - 16}">${inner}</svg><rect width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-2.5 -2.5)"/></g>`;

  const SCENES = {
    // 美美大賽的帳篷：桌上擺著參賽作品
    fair: () => bunting(26) + tent(300, 70, 1.25) + table(318, 196, 240) +
      stand(330, 108, 'marble', .9) + stand(386, 104, 'painting', 1) + stand(450, 108, 'leaf', .9) + stand(506, 112, 'song', .85),
    // 花生婆婆的花園：土丘、花、風鈴、小溪
    garden: () => '<path d="M62 262 C200 250 400 270 662 256" fill="none" stroke="#A9D8D3" stroke-width="16" opacity=".9"/>' +
      molehill(110, 236) + molehill(540, 244, .8) + molehill(250, 280, .6) + chime(470, 116) +
      flowerAt(160, 214, '#F0B9A3') + flowerAt(190, 222, '#D7A3C9', .8) + flowerAt(600, 214, '#E9C15F') + flowerAt(380, 226, '#F0B9A3', .7) + flowerAt(630, 228, '#D7A3C9', .8),
    // 展覽：帳篷裡的牆上掛滿作品
    gallery: () => `<rect x="0" y="0" width="724" height="240" fill="#F1E1C4"/><path d="M0 240 H724 V320 H0 Z" fill="#C9AE86"/><path d="M0 240 H724" stroke="${INK}" stroke-width="1.2" opacity=".5"/><path d="M0 272 H724 M0 300 H724" stroke="#B3966C" stroke-width="1.4"/>` +
      bunting(10, 13) +
      frameOnWall(110, 70, 84, 70, `<svg viewBox="0 0 60 60">${marbleInner()}</svg>`) +
      frameOnWall(226, 56, 108, 86, `<svg viewBox="-4 -4 128 100">${paintingInner()}</svg>`) +
      frameOnWall(366, 70, 84, 74, `<svg viewBox="0 0 90 96">${leafInner(true)}</svg>`) +
      frameOnWall(480, 66, 100, 70, `<svg viewBox="-4 -4 118 78">${songInner()}</svg>`),
    // 晚上的山丘：小提唱歌的地方
    hill: sky => `<path d="M0 240 C160 180 360 170 724 230 V320 H0 Z" fill="${sky === 3 ? '#5E6B58' : '#8FB59A'}"/><path d="M0 240 C160 180 360 170 724 230" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".5"/>` +
      flowerAt(140, 228, '#D7A3C9', .8) + flowerAt(520, 216, '#F0B9A3', .8) + (sky === 3 ? [[150, 90], [260, 120], [420, 70], [560, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#E9C15F" opacity=".8"/>`).join('') : '')
  };
  const baseBg = A.bg;
  A.bg = (kind, sky = 0) => {
    const k = /^beauty-(\w+)$/.exec(kind || '');
    if (!k || !SCENES[k[1]]) return baseBg(kind, sky);
    return baseBg(kind, sky).replace(/<\/svg>\s*$/, SCENES[k[1]](sky) + '</svg>');
  };

  /* ---------- 想法貼紙（美麗島） ---------- */
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    'beauty-look': { c: '#F0B9A3', n: '慢慢欣賞', why: '停下來多看一下，找到一樣東西美的地方。', i: `<g transform="translate(28 24) scale(1.05)">${BITS.flower.replace(/stroke-width="1.1"/g, 'stroke-width="1.8"')}</g><path d="M72 22 l2.4 6 l6 2.4 l-6 2.4 l-2.4 6 l-2.4 -6 l-6 -2.4 l6 -2.4 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/>` },
    'beauty-ears': { c: '#A9D8D3', n: '不只用眼睛', why: '閉上眼睛，用耳朵、用手，也找得到美。', i: `<path d="M40 74 C28 70 28 58 32 50 C36 42 33 30 46 25 C60 21 68 34 63 46 C60 54 54 54 54 63 C54 70 47 77 40 74 Z" fill="#F3D7BF" ${ST}/><path d="M46 40 C52 37 57 43 53 49" fill="none" ${ST}/><text x="72" y="44" text-anchor="middle" font-family="Huninn,sans-serif" font-size="22" fill="#B8533D">♪</text><text x="78" y="66" text-anchor="middle" font-family="Huninn,sans-serif" font-size="16" fill="#B8533D">♫</text>` },
    'beauty-label': { c: '#E9C15F', n: '尺和心', why: '分得出「查得到的事」和「我的感覺」，還會把感覺加上「因為」。', i: `<rect x="18" y="30" width="20" height="46" rx="3" fill="#FBF7EE" ${ST} transform="rotate(-12 28 53)"/><path d="M22 38 h6 M22 46 h9 M22 54 h6 M22 62 h9" stroke="#2F2E38" stroke-width="1.8" transform="rotate(-12 28 53)"/><path d="M64 72 C46 60 42 48 48 40 C54 32 62 36 64 42 C66 36 74 32 80 40 C86 48 82 60 64 72 Z" fill="#D9826A" ${ST}/>` },
    'beauty-frame': { c: '#D7A3C9', n: '我的畫框', why: '把覺得美的東西框起來，再說出為什麼。', i: `<rect x="22" y="26" width="56" height="48" rx="2" fill="#C98F4E" ${ST}/><rect x="30" y="34" width="40" height="32" fill="#3E4A6B" stroke="#2F2E38" stroke-width="1.6"/><path d="M48 40 A9 9 0 1 0 56 54 A7 7 0 1 1 48 40 Z" fill="#F3D99A"/><circle cx="62" cy="42" r="1.6" fill="#FBF7EE"/><circle cx="38" cy="58" r="1.4" fill="#FBF7EE"/>` },
    'beauty-kindsay': { c: '#F6DDD3', n: '好好說', why: '不喜歡，也可以好好說：「我比較喜歡……」，不笑別人的作品。', i: `<path d="M22 28 h56 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-32 l-12 10 v-10 h-12 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8z" fill="#FBF7EE" ${ST}/><g transform="translate(36 30) scale(.62)">${BITS.flower}</g><text x="66" y="56" text-anchor="middle" font-family="Huninn,sans-serif" font-size="13" fill="#B8533D">我比較</text>` },
    'beauty-badge': { c: '#D7A3C9', n: '萬花筒', why: '點亮美麗島的燈塔。', badge: true, art: 'beautyBadge' }
  });

  // 徽章：萬花筒（同樣的碎片，每個人轉出來的花樣都不一樣）
  function beautyBadge() {
    const petals = [0, 60, 120, 180, 240, 300].map((a, i) => `<g transform="rotate(${a} 50 46)"><path d="M50 46 L44 28 Q50 22 56 28 Z" fill="${['#D9826A', '#E9C15F', '#7FAE8A', '#A9D8D3', '#D7A3C9', '#F0B9A3'][i]}" stroke="#2F2E38" stroke-width=".9"/><circle cx="50" cy="20" r="2.4" fill="${['#E9C15F', '#7FAE8A', '#D9826A', '#D7A3C9', '#A9D8D3', '#E9C15F'][i]}"/></g>`).join('');
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：萬花筒">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#B8533D" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M58 70 L82 90" stroke="#8A6E4B" stroke-width="10" stroke-linecap="round"/><path d="M62 74 L78 88" stroke="#D9826A" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="46" r="27" fill="#3E4A6B"/>
      ${petals}
      <circle cx="50" cy="46" r="5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/>
      <circle cx="50" cy="46" r="27" fill="none" stroke="#2F2E38" stroke-width="1.8" transform="translate(-2.5 -2.5)"/>
      <circle cx="50" cy="46" r="27" fill="none" stroke="#E9C15F" stroke-width="3.4"/>
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'beautyBadge') ? beautyBadge() : baseSticker(id);

  /* ---------- 選擇卡上的小圖示 ---------- */
  const ic = (bg, body) => `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="${bg}"/>${body}</svg>`;
  Object.assign(A.icons, {
    'beauty-marble': ic('#DDE6EE', `<g transform="translate(13 13) scale(.5)">${marbleInner()}</g>`),
    'beauty-painting': ic('#E6E9EC', `<g transform="translate(11 15) scale(.29)">${paintingInner()}</g>`),
    'beauty-song': ic('#F3E3B0', `<g transform="translate(9 14) scale(.36)">${songInner()}</g>`),
    'beauty-leaf': ic('#DDEEEA', `<g transform="translate(12 10) scale(.38)">${leafInner(true)}</g>`),
    'beauty-vote': ic('#F6DDD3', `<g transform="translate(15 8) scale(.38)">${inner(jar(5, ''))}</g>`),
    'beauty-each': ic('#F3E3B0', `<g transform="translate(6 16) scale(.4)">${inner(trophy('#E9C15F'))}</g><g transform="translate(26 16) scale(.4)">${inner(trophy('#C9D6DA'))}</g>`),
    'beauty-show': ic('#E6EFEA', `<rect x="14" y="16" width="28" height="22" fill="#C98F4E" stroke="#2F2E38" stroke-width="1.4"/><rect x="18" y="20" width="20" height="14" fill="#FBF7EE"/><path d="M20 32 L26 25 L30 29 L33 26 L36 32 Z" fill="#7FAE8A"/><path d="M28 10 L18 16 M28 10 L38 16" stroke="#2F2E38" stroke-width="1.4"/>`),
    'beauty-fact': '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><rect x="12" y="22" width="32" height="12" rx="2" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.6"/><path d="M16 22 v5 M21 22 v3 M26 22 v5 M31 22 v3 M36 22 v5 M41 22 v3" stroke="#2F2E38" stroke-width="1.3"/></svg>',
    'beauty-feel': '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><path d="M28 42 C16 34 13 26 17 21 C21 16 26 18 28 23 C30 18 35 16 39 21 C43 26 40 34 28 42 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.8" stroke-linejoin="round"/></svg>'
  });

  /* ---------- 島內地圖（art.js 的 islandMap 會讀 ART.mapThemes） ---------- */
  const easel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M10 60 L24 0 L38 60 M24 0 V64" stroke="#8A6E4B" stroke-width="3" fill="none"/><rect x="6" y="10" width="36" height="28" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/><path d="M10 34 L18 22 L24 28 L30 20 L38 34 Z" fill="#7FAE8A"/><circle cx="32" cy="16" r="3.4" fill="#E9C15F"/></g>`;
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    beauty: { land: '#E9B3A8', hill: '#D99A8F', deco: `${flowerAt(64, 236, '#FBF7EE')}${flowerAt(330, 140, '#E9C15F')}${flowerAt(306, 440, '#D7A3C9', .9)}${flowerAt(44, 410, '#FBF7EE', .8)}${flowerAt(176, 380, '#E9C15F', .7)}${flowerAt(120, 96, '#D7A3C9', .8)}${flowerAt(352, 262, '#FBF7EE', .7)}
      <g transform="translate(262 300) scale(.4)">${tent(0, 20, 1)}</g>
      ${easel(80, 108, .9)}${easel(300, 384, .7)}
      ${molehill(110, 444, .7)}${molehill(40, 300, .5)}
      <path d="M150 470 A30 30 0 0 1 210 470" fill="none" stroke="#D9826A" stroke-width="4" opacity=".8"/><path d="M156 470 A24 24 0 0 1 204 470" fill="none" stroke="#E9C15F" stroke-width="4" opacity=".8"/><path d="M162 470 A18 18 0 0 1 198 470" fill="none" stroke="#7FAE8A" stroke-width="4" opacity=".8"/>` }
  });

  /* ---------- 群島地圖上的島：玫瑰色（tone: 'beauty-rose'）、小畫架地標（landmark: 'beauty-easel'） ---------- */
  const baseIsland = A.island;
  A.island = (shape, tone, landmark) => {
    if (tone !== 'beauty-rose' && landmark !== 'beauty-easel') return baseIsland(shape, tone, landmark);
    let s = baseIsland(shape, tone === 'beauty-rose' ? 'green' : tone, landmark === 'beauty-easel' ? 'none' : landmark);
    if (tone === 'beauty-rose') s = s.replace(/#7FAE8A/g, '#E9B3A8').replace(/#6A9A76/g, '#D99A8F').replace(/#4F7F5C/g, '#6A9A76');
    if (landmark === 'beauty-easel' && tone !== 'locked') s = s.replace(/<\/svg>\s*$/, `<g transform="translate(60 6)"><path d="M4 36 L11 2 L18 36 M11 2 V38" stroke="#8A6E4B" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="1" y="7" width="20" height="16" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.1"/><path d="M3 21 L8 14 L12 18 L15 13 L19 21 Z" fill="#7FAE8A"/><circle cx="16" cy="11" r="2" fill="#E9C15F"/></g></svg>`);
    return s;
  };

  Object.assign(A, {
    beautyOcto: octo, beautyMole: mole, beautyCricket: cricket, beautyThing: thing, beautyCard: card,
    beautyTrophy: trophy, beautyJar: jar, beautyBit: bit, beautyFrame: frame, beautyBadge, beautyPainting: () => card('painting', '灰灰的雨')
  });
})();
