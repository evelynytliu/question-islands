/* 問號群島 · 河流島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西，名字都加 river 前綴：
   角色（河狸阿槳、瓢蟲小點、白鷺伯）、場景、道具、貼紙、徽章、島的樣子、島內地圖。
   河水一律往畫面左邊流（左邊是下游、右邊是上游）。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const inner = svg => svg.replace(/<\/?svg[^>]*>/g, '');

  /* ---------- 角色 ---------- */

  // 河狸阿槳：額頭綁珊瑚色汗巾，手拿船槳。
  // o.boat：坐在小船上（船頭有一籃莓果，noBasket 就不放）；o.row：划船的姿勢；o.tired：累；o.sad：低頭；o.broken：槳斷了；o.happy：笑
  function riverBeaver(o = {}) {
    const tired = !!o.tired, sad = !!o.sad;
    const eyes = tired || sad
      ? '<path d="M60 39 Q64 41 68 39 M76 37 Q80 39 84 37" fill="none" stroke="#2F2E38" stroke-width="1.8" stroke-linecap="round"/>'
      : '<circle cx="64" cy="37" r="2.8" fill="#2F2E38"/><circle cx="80" cy="35" r="2.8" fill="#2F2E38"/><circle cx="65" cy="36" r=".9" fill="#FBF7EE"/><circle cx="81" cy="34" r=".9" fill="#FBF7EE"/>';
    const brows = sad ? '<path d="M59 33 L67 31 M77 29 L85 31" stroke="#5E3F25" stroke-width="1.6" stroke-linecap="round"/>' : '';
    const mouth = o.happy ? '<path d="M74 60 Q80 65 87 59" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/>'
      : tired ? '<ellipse cx="81" cy="61" rx="3" ry="2.4" fill="#2F2E38"/>' : '';
    const sweat = tired ? '<path d="M98 22 C101 28 103 31 103 34 a4 4 0 0 1 -8 0 C95 31 97 28 98 22 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.2"/><path d="M46 46 C48 50 50 52 50 54 a3 3 0 0 1 -6 0 C44 52 45 50 46 46 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1"/>' : '';
    const paddle = o.broken
      ? '<g><path d="M104 50 L114 86" stroke="#8A6E4B" stroke-width="5" stroke-linecap="round"/><path d="M110 82 l6 -2 l-2 7 l5 0" fill="none" stroke="#8A6E4B" stroke-width="2.4" stroke-linejoin="round"/></g>'
      : o.row
      ? '<g><path d="M112 18 L46 118" stroke="#8A6E4B" stroke-width="5" stroke-linecap="round"/><path d="M40 112 Q30 128 42 132 Q54 130 54 120 Z" fill="#C9AE86" stroke="#2F2E38" stroke-width="1.3"/></g>'
      : '<g><path d="M108 10 V112" stroke="#8A6E4B" stroke-width="5" stroke-linecap="round"/><path d="M101 106 Q100 126 108 128 Q116 126 115 106 Z" fill="#C9AE86" stroke="#2F2E38" stroke-width="1.3"/></g>';
    const paws = o.row
      ? '<ellipse cx="96" cy="44" rx="7" ry="6" fill="#7E5535"/><ellipse cx="70" cy="80" rx="7" ry="6" fill="#7E5535"/>'
      : '<ellipse cx="106" cy="66" rx="7" ry="6" fill="#7E5535"/><ellipse cx="50" cy="88" rx="7" ry="6" fill="#7E5535"/>';
    const boat = o.boat ? `${o.noBasket ? '' : '<g transform="translate(108 78)"><path d="M0 10 H26 L23 26 H3 Z" fill="#C9AE86" stroke="#2F2E38" stroke-width="1.2"/><path d="M3 10 Q13 -4 23 10" fill="none" stroke="#8A6E4B" stroke-width="2"/><circle cx="7" cy="9" r="3.6" fill="#B8533D"/><circle cx="13" cy="7" r="3.6" fill="#7B6E9E"/><circle cx="19" cy="9" r="3.6" fill="#B8533D"/><path d="M3 18 H23" stroke="#8A6E4B" stroke-width="1"/></g>'}
      <path d="M2 100 H138 L126 124 Q70 132 14 124 Z" fill="#D9A97A"/><path d="M8 108 H132 M14 116 H126" stroke="#B07E52" stroke-width="2"/>
      <path d="M2 100 H138" stroke="#8A6E4B" stroke-width="4" stroke-linecap="round"/>
      ${mis('<path d="M2 100 H138 L126 124 Q70 132 14 124 Z"/>')}` : '<ellipse cx="54" cy="125" rx="12" ry="5" fill="#5E3F25"/><ellipse cx="84" cy="125" rx="12" ry="5" fill="#5E3F25"/>';
    const tail = o.boat ? '' : '<g transform="rotate(-24 26 108)"><ellipse cx="26" cy="108" rx="22" ry="11" fill="#6B4A2E"/><path d="M10 104 L40 112 M12 112 L42 104 M20 99 L18 117 M30 99 L32 117" stroke="#55391F" stroke-width="1.2"/></g>';
    const head = sad ? 'translate(0 6) rotate(10 72 40)' : '';
    return `<svg viewBox="0 0 140 132" role="img" aria-label="河狸阿槳">
  ${o.boat ? '' : '<ellipse cx="72" cy="128" rx="40" ry="4" fill="rgba(47,46,56,.10)"/>'}
  ${tail}
  <path d="M40 126 C32 94 42 64 70 62 C98 64 106 94 100 126 Z" fill="#9A6B45"/>
  <ellipse cx="72" cy="102" rx="17" ry="20" fill="#D9B48C"/>
  ${paddle}${paws}
  <g transform="${head}">
  <circle cx="54" cy="20" r="6.5" fill="#9A6B45"/><circle cx="90" cy="18" r="6.5" fill="#9A6B45"/><circle cx="54" cy="20" r="3" fill="#6B4A2E"/><circle cx="90" cy="18" r="3" fill="#6B4A2E"/>
  <circle cx="72" cy="40" r="25" fill="#9A6B45"/>
  <path d="M48 31 Q72 18 96 28 L95 35 Q72 26 49 38 Z" fill="#D9826A"/><path d="M49 34 L36 28 L38 40 Z M48 36 L37 44 L46 44 Z" fill="#D9826A"/>
  ${brows}${eyes}
  <ellipse cx="80" cy="51" rx="13" ry="10" fill="#D9B48C"/>
  <ellipse cx="85" cy="45" rx="4.4" ry="3.2" fill="#2F2E38"/>
  <rect x="77" y="55" width="8" height="8" rx="1.5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/><path d="M81 55 V63" stroke="#2F2E38" stroke-width=".9"/>
  ${mouth}
  <circle cx="60" cy="48" r="3.6" fill="#D9826A" opacity=".4"/>
  ${sweat}
  </g>
  ${mis('<path d="M40 126 C32 94 42 64 70 62"/><path d="M48 30 A25 25 0 0 1 96 32"/>')}
  ${boat}
  </svg>`;
  }

  // 瓢蟲小點：坐在一片葉子上，順著水漂。o.sad：觸角垂下來；o.wave：揮手
  function riverBug(o = {}) {
    const sad = !!o.sad;
    const ant = sad ? '<path d="M72 26 C76 20 82 22 84 28 M66 26 C66 18 60 16 56 20" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/><circle cx="84" cy="29" r="2" fill="#2F2E38"/><circle cx="56" cy="21" r="2" fill="#2F2E38"/>'
      : '<path d="M72 26 C74 16 80 12 86 12 M67 25 C64 15 62 10 56 8" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/><circle cx="86" cy="12" r="2.2" fill="#2F2E38"/><circle cx="56" cy="8" r="2.2" fill="#2F2E38"/>';
    const mouth = sad ? '<path d="M70 40 Q74 37 78 40" fill="none" stroke="#F0B9A3" stroke-width="1.4" stroke-linecap="round"/>' : '<path d="M70 38 Q74 42 78 38" fill="none" stroke="#F0B9A3" stroke-width="1.4" stroke-linecap="round"/>';
    const wave = o.wave ? '<path d="M84 30 L94 20" stroke="#2F2E38" stroke-width="2.4" stroke-linecap="round"/>' : '';
    return `<svg viewBox="0 0 110 72" role="img" aria-label="瓢蟲小點坐在葉子上">
  <path d="M4 56 C20 32 72 28 106 46 C80 66 30 70 4 56 Z" fill="#7FAE8A"/>
  <path d="M8 56 C40 48 72 46 104 46" fill="none" stroke="#5F8E6B" stroke-width="1.6"/>
  <path d="M30 51 L24 42 M48 49 L44 38 M66 48 L64 38 M36 53 L32 62 M56 51 L54 62 M76 49 L76 58" stroke="#5F8E6B" stroke-width="1.1" stroke-linecap="round"/>
  ${ant}${wave}
  <ellipse cx="50" cy="40" rx="19" ry="14" fill="#C9553F"/>
  <path d="M50 26 V54" stroke="#2F2E38" stroke-width="1.4"/>
  <circle cx="41" cy="34" r="3.4" fill="#2F2E38"/><circle cx="40" cy="46" r="3" fill="#2F2E38"/><circle cx="59" cy="35" r="3" fill="#2F2E38"/><circle cx="58" cy="47" r="3.4" fill="#2F2E38"/>
  <circle cx="72" cy="34" r="10" fill="#2F2E38"/>
  <circle cx="69" cy="32" r="2.4" fill="#FBF7EE"/><circle cx="77" cy="32" r="2.4" fill="#FBF7EE"/><circle cx="69.6" cy="32.4" r="1.1" fill="#2F2E38"/><circle cx="77.6" cy="32.4" r="1.1" fill="#2F2E38"/>
  ${mouth}
  ${mis('<path d="M4 56 C20 32 72 28 106 46"/><path d="M31 40 A19 14 0 0 1 69 36"/>')}
  </svg>`;
  }

  // 白鷺伯：站在水裡的老白鷺，頭上有兩根黑羽毛。o.fish：縮起一隻腳等魚；o.hold：嘴裡咬著東西（小橡的帽子）
  function riverHeron(o = {}) {
    const legs = o.fish
      ? '<path d="M54 116 V168 M54 168 l-8 2 M54 168 l8 2" stroke="#8A8574" stroke-width="3" stroke-linecap="round"/><path d="M62 116 L70 132 L58 138" fill="none" stroke="#8A8574" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M50 116 V168 M64 116 V168 M50 168 l-8 2 M64 168 l8 2" stroke="#8A8574" stroke-width="3" stroke-linecap="round"/>';
    const hold = o.hold ? '<g transform="translate(100 22)"><path d="M0 8 Q8 -2 16 8 Z" fill="#8A6E4B" stroke="#2F2E38" stroke-width="1"/><path d="M8 0 V-4" stroke="#8A6E4B" stroke-width="1.6"/></g>' : '';
    return `<svg viewBox="0 0 120 172" role="img" aria-label="白鷺伯">
  ${legs}
  <path d="M24 106 L4 122 L30 116 Z" fill="#E9E4D8"/>
  <path d="M26 112 C22 86 42 72 66 76 C88 80 94 100 82 114 C66 124 40 124 26 112 Z" fill="#FBF7EE"/>
  <path d="M38 96 C50 86 70 88 80 98 C70 108 52 110 38 104 Z" fill="#DCE3E6"/>
  <path d="M46 98 Q60 94 74 100" stroke="#A9B6BC" stroke-width="1.2" fill="none"/>
  <path d="M70 80 C84 64 60 52 72 30" stroke="#FBF7EE" stroke-width="12" fill="none" stroke-linecap="round"/>
  <circle cx="74" cy="26" r="11" fill="#FBF7EE"/>
  <path d="M82 22 L112 28 L82 31 Z" fill="#E9C15F" stroke="#C99E3A" stroke-width="1" stroke-linejoin="round"/>
  <path d="M68 18 C58 12 50 12 42 16 M68 21 C60 18 52 20 46 24" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="77" cy="23" r="2.3" fill="#2F2E38"/><path d="M73 18.5 Q77 17 80 19" fill="none" stroke="#2F2E38" stroke-width="1.1" stroke-linecap="round"/>
  <circle cx="74" cy="31" r="2.8" fill="#D9826A" opacity=".35"/>
  ${hold}
  ${mis('<path d="M26 112 C22 86 42 72 66 76 C88 80 94 100 82 114"/><path d="M63 30 A11 11 0 0 1 84 22"/><path d="M76 72 C84 60 64 50 68 38"/>')}
  </svg>`;
  }

  /* ---------- 道具 ---------- */
  // 一籃莓果
  const riverBerries = () => `<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M8 24 H72 L64 56 H16 Z" fill="#C9AE86"/><path d="M10 34 H70 M12 44 H68" stroke="#8A6E4B" stroke-width="1.4"/><path d="M14 24 Q40 -6 66 24" fill="none" stroke="#8A6E4B" stroke-width="3"/>
    ${[[20, 22, '#B8533D'], [32, 18, '#7B6E9E'], [44, 20, '#B8533D'], [56, 22, '#7B6E9E'], [26, 26, '#7B6E9E'], [50, 26, '#B8533D']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="${INK}" stroke-width="1"/>`).join('')}
    <path d="M8 24 H72 L64 56 H16 Z" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/></svg>`;
  // 被河水磨圓的石頭
  const riverStone = (s = 1) => `<svg viewBox="0 0 120 80" aria-hidden="true"><g transform="scale(${s})"><ellipse cx="60" cy="72" rx="44" ry="5" fill="rgba(47,46,56,.12)"/>
    <path d="M14 50 C10 26 40 12 64 14 C92 16 112 32 106 52 C100 70 30 74 14 50 Z" fill="#B9BFC4"/>
    <path d="M24 44 C40 36 70 34 96 40 M28 54 C48 48 74 48 96 52" fill="none" stroke="#DCE3E6" stroke-width="3" stroke-linecap="round"/>
    <path d="M38 26 Q50 20 62 22" fill="none" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M14 50 C10 26 40 12 64 14 C92 16 112 32 106 52 C100 70 30 74 14 50 Z" fill="none" stroke="${INK}" stroke-width="1.4" transform="translate(-2.5 -2.5)"/></g></svg>`;
  // 小橡（快快的橡實）
  const riverAcorn = () => `<svg viewBox="0 0 40 44" aria-hidden="true"><ellipse cx="20" cy="28" rx="11" ry="13" fill="#B3966C" stroke="${INK}" stroke-width="1.2"/><path d="M8 22 Q20 6 32 22 Z" fill="#8A6E4B" stroke="${INK}" stroke-width="1.2"/><path d="M20 12 V7" stroke="#8A6E4B" stroke-width="2" stroke-linecap="round"/></svg>`;
  // 斷掉的槳
  const riverBroken = () => `<svg viewBox="0 0 120 40" aria-hidden="true"><path d="M6 20 H58 l4 -5 l3 9 l4 -6" fill="none" stroke="#8A6E4B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 18 l5 -6 l3 8 H96" fill="none" stroke="#8A6E4B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 10 Q118 8 116 20 Q118 32 96 30 Z" fill="#C9AE86" stroke="${INK}" stroke-width="1.3"/></svg>`;

  /* ---------- 場景 ---------- */
  // 河：far 對岸、river 河面、near 這一岸（角色站的地方）。flow 是會動的水流線（往左）
  const flowLines = (y0, y1, night) => {
    const ys = [];
    for (let y = y0 + 10; y < y1 - 4; y += 15) ys.push(y);
    return ys.map((y, i) => `<path class="river-flow" d="M${-40 + (i % 3) * 30} ${y} H800" stroke="${night ? '#7F93B0' : '#FBF7EE'}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="22 46" opacity=".75" style="animation-duration:${2.2 + (i % 3) * .5}s"/>`).join('');
  };
  const reeds = (x, y, s = 1, night) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-14, -46], [-6, -58], [2, -50], [10, -62], [18, -44]].map(([dx, h]) => `<path d="M${dx} 0 Q${dx + 2} ${h / 2} ${dx + 4} ${h}" fill="none" stroke="${night ? '#55705E' : '#6A9A76'}" stroke-width="3" stroke-linecap="round"/>`).join('')}<ellipse cx="11" cy="-60" rx="2.6" ry="8" fill="#8A6E4B"/><ellipse cx="-5" cy="-56" rx="2.4" ry="7" fill="#8A6E4B"/></g>`;
  const rock = (x, y, s = 1, c = '#A7A39A') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C-2 -22 20 -34 40 -28 C58 -22 64 -6 60 0 Z" fill="${c}"/><path d="M10 -18 Q22 -26 34 -22" fill="none" stroke="#FBF7EE" stroke-width="2.4" stroke-linecap="round" opacity=".6"/><path d="M0 0 C-2 -22 20 -34 40 -28 C58 -22 64 -6 60 0" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-2 -2)"/></g>`;
  const foam = (x, y, w = 80) => `<path d="M${x} ${y} q${w / 8} -8 ${w / 4} 0 q${w / 8} -8 ${w / 4} 0 q${w / 8} -8 ${w / 4} 0 q${w / 8} -8 ${w / 4} 0" fill="none" stroke="#FBF7EE" stroke-width="4" stroke-linecap="round"/>`;
  const swirl = (x, y, night) => `<path d="M${x} ${y} c14 -8 30 -2 26 8 c-4 8 -18 6 -16 -2" fill="none" stroke="${night ? '#7F93B0' : '#FBF7EE'}" stroke-width="2.6" stroke-linecap="round"/>`;
  const lodge = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C4 -40 76 -44 84 0 Z" fill="#8A6E4B"/>${[[8, -8, 30, -26], [20, -4, 50, -34], [40, -2, 70, -22], [14, -20, 64, -14], [30, -32, 74, -6]].map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" stroke="#6B4A2E" stroke-width="3" stroke-linecap="round"/>`).join('')}<path d="M32 0 V-14 Q42 -22 52 -14 V0 Z" fill="#3B3A48"/><path d="M0 0 C4 -40 76 -44 84 0" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/></g>`;
  const path = night => `<path d="M440 152 C520 146 600 150 724 140" fill="none" stroke="${night ? '#8C8273' : '#E6D3B0'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 8"/>`;

  function riverScene(kind, sky) {
    const night = sky === 3;
    const far = night ? '#5E7A68' : '#9CC2A0', water = night ? '#4F6684' : '#8CC6D6', near = night ? '#7E8A6A' : '#CFDDA8';
    const nearLine = `<path d="M0 232 C160 226 320 238 480 230 C580 226 660 234 724 230 V320 H0 Z" fill="${near}"/><path d="M0 232 C160 226 320 238 480 230 C580 226 660 234 724 230" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".5"/>`;
    const farBank = `<path d="M0 132 C140 124 300 136 460 128 C580 122 660 130 724 126 V170 H0 Z" fill="${far}"/>`;
    const river = `<path d="M0 166 H724 V236 H0 Z" fill="${water}"/>${flowLines(166, 234, night)}<path d="M0 166 H724" stroke="${INK}" stroke-width="1" opacity=".35"/>`;
    const grass = `<path d="M40 268 h18 M120 290 h14 M300 280 h22 M540 296 h18 M640 262 h20" stroke="${night ? '#5E6A4E' : '#9FB57A'}" stroke-width="2.4" stroke-linecap="round"/>`;
    if (kind === 'bank') return farBank + path(night) + river + foam(452, 186, 70) + foam(500, 198, 90) + swirl(560, 220, night) + swirl(610, 214, night) + nearLine + grass + reeds(30, 240, 1, night) + reeds(690, 236, .9, night);
    if (kind === 'rapid') return farBank + path(night) + river + foam(240, 182, 120) + foam(300, 200, 140) + foam(220, 216, 110) + rock(300, 208, .8) + rock(420, 196, .6, '#9A968C') + rock(180, 230, .5) + nearLine + grass + reeds(40, 240, 1, night);
    if (kind === 'delta') return `<path d="M0 150 H724 V240 H0 Z" fill="${night ? '#55657F' : '#A9D8D3'}"/>${flowLines(150, 238, night)}<path d="M0 150 C120 148 200 160 260 166 C400 176 560 170 724 166 V240 H0 Z" fill="${water}" opacity=".6"/>` +
      reeds(120, 170, 1.1, night) + reeds(220, 178, .9, night) + reeds(560, 172, 1, night) + reeds(640, 176, 1.2, night) + nearLine + grass + reeds(60, 246, 1.3, night) + reeds(600, 248, 1.2, night);
    if (kind === 'falls') return `<path d="M420 20 H724 V170 H400 Z" fill="${night ? '#6B6E7A' : '#B9B4A6'}"/><path d="M420 20 H724" stroke="${INK}" stroke-width="1" opacity=".4"/>` +
      `<path d="M470 20 H540 V168 H470 Z" fill="${water}"/>` + [480, 496, 512, 528].map((x, i) => `<path class="river-fall" d="M${x} 24 V166" stroke="#FBF7EE" stroke-width="3" stroke-dasharray="18 16" stroke-linecap="round" opacity=".8" style="animation-duration:${.9 + i * .15}s"/>`).join('') +
      `<path d="M400 20 C420 14 450 16 470 20 M540 20 C580 14 650 18 724 14" stroke="${far}" stroke-width="10" stroke-linecap="round"/>` + lodge(590, 18, .9) +
      `<path d="M0 132 C140 124 300 136 400 130 V170 H0 Z" fill="${far}"/>` + river + foam(440, 176, 120) + swirl(560, 200, night) + nearLine + grass + reeds(40, 240, 1, night);
    // 瀑布上面：河流到左邊的崖口掉下去，奶奶的河狸窩在這一岸
    if (kind === 'top') return farBank + river + `<path d="M62 160 H128 V240 H62 Z" fill="${night ? '#6B6E7A' : '#B9B4A6'}"/><path d="M128 160 V240" stroke="${INK}" stroke-width="1.2" opacity=".5"/>` +
      [76, 92, 108].map((x, i) => `<path class="river-fall" d="M${x} 170 V236" stroke="#FBF7EE" stroke-width="3" stroke-dasharray="14 12" stroke-linecap="round" opacity=".8" style="animation-duration:${.9 + i * .15}s"/>`).join('') +
      foam(130, 176, 60) + foam(140, 204, 70) + nearLine + grass + lodge(500, 266, 1.7) + reeds(250, 246, .8, night) + reeds(690, 240, 1, night);
    return farBank + river + nearLine + grass;
  }
  const baseBg = A.bg;
  A.bg = (kind, sky = 0) => {
    const k = /^river-(\w+)$/.exec(kind);
    if (!k) return baseBg(kind, sky);
    return baseBg(kind, sky).replace(/<\/svg>\s*$/, riverScene(k[1], sky) + '</svg>');
  };

  /* ---------- 想法貼紙（河流島） ---------- */
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    'river-watch': { c: '#A9D8D3', n: '看水流', why: '先看清楚情況，再決定怎麼做。', i: `<path d="M22 58 q7 -7 14 0 q7 -7 14 0 q7 -7 14 0 q7 -7 14 0" fill="none" ${ST}/><path d="M22 70 q7 -7 14 0 q7 -7 14 0 q7 -7 14 0 q7 -7 14 0" fill="none" ${ST}/><path d="M30 38 Q50 22 70 38 Q50 54 30 38 Z" fill="#FBF7EE" ${ST}/><circle cx="50" cy="38" r="6" fill="#2F2E38"/><path d="M34 76 L26 76 M30 72 L26 76 L30 80" fill="none" stroke="#B8533D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    'river-wait': { c: '#DDEEEA', n: '等一等', why: '知道有時候停下來等一等，也是一種本事。', i: `<path d="M50 22 V64" ${ST}/><path d="M50 40 L60 50 L52 56" fill="none" ${ST}/><ellipse cx="50" cy="66" rx="26" ry="7" fill="none" stroke="#5E9FC0" stroke-width="2.4"/><ellipse cx="50" cy="66" rx="14" ry="3.6" fill="none" stroke="#5E9FC0" stroke-width="2"/><path d="M62 74 q6 -5 12 0 q-6 5 -12 0 Z M74 74 l5 -4 v8 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.4"/>` },
    'river-paddle': { c: '#F3D99A', n: '看水划船', why: '哪裡用力、哪裡順著水，看了才決定。', i: `<path d="M28 72 L70 28" stroke="#8A6E4B" stroke-width="5" stroke-linecap="round"/><path d="M64 22 Q80 16 78 32 Q74 40 66 36 Z" fill="#C9AE86" ${ST}/><path d="M22 64 q7 -7 14 0 q7 -7 14 0 q7 -7 14 0 q7 -7 14 0" fill="none" stroke="#5E9FC0" stroke-width="3" stroke-linecap="round"/><path d="M26 54 L40 54 M36 50 L40 54 L36 58" fill="none" stroke="#B8533D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    'river-sprout': { c: '#C9E0B4', n: '不硬拉', why: '分得出「用心照顧」和「硬要它快一點」。', i: `<path d="M34 60 H66 L62 78 H38 Z" fill="#D9826A" ${ST}/><path d="M50 60 V36" ${ST}/><path d="M50 44 C40 44 34 38 34 30 C42 30 50 34 50 44 Z M50 40 C58 40 66 34 66 26 C56 26 50 32 50 40 Z" fill="#7FAE8A" ${ST}/><path d="M72 30 C75 36 77 39 77 42 a5 5 0 0 1 -10 0 C67 39 69 36 72 30 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.8"/>` },
    'river-scale': { c: '#F0B9A3', n: '找中間', why: '不只兩邊，也看得到中間的位置。', i: `<path d="M22 54 H78" ${ST}/>${[22, 36, 50, 64, 78].map(x => `<circle cx="${x}" cy="54" r="4.4" fill="#FBF7EE" ${ST}/>`).join('')}<path d="M50 30 L58 42 H42 Z" fill="#B8533D" ${ST}/><path d="M24 70 h8 M68 70 h8" stroke="#2F2E38" stroke-width="2.4" stroke-linecap="round"/>` },
    'river-water': { c: '#A9D8D3', n: '像水一樣', why: '擋住了就繞過去，一直流，石頭也會變圓。', i: `<ellipse cx="54" cy="58" rx="16" ry="12" fill="#B9BFC4" ${ST}/><path d="M18 40 C34 40 38 44 40 48 M18 74 C34 74 40 70 42 66 M68 50 C74 46 80 44 86 44 M68 66 C74 70 80 72 86 72" fill="none" stroke="#FBF7EE" stroke-width="3.4" stroke-linecap="round"/><path d="M30 24 C33 30 35 33 35 36 a5 5 0 0 1 -10 0 C25 33 27 30 30 24 Z" fill="#5E9FC0" stroke="#2F2E38" stroke-width="1.8"/>` },
    'river-badge': { c: '#A9D8D3', n: '圓圓河石', why: '點亮河流島的燈塔。', badge: true, art: 'riverBadge' }
  });

  // 徽章：圓圓河石（被河水磨圓的石頭）
  function riverBadge() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：圓圓河石">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#3F7F9C" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M12 62 q9 -7 19 0 q9 -7 19 0 q9 -7 19 0 q9 -7 19 0" fill="none" stroke="#8CC6D6" stroke-width="5" stroke-linecap="round"/>
      <path d="M24 52 C20 34 38 24 54 26 C72 28 82 40 78 54 C74 68 32 70 24 52 Z" fill="#B9BFC4"/>
      <path d="M32 48 C44 42 60 42 72 46 M34 56 C46 52 60 52 72 54" fill="none" stroke="#DCE3E6" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M38 34 Q46 30 54 31" fill="none" stroke="#FBF7EE" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 52 C20 34 38 24 54 26 C72 28 82 40 78 54 C74 68 32 70 24 52 Z" fill="none" stroke="#2F2E38" stroke-width="1.6" transform="translate(-2.5 -2.5)"/>
      <path d="M48 16 C50 21 52 23 52 25 a4 4 0 0 1 -8 0 C44 23 46 21 48 16 Z" fill="#5E9FC0" stroke="#2F2E38" stroke-width="1.2"/>
      <path d="M22 76 q7 -5 14 0 q7 -5 14 0 q7 -5 14 0 q7 -5 14 0" fill="none" stroke="#5E9FC0" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'riverBadge') ? riverBadge() : baseSticker(id);

  /* ---------- 選擇卡上的小圖示 ---------- */
  Object.assign(A.icons, {
    'river-push': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><path d="M16 42 L40 14" stroke="#8A6E4B" stroke-width="4" stroke-linecap="round"/><path d="M36 10 Q46 6 44 18 Q40 22 36 18 Z" fill="#C9AE86" stroke="#2F2E38" stroke-width="1.4"/><path d="M10 26 h8 M8 32 h10 M12 38 h6" stroke="#B8533D" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    'river-look': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><path d="M12 24 Q28 10 44 24 Q28 38 12 24 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="2"/><circle cx="28" cy="24" r="5" fill="#2F2E38"/><path d="M12 40 q4 -4 8 0 q4 -4 8 0 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#5E9FC0" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    'river-float': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#E4F0E6"/><path d="M10 30 C16 20 34 18 46 26 C38 34 20 36 10 30 Z" fill="#7FAE8A" stroke="#2F2E38" stroke-width="1.6"/><path d="M12 30 C24 27 34 26 44 26" stroke="#5F8E6B" stroke-width="1.2" fill="none"/><path d="M10 40 q4 -4 8 0 q4 -4 8 0 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#5E9FC0" stroke-width="2.4" stroke-linecap="round"/><path d="M40 46 H30 M34 42 L30 46 L34 50" fill="none" stroke="#B8533D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  });

  /* ---------- 群島地圖上的島：淡藍綠色的島，島上有一條小河、一片葉子 ---------- */
  const baseIsland = A.island;
  A.island = (shape, tone, landmark) => {
    if (tone !== 'river-teal' && landmark !== 'river-leaf') return baseIsland(shape, tone, landmark);
    let s = baseIsland(shape, tone === 'river-teal' ? 'green' : tone, landmark === 'river-leaf' ? 'none' : landmark);
    if (tone === 'river-teal') s = s.replace(/#7FAE8A/g, '#8DC3B4').replace(/#6A9A76/g, '#74AE9E');
    const extra = '<path d="M84 36 C78 46 92 52 84 60 C78 66 76 70 74 76" fill="none" stroke="#5E9FC0" stroke-width="4" stroke-linecap="round"/><path d="M84 36 C78 46 92 52 84 60" fill="none" stroke="#FBF7EE" stroke-width="1.2" stroke-dasharray="3 4" stroke-linecap="round"/>' +
      (landmark === 'river-leaf' ? '<g transform="translate(56 24) rotate(-16)"><path d="M0 10 C6 0 22 -2 30 6 C22 16 6 18 0 10 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.2"/><path d="M2 10 C12 8 20 7 28 6" stroke="#C99E3A" stroke-width="1" fill="none"/><circle cx="16" cy="7" r="3.4" fill="#C9553F" stroke="#2F2E38" stroke-width=".8"/></g>' : '');
    return s.replace(/<\/svg>\s*$/, extra + '</svg>');
  };

  /* ---------- 島內地圖：一條河從山上的小瀑布流下來，流到右邊的海 ---------- */
  const mtree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#8A6E4B" stroke-width="2.4"/><circle cx="0" cy="-4" r="${r}" fill="#5F8E6B"/><circle cx="-2" cy="-6" r="${r}" fill="none" stroke="#2F2E38" stroke-opacity=".55" stroke-width="1.1"/></g>`;
  const mreed = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 Q1 -8 2 -14 M4 0 Q6 -9 8 -16 M8 0 Q9 -6 11 -11" fill="none" stroke="#4F7F5C" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="8" cy="-16" rx="1.6" ry="4" fill="#8A6E4B"/></g>`;
  const RIVER = 'M300 92 C314 120 340 140 330 172 C320 204 300 222 318 250 C334 274 352 286 366 306';
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    river: { land: '#9CC9B4', hill: '#84B8A2', deco: `${mtree(56, 236)}${mtree(176, 380, 7)}${mtree(44, 410, 7)}${mtree(250, 440, 8)}${mtree(150, 160, 7)}
      <path d="M280 80 C286 70 304 68 314 78 L306 96 H290 Z" fill="#B9B4A6" stroke="#2F2E38" stroke-width="1.1" stroke-opacity=".6"/>
      <path d="${RIVER}" fill="none" stroke="#EEDFC0" stroke-width="20" stroke-linecap="round"/>
      <path d="${RIVER}" fill="none" stroke="#7FB8CF" stroke-width="13" stroke-linecap="round"/>
      <path d="${RIVER}" fill="none" stroke="#FBF7EE" stroke-width="1.6" stroke-dasharray="5 9" stroke-linecap="round"/>
      ${mreed(342, 186)}${mreed(296, 238)}${mreed(346, 270)}${mreed(282, 132)}
      <g transform="translate(316 146) scale(.32)">${lodge(0, 0)}</g>
      <g transform="translate(320 212) rotate(-20) scale(.5)">${inner(riverBug())}</g>
      <g transform="translate(290 396) scale(.36)">${inner(riverBeaver({ boat: true, row: true }))}</g>
      <g transform="translate(54 330)">${[0, 16, 32].map(x => `<path transform="translate(${x} 0)" d="M0 0 H12 L10 10 H2 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1"/><path transform="translate(${x} 0)" d="M6 0 V-8 M6 -5 q-5 0 -5 -4 M6 -6 q5 0 5 -4" fill="none" stroke="#4F7F5C" stroke-width="1.4" stroke-linecap="round"/>`).join('')}</g>
      <g transform="translate(176 300) scale(.5)">${inner(riverStone())}</g>` }
  });

  Object.assign(A, { riverBeaver, riverBug, riverHeron, riverBerries, riverStone, riverAcorn, riverBroken, riverBadge });
})();
