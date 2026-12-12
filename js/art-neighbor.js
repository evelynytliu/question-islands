/* 問號群島 · 鄰居島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西，名字都加 neighbor 前綴：
   角色（河狸阿橋、小河馬波波、小白鶴細細）、場景、道具、找不同的兩張餐桌、貼紙、徽章、島內地圖、群島地圖上的島。
   兩個村子都是虛構的：呼嚕村（圓屋頂、暖色）和悄悄村（尖屋頂、藍灰色）。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const strip = s => s.replace(/<\/?svg[^>]*>/g, '');

  /* ---------- 角色 ---------- */

  // 河狸阿橋：蓋橋的木匠，芥末黃工作圍裙、耳朵後面夾一支鉛筆、兩顆大門牙。glasses：手上拿著兩副眼鏡
  function beaver(o = {}) {
    const hold = o.glasses
      ? `<g transform="translate(28 84) rotate(-8)">${glassesInner('#D9826A')}</g><g transform="translate(58 90) rotate(6)">${glassesInner('#7FA6B8')}</g>`
      : o.plank
      ? '<g transform="translate(14 92) rotate(-14)"><rect width="92" height="12" rx="2" fill="#C9A06A" stroke="#2F2E38" stroke-width="1.2"/><path d="M12 3 q8 3 16 0 M46 8 q10 -3 20 0" stroke="#A47E4E" stroke-width="1.1" fill="none"/></g>'
      : '';
    return `<svg viewBox="0 0 120 140" role="img" aria-label="河狸阿橋">
  <ellipse cx="60" cy="135" rx="36" ry="4" fill="rgba(47,46,56,.10)"/>
  <g transform="rotate(-24 98 118)"><ellipse cx="100" cy="118" rx="19" ry="10" fill="#6B5238"/><path d="M86 114 H114 M86 121 H114 M93 109 V127 M100 108 V128 M107 109 V127" stroke="#57422C" stroke-width="1.1"/></g>
  <ellipse cx="46" cy="132" rx="11" ry="5" fill="#57422C"/><ellipse cx="74" cy="132" rx="11" ry="5" fill="#57422C"/>
  <path d="M32 130 C24 100 30 72 60 68 C90 72 96 100 88 130 Z" fill="#B07A4F"/>
  <ellipse cx="60" cy="104" rx="19" ry="22" fill="#E6C9A0"/>
  <path d="M42 90 Q60 84 78 90 L82 128 H38 Z" fill="#E9C15F"/>
  <path d="M42 90 Q60 84 78 90" fill="none" stroke="#C99E3A" stroke-width="1.4"/>
  <rect x="51" y="104" width="18" height="11" rx="2" fill="#D9A23F" stroke="#B8892A" stroke-width="1"/>
  <path d="M55 104 V98 M65 104 V100" stroke="#8A6E4B" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="38" cy="102" rx="7" ry="9" fill="#9A6840"/><ellipse cx="82" cy="102" rx="7" ry="9" fill="#9A6840"/>
  ${hold}
  <circle cx="40" cy="28" r="7" fill="#9A6840"/><circle cx="80" cy="28" r="7" fill="#9A6840"/>
  <circle cx="40" cy="28" r="3.4" fill="#E6C9A0"/><circle cx="80" cy="28" r="3.4" fill="#E6C9A0"/>
  <circle cx="60" cy="48" r="25" fill="#B07A4F"/>
  <g transform="translate(78 14) rotate(30)"><rect width="5" height="26" rx="1" fill="#E9C15F" stroke="#2F2E38" stroke-width="1"/><path d="M0 26 L2.5 32 L5 26 Z" fill="#F3D7BF" stroke="#2F2E38" stroke-width="1"/><rect y="-3" width="5" height="4" fill="#F0B9A3" stroke="#2F2E38" stroke-width="1"/></g>
  <ellipse cx="60" cy="59" rx="15" ry="11" fill="#E6C9A0"/>
  <circle cx="50" cy="44" r="2.7" fill="#2F2E38"/><circle cx="70" cy="44" r="2.7" fill="#2F2E38"/>
  <circle cx="50.8" cy="43.2" r=".8" fill="#FBF7EE"/><circle cx="70.8" cy="43.2" r=".8" fill="#FBF7EE"/>
  <path d="M45 38 Q50 35 55 37 M65 37 Q70 35 75 38" fill="none" stroke="#6B5238" stroke-width="1.4" stroke-linecap="round"/>
  <ellipse cx="60" cy="53" rx="5" ry="3.6" fill="#2F2E38"/>
  <path d="M54 59 Q60 62 66 59" fill="none" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round"/>
  <rect x="55.5" y="60.5" width="9" height="9" rx="1.6" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2"/><path d="M60 60.5 V69.5" stroke="#2F2E38" stroke-width="1"/>
  <path d="M46 56 L35 54 M46 59 L36 61 M74 56 L85 54 M74 59 L84 61" stroke="#6B5238" stroke-width="1" stroke-linecap="round"/>
  <circle cx="44" cy="52" r="3.4" fill="#D9826A" opacity=".35"/><circle cx="76" cy="52" r="3.4" fill="#D9826A" opacity=".35"/>
  ${mis('<path d="M32 130 C24 100 30 72 56 68"/><path d="M37 40 A25 25 0 0 1 84 42"/>')}
  </svg>`;
  }

  // 小河馬波波（呼嚕村）：淡紫灰、珊瑚格子餐巾。slurp：捧著麵碗吸麵；sad：眉毛垂下；happy：大大地笑
  function hippo(o = {}) {
    const brow = o.sad ? '<path d="M41 26 Q46 28 51 25 M69 25 Q74 28 79 26" fill="none" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round"/>'
      : '<path d="M42 24 Q46 21 51 23 M69 23 Q74 21 78 24" fill="none" stroke="#2F2E38" stroke-width="1.3" stroke-linecap="round"/>';
    const eyes = o.happy ? '<path d="M43 33 Q47 29 51 33 M69 33 Q73 29 77 33" fill="none" stroke="#2F2E38" stroke-width="1.8" stroke-linecap="round"/>'
      : '<circle cx="47" cy="32" r="3" fill="#2F2E38"/><circle cx="73" cy="32" r="3" fill="#2F2E38"/><circle cx="47.9" cy="31" r="1" fill="#FBF7EE"/><circle cx="73.9" cy="31" r="1" fill="#FBF7EE"/>';
    const mouth = o.slurp ? '<ellipse cx="60" cy="63" rx="4.6" ry="4" fill="#8E5A6A" stroke="#2F2E38" stroke-width="1.2"/>'
      : o.sad ? '<path d="M50 66 Q60 60 70 66" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/>'
      : o.happy ? '<path d="M46 60 Q60 74 74 60 Z" fill="#8E5A6A" stroke="#2F2E38" stroke-width="1.4" stroke-linejoin="round"/><path d="M53 66 Q60 70 67 66" fill="#E9A3A3"/>'
      : '<path d="M48 61 Q60 69 72 61" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/>';
    const bowl = o.slurp
      ? `<path d="M60 66 C56 76 64 82 58 92 M60 66 C62 76 54 82 62 92 M58 66 C52 74 60 84 54 92" fill="none" stroke="#E9C15F" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M38 90 H82 Q80 108 60 108 Q40 108 38 90 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.4" stroke-linejoin="round"/><path d="M40 96 H80" stroke="#FBF7EE" stroke-width="2" opacity=".7"/>
        <ellipse cx="36" cy="98" rx="7" ry="6" fill="#A394B0"/><ellipse cx="84" cy="98" rx="7" ry="6" fill="#A394B0"/>`
      : '<ellipse cx="30" cy="94" rx="8" ry="10" fill="#A394B0"/><ellipse cx="90" cy="94" rx="8" ry="10" fill="#A394B0"/>';
    return `<svg viewBox="0 0 120 130" role="img" aria-label="小河馬波波">
  <ellipse cx="60" cy="125" rx="36" ry="4" fill="rgba(47,46,56,.10)"/>
  <rect x="38" y="106" width="16" height="18" rx="6" fill="#A394B0"/><rect x="66" y="106" width="16" height="18" rx="6" fill="#A394B0"/>
  <ellipse cx="60" cy="92" rx="34" ry="28" fill="#B9A6C2"/>
  <ellipse cx="60" cy="98" rx="22" ry="19" fill="#D9CCE0"/>
  <path d="M38 70 Q60 82 82 70 L74 92 Q60 98 46 92 Z" fill="#D9826A"/>
  <path d="M44 76 L50 90 M54 80 L58 94 M64 80 L62 94 M74 76 L70 90 M42 82 Q60 90 78 82" stroke="#FBF7EE" stroke-width="1.6" fill="none" opacity=".8"/>
  ${bowl}
  <ellipse cx="38" cy="18" rx="7" ry="6" fill="#A394B0"/><ellipse cx="82" cy="18" rx="7" ry="6" fill="#A394B0"/>
  <ellipse cx="38" cy="19" rx="3.4" ry="3" fill="#E9A3A3"/><ellipse cx="82" cy="19" rx="3.4" ry="3" fill="#E9A3A3"/>
  <ellipse cx="60" cy="38" rx="29" ry="22" fill="#B9A6C2"/>
  <ellipse cx="60" cy="56" rx="27" ry="16" fill="#C9B8D2"/>
  ${brow}${eyes}
  <ellipse cx="51" cy="50" rx="2.6" ry="3.4" fill="#6E5F7E"/><ellipse cx="69" cy="50" rx="2.6" ry="3.4" fill="#6E5F7E"/>
  ${mouth}
  <circle cx="38" cy="56" r="4" fill="#E9A3A3" opacity=".55"/><circle cx="82" cy="56" r="4" fill="#E9A3A3" opacity=".55"/>
  ${mis('<path d="M26 92 A34 28 0 0 0 94 92"/><path d="M31 38 A29 22 0 0 1 89 38"/><path d="M33 58 A27 16 0 0 0 87 58"/>')}
  </svg>`;
  }

  // 小白鶴細細（悄悄村）：細長脖子、頭頂一點紅、海水綠圍巾。sad：低著頭
  function crane(o = {}) {
    const sad = !!o.sad;
    const eye = sad ? '<path d="M53 24 Q56 26.5 59 24" fill="none" stroke="#2F2E38" stroke-width="1.5" stroke-linecap="round"/>'
      : '<circle cx="56" cy="23" r="2.4" fill="#2F2E38"/><circle cx="56.8" cy="22.2" r=".8" fill="#FBF7EE"/>';
    const head = `<path d="M44 80 C38 60 52 46 46 30 L56 28 C62 46 50 60 56 80 Z" fill="#FBF7EE"/>
      <circle cx="52" cy="24" r="12" fill="#FBF7EE"/>
      <path d="M44 16 Q52 8 60 16 Q52 13 44 16 Z" fill="#B8533D"/>
      <path d="M41 26 Q42 32 47 34" fill="none" stroke="#3B3A48" stroke-width="3" stroke-linecap="round"/>
      ${eye}
      <path d="M62 22 L86 26 L62 29 Z" fill="#C9AE86" stroke="#2F2E38" stroke-width=".9" stroke-linejoin="round"/>
      <circle cx="58" cy="30" r="2.6" fill="#F0B9A3" opacity=".7"/>
      <path d="M40 24 A12 12 0 0 1 60 15" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-2 -2)" opacity=".8"/>`;
    return `<svg viewBox="0 0 100 150" role="img" aria-label="小白鶴細細">
  <ellipse cx="50" cy="146" rx="26" ry="3.6" fill="rgba(47,46,56,.10)"/>
  <path d="M44 112 L42 143 M57 112 L59 143" stroke="#8A6E4B" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M36 143 H46 M55 143 H66" stroke="#8A6E4B" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M70 88 Q94 92 88 118 Q78 108 66 110 Z" fill="#3B3A48"/>
  <ellipse cx="50" cy="96" rx="25" ry="21" fill="#FBF7EE"/>
  <path d="M32 92 Q50 80 72 96 Q58 112 36 104 Z" fill="#EFE6D3" stroke="#D8CCB4" stroke-width="1"/>
  ${sad ? `<g transform="rotate(34 50 80)">${head}</g>` : head}
  <path d="M38 74 Q50 82 62 74 L62 82 Q50 90 38 82 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1"/>
  <path d="M58 80 L64 96 L56 94 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1" stroke-linejoin="round"/>
  ${mis('<path d="M25 96 A25 21 0 0 0 75 96"/><path d="M70 88 Q94 92 88 118"/>')}
  </svg>`;
  }

  /* ---------- 道具 ---------- */
  function glassesInner(c = '#D9826A') {
    return `<circle cx="8" cy="8" r="7" fill="#FBF7EE" fill-opacity=".6" stroke="${c}" stroke-width="2.4"/><circle cx="26" cy="8" r="7" fill="#FBF7EE" fill-opacity=".6" stroke="${c}" stroke-width="2.4"/><path d="M15 7 Q17 5 19 7" fill="none" stroke="${c}" stroke-width="2"/><path d="M4 5 Q6 3 9 3 M22 5 Q24 3 27 3" fill="none" stroke="#FBF7EE" stroke-width="1.4" stroke-linecap="round"/>`;
  }
  const glasses = (c = '#2F2E38') => `<svg viewBox="-2 -2 38 20" aria-hidden="true">${glassesInner(c)}</svg>`;

  const plate = kind => `<svg viewBox="0 0 80 40" aria-hidden="true">
    <ellipse cx="40" cy="24" rx="36" ry="12" fill="#FBF7EE" stroke="${INK}" stroke-width="1.4"/><ellipse cx="40" cy="22" rx="24" ry="7" fill="none" stroke="#D8CCB4" stroke-width="1.4"/>
    ${kind === 'bite' ? '<path d="M32 22 C36 14 44 14 48 22 C44 26 36 26 32 22 Z" fill="#E9C15F" stroke="#C99E3A" stroke-width="1"/><path d="M35 20 q5 -4 10 0 M36 23 q4 -3 8 0" stroke="#C99E3A" stroke-width="1" fill="none"/>'
      : '<path d="M24 14 l3 -6 l3 6 l-3 6 Z M58 12 l2 -4 l2 4 l-2 4 Z" fill="#E9C15F"/><path d="M28 24 Q40 18 52 24" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>'}
  </svg>`;

  const sign = (text, c = '#D9826A') => {
    const mid = text.indexOf('，') + 1 || Math.ceil(text.length / 2);
    const l1 = text.slice(0, mid), l2 = text.slice(mid);
    return `<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M58 50 V108 M62 50 V108" stroke="#8A6E4B" stroke-width="5"/>
    <g transform="rotate(-3 60 30)"><rect x="4" y="6" width="112" height="50" rx="4" fill="#FBF7EE"/><rect x="4" y="6" width="112" height="9" rx="3" fill="${c}"/>
    <text x="60" y="32" text-anchor="middle" font-family="Iansui,sans-serif" font-size="14" fill="#B8533D">${l1}</text>
    <text x="60" y="49" text-anchor="middle" font-family="Iansui,sans-serif" font-size="14" fill="#B8533D">${l2}</text>
    <rect x="4" y="6" width="112" height="50" rx="4" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/></g></svg>`;
  };

  const fish = sick => `<svg viewBox="0 0 80 50" aria-hidden="true">
    ${sick ? '<path d="M8 10 q4 -6 8 0 q4 -6 8 0 M52 6 q4 -6 8 0 q4 -6 8 0" fill="none" stroke="#7F8F5E" stroke-width="1.8" stroke-linecap="round"/>' : ''}
    <path d="M14 28 C24 12 50 12 58 28 C50 44 24 44 14 28 Z" fill="${sick ? '#B9C4A0' : '#F0B9A3'}" stroke="${INK}" stroke-width="1.4"/>
    <path d="M58 28 L72 18 V38 Z" fill="${sick ? '#B9C4A0' : '#F0B9A3'}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
    ${sick ? '<path d="M24 23 l5 5 M29 23 l-5 5" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/><path d="M18 34 q3 -2 6 0" fill="none" stroke="#2F2E38" stroke-width="1.3"/>'
      : '<circle cx="26" cy="25" r="2.4" fill="#2F2E38"/><path d="M17 32 q3 2 6 0" fill="none" stroke="#2F2E38" stroke-width="1.3"/>'}
    <path d="M34 20 q6 8 0 16" fill="none" stroke="${INK}" stroke-width="1" opacity=".5"/></svg>`;

  const basin = () => `<svg viewBox="0 0 100 64" aria-hidden="true">
    <path d="M8 22 H92 L84 58 H16 Z" fill="#C9A06A" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 36 H88 M14 48 H86" stroke="#A47E4E" stroke-width="1.4"/>
    <ellipse cx="50" cy="22" rx="42" ry="7" fill="#A9D8D3" stroke="${INK}" stroke-width="1.4"/>
    <g transform="translate(18 4) scale(.5)">${strip(fish(false))}</g><g transform="translate(58 2) scale(.46) translate(80 0) scale(-1 1)">${strip(fish(false))}</g>
    <circle cx="46" cy="20" r="2" fill="#E9C15F"/><circle cx="54" cy="22" r="1.6" fill="#E9C15F"/><circle cx="50" cy="18" r="1.4" fill="#D9826A"/>
    <path d="M48 6 C44 0 38 2 40 7 C41 10 48 14 48 14 C48 14 55 10 56 7 C58 2 52 0 48 6 Z" fill="#D9826A" stroke="${INK}" stroke-width="1"/></svg>`;

  // 習慣翻譯機：左邊投入口、中間轉盤和燈、右邊出紙口
  const machine = () => `<svg viewBox="0 0 140 110" aria-hidden="true">
    <path d="M6 22 L34 22 L28 40 L12 40 Z" fill="#E9C15F" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="14" y="38" width="112" height="62" rx="10" fill="#7FA6B8"/>
    <rect x="22" y="48" width="44" height="30" rx="4" fill="#FBF7EE" stroke="${INK}" stroke-width="1.3"/>
    <path d="M28 58 H60 M28 66 H52" stroke="#9CB7C4" stroke-width="2.4" stroke-linecap="round"/>
    <g class="neighbor-dial" style="transform-origin:94px 62px"><circle cx="94" cy="62" r="14" fill="#FBF7EE" stroke="${INK}" stroke-width="1.3"/><path d="M94 62 L94 51" stroke="#B8533D" stroke-width="2.6" stroke-linecap="round"/><circle cx="94" cy="62" r="2.6" fill="${INK}"/></g>
    <circle cx="118" cy="48" r="4" class="neighbor-lamp" fill="#E9C15F" stroke="${INK}" stroke-width="1.1"/>
    <rect x="108" y="86" width="26" height="6" rx="2" fill="#2F2E38"/>
    <path d="M126 38 V24 Q126 18 132 18" fill="none" stroke="#8A6E4B" stroke-width="3" stroke-linecap="round"/><circle cx="133" cy="18" r="4" fill="#D9826A" stroke="${INK}" stroke-width="1"/>
    <rect x="34" y="84" width="60" height="9" rx="3" fill="#FBF7EE"/><text x="64" y="91.5" text-anchor="middle" font-family="Huninn,sans-serif" font-size="8" fill="${INK}">習慣翻譯機</text>
    <rect x="14" y="38" width="112" height="62" rx="10" fill="none" stroke="${INK}" stroke-width="1.4" transform="translate(-2.5 -2.5)"/></svg>`;

  /* ---------- 房子、橋 ---------- */
  // 呼嚕村：圓屋頂、暖色，屋頂上一個冒煙的煙囪
  const huluHouse = (x, y, s = 1, night = false, c = '#D9826A') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M40 -46 q-6 -10 0 -18 q6 -8 0 -16" fill="none" stroke="#FBF7EE" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <rect x="34" y="-40" width="12" height="20" fill="#8A6E4B"/>
    <path d="M0 0 V-18 Q0 -46 40 -46 Q80 -46 80 -18 V0 Z" fill="#F3E3C8"/>
    <path d="M-6 -16 Q40 -66 86 -16 Q40 -40 -6 -16 Z" fill="${c}"/>
    <path d="M28 0 V-18 Q40 -28 52 -18 V0 Z" fill="#8A6E4B"/><circle cx="14" cy="-16" r="7" fill="${night ? '#F3D99A' : '#A9D8D3'}" stroke="#8A6E4B" stroke-width="2.4"/>
    <path d="M0 0 V-18 Q0 -46 40 -46 Q80 -46 80 -18 V0 M-6 -16 Q40 -66 86 -16" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)" stroke-linejoin="round"/></g>`;
  // 悄悄村：瘦瘦高高、尖屋頂、藍灰色，門口掛一盞小燈
  const qiaoHouse = (x, y, s = 1, night = false, c = '#7FA6B8') => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="-74" width="40" height="74" fill="#E3ECEA"/>
    <path d="M-6 -70 L20 -104 L46 -70 Z" fill="${c}"/>
    <circle cx="20" cy="-82" r="5" fill="${night ? '#F3D99A' : '#FBF7EE'}" stroke="#5E7F8E" stroke-width="1.6"/>
    <rect x="8" y="-58" width="24" height="16" rx="2" fill="${night ? '#F3D99A' : '#A9D8D3'}" stroke="#5E7F8E" stroke-width="2"/>
    <rect x="13" y="-26" width="14" height="26" rx="2" fill="#5E7F8E"/>
    <path d="M38 -34 V-28" stroke="#5E7F8E" stroke-width="1.4"/><circle cx="38" cy="-25" r="3.4" fill="${night ? '#F3D99A' : '#E9C15F'}" stroke="${INK}" stroke-width=".9"/>
    <path d="M0 0 V-74 H40 V0 M-6 -70 L20 -104 L46 -70" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)" stroke-linejoin="round"/></g>`;
  // 小河（從遠處流到近處）和拱橋。橋面中間大約在 y 233，角色 foot 236 就站在橋上
  const creek = night => `<path d="M344 198 C338 232 318 272 296 320 H432 C410 272 392 232 386 198 Z" fill="${night ? '#55657F' : '#A9D8D3'}"/>
    <path d="M350 250 q8 -4 16 0 M376 286 q8 -4 16 0 M330 300 q8 -4 16 0" stroke="#FBF7EE" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M344 198 C338 232 318 272 296 320 M386 198 C392 232 410 272 432 320" fill="none" stroke="${INK}" stroke-width="1.1" opacity=".45"/>`;
  const bridge = () => `<path d="M262 254 Q362 212 462 254 L462 264 Q362 224 262 264 Z" fill="#B3874F"/>
    ${[278, 300, 322, 344, 366, 388, 410, 432].map(px => { const t = (px - 262) / 200, yy = (1 - t) * (1 - t) * 254 + 2 * (1 - t) * t * 212 + t * t * 254; return `<path d="M${px} ${yy - 1} V${yy + 9}" stroke="#8A6E4B" stroke-width="1.4"/>`; }).join('')}
    <path d="M268 232 Q362 192 456 232" fill="none" stroke="#8A6E4B" stroke-width="3.4"/>
    ${[270, 316, 362, 408, 454].map(px => { const t = (px - 262) / 200, yy = (1 - t) * (1 - t) * 254 + 2 * (1 - t) * t * 212 + t * t * 254, ry = yy - 22; return `<path d="M${px} ${yy} V${ry}" stroke="#8A6E4B" stroke-width="3"/>`; }).join('')}
    <path d="M262 254 Q362 212 462 254 L462 264 Q362 224 262 264 Z" fill="none" stroke="${INK}" stroke-width="1.2" transform="translate(-2.5 -2.5)"/>`;
  const meadow = night => `<path d="M0 204 C180 190 540 190 724 204 V240 H0 Z" fill="${night ? '#7E8C6E' : '#CFE0C3'}"/><path d="M0 204 C180 190 540 190 724 204" fill="none" stroke="${INK}" stroke-width="1" opacity=".35"/>`;
  const bunting = (y, cs) => `<path d="M40 ${y} Q362 ${y + 40} 684 ${y}" fill="none" stroke="#8A6E4B" stroke-width="1.4"/>` +
    Array.from({ length: 13 }, (_, i) => { const t = (i + .5) / 13, x = 40 + t * 644, yy = y + 40 * 2 * t * (1 - t); return `<path d="M${x - 8} ${yy} L${x + 8} ${yy} L${x} ${yy + 14} Z" fill="${cs[i % cs.length]}" stroke="${INK}" stroke-width=".8"/>`; }).join('');
  const lampString = (y, night) => `<path d="M40 ${y} Q362 ${y + 46} 684 ${y}" fill="none" stroke="#8A6E4B" stroke-width="1.4"/>` +
    Array.from({ length: 11 }, (_, i) => { const t = (i + .5) / 11, x = 40 + t * 644, yy = y + 46 * 2 * t * (1 - t); const c = i % 2 ? '#7FA6B8' : '#D9826A'; return `${night ? `<circle cx="${x}" cy="${yy + 10}" r="11" fill="#F3D99A" opacity=".4"/>` : ''}<path d="M${x} ${yy} V${yy + 3}" stroke="#8A6E4B" stroke-width="1.2"/>${i % 2 ? `<path d="M${x - 5} ${yy + 3} L${x + 5} ${yy + 3} L${x + 4} ${yy + 17} L${x - 4} ${yy + 17} Z" fill="${c}" stroke="${INK}" stroke-width=".9"/>` : `<circle cx="${x}" cy="${yy + 10}" r="7" fill="${c}" stroke="${INK}" stroke-width=".9"/>`}`; }).join('');
  const steam = (x, y) => `<path d="M${x} ${y} q-6 -8 0 -16 q6 -8 0 -16 M${x + 14} ${y + 2} q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;

  const SCENES = {
    // 小河和橋：左邊呼嚕村，右邊悄悄村
    bridge: sky => { const n = sky === 3; return meadow(n) + huluHouse(96, 206, 1, n) + huluHouse(188, 210, .78, n, '#E9A23F') + qiaoHouse(522, 208, 1, n) + qiaoHouse(590, 210, .86, n, '#9CB7C4') + creek(n) + bridge(); },
    // 呼嚕村的晚餐（戶外）：大鍋、長椅、三角旗
    hulu: sky => { const n = sky === 3; return meadow(n) + huluHouse(80, 206, 1.1, n) + huluHouse(560, 206, 1, n, '#E9A23F') + bunting(28, ['#D9826A', '#E9C15F', '#FBF7EE']) +
      '<rect x="190" y="196" width="340" height="11" rx="3" fill="#B3874F"/><rect x="204" y="207" width="10" height="46" fill="#8A6E4B"/><rect x="506" y="207" width="10" height="46" fill="#8A6E4B"/>' +
      '<rect x="190" y="196" width="340" height="11" rx="3" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-2.5 -2.5)"/>' +
      `<g transform="translate(250 154)">${steam(14, 4)}<path d="M0 8 H60 L56 40 Q30 46 4 40 Z" fill="#5A5966" stroke="${INK}" stroke-width="1.3"/><path d="M-6 12 H4 M56 12 H66" stroke="#5A5966" stroke-width="4" stroke-linecap="round"/><ellipse cx="30" cy="9" rx="30" ry="5" fill="#E9C15F"/></g>` +
      '<g transform="translate(440 182)"><path d="M0 6 H34 Q32 16 17 16 Q2 16 0 6 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.1"/><path d="M4 6 Q17 -2 30 6" fill="#F3D99A"/></g>'; },
    // 悄悄村的晚餐（室內）：藍灰色的牆、圓窗、矮桌、一人一個小碗
    qiao: (sky, id) => { const n = sky === 3;
      return '<rect width="724" height="320" fill="#DCE4E2"/>' +
        `<circle cx="190" cy="100" r="52" fill="url(#${id})"/>${n ? '<circle cx="206" cy="86" r="10" fill="#F7F1E5"/>' : '<circle cx="214" cy="84" r="12" fill="#F3D99A"/>'}<path d="M138 100 H242 M190 48 V152" stroke="#8A9EA6" stroke-width="3"/><circle cx="190" cy="100" r="52" fill="none" stroke="#8A9EA6" stroke-width="6"/>` +
        '<path d="M0 30 H724" stroke="#B9C8C8" stroke-width="10"/><path d="M80 30 V238 M640 30 V238" stroke="#B9C8C8" stroke-width="8"/>' +
        `<g transform="translate(470 0)"><path d="M0 0 V50" stroke="#2F2E38" stroke-width="1.2"/><path d="M-14 50 H14 L18 80 H-18 Z" fill="${n ? '#F3D99A' : '#FBF7EE'}" stroke="#2F2E38" stroke-width="1.2"/><ellipse cx="0" cy="84" rx="34" ry="8" fill="#F3D99A" opacity=".35"/></g>` +
        '<path d="M0 238 H724 V320 H0 Z" fill="#C9B79A"/><path d="M0 238 H724" stroke="#2F2E38" stroke-width="1.2" opacity=".5"/><path d="M0 268 H724 M0 296 H724" stroke="#B3A07E" stroke-width="1.4"/>' +
        '<rect x="252" y="212" width="236" height="10" rx="3" fill="#8A6E4B"/><rect x="262" y="222" width="8" height="22" fill="#6B5238"/><rect x="470" y="222" width="8" height="22" fill="#6B5238"/>' +
        '<rect x="252" y="212" width="236" height="10" rx="3" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-2.5 -2.5)"/>' +
        [286, 444].map(bx => `<g transform="translate(${bx} 198)"><path d="M0 4 H20 Q19 14 10 14 Q1 14 0 4 Z" fill="#9CB7C4" stroke="#2F2E38" stroke-width="1"/></g>`).join(''); },
    // 橋上的晚餐（晚上）：橋上一張長桌、兩種顏色的燈
    feast: sky => { const n = sky === 3; return SCENES.bridge(sky) + lampString(20, n) +
      '<rect x="214" y="204" width="296" height="9" rx="3" fill="#C9A06A"/><path d="M226 213 V236 M498 213 V236" stroke="#8A6E4B" stroke-width="5"/>' +
      '<rect x="214" y="204" width="296" height="9" rx="3" fill="none" stroke="#2F2E38" stroke-width="1.1" transform="translate(-2.5 -2.5)"/>' +
      `<g transform="translate(236 174)">${steam(10, 2)}<path d="M0 8 H44 L41 30 H3 Z" fill="#5A5966" stroke="${INK}" stroke-width="1.1"/><ellipse cx="22" cy="9" rx="22" ry="4" fill="#E9C15F"/></g>` +
      [420, 448, 476].map(bx => `<g transform="translate(${bx} 192)"><path d="M0 4 H18 Q17 12 9 12 Q1 12 0 4 Z" fill="#9CB7C4" stroke="#2F2E38" stroke-width="1"/></g>`).join('') +
      '<g transform="translate(344 188)"><path d="M0 6 H30 Q28 15 15 15 Q2 15 0 6 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.1"/><path d="M4 6 Q15 -2 26 6" fill="#F3D99A"/></g>'; },
    // 下游：小河橫過來，水變臭了；遠處是悄悄村
    river: sky => { const n = sky === 3; return meadow(n) + qiaoHouse(150, 208, .9, n) + qiaoHouse(470, 206, 1, n, '#9CB7C4') + qiaoHouse(560, 208, .8, n) +
      '<path d="M0 248 C160 240 300 256 420 246 C540 238 640 250 724 244 V320 H0 Z" fill="#9AA884"/>' +
      '<path d="M0 248 C160 240 300 256 420 246 C540 238 640 250 724 244" fill="none" stroke="#2F2E38" stroke-width="1.2" opacity=".5"/>' +
      '<path d="M90 280 q10 -5 20 0 M250 300 q10 -5 20 0 M520 276 q10 -5 20 0 M620 300 q10 -5 20 0" stroke="#6E7A58" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      [[200, 262], [430, 266], [580, 256]].map(([sx, sy]) => `<path d="M${sx} ${sy} q-5 -8 0 -14 q5 -6 0 -12" fill="none" stroke="#7F8F5E" stroke-width="2" stroke-linecap="round" opacity=".8"/>`).join('') +
      '<g transform="translate(610 214)"><path d="M0 4 H24 L21 30 H3 Z" fill="#C9A06A" stroke="#2F2E38" stroke-width="1.1"/><path d="M2 4 Q12 -10 22 4" fill="none" stroke="#8A6E4B" stroke-width="1.6"/></g>'; }
  };
  const baseBg = A.bg;
  A.bg = (kind, sky = 0) => {
    const k = /^neighbor-(\w+)$/.exec(kind || '');
    if (!k || !SCENES[k[1]]) return baseBg(kind, sky);
    const svg = baseBg(kind, sky), id = 'sk' + kind + sky;
    return svg.replace(/<\/svg>\s*$/, SCENES[k[1]](sky, id) + '</svg>');
  };

  /* ---------- 找不同：兩張餐桌（200×150）。keys 決定哪些地方要畫得不一樣 ---------- */
  // 熱點位置：[左 %, 上 %, 寬 %, 高 %]
  const SPOTS = {
    sweet: { hulu: [4, 42, 26, 28], qiao: [70, 42, 26, 28] },
    pot: { hulu: [31, 30, 38, 38], qiao: [22, 44, 56, 24] },
    sing: { hulu: [20, 4, 54, 28], qiao: [34, 6, 32, 28] },
    seat: { hulu: [6, 74, 88, 20], qiao: [6, 74, 88, 20] },
    tool: { hulu: [75, 12, 22, 34], qiao: [75, 12, 22, 34] }
  };
  const cake = (x, y, tag) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="12" rx="16" ry="4" fill="#FBF7EE" stroke="${INK}" stroke-width="1"/><path d="M-11 11 V-1 H11 V11 Z" fill="#F0B9A3" stroke="${INK}" stroke-width="1"/><path d="M-11 -1 Q0 -7 11 -1" fill="#FBF7EE" stroke="${INK}" stroke-width="1"/><circle cx="0" cy="-5" r="2.6" fill="#B8533D"/>
    <g transform="translate(10 -16)"><path d="M0 0 V14" stroke="#8A6E4B" stroke-width="1.2"/><path d="M0 0 H13 V9 H0 Z" fill="#FBF7EE" stroke="${INK}" stroke-width=".9"/><text x="6.5" y="7.6" text-anchor="middle" font-family="Huninn,sans-serif" font-size="7.6" fill="#B8533D">${tag}</text></g></g>`;
  function table(v, keys = []) {
    const has = k => keys.includes(k);
    const hulu = v === 'hulu';
    const bg = hulu ? '#F6E3C6' : '#E3ECEA';
    let s = `<rect width="200" height="150" rx="6" fill="${bg}"/>`;
    // 唱歌 / 噓
    if (has('sing') && hulu) s += '<g fill="#B8533D" font-family="serif" font-size="20"><text x="52" y="36">♪</text><text x="88" y="26">♫</text><text x="124" y="40">♪</text></g>';
    else if (has('sing')) s += `<g transform="translate(88 14)"><rect width="24" height="20" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.1"/><text x="12" y="15" text-anchor="middle" font-family="Huninn,sans-serif" font-size="13" fill="#5E7F8E">噓</text><path d="M12 20 V34" stroke="#8A6E4B" stroke-width="1.6"/></g>`;
    // 牆上的餐具筒
    const spoon = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 V22" stroke="#8A6E4B" stroke-width="2"/><ellipse cx="0" cy="-3" rx="3.4" ry="5" fill="#C9AE86" stroke="${INK}" stroke-width=".9"/></g>`;
    const fork = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -12 V22" stroke="#8A6E4B" stroke-width="2.2"/><path d="M-4 -14 V-6 Q0 -2 4 -6 V-14 M0 -14 V-6" fill="none" stroke="#8A6E4B" stroke-width="1.6"/></g>`;
    const tools = (has('tool') && hulu) ? fork(166, 34) + fork(174, 32) + fork(182, 36) : spoon(168, 40) + spoon(176, 38) + spoon(184, 42);
    s += `${tools}<path d="M160 52 H190 L187 68 H163 Z" fill="${hulu ? '#D9826A' : '#7FA6B8'}" stroke="${INK}" stroke-width="1.1"/>`;
    // 桌子
    s += `<rect x="14" y="100" width="172" height="7" rx="2" fill="#B3874F" stroke="${INK}" stroke-width="1"/><path d="M26 107 V140 M174 107 V140" stroke="#8A6E4B" stroke-width="4"/>`;
    // 坐的地方
    if (has('seat') && !hulu) s += [50, 100, 150].map(cx => `<ellipse cx="${cx}" cy="128" rx="17" ry="6" fill="#A9D8D3" stroke="${INK}" stroke-width="1"/>`).join('');
    else s += `<rect x="16" y="116" width="168" height="8" rx="3" fill="#C9A06A" stroke="${INK}" stroke-width="1"/><path d="M30 124 V138 M170 124 V138" stroke="#8A6E4B" stroke-width="3"/>`;
    // 鍋子 / 小碗
    const bowl = (x, c) => `<g transform="translate(${x} 86)"><path d="M-12 0 H12 Q11 12 0 12 Q-11 12 -12 0 Z" fill="${c}" stroke="${INK}" stroke-width="1"/><path d="M-9 0 Q0 -5 9 0" fill="#F3D99A"/></g>`;
    if (has('pot') && hulu) s += `<g transform="translate(70 58)">${steam(18, 4)}<path d="M0 8 H60 L56 40 Q30 46 4 40 Z" fill="#5A5966" stroke="${INK}" stroke-width="1.2"/><path d="M-6 13 H2 M58 13 H66" stroke="#5A5966" stroke-width="4" stroke-linecap="round"/><ellipse cx="30" cy="9" rx="30" ry="5" fill="#E9C15F"/></g>`;
    else s += bowl(70, '#9CB7C4') + bowl(100, '#9CB7C4') + bowl(130, '#9CB7C4');
    // 甜點：呼嚕村在最前面（左），悄悄村在最後面（右）
    if (has('sweet')) s += hulu ? cake(32, 86, '先') : cake(166, 86, '後');
    else s += cake(32, 86, '');
    return `<svg viewBox="0 0 200 150" aria-hidden="true">${s}<rect x="1" y="1" width="198" height="148" rx="6" fill="none" stroke="${INK}" stroke-width="1.4"/></svg>`;
  }

  /* ---------- 想法貼紙（鄰居島） ---------- */
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    'neighbor-both': { c: '#F3D99A', n: '兩邊都看', why: '兩邊的家都去看過，再說出自己的想法。', i: `<path d="M16 66 V52 Q16 40 30 40 Q44 40 44 52 V66 Z" fill="#F3E3C8" ${ST}/><path d="M12 54 Q30 28 48 54" fill="#D9826A" ${ST}/><rect x="60" y="40" width="22" height="26" fill="#E3ECEA" ${ST}/><path d="M56 42 L71 22 L86 42 Z" fill="#7FA6B8" ${ST}/><path d="M38 70 Q50 58 62 70" fill="none" stroke="#8A6E4B" stroke-width="4" stroke-linecap="round"/><path d="M14 74 H86" stroke="#3F6F79" stroke-width="3" stroke-linecap="round"/>` },
    'neighbor-eyes': { c: '#A9D8D3', n: '換眼睛', why: '戴上別人的眼鏡，看看他看到的是什麼。', i: `<circle cx="34" cy="52" r="14" fill="#FBF7EE" stroke="#D9826A" stroke-width="5"/><circle cx="66" cy="52" r="14" fill="#FBF7EE" stroke="#7FA6B8" stroke-width="5"/><path d="M46 50 Q50 45 54 50" fill="none" ${ST}/><path d="M20 48 L12 42 M80 48 L88 42" ${ST}/><circle cx="34" cy="53" r="3.4" fill="#2F2E38"/><circle cx="66" cy="53" r="3.4" fill="#2F2E38"/>` },
    'neighbor-heart': { c: '#F6DDD3', n: '找心意', why: '不一樣的習慣後面，可能藏著一樣的心意。', i: `<path d="M14 58 H44 Q42 74 29 74 Q16 74 14 58 Z" fill="#D9826A" ${ST}/><path d="M56 58 H86 Q84 74 71 74 Q58 74 56 58 Z" fill="#7FA6B8" ${ST}/><path d="M50 46 C36 36 34 28 38 23 C42 18 48 20 50 26 C52 20 58 18 62 23 C66 28 64 36 50 46 Z" fill="#B8533D" ${ST}/><path d="M29 54 Q36 46 42 44 M71 54 Q64 46 58 44" fill="none" stroke="#2F2E38" stroke-width="2" stroke-dasharray="2 3"/>` },
    'neighbor-spot': { c: '#E9C15F', n: '先好奇', why: '看到不一樣，先好奇，不急著說錯。', i: `<rect x="14" y="32" width="32" height="36" rx="3" fill="#F6E3C6" ${ST}/><rect x="54" y="32" width="32" height="36" rx="3" fill="#E3ECEA" ${ST}/><circle cx="30" cy="54" r="6" fill="#F0B9A3"/><circle cx="74" cy="44" r="6" fill="#F0B9A3"/><circle cx="74" cy="44" r="11" fill="none" stroke="#B8533D" stroke-width="3"/><text x="50" y="26" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="18" font-weight="700" fill="#B8533D">?</text>` },
    'neighbor-keep': { c: '#DDEEEA', n: '留心意', why: '心意留下來，會傷害人的方法換一換。', i: `<path d="M18 50 H82 L76 76 H24 Z" fill="#C9A06A" ${ST}/><ellipse cx="50" cy="50" rx="32" ry="6" fill="#A9D8D3" ${ST}/><path d="M38 44 C44 36 56 36 60 44 C56 52 44 52 38 44 Z M60 44 L68 38 V50 Z" fill="#F0B9A3" ${ST}/><path d="M50 30 C44 24 44 18 48 16 C50 15 52 17 50 21 C52 17 56 16 58 18 C60 22 56 26 50 30 Z" fill="#D9826A"/>` },
    'neighbor-speak': { c: '#F0B9A3', n: '好好說', why: '覺得不對的時候，說發生了什麼事，不罵人，還一起想辦法。', i: `<path d="M22 28 h56 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-30 l-14 11 v-11 h-12 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8z" fill="#FBF7EE" ${ST}/><path d="M32 48 q6 -6 12 0 q6 6 12 0 q6 -6 12 0" fill="none" stroke="#3F6F79" stroke-width="3" stroke-linecap="round"/>` },
    'neighbor-line': { c: '#7FAE8A', n: '畫界線', why: '分得出「只是不一樣」和「會傷害人」。', i: `<path d="M50 20 V80" stroke="#8A6E4B" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 5"/><path d="M20 50 l7 8 l12 -16" fill="none" stroke="#FBF7EE" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 50 l7 8 l12 -16" fill="none" ${ST}/><circle cx="72" cy="50" r="14" fill="#FBF7EE" ${ST}/><path d="M64 50 H80" stroke="#B8533D" stroke-width="4" stroke-linecap="round"/>` },
    'neighbor-badge': { c: '#E9C15F', n: '同桌徽章', why: '點亮鄰居島的燈塔。', badge: true, art: 'neighborBadge' }
  });

  // 徽章：同桌徽章（兩個不一樣的碗，放在同一張桌子上，上面一座拱橋）
  function neighborBadge() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：同桌徽章">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#B8533D" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="50" cy="50" r="34" fill="#F6E3C6"/>
      <path d="M18 44 Q50 14 82 44" fill="none" stroke="#8A6E4B" stroke-width="5" stroke-linecap="round"/>
      <path d="M26 36 V44 M38 28 V40 M50 25 V38 M62 28 V40 M74 36 V44" stroke="#8A6E4B" stroke-width="2.4"/>
      <rect x="16" y="66" width="68" height="6" rx="3" fill="#B3874F" stroke="#2F2E38" stroke-width="1.2"/>
      <path d="M22 52 H46 Q45 66 34 66 Q23 66 22 52 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.3"/>
      <path d="M26 52 Q34 46 42 52" fill="#F3D99A"/>
      <path d="M56 56 H76 Q75 66 66 66 Q57 66 56 56 Z" fill="#7FA6B8" stroke="#2F2E38" stroke-width="1.3"/>
      <path d="M59 56 Q66 52 73 56" fill="#F3D99A"/>
      <path d="M28 48 q-3 -5 0 -9 M36 48 q-3 -5 0 -9" fill="none" stroke="#C9AE86" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M50 84 C44 79 43 76 45 74 C46.5 72.6 49 73 50 75 C51 73 53.5 72.6 55 74 C57 76 56 79 50 84 Z" fill="#B8533D"/>
      <circle cx="50" cy="50" r="34" fill="none" stroke="#2F2E38" stroke-width="1.6" transform="translate(-2.5 -2.5)"/>
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'neighborBadge') ? neighborBadge() : baseSticker(id);

  /* ---------- 選擇卡上的小圖示 ---------- */
  Object.assign(A.icons, {
    'neighbor-hulu': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><path d="M26 30 C22 22 30 18 26 10 M30 30 C34 22 26 18 30 10" fill="none" stroke="#E9C15F" stroke-width="2.4" stroke-linecap="round"/><path d="M12 30 H44 Q42 44 28 44 Q14 44 12 30 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="2"/><path d="M38 14 q4 2 8 0 M40 20 q4 2 8 0" fill="none" stroke="#B8533D" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    'neighbor-qiao': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><ellipse cx="28" cy="36" rx="18" ry="7" fill="#FBF7EE" stroke="#2F2E38" stroke-width="2"/><path d="M23 34 C26 30 30 30 33 34 C30 37 26 37 23 34 Z" fill="#E9C15F"/><rect x="18" y="10" width="20" height="14" rx="2" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6"/><text x="28" y="21" text-anchor="middle" font-family="Huninn,sans-serif" font-size="10" fill="#5E7F8E">噓</text></svg>`,
    'neighbor-none': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F3E3B0"/><path d="M8 30 H26 Q25 40 17 40 Q9 40 8 30 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.8"/><path d="M30 30 H48 Q47 40 39 40 Q31 40 30 30 Z" fill="#7FA6B8" stroke="#2F2E38" stroke-width="1.8"/><path d="M20 20 C16 16 16 12 19 11 C21 10 23 12 22 14 M28 22 C24 16 26 10 30 11 C33 12 32 16 28 22 Z M36 20 C40 16 40 12 37 11" fill="none" stroke="#B8533D" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    'neighbor-both': `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#E4E0EC"/><path d="M8 32 H26 Q25 42 17 42 Q9 42 8 32 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.8"/><path d="M30 32 H48 Q47 42 39 42 Q31 42 30 32 Z" fill="#7FA6B8" stroke="#2F2E38" stroke-width="1.8"/><text x="28" y="26" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="18" font-weight="700" fill="#B8533D">?</text></svg>`
  });

  /* ---------- 島內地圖（art.js 的 islandMap 會讀 ART.mapThemes） ---------- */
  const mtree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#8A6E4B" stroke-width="2.4"/><circle cx="0" cy="-4" r="${r}" fill="#6A9A76"/><circle cx="-2" cy="-6" r="${r}" fill="none" stroke="#2F2E38" stroke-opacity=".55" stroke-width="1.1"/></g>`;
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    neighbor: { land: '#EDBF92', hill: '#DCA673', deco: `${mtree(330, 140)}${mtree(306, 440, 8)}${mtree(44, 420, 7)}${mtree(120, 96, 7)}${mtree(350, 300, 7)}
      <path d="M40 276 C90 262 130 286 180 272 C230 258 280 280 360 264" fill="none" stroke="#A9D8D3" stroke-width="16" stroke-linecap="round"/>
      <path d="M40 276 C90 262 130 286 180 272 C230 258 280 280 360 264" fill="none" stroke="#2F2E38" stroke-opacity=".35" stroke-width="1.2" transform="translate(0 -9)"/>
      <g transform="translate(166 262)"><path d="M0 14 Q20 -2 40 14" fill="none" stroke="#8A6E4B" stroke-width="5" stroke-linecap="round"/><path d="M6 8 V14 M20 4 V12 M34 8 V14" stroke="#8A6E4B" stroke-width="2"/></g>
      <g transform="translate(62 378) scale(.42)">${huluHouse(0, 0)}</g>
      <g transform="translate(250 452) scale(.36)">${huluHouse(0, 0, 1, false, '#E9A23F')}</g>
      <g transform="translate(296 184) scale(.42)">${qiaoHouse(0, 0)}</g>
      <g transform="translate(70 170) scale(.36)">${qiaoHouse(0, 0, 1, false, '#9CB7C4')}</g>` }
  });

  /* ---------- 群島地圖上的島：杏桃色（tone: 'neighbor-apricot'）、兩個碗（landmark: 'neighbor-bowls'） ---------- */
  const baseIsland = A.island;
  A.island = (shape, tone, landmark) => {
    if (tone !== 'neighbor-apricot' && landmark !== 'neighbor-bowls') return baseIsland(shape, tone, landmark);
    let s = baseIsland(shape, tone === 'neighbor-apricot' ? 'green' : tone, landmark === 'neighbor-bowls' ? 'none' : landmark);
    if (tone === 'neighbor-apricot') s = s.replace(/#7FAE8A/g, '#EDBF92').replace(/#6A9A76/g, '#DCA673').replace(/#4F7F5C/g, '#6A9A76');
    if (landmark === 'neighbor-bowls' && tone !== 'locked') s = s.replace(/<\/svg>\s*$/, '<g transform="translate(56 26)"><path d="M0 6 H12 Q11 13 6 13 Q1 13 0 6 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1"/><path d="M15 6 H27 Q26 13 21 13 Q16 13 15 6 Z" fill="#7FA6B8" stroke="#2F2E38" stroke-width="1"/><path d="M4 4 q-2 -3 0 -6 M9 4 q-2 -3 0 -6" fill="none" stroke="#C9AE86" stroke-width="1.2" stroke-linecap="round"/><path d="M-2 13 H29" stroke="#8A6E4B" stroke-width="1.6"/></g></svg>');
    return s;
  };

  Object.assign(A, {
    neighborBeaver: beaver, neighborHippo: hippo, neighborCrane: crane,
    neighborPlate: plate, neighborSign: sign, neighborFish: fish, neighborBasin: basin, neighborMachine: machine, neighborGlasses: glasses,
    neighborTable: table, neighborSpots: SPOTS, neighborBadge
  });
})();
