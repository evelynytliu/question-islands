/* 問號群島 · 岔路島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西，名字都加 fork 前綴：
   角色（路牌爺爺、小青蛙豆豆）、場景（fork-cross 岔路口、fork-pond 池塘、fork-garden 腳印花園、fork-top 最後的岔路）、
   道具（石頭塔、骰子、腳印花）、貼紙、徽章「我的路牌」、島內地圖、群島地圖上的島（沙色、路牌地標）。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const strip = s => s.replace(/<\/?svg[^>]*>/g, '');

  /* ---------- 角色 ---------- */
  // 路牌爺爺：木頭路牌，頭上一個小屋頂，青苔眉毛和鬍子。兩隻手是兩塊指路的木牌。shrug：木牌垂下來（「我不能替你走」）
  function forkSign(o = {}) {
    const d = o.shrug ? 16 : 0;
    return `<svg viewBox="0 0 120 170" role="img" aria-label="路牌爺爺">
  <ellipse cx="60" cy="165" rx="32" ry="4" fill="rgba(47,46,56,.12)"/>
  <path d="M30 166 q4 -12 8 0 q4 -10 7 0 M76 166 q4 -10 7 0 q4 -12 8 0" fill="none" stroke="#6A9A76" stroke-width="3" stroke-linecap="round"/>
  <rect x="50" y="96" width="20" height="70" fill="#A88F68"/>
  <path d="M55 106 v46 M64 114 v38" stroke="#8A6E4B" stroke-width="1.4" stroke-linecap="round"/>
  <g transform="rotate(${-d} 52 120)"><path d="M6 120 L18 108 H54 V132 H18 Z" fill="#E6D3B0" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M23 126 Q35 116 47 126" stroke="#8A6E4B" fill="none" stroke-width="2"/><path d="M27 123 v5 M35 120 v7 M43 123 v5" stroke="#8A6E4B" stroke-width="1.6"/></g>
  <g transform="rotate(${d} 68 134)"><path d="M114 134 L102 122 H66 V146 H102 Z" fill="#F3E3B0" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>
    ${[[0, -4], [4, 0], [0, 4], [-4, 0]].map(([x, y]) => `<circle cx="${84 + x}" cy="${134 + y}" r="3.2" fill="#D9826A"/>`).join('')}<circle cx="84" cy="134" r="2.4" fill="#E9C15F"/></g>
  <rect x="34" y="42" width="52" height="58" rx="12" fill="#C9AE86"/>
  <path d="M40 94 q8 3 16 0 M66 48 q8 -2 14 2" stroke="#A88F68" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  <path d="M28 47 L60 18 L92 47 Z" fill="#D9826A"/><path d="M34 46 L60 23 L86 46" fill="none" stroke="#C46F58" stroke-width="1.5"/>
  <circle cx="60" cy="18" r="3.6" fill="#E9C15F" stroke="${INK}" stroke-width="1"/>
  <path d="M42 61 q7 -6 14 -1 M64 60 q7 -5 14 1" stroke="#6A9A76" stroke-width="4.4" stroke-linecap="round" fill="none"/>
  <circle cx="50" cy="68" r="2.9" fill="${INK}"/><circle cx="70" cy="68" r="2.9" fill="${INK}"/>
  <circle cx="51" cy="67" r=".9" fill="#FBF7EE"/><circle cx="71" cy="67" r=".9" fill="#FBF7EE"/>
  <ellipse cx="60" cy="75" rx="3.6" ry="2.8" fill="#A88F68"/>
  <circle cx="43" cy="76" r="3.6" fill="#D9826A" opacity=".35"/><circle cx="77" cy="76" r="3.6" fill="#D9826A" opacity=".35"/>
  <path d="M41 81 Q45 99 60 99 Q75 99 79 81 Q70 88 60 86 Q50 88 41 81 Z" fill="#7FAE8A"/>
  <path d="M48 90 q2 4 0 7 M60 92 v6 M72 90 q-2 4 0 7" stroke="#5F8E6B" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  <path d="M54 82 Q60 86.5 66 82" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  ${mis('<rect x="34" y="42" width="52" height="58" rx="12"/><path d="M28 47 L60 18 L92 47"/><path d="M50 166 V100 M70 100 V166"/>')}
  </svg>`;
  }

  // 豆豆：剛從蝌蚪變成小青蛙，後面還留著一小截尾巴。sad：嘴巴往下、一滴眼淚；happy：眼睛彎彎
  function forkFrog(o = {}) {
    const eye = (x) => o.happy
      ? `<circle cx="${x}" cy="27" r="8" fill="#FBF7EE"/><path d="M${x - 4.5} 28 Q${x} 23 ${x + 4.5} 28" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`
      : `<circle cx="${x}" cy="27" r="8" fill="#FBF7EE"/><circle cx="${x + (o.sad ? 0 : 1)}" cy="${o.sad ? 29 : 28}" r="3.8" fill="${INK}"/><circle cx="${x + 2}" cy="26.5" r="1.2" fill="#FBF7EE"/>`;
    const mouth = o.sad ? '<path d="M41 55 Q50 49 59 55" fill="none" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/>'
      : '<path d="M37 50 Q50 59 63 50" fill="none" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/>';
    const tear = o.sad ? '<path d="M27 38 C29 42 31 44 31 46 a3 3 0 0 1 -6 0 C25 44 26 42 27 38 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1"/>' : '';
    return `<svg viewBox="0 0 100 90" role="img" aria-label="小青蛙豆豆">
  <ellipse cx="50" cy="86" rx="32" ry="4" fill="rgba(47,46,56,.12)"/>
  <path d="M74 70 C86 72 96 68 97 58 C92 63 84 65 76 63 Z" fill="#A8D1AE" stroke="#6A9A76" stroke-width="1.2"/>
  <ellipse cx="27" cy="82" rx="13" ry="5" fill="#6A9A76"/><ellipse cx="73" cy="82" rx="13" ry="5" fill="#6A9A76"/>
  <ellipse cx="50" cy="65" rx="28" ry="20" fill="#8FC29A"/>
  <ellipse cx="50" cy="71" rx="17" ry="12" fill="#F3EFD6"/>
  <ellipse cx="50" cy="45" rx="30" ry="19" fill="#8FC29A"/>
  <circle cx="34" cy="28" r="11.5" fill="#8FC29A"/><circle cx="66" cy="28" r="11.5" fill="#8FC29A"/>
  ${eye(34)}${eye(66)}
  <circle cx="45" cy="39" r="1.6" fill="#6A9A76"/><circle cx="55" cy="39" r="1.6" fill="#6A9A76"/>
  <circle cx="30" cy="50" r="4" fill="#D9826A" opacity=".4"/><circle cx="70" cy="50" r="4" fill="#D9826A" opacity=".4"/>
  ${mouth}${tear}
  <path d="M29 68 q-7 7 -2 12 M71 68 q7 7 2 12" stroke="#6A9A76" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${mis('<path d="M22 60 C20 72 30 84 50 85 C70 84 80 72 78 60"/><path d="M23 33 A11.5 11.5 0 0 1 45 30"/><path d="M55 30 A11.5 11.5 0 0 1 77 33"/>')}
  </svg>`;
  }

  /* ---------- 道具 ---------- */
  const PEB = ['#B9B2A3', '#C9AE86', '#9A9486', '#D6CCB8', '#A9A393', '#E6D3B0'];
  // 小石頭塔：n 顆石頭疊起來（豆豆的新紀錄是 13 顆）
  function forkTower(n = 12) {
    let y = 116, s = '';
    for (let i = 0; i < n; i++) {
      const w = 26 - i * 1.1, h = 8.4 - i * .18, x = 30 + (i % 2 ? 1.6 : -1.6);
      y -= h * .92;
      s += `<ellipse cx="${x}" cy="${y}" rx="${w / 2 + 2}" ry="${h / 2 + .6}" fill="${PEB[i % PEB.length]}" stroke="${INK}" stroke-width="1.1"/>`;
    }
    return `<svg viewBox="0 0 60 120" aria-hidden="true"><ellipse cx="30" cy="117" rx="20" ry="3" fill="rgba(47,46,56,.14)"/>${s}</svg>`;
  }
  // 倒掉的石頭塔：石頭散了一地
  function forkFallen() {
    const pts = [[18, 40], [34, 44], [52, 38], [70, 45], [88, 40], [104, 44], [122, 39], [42, 30], [78, 32], [60, 46], [96, 31], [28, 33]];
    return `<svg viewBox="0 0 140 50" aria-hidden="true">${pts.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${9 - (i % 3)}" ry="${4.4 - (i % 2) * .6}" fill="${PEB[i % PEB.length]}" stroke="${INK}" stroke-width="1.1" transform="rotate(${(i * 23) % 40 - 20} ${x} ${y})"/>`).join('')}
      <path d="M50 18 l-4 -8 M70 16 v-9 M90 18 l4 -8" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/></svg>`;
  }
  // 骰子：v = 1–6，q = 還沒丟（畫一個問號）
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  function forkDie(v) {
    const face = v ? PIPS[v].map(([x, y]) => `<circle cx="${40 + x * 13}" cy="${46 + y * 13}" r="5.4" fill="${v === 1 ? '#B8533D' : INK}"/>`).join('')
      : `<text x="40" y="58" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="34" font-weight="700" fill="#B8533D">?</text>`;
    return `<svg viewBox="0 0 84 84" aria-hidden="true">
      <path d="M14 20 L26 8 H78 L66 20 Z" fill="#F3E6C8" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M66 20 L78 8 V60 L66 72 Z" fill="#E6D3B0" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
      <rect x="14" y="20" width="52" height="52" rx="6" fill="#FBF7EE" stroke="${INK}" stroke-width="1.6"/>
      ${face}
      <rect x="14" y="20" width="52" height="52" rx="6" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".7" transform="translate(-2.5 -2.5)"/></svg>`;
  }
  // 腳印花：一個小腳印，上面開一朵花（花園小遊戲用）
  const forkFlower = (c = '#D9826A') => `<svg viewBox="0 0 40 44" aria-hidden="true">
    <g fill="#C9AE86" opacity=".7"><ellipse cx="20" cy="36" rx="8" ry="6"/><circle cx="12" cy="27" r="2.6"/><circle cx="17" cy="25" r="2.6"/><circle cx="23" cy="25" r="2.6"/><circle cx="28" cy="27" r="2.6"/></g>
    <path d="M20 34 V20" stroke="#5F8E6B" stroke-width="2.2" stroke-linecap="round"/><path d="M20 28 q-7 -1 -8 -6 q6 0 8 6" fill="#7FAE8A"/>
    ${[0, 72, 144, 216, 288].map(a => { const r = a * Math.PI / 180; return `<circle cx="${(20 + Math.cos(r) * 5.6).toFixed(1)}" cy="${(13 + Math.sin(r) * 5.6).toFixed(1)}" r="4.4" fill="${c}" stroke="${INK}" stroke-width=".9"/>`; }).join('')}
    <circle cx="20" cy="13" r="3" fill="#E9C15F" stroke="${INK}" stroke-width=".9"/></svg>`;

  /* ---------- 場景（畫在 art.js 的天空、海、地面上） ---------- */
  const flower = (x, y, c = '#D9826A', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V10" stroke="#5F8E6B" stroke-width="1.6"/>${[0, 1, 2, 3, 4].map(i => { const r = i * 72 * Math.PI / 180; return `<circle cx="${(Math.cos(r) * 3.6).toFixed(1)}" cy="${(Math.sin(r) * 3.6).toFixed(1)}" r="3" fill="${c}"/>`; }).join('')}<circle r="2" fill="#E9C15F"/></g>`;
  const bush = (x, y, s = 1, c = '#7FAE8A') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 20 C-4 6 10 -2 18 4 C24 -6 42 -4 44 8 C54 8 56 20 50 22 Z" fill="${c}"/><path d="M0 20 C-4 6 10 -2 18 4 C24 -6 42 -4 44 8" fill="none" stroke="${INK}" stroke-width="1.1" opacity=".6" transform="translate(-2 -2)"/></g>`;
  const road = (d, w = 26) => `<path d="${d}" fill="none" stroke="#C9AE86" stroke-width="${w + 4}" stroke-linecap="round" opacity=".55"/><path d="${d}" fill="none" stroke="#F3E6C8" stroke-width="${w}" stroke-linecap="round"/>`;
  // 搖搖橋：兩根柱子，木板沿著一條往下垂的弧線排
  const bridge = (x1, y1, x2, y2) => {
    const n = 9, pts = Array.from({ length: n }, (_, i) => { const t = i / (n - 1); return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 10]; });
    return `<path d="M${x1} ${y1 - 18} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - 2} ${x2} ${y2 - 18}" fill="none" stroke="#8A6E4B" stroke-width="1.6"/>` +
      pts.map(([x, y], i) => `<path d="M${x} ${y} V${y - 14}" stroke="#8A6E4B" stroke-width="1" opacity=".7"/><rect x="${x - 6}" y="${y - 3}" width="12" height="6" rx="1" fill="#C9AE86" stroke="${INK}" stroke-width=".8" transform="rotate(${(i % 2 ? 7 : -6)} ${x} ${y})"/>`).join('') +
      `<path d="M${x1} ${y1} V${y1 - 26} M${x2} ${y2} V${y2 - 26}" stroke="#8A6E4B" stroke-width="4" stroke-linecap="round"/>`;
  };
  const lamp = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${strip(A.lighthouse())}</g>`;

  const SCENES = {
    // 第一個岔路口：左邊往搖搖橋，右邊往花花路
    cross: () => road('M362 340 C362 300 362 284 362 268 C318 252 246 244 196 240') + road('M362 268 C410 252 500 244 600 240') +
      `<path d="M62 226 C100 230 150 236 196 236" fill="none" stroke="#8CC6C0" stroke-width="12" opacity=".7"/>` +
      bridge(196, 240, 70, 222) +
      bush(600, 214, .9) + bush(70, 252, .7, '#6A9A76') +
      [[470, 262, '#D9826A'], [500, 252, '#E9C15F'], [536, 262, '#F0B9A3'], [566, 250, '#D9826A'], [600, 260, '#E9C15F'], [630, 248, '#F0B9A3'], [430, 272, '#E9C15F'], [640, 270, '#D9826A']].map(([x, y, c]) => flower(x, y, c)).join(''),
    // 池塘：兩條路在這裡又會合
    pond: () => road('M62 270 C160 262 260 270 362 268', 22) + road('M662 270 C600 262 520 268 470 268', 18) +
      `<ellipse cx="560" cy="280" rx="118" ry="30" fill="#8CC6C0"/><ellipse cx="560" cy="280" rx="118" ry="30" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".55" transform="translate(-2.5 -2.5)"/>` +
      `<path d="M500 282 q10 -4 20 0 M580 290 q10 -4 20 0 M610 274 q8 -3 16 0" stroke="#FBF7EE" stroke-width="1.6" fill="none" opacity=".8"/>` +
      [[520, 272], [600, 284], [640, 268]].map(([x, y]) => `<path d="M${x} ${y} a10 5 0 1 0 10 -3 l-6 4 Z" fill="#7FAE8A" stroke="${INK}" stroke-width=".8"/>`).join('') +
      [652, 662, 642].map((x, i) => `<path d="M${x} 280 V${232 - i * 8}" stroke="#6A9A76" stroke-width="2.4"/><ellipse cx="${x}" cy="${236 - i * 8}" rx="3" ry="8" fill="#8A6E4B"/>`).join('') +
      bush(84, 212, .8) + flower(150, 262, '#F0B9A3') + flower(176, 274, '#E9C15F'),
    // 腳印花園：彎彎的小路上，一步一朵花
    garden: () => road('M62 300 C200 290 260 250 362 252 C460 254 520 236 662 232', 20) +
      Array.from({ length: 11 }, (_, i) => { const t = i / 10; const x = 90 + t * 560, y = 296 - t * 60 + Math.sin(t * 6) * 6; return `<g transform="translate(${x - 12} ${y - 30}) scale(.6)">${strip(forkFlower(['#D9826A', '#E9C15F', '#A9D8D3', '#B9A6D6'][i % 4]))}</g>`; }).join('') +
      `<g transform="translate(120 170)"><path d="M0 70 V0 M70 70 V0" stroke="#8A6E4B" stroke-width="4"/><path d="M0 8 Q35 -14 70 8" fill="none" stroke="#8A6E4B" stroke-width="4"/>
        <rect x="6" y="10" width="58" height="20" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/><text x="35" y="25" text-anchor="middle" font-family="Huninn,sans-serif" font-size="12" fill="#B8533D">腳印花園</text></g>` +
      bush(560, 210, .9) + bush(330, 214, .6, '#6A9A76'),
    // 最後的岔路：山坡上去就是燈塔
    top: sky => `<path d="M330 232 C400 150 520 110 662 104 V232 Z" fill="${sky === 3 ? '#5E7A66' : '#7FAE8A'}"/><path d="M330 232 C400 150 520 110 662 104" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".6" transform="translate(-2.5 -2.5)"/>` +
      lamp(566, 20, .42) +
      road('M362 340 C362 300 362 286 362 272 C320 258 260 246 220 236', 22) + road('M362 272 C420 250 470 200 560 124', 16) +
      bush(110, 214, .8) + flower(440, 262, '#E9C15F') + flower(470, 276, '#D9826A') + flower(250, 270, '#F0B9A3')
  };
  const baseBg = A.bg;
  A.bg = (kind, sky = 0) => {
    const k = /^fork-(\w+)$/.exec(kind || '');
    if (!k || !SCENES[k[1]]) return baseBg(kind, sky);
    return baseBg(kind, sky).replace(/<\/svg>\s*$/, SCENES[k[1]](sky) + '</svg>');
  };

  /* ---------- 想法貼紙（岔路島） ---------- */
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    'fork-duty': { c: '#C9AE86', n: '扛得起', why: '自己選的事，出了狀況，也願意負責、想辦法補救。', i: `${[[50, 70, 30, 11, '#FBF7EE'], [50, 57, 24, 9, '#E6D3B0'], [50, 46, 18, 8, '#FBF7EE'], [50, 36, 12, 6, '#E6D3B0']].map(([x, y, w, h, c]) => `<ellipse cx="${x}" cy="${y}" rx="${w / 1.6}" ry="${h / 1.6 + 2}" fill="${c}" ${ST}/>`).join('')}<path d="M64 28 l5 5 l9 -11" fill="none" stroke="#4F7F5C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    'fork-habit': { c: '#F3D99A', n: '小步子', why: '一次一次的小選擇，慢慢長成你這個人。', i: `<g transform="translate(22 22) scale(1.4)">${strip(forkFlower('#D9826A'))}</g>` },
    'fork-can': { c: '#A9D8D3', n: '找得到', why: '有些事不能選，可是在它旁邊，找得到自己能選的事。', i: `<path d="M28 30 l-3 6 M40 24 l-3 6 M64 24 l-3 6 M74 32 l-3 6" stroke="#3F6F79" stroke-width="2.6" stroke-linecap="round"/><path d="M26 52 Q50 26 74 52 Z" fill="#D9826A" ${ST}/><path d="M50 52 V70 q0 6 -6 6 q-5 0 -5 -5" fill="none" ${ST}/>` },
    'fork-dice': { c: '#F0B9A3', n: '還是我', why: '把決定交給骰子，「要交給骰子」也是自己選的。', i: `<rect x="30" y="34" width="34" height="34" rx="5" fill="#FBF7EE" ${ST}/><path d="M30 34 L38 26 H72 L64 34 M64 68 L72 60 V26" fill="#E6D3B0" ${ST}/><text x="47" y="60" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="22" font-weight="700" fill="#B8533D">?</text>` },
    'fork-self': { c: '#7FAE8A', n: '自己選', why: '走到岔路口，自己選一條，也說得出為什麼。', i: `<path d="M50 30 V76 M40 76 H60" ${ST}/><path d="M26 34 L32 28 H58 V42 H32 Z" fill="#FBF7EE" ${ST}/><path d="M74 50 L68 44 H44 V58 H68 Z" fill="#F3D99A" ${ST}/><circle cx="50" cy="26" r="3" fill="#B8533D"/>` },
    'fork-badge': { c: '#E6D3B0', n: '我的路牌', why: '點亮岔路島的燈塔。', badge: true, art: 'forkBadge' }
  });

  // 徽章：我的路牌（一塊小木頭路牌，上面寫著「我選的路」）
  function forkBadge() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：我的路牌">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#8A6E4B" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M22 80 q14 -8 28 0 q14 -8 28 0" fill="none" stroke="#7FAE8A" stroke-width="3" stroke-linecap="round"/>
      <rect x="46" y="34" width="8" height="46" fill="#A88F68"/>
      <path d="M18 30 L26 20 H76 V44 H26 Z" fill="#E6D3B0"/>
      <text x="50" y="37" text-anchor="middle" font-family="Iansui,sans-serif" font-size="12" fill="#B8533D">我選的路</text>
      <path d="M18 30 L26 20 H76 V44 H26 Z" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" transform="translate(-2.5 -2.5)"/>
      <path d="M46 34 V80 M54 34 V80" stroke="#2F2E38" stroke-width="1.3" opacity=".7"/>
      <g transform="translate(58 52) scale(.5)">${strip(forkFlower('#D9826A'))}</g>
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'forkBadge') ? forkBadge() : baseSticker(id);

  /* ---------- 選擇卡上的小圖示（第一關） ---------- */
  Object.assign(A.icons, {
    // 搖搖橋：兩條垂下來的繩子＋木板
    'fork-bridge': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><path d="M8 22 Q28 36 48 22" fill="none" stroke="#8A6E4B" stroke-width="2.2"/><path d="M8 30 Q28 44 48 30" fill="none" stroke="#8A6E4B" stroke-width="2.2"/><g fill="#E9C99A" stroke="#2F2E38" stroke-width="1.4"><rect x="11" y="27" width="5" height="8" rx="1" transform="rotate(-14 13 31)"/><rect x="19" y="31" width="5" height="8" rx="1" transform="rotate(-7 21 35)"/><rect x="26" y="32.5" width="5" height="8" rx="1"/><rect x="33" y="31" width="5" height="8" rx="1" transform="rotate(7 35 35)"/><rect x="40" y="27" width="5" height="8" rx="1" transform="rotate(14 42 31)"/></g><path d="M8 18 V34 M48 18 V34" stroke="#2F2E38" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    // 花花路：一條平平的路，旁邊開著花
    'fork-flowerpath': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><path d="M10 40 Q28 34 46 40 L46 46 Q28 40 10 46 Z" fill="#F4E8D2" stroke="#2F2E38" stroke-width="1.4" stroke-linejoin="round"/><g stroke="#6E9A6A" stroke-width="1.6"><path d="M17 36 V26"/><path d="M28 33 V20"/><path d="M39 36 V26"/></g><g stroke="#2F2E38" stroke-width="1.2"><circle cx="17" cy="24" r="4.5" fill="#D9826A"/><circle cx="28" cy="18" r="5" fill="#E9C15F"/><circle cx="39" cy="24" r="4.5" fill="#B9A6D6"/></g></svg>`,
    // 眼睛：你最想看到什麼
    'fork-look': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F3E3B8"/><path d="M10 28 Q28 12 46 28 Q28 44 10 28 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.8" stroke-linejoin="round"/><circle cx="28" cy="28" r="7" fill="#5B7FA6" stroke="#2F2E38" stroke-width="1.4"/><circle cx="28" cy="28" r="3" fill="#2F2E38"/><circle cx="30.5" cy="25.5" r="1.4" fill="#fff"/></svg>`,
    'fork-help': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><path d="M28 44 V18" stroke="#8A6E4B" stroke-width="3"/><path d="M14 24 L20 18 H38 V30 H20 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.8" stroke-linejoin="round"/><path d="M40 16 q6 6 0 12" fill="none" stroke="#B8533D" stroke-width="2.4" stroke-linecap="round"/><circle cx="44" cy="38" r="5" fill="#D9826A" stroke="#2F2E38" stroke-width="1.4"/></svg>`,
    'fork-self': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><path d="M28 46 V30 M28 30 L16 16 M28 30 L40 16" fill="none" stroke="#C9AE86" stroke-width="5" stroke-linecap="round"/><g fill="#8A6E4B"><ellipse cx="38" cy="22" rx="3" ry="4"/><ellipse cx="34" cy="30" rx="3" ry="4"/></g></svg>`,
    'fork-together': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F3E3B0"/><path d="M10 22 h16 a4 4 0 0 1 4 4 v6 a4 4 0 0 1 -4 4 h-6 l-6 5 v-5 h-4 a4 4 0 0 1 -4 -4 v-6 a4 4 0 0 1 4 -4z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6"/><path d="M30 12 h16 a4 4 0 0 1 4 4 v6 a4 4 0 0 1 -4 4 h-4 v5 l-6 -5 h-6 a4 4 0 0 1 -4 -4 v-6 a4 4 0 0 1 4 -4z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6"/><text x="38" y="23" text-anchor="middle" font-size="10" font-family="serif" fill="#B8533D">?</text></svg>`
  });

  /* ---------- 島內地圖（art.js 的 islandMap 會讀 ART.mapThemes） ---------- */
  const mtree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#8A6E4B" stroke-width="2.4"/><circle cx="0" cy="-4" r="${r}" fill="#6A9A76"/><circle cx="-2" cy="-6" r="${r}" fill="none" stroke="#2F2E38" stroke-opacity=".55" stroke-width="1.1"/></g>`;
  const mpost = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V26" stroke="#8A6E4B" stroke-width="3"/><path d="M-14 4 L-10 0 H6 V8 H-10 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/><path d="M14 12 L10 8 H-6 V16 H10 Z" fill="#F3E3B0" stroke="#2F2E38" stroke-width="1"/></g>`;
  const mfork = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#F3E6C8" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M0 30 V12 L-16 -6 M0 12 L16 -6"/></g>`;
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    fork: { land: '#D9BF8C', hill: '#C4A26E', deco: `${mtree(64, 196)}${mtree(330, 126)}${mtree(304, 452, 8)}${mtree(48, 400, 7)}${mtree(170, 386, 6)}${mtree(356, 286, 7)}
      ${mfork(116, 444, .9)}${mfork(300, 300, .8)}${mfork(88, 150, .7)}
      ${mpost(178, 470, .9)}${mpost(318, 210, .8)}${mpost(96, 286, .8)}
      <ellipse cx="188" cy="290" rx="34" ry="12" fill="#8CC6C0" stroke="#2F2E38" stroke-opacity=".4"/>
      <g transform="translate(166 278) scale(.24)">${strip(forkFrog())}</g>
      ${[[262, 382], [278, 396], [292, 378], [250, 400]].map(([x, y], i) => flower(x, y, ['#D9826A', '#E9C15F', '#F0B9A3', '#D9826A'][i], .8)).join('')}
      <g transform="translate(140 170) scale(.4)">${bridge(0, 20, 90, 0)}</g>` }
  });

  /* ---------- 群島地圖上的島：沙色（tone: 'fork-sand'）、路牌地標（landmark: 'fork-sign'） ---------- */
  const baseIsland = A.island;
  A.island = (shape, tone, landmark) => {
    if (tone !== 'fork-sand' && landmark !== 'fork-sign') return baseIsland(shape, tone, landmark);
    let s = baseIsland(shape, tone === 'fork-sand' ? 'green' : tone, landmark === 'fork-sign' ? 'none' : landmark);
    if (tone === 'fork-sand') s = s.replace(/#7FAE8A/g, '#D9BF8C').replace(/#6A9A76/g, '#C4A26E');
    if (landmark === 'fork-sign' && tone !== 'locked') s = s.replace(/<\/svg>\s*$/, `<g transform="translate(70 16)"><path d="M0 0 V28" stroke="#8A6E4B" stroke-width="2.6"/><path d="M-13 6 L-9 2 H5 V10 H-9 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.1" stroke-linejoin="round"/><path d="M13 15 L9 11 H-5 V19 H9 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.1" stroke-linejoin="round"/><circle cx="0" cy="0" r="2" fill="#D9826A"/></g></svg>`);
    return s;
  };

  Object.assign(A, { forkSign, forkFrog, forkTower, forkFallen, forkDie, forkFlower, forkBadge });
})();
