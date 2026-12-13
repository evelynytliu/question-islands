/* 問號群島 · 學校島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西：
   角色（貓頭鷹咕咕老師、鼴鼠嘟嘟、兔子阿滿）、場景、道具、貼紙、徽章、群島地圖上的島、島內地圖。
   所有新名字都加 school 前綴，不改 art.js。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const strip = s => s.replace(/<\/?svg[^>]*>/g, '');

  /* ---------- 角色 ---------- */
  // 咕咕老師（貓頭鷹）：藍綠色圍巾、耳羽上夾一支鉛筆。papers：抱著一疊考卷；bell：拿著手搖鈴
  function owl(o = {}) {
    const hold = o.papers
      ? `<g transform="translate(36 92) rotate(-4)">${[0, 1, 2, 3].map(i => `<rect x="${i * 1.5}" y="${-i * 3}" width="44" height="30" rx="1.5" fill="#FBF7EE" stroke="${INK}" stroke-width="1"/>`).join('')}<path d="M10 -4 H40 M10 2 H36 M10 8 H38" stroke="#B9A285" stroke-width="1.4"/></g>`
      : o.bell
      ? '<g transform="translate(86 92) rotate(18)"><rect x="-2" y="-16" width="5" height="14" rx="2" fill="#8A6E4B"/><path d="M-10 12 Q-10 -4 0.5 -4 Q11 -4 11 12 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.2"/><circle cx="0.5" cy="14" r="2.6" fill="#B8533D"/></g>'
      : '';
    const eyes = o.shut
      ? '<path d="M41 44 Q47 48 53 44 M67 44 Q73 48 79 44" fill="none" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/>'
      : '<circle cx="47" cy="43" r="5.6" fill="#2F2E38"/><circle cx="73" cy="43" r="5.6" fill="#2F2E38"/><circle cx="48.6" cy="41.4" r="1.7" fill="#FBF7EE"/><circle cx="74.6" cy="41.4" r="1.7" fill="#FBF7EE"/>';
    return `<svg viewBox="0 0 120 150" role="img" aria-label="咕咕老師">
  <ellipse cx="60" cy="146" rx="34" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M44 138 l-4 7 M48 139 v7 M52 138 l4 7 M68 138 l-4 7 M72 139 v7 M76 138 l4 7" stroke="#E9A23F" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M28 140 C18 98 28 60 60 58 C92 60 102 98 92 140 Z" fill="#8E7A68"/>
  <ellipse cx="60" cy="110" rx="22" ry="27" fill="#EADBC3"/>
  <path d="M50 98 l4 3 l4 -3 M62 98 l4 3 l4 -3 M46 110 l4 3 l4 -3 M58 110 l4 3 l4 -3 M66 110 l4 3 l4 -3 M52 122 l4 3 l4 -3 M64 122 l4 3 l4 -3" fill="none" stroke="#B9A285" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M30 84 C16 100 18 126 32 136 C40 118 40 98 30 84 Z" fill="#7A6756"/>
  <path d="M90 84 C104 100 102 126 88 136 C80 118 80 98 90 84 Z" fill="#7A6756"/>
  <path d="M36 66 Q60 82 84 66 L83 77 Q60 92 37 77 Z" fill="#5E8F9A"/>
  <path d="M70 80 L78 100 L67 96 Z" fill="#5E8F9A"/><path d="M42 72 l2 5 M52 76 l1 5 M68 76 l-1 5 M78 72 l-2 5" stroke="#3F6F79" stroke-width="1.2" stroke-linecap="round"/>
  ${hold}
  <path d="M34 26 L28 6 L48 18 Z" fill="#8E7A68"/><path d="M86 26 L92 6 L72 18 Z" fill="#8E7A68"/>
  <g transform="translate(80 2) rotate(34)"><rect x="0" y="0" width="5" height="26" fill="#E9C15F" stroke="#2F2E38" stroke-width=".9"/><path d="M0 26 L2.5 32 L5 26 Z" fill="#F3D7BF" stroke="#2F2E38" stroke-width=".9"/><rect x="0" y="-4" width="5" height="4" fill="#F0B9A3" stroke="#2F2E38" stroke-width=".9"/></g>
  <circle cx="60" cy="42" r="30" fill="#8E7A68"/>
  <circle cx="47" cy="43" r="13" fill="#F3E6CF"/><circle cx="73" cy="43" r="13" fill="#F3E6CF"/>
  <path d="M36 30 Q47 24 56 32 M64 32 Q73 24 84 30" fill="none" stroke="#5E4E40" stroke-width="2" stroke-linecap="round"/>
  ${eyes}
  <path d="M55 51 L65 51 L60 60 Z" fill="#E9A23F" stroke="#2F2E38" stroke-width="1" stroke-linejoin="round"/>
  <circle cx="38" cy="54" r="4" fill="#D9826A" opacity=".35"/><circle cx="82" cy="54" r="4" fill="#D9826A" opacity=".35"/>
  ${mis('<path d="M28 140 C18 98 28 60 50 58"/><path d="M33 30 A30 30 0 0 1 87 30"/><path d="M92 140 C100 110 98 86 90 76"/>')}
  </svg>`;
  }

  // 嘟嘟（鼴鼠）：戴一頂有燈的黃色安全帽，粉紅大手掌。sad：低頭、帽燈熄了；map：手上拿著隧道地圖
  function mole(o = {}) {
    const sad = !!o.sad;
    const face = sad
      ? '<path d="M42 52 q3 2.4 6 0 M62 52 q3 2.4 6 0" fill="none" stroke="#2F2E38" stroke-width="1.8" stroke-linecap="round"/><path d="M50 72 Q55 69 60 72" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/>'
      : '<circle cx="45" cy="52" r="2.2" fill="#2F2E38"/><circle cx="65" cy="52" r="2.2" fill="#2F2E38"/><path d="M50 70 Q55 74 60 70" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/>';
    const lamp = sad ? '#C8C5BC' : '#FBF7EE';
    const glow = sad ? '' : '<circle cx="55" cy="22" r="11" fill="#F3D99A" opacity=".55"/>';
    const map = o.map ? `<g transform="translate(30 78) rotate(-5)"><rect width="50" height="30" rx="2" fill="#F3E3C8" stroke="${INK}" stroke-width="1.2"/><path d="M6 22 C14 10 22 24 30 14 S42 10 46 8" fill="none" stroke="#B8533D" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="6" cy="22" r="2.4" fill="#3B4A6B"/><path d="M42 6 q4 2 6 0" stroke="#3F6F79" stroke-width="1.4" fill="none"/></g>` : '';
    return `<svg viewBox="0 0 110 110" role="img" aria-label="鼴鼠嘟嘟">
  <ellipse cx="55" cy="106" rx="34" ry="4" fill="rgba(47,46,56,.10)"/>
  <ellipse cx="38" cy="102" rx="11" ry="5" fill="#E9A69A"/><ellipse cx="72" cy="102" rx="11" ry="5" fill="#E9A69A"/>
  <path d="M18 102 C10 70 26 46 55 46 C84 46 100 70 92 102 Z" fill="#6B5E66"/>
  <ellipse cx="55" cy="86" rx="22" ry="15" fill="#857880"/>
  ${map}
  <g transform="${sad ? 'translate(0 3)' : ''}">
  <circle cx="55" cy="54" r="25" fill="#6B5E66"/>
  <ellipse cx="55" cy="66" rx="12" ry="8" fill="#857880"/>
  <ellipse cx="55" cy="62" rx="5.4" ry="4.2" fill="#E98A8A" stroke="#2F2E38" stroke-width="1"/>
  ${face}
  <path d="M42 64 L30 61 M42 67 L31 69 M68 64 L80 61 M68 67 L79 69" stroke="#3E353C" stroke-width="1" stroke-linecap="round"/>
  <circle cx="39" cy="60" r="3.4" fill="#D9826A" opacity=".35"/><circle cx="71" cy="60" r="3.4" fill="#D9826A" opacity=".35"/>
  ${glow}
  <path d="M28 42 C28 18 82 18 82 42 Z" fill="#E9C15F"/><rect x="24" y="40" width="62" height="6" rx="3" fill="#D9A23F"/>
  <path d="M40 26 Q55 18 70 26" fill="none" stroke="#FBF7EE" stroke-width="2" stroke-linecap="round" opacity=".6"/>
  <circle cx="55" cy="26" r="6" fill="${lamp}" stroke="#2F2E38" stroke-width="1.2"/>
  </g>
  <ellipse cx="20" cy="${o.map ? 88 : 80}" rx="11" ry="9" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1"/>
  <ellipse cx="90" cy="${o.map ? 88 : 80}" rx="11" ry="9" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1"/>
  <path d="M12 ${o.map ? 84 : 76} l-4 -2 M12 ${o.map ? 89 : 81} l-5 0 M14 ${o.map ? 94 : 86} l-4 2 M98 ${o.map ? 84 : 76} l4 -2 M98 ${o.map ? 89 : 81} l5 0 M96 ${o.map ? 94 : 86} l4 2" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round"/>
  ${mis('<path d="M18 102 C10 70 26 46 46 46"/><path d="M28 42 C28 18 82 18 82 42"/><path d="M92 102 C96 84 92 66 82 56"/>')}
  </svg>`;
  }

  // 阿滿（兔子）：綠色吊帶裙、珊瑚色蝴蝶結、拿著鉛筆。sad：耳朵垂下來；book：抱著練習本
  function rabbit(o = {}) {
    const sad = !!o.sad;
    const ears = sad
      ? '<path d="M38 48 C22 40 8 44 8 52 C8 58 24 56 40 54 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2"/><path d="M34 50 C24 47 16 49 15 52 C18 54 26 54 34 53 Z" fill="#F0B9A3"/><path d="M62 48 C78 40 92 44 92 52 C92 58 76 56 60 54 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2"/><path d="M66 50 C76 47 84 49 85 52 C82 54 74 54 66 53 Z" fill="#F0B9A3"/>'
      : '<path d="M40 48 C30 22 32 2 40 3 C48 4 48 26 46 48 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2"/><path d="M41 42 C36 24 37 10 40 10 C43 11 43 26 43 42 Z" fill="#F0B9A3"/><path d="M60 48 C70 22 68 2 60 3 C52 4 52 26 54 48 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2"/><path d="M59 42 C64 24 63 10 60 10 C57 11 57 26 57 42 Z" fill="#F0B9A3"/>';
    const eyes = sad
      ? '<path d="M40 64 q3 2.4 6 0 M54 64 q3 2.4 6 0" fill="none" stroke="#2F2E38" stroke-width="1.7" stroke-linecap="round"/><path d="M46 76 Q50 73 54 76" fill="none" stroke="#2F2E38" stroke-width="1.5" stroke-linecap="round"/>'
      : '<circle cx="43" cy="63" r="2.8" fill="#2F2E38"/><circle cx="57" cy="63" r="2.8" fill="#2F2E38"/><circle cx="43.9" cy="62" r=".9" fill="#FBF7EE"/><circle cx="57.9" cy="62" r=".9" fill="#FBF7EE"/><path d="M46 74 Q50 77 54 74" fill="none" stroke="#2F2E38" stroke-width="1.5" stroke-linecap="round"/>';
    const book = o.book
      ? '<g transform="translate(34 100) rotate(-4)"><rect width="32" height="26" rx="2" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.2"/><rect x="4" y="4" width="24" height="12" fill="#FBF7EE"/><text x="16" y="14" text-anchor="middle" font-family="Huninn,sans-serif" font-size="9" fill="#2F2E38">9×9</text></g>'
      : '<g transform="translate(70 96) rotate(24)"><rect width="4.6" height="26" fill="#D9826A" stroke="#2F2E38" stroke-width=".9"/><path d="M0 26 L2.3 32 L4.6 26 Z" fill="#F3D7BF" stroke="#2F2E38" stroke-width=".9"/></g>';
    return `<svg viewBox="0 0 100 150" role="img" aria-label="兔子阿滿">
  <ellipse cx="50" cy="146" rx="28" ry="4" fill="rgba(47,46,56,.10)"/>
  <ellipse cx="40" cy="142" rx="9" ry="5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/><ellipse cx="60" cy="142" rx="9" ry="5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/>
  <path d="M28 142 C22 112 30 88 50 86 C70 88 78 112 72 142 Z" fill="#FBF7EE"/>
  <path d="M30 140 C28 120 32 104 38 100 H62 C68 104 72 120 70 140 Z" fill="#7FAE8A"/>
  <path d="M38 100 L36 88 M62 100 L64 88" stroke="#4F7F5C" stroke-width="3" stroke-linecap="round"/>
  <rect x="42" y="108" width="16" height="12" rx="2" fill="none" stroke="#4F7F5C" stroke-width="1.4"/>
  <ellipse cx="30" cy="112" rx="6" ry="8" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/><ellipse cx="70" cy="112" rx="6" ry="8" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/>
  ${book}
  ${ears}
  <circle cx="50" cy="66" r="21" fill="#FBF7EE"/>
  <path d="M38 47 L32 42 L32 52 Z M38 47 L44 42 L44 52 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1" stroke-linejoin="round"/><circle cx="38" cy="47" r="2.4" fill="#B8533D"/>
  ${eyes}
  <path d="M48 69 L52 69 L50 71.4 Z" fill="#E98A8A"/>
  <circle cx="37" cy="71" r="3.6" fill="#D9826A" opacity=".35"/><circle cx="63" cy="71" r="3.6" fill="#D9826A" opacity=".35"/>
  ${mis('<circle cx="50" cy="66" r="21"/><path d="M28 142 C22 112 30 88 50 86 C70 88 78 112 72 142"/>')}
  </svg>`;
  }

  /* ---------- 道具 ---------- */
  // 小紙船（考卷摺的）
  const boatInner = (c = '#FBF7EE') => `<path d="M0 10 L34 10 L27 20 L7 20 Z" fill="${c}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/><path d="M9 10 L17 -2 L25 10 Z" fill="${c}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/><path d="M11 14 H23 M13 17 H21" stroke="#B9A285" stroke-width="1"/>`;
  const paperBoat = () => `<svg viewBox="-4 -6 42 30" aria-hidden="true">${boatInner()}</svg>`;

  // 一張考卷（飛走時用）
  const examInner = (r = 0) => `<g transform="rotate(${r} 16 20)"><rect width="32" height="40" rx="1.5" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/><text x="16" y="11" text-anchor="middle" font-family="Huninn,sans-serif" font-size="7" fill="#B8533D">考卷</text><path d="M6 17 H26 M6 23 H24 M6 29 H26 M6 35 H18" stroke="#B9A285" stroke-width="1.2"/></g>`;
  const flyingPapers = () => `<svg viewBox="0 0 300 140" aria-hidden="true">
    <path d="M10 70 q40 -20 80 0 t80 0 M30 100 q40 -16 80 0 t70 0 M60 40 q30 -12 60 0" fill="none" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round" opacity=".9"/>
    ${[[30, 60, -20], [80, 20, 14], [130, 70, -8], [170, 14, 26], [210, 60, -30], [250, 24, 10], [110, 96, 30]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) scale(.9)">${examInner(r)}</g>`).join('')}
  </svg>`;
  // 漂在海上的紙船
  const boatsAtSea = () => `<svg viewBox="0 0 300 90" aria-hidden="true">
    <path d="M0 50 H300 V90 H0 Z" fill="#A9D8D3"/><path d="M0 50 H300" stroke="#2F2E38" stroke-opacity=".3"/>
    ${[[20, 36], [70, 46], [120, 34], [170, 44], [220, 38], [262, 48]].map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(${.8 + (i % 3) * .12})">${boatInner()}</g>`).join('')}
    <path d="M30 70 q8 -4 16 0 M140 76 q8 -4 16 0 M240 70 q8 -4 16 0" fill="none" stroke="#2F2E38" stroke-opacity=".3" stroke-width="1.2"/>
  </svg>`;

  // 嘟嘟的隧道地圖：從學校通到海邊，彎彎的虛線越後面越直
  const tunnelMap = () => `<svg viewBox="0 0 240 160" aria-hidden="true"><g transform="rotate(-2 120 80)">
    <rect x="10" y="8" width="220" height="144" rx="4" fill="#F3E3C8"/><rect x="10" y="8" width="220" height="144" rx="4" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/>
    <text x="120" y="32" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="15" font-weight="700" fill="${INK}">嘟嘟的隧道地圖</text>
    <g transform="translate(26 92)"><rect width="26" height="20" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/><path d="M-3 1 L13 -10 L29 1 Z" fill="#D9826A" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/></g>
    <text x="39" y="130" text-anchor="middle" font-family="Iansui,sans-serif" font-size="12" fill="${INK}">學校</text>
    <path d="M190 84 q8 -5 16 0 q8 -5 16 0 M188 98 q8 -5 16 0 q8 -5 16 0" fill="none" stroke="#3F6F79" stroke-width="2" stroke-linecap="round"/>
    <text x="204" y="130" text-anchor="middle" font-family="Iansui,sans-serif" font-size="12" fill="${INK}">海邊</text>
    <path d="M56 104 C64 80 72 120 82 96 C90 80 96 110 106 98 C116 88 124 100 136 96 L180 94" fill="none" stroke="#B8533D" stroke-width="2.4" stroke-dasharray="4 3" stroke-linecap="round"/>
    <text x="84" y="70" text-anchor="middle" font-family="Iansui,sans-serif" font-size="11" fill="#8A6E4B">第一個月：歪歪的</text>
    <text x="140" y="118" text-anchor="middle" font-family="Iansui,sans-serif" font-size="11" fill="#8A6E4B">現在：直一點了</text>
  </g></svg>`;

  // 練習場的四個階段（0 = 還不會 → 3 = 學會了）
  function skill(k, n = 0) {
    n = Math.max(0, Math.min(3, n));
    if (k === 'stone') {
      const hops = [[], [[60, 66]], [[60, 66], [104, 70]], [[60, 66], [104, 70], [142, 72]]][n];
      return `<svg viewBox="0 0 200 120" aria-hidden="true">
        <path d="M0 74 H200 V120 H0 Z" fill="#A9D8D3"/><path d="M0 74 H200" stroke="${INK}" stroke-opacity=".35"/>
        <path d="M0 86 H40 V120 H0 Z" fill="#EFE0C0"/>
        <ellipse cx="22" cy="80" rx="10" ry="5" fill="#9A9488" stroke="${INK}" stroke-width="1.2"/>
        ${n === 0 ? '<path d="M50 60 q6 -14 10 0" fill="none" stroke="#3F6F79" stroke-width="2.4" stroke-linecap="round"/><path d="M44 64 l-4 -8 M66 64 l4 -8 M55 58 v-10" stroke="#3F6F79" stroke-width="2" stroke-linecap="round"/><text x="56" y="42" text-anchor="middle" font-family="Huninn,sans-serif" font-size="14" fill="#B8533D">噗通</text>'
          : `<path d="M30 74 ${hops.map(([x, y], i) => `Q${(i ? hops[i - 1][0] : 30) / 2 + x / 2} ${y - 34} ${x} ${y}`).join(' ')}" fill="none" stroke="#8A6E4B" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/>` + hops.map(([x, y]) => `<ellipse cx="${x}" cy="${y + 2}" rx="9" ry="3" fill="none" stroke="#3F6F79" stroke-width="1.8"/>`).join('')}
        ${n === 3 ? '<text x="176" y="44" text-anchor="middle" font-family="Huninn,sans-serif" font-size="22" fill="#B8533D">咚咚咚！</text>' : ''}
      </svg>`;
    }
    if (k === 'whistle') {
      const notes = ['', '<text x="132" y="54" font-family="Huninn,sans-serif" font-size="16" fill="#8A6E4B" opacity=".6">·</text>',
        '<text x="128" y="56" font-family="Huninn,sans-serif" font-size="20" fill="#B8533D">♪</text>',
        '<text x="124" y="58" font-family="Huninn,sans-serif" font-size="24" fill="#B8533D">♪</text><text x="150" y="40" font-family="Huninn,sans-serif" font-size="20" fill="#B8533D">♫</text><text x="170" y="62" font-family="Huninn,sans-serif" font-size="18" fill="#B8533D">♪</text>'][n];
      return `<svg viewBox="0 0 200 120" aria-hidden="true">
        <circle cx="80" cy="60" r="42" fill="#D9826A"/><ellipse cx="80" cy="74" rx="24" ry="18" fill="#F7EBDD"/>
        <circle cx="66" cy="50" r="4" fill="${INK}"/><circle cx="94" cy="50" r="4" fill="${INK}"/>
        <ellipse cx="80" cy="76" rx="${n === 3 ? 5 : 7}" ry="${n === 3 ? 5 : 6}" fill="#B8533D" stroke="${INK}" stroke-width="1.4"/>
        ${n === 0 ? '<path d="M108 70 q14 -6 22 2 q8 8 20 0 M110 84 q12 -4 20 2" fill="none" stroke="#8C93A0" stroke-width="2" stroke-linecap="round"/><text x="150" y="104" text-anchor="middle" font-family="Huninn,sans-serif" font-size="13" fill="#5A5448">呼——</text>' : ''}
        ${notes}
        ${mis('<circle cx="80" cy="60" r="42"/>')}
      </svg>`;
    }
    // lace：綁鞋帶
    const lace = [
      '<path d="M86 50 C70 30 110 24 104 48 C98 70 70 40 96 36 C120 32 112 64 90 58 C76 54 88 30 100 44" fill="none" stroke="#B8533D" stroke-width="3" stroke-linecap="round"/>',
      '<circle cx="96" cy="48" r="10" fill="#B8533D"/><path d="M88 54 l-10 16 M104 54 l10 16" stroke="#B8533D" stroke-width="3" stroke-linecap="round"/>',
      '<path d="M96 48 C82 30 70 44 94 50 M96 48 C104 40 112 52 98 52" fill="none" stroke="#B8533D" stroke-width="3" stroke-linecap="round"/><path d="M94 52 l-12 16 M98 52 l4 18" stroke="#B8533D" stroke-width="3" stroke-linecap="round"/>',
      '<path d="M96 48 C80 32 72 54 94 50 M98 48 C114 32 122 54 100 50" fill="none" stroke="#B8533D" stroke-width="3" stroke-linecap="round"/><circle cx="97" cy="49" r="3.4" fill="#B8533D"/><path d="M95 52 l-10 18 M99 52 l10 18" stroke="#B8533D" stroke-width="3" stroke-linecap="round"/>'][n];
    return `<svg viewBox="0 0 200 120" aria-hidden="true">
      <path d="M40 92 C40 64 60 52 84 52 L124 52 C150 54 170 70 172 92 Z" fill="#7B8FB0"/>
      <path d="M36 92 H176 V102 Q176 106 170 106 H42 Q36 106 36 100 Z" fill="#FBF7EE" stroke="${INK}" stroke-width="1.3"/>
      <path d="M86 60 h28 M84 68 h32 M82 76 h36" stroke="#FBF7EE" stroke-width="2.4" stroke-linecap="round"/>
      ${lace}
      ${n === 3 ? '<path d="M150 30 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.2" stroke-linejoin="round"/>' : ''}
      ${mis('<path d="M40 92 C40 64 60 52 84 52 L124 52 C150 54 170 70 172 92"/>')}
    </svg>`;
  }

  /* ---------- 場景 ---------- */
  // 學校：屋頂上有鐘塔，鐘塔裡掛著大鈴鐺
  const schoolhouse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="86" y="-48" width="48" height="56" fill="#FBF7EE"/><path d="M80 -46 L110 -76 L140 -46 Z" fill="#B8533D"/>
    <path d="M96 4 V-24 Q96 -38 110 -38 Q124 -38 124 -24 V4 Z" fill="#3B3A48"/>
    <path d="M100 -8 Q100 -28 110 -28 Q120 -28 120 -8 Z" fill="#E9C15F" stroke="${INK}" stroke-width="1.2"/><circle cx="110" cy="-5" r="3" fill="#B8533D"/>
    <rect x="0" y="8" width="220" height="104" fill="#F3E3C8"/><path d="M-14 12 L110 -30 L234 12 Z" fill="#D9826A"/>
    <rect x="76" y="-2" width="68" height="18" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/>
    <text x="110" y="12" text-anchor="middle" font-family="Huninn,sans-serif" font-size="13" fill="#B8533D">學校島小學</text>
    ${[18, 66, 154].map(wx => `<rect x="${wx}" y="34" width="44" height="36" fill="#A9D8D3" stroke="#8A6E4B" stroke-width="3"/><path d="M${wx + 22} 34 V70 M${wx} 52 H${wx + 44}" stroke="#8A6E4B" stroke-width="2"/>`).join('')}
    <rect x="118" y="56" width="30" height="56" fill="#8A6E4B"/><circle cx="142" cy="86" r="2.4" fill="#E9C15F"/>
    <path d="M0 8 H220 V112 H0 Z M-14 12 L110 -30 L234 12 M86 -48 H134 M80 -46 L110 -76 L140 -46" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)" stroke-linejoin="round"/></g>`;
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V40" stroke="#8A6E4B" stroke-width="7"/><circle cx="0" cy="-12" r="26" fill="#7FAE8A"/><circle cx="-16" cy="2" r="18" fill="#6A9A76"/><circle cx="16" cy="0" r="18" fill="#6A9A76"/><circle cx="-3" cy="-15" r="26" fill="none" stroke="${INK}" stroke-width="1.1" opacity=".6"/></g>`;
  const desk = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="90" height="10" rx="2" fill="#C98F4E"/><rect x="6" y="10" width="7" height="44" fill="#8A6E4B"/><rect x="77" y="10" width="7" height="44" fill="#8A6E4B"/><rect x="0" y="0" width="90" height="10" rx="2" fill="none" stroke="${INK}" stroke-width="1.1" transform="translate(-2 -2)"/></g>`;
  const SCENES = {
    // 操場：海邊的學校、旁邊一棵大樹
    yard: () => schoolhouse(360, 128, 1.05) + tree(160, 196, 1.1) +
      '<path d="M0 300 C200 270 420 300 724 262" fill="none" stroke="#C9AE86" stroke-width="18" opacity=".55"/>',
    // 教室：黑板、窗戶、桌子；黑板上有一個還沒有人回答的問題
    class: (sky, id) => {
      const wall = '#EFE4CC';
      return `<rect width="724" height="320" fill="${wall}"/>` +
        '<path d="M0 238 H724 V320 H0 Z" fill="#C9AE86"/><path d="M0 238 H724" stroke="#2F2E38" stroke-width="1.2" opacity=".5"/><path d="M0 270 H724 M0 300 H724" stroke="#B3966C" stroke-width="1.4"/>' +
        // 黑板
        '<rect x="232" y="44" width="230" height="118" rx="4" fill="#4F6B5C"/><rect x="232" y="44" width="230" height="118" rx="4" fill="none" stroke="#8A6E4B" stroke-width="7"/><rect x="232" y="44" width="230" height="118" rx="4" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-4 -4)"/>' +
        '<text x="347" y="90" text-anchor="middle" font-family="Iansui,sans-serif" font-size="22" fill="#F7F1E5">月亮為什麼</text><text x="347" y="122" text-anchor="middle" font-family="Iansui,sans-serif" font-size="22" fill="#F7F1E5">會變胖變瘦？</text>' +
        '<path d="M250 150 H300" stroke="#F7F1E5" stroke-width="3" stroke-linecap="round" opacity=".6"/><rect x="420" y="162" width="30" height="6" fill="#FBF7EE" stroke="#2F2E38" stroke-width=".8"/>' +
        // 窗戶（看得到外面的天）
        `<rect x="506" y="50" width="104" height="92" fill="url(#${id})"/>${sky === 3 ? '<circle cx="580" cy="76" r="12" fill="#F7F1E5"/>' : ''}<path d="M558 50 V142 M506 96 H610" stroke="#8A6E4B" stroke-width="5"/><rect x="506" y="50" width="104" height="92" fill="none" stroke="#8A6E4B" stroke-width="8"/><rect x="506" y="50" width="104" height="92" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-4 -4)"/>` +
        // 桌子、桌上的地圖、牆上的作品
        desk(100, 196, 1.1) + desk(470, 196, 1.1) +
        '<g transform="translate(112 182) rotate(-6)"><rect width="46" height="14" fill="#F3E3C8" stroke="#2F2E38" stroke-width="1"/><path d="M4 10 C14 2 22 12 32 6 L42 4" fill="none" stroke="#B8533D" stroke-width="1.4" stroke-dasharray="3 2"/></g>' +
        '<g transform="translate(96 60)"><rect width="46" height="56" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.1" transform="rotate(-4)"/><circle cx="22" cy="24" r="10" fill="#E9C15F" transform="rotate(-4)"/><rect x="58" y="10" width="46" height="56" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.1" transform="rotate(5 80 38)"/><path d="M66 50 q14 -22 30 0" fill="#7FAE8A" transform="rotate(5 80 38)"/></g>';
    },
    // 海邊：考卷變成的紙船漂在海上，沙灘上有可以打水漂的石頭
    shore: () => '<path d="M0 214 H724 V320 H0 Z" fill="#EFE0C0"/><path d="M0 214 C120 206 240 220 360 212 C480 204 600 218 724 210" fill="none" stroke="#FBF7EE" stroke-width="6" opacity=".8"/>' +
      [[180, 176], [260, 186], [380, 172], [470, 188], [560, 178]].map(([bx, by], i) => `<g transform="translate(${bx} ${by}) scale(${.8 + (i % 2) * .2})">${boatInner()}</g>`).join('') +
      [[130, 280], [520, 292], [610, 268]].map(([sx, sy]) => `<ellipse cx="${sx}" cy="${sy}" rx="11" ry="6" fill="#9A9488" stroke="#2F2E38" stroke-width="1"/>`).join(''),
    // 隧道：地底下的剖面，上面看得到一點點天空和草
    tunnel: (sky) => '<path d="M0 74 H724 V320 H0 Z" fill="#A88F68"/><path d="M0 74 H724" stroke="#4F7F5C" stroke-width="8"/>' +
      '<path d="M0 70 q10 -12 20 0 q10 -12 20 0 q10 -12 20 0 q10 -12 20 0 q10 -12 20 0" transform="translate(120 0)" fill="none" stroke="#6A9A76" stroke-width="3"/>' +
      '<path d="M0 200 C120 186 200 214 320 200 C440 186 560 210 724 196 V262 C560 276 440 252 320 266 C200 280 120 252 0 266 Z" fill="#6E5B45"/>' +
      '<path d="M0 262 C120 252 200 280 320 266 C440 252 560 276 724 262" fill="none" stroke="#2F2E38" stroke-width="1.2" opacity=".5"/>' +
      [[100, 120], [260, 150], [430, 110], [600, 140], [180, 300], [520, 300]].map(([rx, ry], i) => `<ellipse cx="${rx}" cy="${ry}" rx="${10 + i % 3 * 4}" ry="${6 + i % 2 * 2}" fill="#8A7A62" stroke="#5E4E3A" stroke-width="1.2"/>`).join('') +
      '<path d="M380 74 C376 100 392 120 386 150 M386 110 C396 116 404 112 410 120 M160 74 C164 96 154 108 160 130" fill="none" stroke="#5E4E3A" stroke-width="2.4" stroke-linecap="round"/>' +
      `<g transform="translate(560 214)"><path d="M14 0 V8" stroke="#5A5966" stroke-width="2"/><path d="M2 10 Q14 4 26 10 L24 30 Q14 34 4 30 Z" fill="${sky === 3 ? '#F3D99A' : '#E9C15F'}" stroke="#2F2E38" stroke-width="1.2"/></g>`
  };
  const baseBg = A.bg;
  A.bg = (kind, sky = 0) => {
    const k = /^school-(\w+)$/.exec(kind || '');
    if (!k || !SCENES[k[1]]) return baseBg(kind, sky);
    const svg = baseBg(kind, sky), id = 'sk' + kind + sky;
    return svg.replace(/<\/svg>\s*$/, SCENES[k[1]](sky, id) + '</svg>');
  };

  /* ---------- 想法貼紙（學校島） ---------- */
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    'school-look': { c: '#F3D99A', n: '看見在學', why: '看見身邊的人，都在學自己想學的東西。', i: `<g transform="rotate(-38 50 50)"><rect x="42" y="18" width="16" height="50" fill="#E9C15F" ${ST}/><path d="M42 68 L50 84 L58 68 Z" fill="#F3D7BF" ${ST}/><path d="M47.5 78 L50 84 L52.5 78 Z" fill="#2F2E38"/><rect x="42" y="12" width="16" height="8" fill="#F0B9A3" ${ST}/></g><path d="M72 26 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/>` },
    'school-forwhat': { c: '#A9D8D3', n: '為什麼學', why: '想一想：沒有考試，自己為什麼還想學。', i: `<path d="M50 30 C40 24 28 24 20 28 V72 C28 68 40 68 50 74 C60 68 72 68 80 72 V28 C72 24 60 24 50 30 Z" fill="#FBF7EE" ${ST}/><path d="M50 30 V74" ${ST}/><text x="66" y="58" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="24" font-weight="700" fill="#B8533D">?</text><path d="M27 40 H42 M27 48 H42 M27 56 H38" stroke="#9A8A6E" stroke-width="2" stroke-linecap="round"/>` },
    'school-spectrum': { c: '#F0B9A3', n: '站一站', why: '不只同意、不同意，也可以站在中間，說出為什麼。', i: `<path d="M20 62 H80" stroke="#2F2E38" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="62" r="5" fill="#7FAE8A" ${ST}/><circle cx="50" cy="62" r="5" fill="#E9C15F" ${ST}/><circle cx="80" cy="62" r="5" fill="#D9826A" ${ST}/><path d="M58 58 V28" ${ST}/><path d="M58 29 L74 35 L58 41 Z" fill="#B8533D" ${ST}/>` },
    'school-practice': { c: '#DDEEEA', n: '練一練', why: '一次一次練習，練會的那一刻，心裡會亮一下。', i: `<path d="M14 66 H86" stroke="#3F6F79" stroke-width="3" stroke-linecap="round"/><path d="M20 58 Q32 34 42 60 Q52 42 62 62 Q70 50 78 64" fill="none" stroke="#8A6E4B" stroke-width="2.6" stroke-dasharray="3 4" stroke-linecap="round"/><ellipse cx="20" cy="56" rx="7" ry="4" fill="#9A9488" ${ST}/><ellipse cx="42" cy="66" rx="6" ry="2" fill="none" stroke="#3F6F79" stroke-width="2"/><ellipse cx="62" cy="66" rx="5" ry="2" fill="none" stroke="#3F6F79" stroke-width="2"/><path d="M76 24 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.4" stroke-linejoin="round"/>` },
    'school-cheer': { c: '#F6DDD3', n: '替人打氣', why: '有人學得慢，不笑他，還替他打氣。', i: `<circle cx="50" cy="34" r="13" fill="#F3D99A" opacity=".8"/><path d="M24 64 C24 38 76 38 76 64 Z" fill="#E9C15F" ${ST}/><rect x="18" y="62" width="64" height="8" rx="4" fill="#D9A23F" ${ST}/><circle cx="50" cy="46" r="7" fill="#FBF7EE" ${ST}/><path d="M50 84 C42 78 40 74 43 72 C45 70.6 48 71.4 50 74 C52 71.4 55 70.6 57 72 C60 74 58 78 50 84 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/>` },
    'school-badge': { c: '#E9C15F', n: '好奇鈴鐺', why: '點亮學校島的燈塔。', badge: true, art: 'schoolBadge' }
  });

  // 徽章：好奇鈴鐺（不是叫你去上課的鈴鐺，是叫你好奇的鈴鐺）
  function schoolBadge() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：好奇鈴鐺">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#C98793" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="50" cy="50" r="34" fill="#F6DDD3"/>
      <path d="M22 30 q-6 6 -4 14 M78 30 q6 6 4 14 M16 24 q-10 10 -6 24 M84 24 q10 10 6 24" fill="none" stroke="#B8533D" stroke-width="2" stroke-linecap="round" opacity=".6"/>
      <rect x="46" y="16" width="8" height="10" rx="3" fill="#8A6E4B" stroke="#2F2E38" stroke-width="1.2"/>
      <path d="M28 68 Q28 26 50 26 Q72 26 72 68 Z" fill="#E9C15F"/>
      <rect x="24" y="66" width="52" height="8" rx="4" fill="#D9A23F" stroke="#2F2E38" stroke-width="1.2"/>
      <path d="M38 40 Q42 32 50 31" fill="none" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round"/>
      <text x="50" y="62" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="24" font-weight="700" fill="#B8533D">?</text>
      <circle cx="50" cy="80" r="4" fill="#B8533D" stroke="#2F2E38" stroke-width="1.2"/>
      <path d="M28 68 Q28 26 50 26 Q72 26 72 68" fill="none" stroke="#2F2E38" stroke-width="1.6" transform="translate(-2.5 -2.5)"/>
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'schoolBadge') ? schoolBadge() : baseSticker(id);

  /* ---------- 選擇卡上的小圖示 ---------- */
  Object.assign(A.icons, {
    'school-learn': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><g transform="translate(9 14) scale(.17)">${strip(schoolhouse(0, 76, 1)).replace(/<text[\s\S]*?<\/text>/g, '')}</g></svg>`,
    'school-play': '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><circle cx="28" cy="29" r="13" fill="#FBF7EE" stroke="#2F2E38" stroke-width="2"/><path d="M15 29 H41 M28 16 C20 22 20 36 28 42 M28 16 C36 22 36 36 28 42" fill="none" stroke="#D9826A" stroke-width="2.2"/></svg>',
    'school-like': '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F3E3B0"/><path d="M28 42 C16 34 13 26 17 21 C20 17 25 18 28 23 C31 18 36 17 39 21 C43 26 40 34 28 42 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="2" stroke-linejoin="round"/><path d="M36 12 L44 20" stroke="#8A6E4B" stroke-width="3" stroke-linecap="round"/><path d="M44 20 l3 3 l-4 1 Z" fill="#3B4A6B"/></svg>'
  });

  /* ---------- 島內地圖（art.js 的 islandMap 會讀 ART.mapThemes） ---------- */
  const mtree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#8A6E4B" stroke-width="2.4"/><circle cx="0" cy="-4" r="${r}" fill="#6A9A76"/><circle cx="-2" cy="-6" r="${r}" fill="none" stroke="#2F2E38" stroke-opacity=".55" stroke-width="1.1"/></g>`;
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    school: { land: '#E5AEB7', hill: '#D2949F', deco: `${mtree(64, 236)}${mtree(330, 140)}${mtree(306, 440, 8)}${mtree(44, 410, 7)}${mtree(176, 380, 6)}${mtree(120, 96, 7)}
      <g transform="translate(262 300) scale(.42)">${schoolhouse(0, 76)}</g>
      <g transform="translate(76 120) scale(.7)"><rect width="46" height="30" rx="2" fill="#F3E3C8" stroke="#2F2E38" stroke-width="1.2"/><path d="M6 22 C14 10 22 24 30 14 L42 10" fill="none" stroke="#B8533D" stroke-width="1.6" stroke-dasharray="3 2"/></g>
      ${[[20, 330], [350, 210], [362, 400]].map(([bx, by]) => `<g transform="translate(${bx} ${by}) scale(.7)">${boatInner()}</g>`).join('')}
      <g transform="translate(110 444) scale(.4)">${desk(0, 0)}</g>` }
  });

  /* ---------- 群島地圖上的島：玫瑰色（tone: 'school-rose'）、鈴鐺地標（landmark: 'school-bell'） ---------- */
  const baseIsland = A.island;
  A.island = (shape, tone, landmark) => {
    if (tone !== 'school-rose' && landmark !== 'school-bell') return baseIsland(shape, tone, landmark);
    let s = baseIsland(shape, tone === 'school-rose' ? 'green' : tone, landmark === 'school-bell' ? 'none' : landmark);
    if (tone === 'school-rose') s = s.replace(/#7FAE8A/g, '#E3A6B0').replace(/#6A9A76/g, '#CC8C97').replace(/#4F7F5C/g, '#6A9A76');
    if (landmark === 'school-bell' && tone !== 'locked') s = s.replace(/<\/svg>\s*$/, '<g transform="translate(62 16)"><path d="M8 0 V4" stroke="#8A6E4B" stroke-width="2"/><path d="M0 18 Q0 4 8 4 Q16 4 16 18 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.2"/><rect x="-1.5" y="17" width="19" height="3.4" rx="1.7" fill="#D9A23F" stroke="#2F2E38" stroke-width="1"/><circle cx="8" cy="23" r="2" fill="#B8533D"/><path d="M-5 8 q-3 3 -2 7 M21 8 q3 3 2 7" fill="none" stroke="#B8533D" stroke-width="1.2" stroke-linecap="round"/></g></svg>');
    return s;
  };

  Object.assign(A, { schoolOwl: owl, schoolMole: mole, schoolRabbit: rabbit, schoolBoat: paperBoat, schoolFlying: flyingPapers, schoolBoats: boatsAtSea, schoolMap: tunnelMap, schoolSkill: skill, schoolBadge });
})();
