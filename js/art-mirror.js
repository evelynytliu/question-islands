/* 問號群島 · 鏡子島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西，名字都加 mirror 前綴：
   角色（老鏡子、寄居蟹阿殼）、場景、道具、貼紙、徽章、島內地圖、群島地圖上的島（淡紫色、立鏡地標）。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;
  const strip = s => s.replace(/<\/?svg[^>]*>/g, '');
  const LILAC = '#CFC6DE', LILAC_D = '#B8AED0';

  /* ---------- 老鏡子：只會問問題的立鏡 ----------
     fog：鏡面上的霧，3 很濃、0 全散了。glow：散完霧以後發光 */
  function mirrorGlass(o = {}) {
    const fog = o.fog === undefined ? 2 : Math.max(0, Math.min(3, o.fog));
    const op = [0, .42, .7, .9][fog];
    const glow = o.glow ? `<g opacity=".85"><path d="M65 74 L-6 40 L-6 108 Z M65 74 L136 40 L136 108 Z" fill="#F3D99A" opacity=".55"/><ellipse cx="65" cy="74" rx="62" ry="76" fill="#F3D99A" opacity=".35"/></g>` : '';
    const reflect = fog < 2 ? `<g opacity="${fog ? .25 : .5}"><path d="M44 118 C44 96 54 88 65 88 C76 88 86 96 86 118 Z" fill="#FBF7EE"/><circle cx="65" cy="76" r="15" fill="#F3D7BF"/><path d="M48 70 C46 58 60 54 70 55 C80 56 86 62 82 68 C72 72 56 72 48 70 Z" fill="#D9826A"/><path d="M62 55 L62 51 C62 47 67 45 69 48 C71 51 69 53 66 53" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>` : '';
    const mist = op ? `<g opacity="${op}"><ellipse cx="65" cy="74" rx="40" ry="54" fill="#FBF7EE"/>
      <path d="M30 60 q8 -8 16 0 q8 -8 16 0 M58 98 q8 -8 16 0 q8 -8 16 0 M36 112 q6 -6 12 0" fill="none" stroke="#E6EFEA" stroke-width="5" stroke-linecap="round"/></g>` : '';
    return `<svg viewBox="0 0 130 170" role="img" aria-label="老鏡子">
  ${glow}
  <ellipse cx="65" cy="165" rx="40" ry="4.5" fill="rgba(47,46,56,.12)"/>
  <path d="M44 126 L30 163 M86 126 L100 163" stroke="#8A6E4B" stroke-width="6" stroke-linecap="round"/>
  <path d="M36 150 H94" stroke="#8A6E4B" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="65" cy="74" rx="51" ry="65" fill="#C9AE86"/>
  <ellipse cx="65" cy="74" rx="46" ry="60" fill="#B3966C"/>
  ${[[65, 10], [28, 26], [102, 26], [14, 74], [116, 74], [28, 122], [102, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#E9C15F" stroke="${INK}" stroke-width="1"/>`).join('')}
  <ellipse cx="65" cy="74" rx="40" ry="54" fill="#DDEEEA"/>
  <path d="M38 52 Q44 34 60 28" fill="none" stroke="#FBF7EE" stroke-width="5" stroke-linecap="round" opacity=".9"/>
  <path d="M90 104 Q86 116 76 122" fill="none" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  ${reflect}${mist}
  <path d="M48 66 Q53 61 58 66 M72 66 Q77 61 82 66" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".75"/>
  <ellipse cx="65" cy="80" rx="3.6" ry="4.2" fill="none" stroke="${INK}" stroke-width="1.8" opacity=".75"/>
  <circle cx="46" cy="76" r="5" fill="#D9826A" opacity=".28"/><circle cx="84" cy="76" r="5" fill="#D9826A" opacity=".28"/>
  <circle cx="65" cy="4" r="6" fill="#D9826A" stroke="${INK}" stroke-width="1.2"/>
  ${mis('<ellipse cx="65" cy="74" rx="51" ry="65"/><path d="M44 126 L30 163 M86 126 L100 163"/>', 1.4)}
  </svg>`;
  }

  /* ---------- 寄居蟹阿殼 ----------
     shell：spiral（原本的螺殼）、cup（粉紅茶杯）、bucket（水桶）、none
     shy：縮起來只露眼睛；swim：戴蛙鏡；tag：名牌上的字；forget：頭上一朵問號雲；cold：轉頭不看人 */
  function hermitShell(kind) {
    if (kind === 'cup') return `<g><path d="M48 34 H96 Q104 34 102 46 L98 70 Q96 78 86 78 H48 Z" fill="#F6C9C0"/>
      <ellipse cx="48" cy="56" rx="7" ry="22" fill="#E8A6A0"/>${[[64, 46], [80, 58], [70, 68], [88, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#FBF7EE"/>`).join('')}
      <path d="M96 40 q14 -6 14 8 q0 12 -12 12" fill="none" stroke="#F6C9C0" stroke-width="5"/>
      <path d="M48 34 H96 Q104 34 102 46 L98 70 Q96 78 86 78 H48" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/></g>`;
    if (kind === 'bucket') return `<g><path d="M44 26 H104 L98 82 H50 Z" fill="#A9D8D3"/><ellipse cx="46" cy="54" rx="6" ry="28" fill="#8CC6C0"/>
      <path d="M50 40 H102 M52 66 H100" stroke="#FBF7EE" stroke-width="3"/><path d="M60 26 Q74 4 92 26" fill="none" stroke="#8A6E4B" stroke-width="2.4"/>
      <path d="M44 26 H104 L98 82 H50 Z" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/></g>`;
    if (kind === 'none') return '';
    return `<g><path d="M44 76 C38 42 68 18 94 30 C110 38 110 64 96 74 C86 82 60 82 44 76 Z" fill="#F0B9A3"/>
      <path d="M78 52 a5 5 0 1 1 5 5 a10 10 0 1 1 -10 -10 a16 16 0 1 1 16 16" fill="none" stroke="#C46F58" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M44 76 C38 42 68 18 94 30 C110 38 110 64 96 74" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/></g>`;
  }
  function mirrorHermit(o = {}) {
    const shy = !!o.shy, dy = shy ? 8 : 0;
    const eyes = o.cold
      ? '<circle cx="22" cy="34" r="5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.3"/><circle cx="19.5" cy="34" r="2.3" fill="#2F2E38"/><circle cx="40" cy="34" r="5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.3"/><circle cx="37.5" cy="34" r="2.3" fill="#2F2E38"/>'
      : `<circle cx="24" cy="${34 + dy}" r="5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.3"/><circle cx="25" cy="${34 + dy}" r="2.4" fill="#2F2E38"/><circle cx="25.8" cy="${33 + dy}" r=".8" fill="#FBF7EE"/>
         <circle cx="42" cy="${34 + dy}" r="5" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.3"/><circle cx="43" cy="${34 + dy}" r="2.4" fill="#2F2E38"/><circle cx="43.8" cy="${33 + dy}" r=".8" fill="#FBF7EE"/>`;
    const goggles = o.swim ? `<g transform="translate(0 ${dy})"><circle cx="24" cy="34" r="7" fill="#A9D8D3" fill-opacity=".45" stroke="#3B4A6B" stroke-width="2"/><circle cx="42" cy="34" r="7" fill="#A9D8D3" fill-opacity=".45" stroke="#3B4A6B" stroke-width="2"/><path d="M31 34 H35" stroke="#3B4A6B" stroke-width="2"/></g>` : '';
    const tag = o.tag ? `<g transform="translate(62 78) rotate(-6)"><rect x="-2" y="0" width="34" height="14" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.1"/><text x="15" y="11" text-anchor="middle" font-family="Huninn,sans-serif" font-size="10" fill="#B8533D">${o.tag}</text></g>` : '';
    const cloud = o.forget ? `<g transform="translate(2 2)"><path d="M4 16 C2 8 10 4 16 7 C19 0 30 0 32 7 C38 6 42 12 38 17 Z" fill="#FBF7EE" stroke="${INK}" stroke-width="1.1"/><text x="21" y="16" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="11" font-weight="700" fill="#B8533D">?</text></g>` : '';
    const mouth = o.cold ? `<path d="M29 ${64 + dy} H37" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>` : `<path d="M29 ${63 + dy} Q33 ${66 + dy} 37 ${63 + dy}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 110 90" role="img" aria-label="寄居蟹阿殼">
  <ellipse cx="60" cy="85" rx="42" ry="4" fill="rgba(47,46,56,.12)"/>
  ${hermitShell(o.shell || 'spiral')}
  <g transform="translate(0 ${dy})">
  <path d="M24 66 l-10 14 M31 70 l-5 12 M40 70 l1 12" stroke="#C46F58" stroke-width="3" stroke-linecap="round"/>
  <path d="M28 52 L24 ${shy ? 44 : 38} M38 52 L42 ${shy ? 44 : 38}" stroke="#C46F58" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="34" cy="60" rx="18" ry="13" fill="#D9826A"/>
  <path d="M18 62 C4 60 2 46 12 44 C16 50 20 52 24 56 Z" fill="#D9826A"/><path d="M12 44 L16 52" stroke="#C46F58" stroke-width="1.4"/>
  <ellipse cx="50" cy="70" rx="6" ry="4" fill="#D9826A"/>
  <circle cx="24" cy="62" r="3" fill="#C46F58" opacity=".5"/><circle cx="44" cy="62" r="3" fill="#C46F58" opacity=".5"/>
  </g>
  ${shy ? '' : ''}${eyes}${goggles}${mouth}${tag}${cloud}
  ${mis(`<ellipse cx="34" cy="${60 + dy}" rx="18" ry="13"/>`)}
  </svg>`;
  }

  /* ---------- 場景 ---------- */
  const glint = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#FBF7EE" stroke="${INK}" stroke-width=".8" stroke-opacity=".5"/>`;
  const shell = (x, y, c = '#F0B9A3') => `<path transform="translate(${x} ${y})" d="M0 8 Q8 -6 16 8 Z" fill="${c}" stroke="${INK}" stroke-width="1"/>`;
  const sign = (x, y, t, rot = -4) => `<g transform="translate(${x} ${y})"><path d="M30 20 V100" stroke="#8A6E4B" stroke-width="5"/><g transform="rotate(${rot} 30 18)"><rect x="-10" y="0" width="${t.length * 16 + 24}" height="32" rx="4" fill="#FBF7EE"/><text x="${(t.length * 16 + 24) / 2 - 10}" y="22" text-anchor="middle" font-family="Huninn,sans-serif" font-size="17" fill="#B8533D">${t}</text><rect x="-10" y="0" width="${t.length * 16 + 24}" height="32" rx="4" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/></g></g>`;
  const puddle = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#DDEEEA" stroke="#B3966C" stroke-width="2"/><path d="M${x - rx * .5} ${y - 1} q${rx * .25} -3 ${rx * .5} 0" stroke="#FBF7EE" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const smallStand = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${strip(mirrorGlass({ fog: 1 }))}</g>`;
  const mtree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#8A6E4B" stroke-width="2.4"/><circle cx="0" cy="-4" r="${r}" fill="#7FAE8A"/><circle cx="-2" cy="-6" r="${r}" fill="none" stroke="${INK}" stroke-opacity=".55" stroke-width="1.1"/></g>`;
  // 漂流木拱門：老鏡子就站在拱門底下（舞台 x≈440）
  const arch = (cx, sky) => `<g transform="translate(${cx} 0)">
    <path d="M-92 236 C-96 170 -90 120 -84 96 M92 236 C96 170 90 120 84 96" stroke="#A88F68" stroke-width="14" stroke-linecap="round"/>
    <path d="M-100 104 C-60 66 60 66 100 104" fill="none" stroke="#A88F68" stroke-width="16" stroke-linecap="round"/>
    <path d="M-100 104 C-60 66 60 66 100 104 M-92 236 C-96 170 -90 120 -84 96" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/>
    ${[-62, -30, 30, 62].map((x, i) => `<path d="M${x} ${86 - (i % 3 ? 8 : 0)} V${112 + (i % 2) * 14}" stroke="#8A6E4B" stroke-width="1.2"/><circle cx="${x}" cy="${118 + (i % 2) * 14}" r="7" fill="${sky === 3 ? '#F3D99A' : '#DDEEEA'}" stroke="${INK}" stroke-width="1.2"/>`).join('')}
    <path d="M-88 120 q-10 8 -4 18 M88 130 q10 8 4 18" fill="none" stroke="#6A9A76" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-94" cy="140" r="4" fill="#D9826A"/><circle cx="96" cy="150" r="4" fill="#E9C15F"/></g>`;
  const SCENES = {
    // 上岸的海邊：路牌、反光的小水窪、遠遠山丘上的拱門
    shore: sky => `<path d="M560 196 C600 150 680 150 724 180 V232 H540 Z" fill="${LILAC}"/><g transform="translate(624 128) scale(.32)">${arch(0, sky)}</g>` +
      sign(410, 150, '鏡子島') + puddle(330, 270, 40, 9) + puddle(520, 292, 30, 7) + glint(338, 262, .7) + shell(250, 290) + shell(600, 258, '#E9C15F') + shell(440, 304),
    // 山丘上的空地：老鏡子住的地方
    hall: sky => `<path d="M0 182 C160 150 420 144 724 170 V320 H0 Z" fill="${sky === 3 ? '#8E87A6' : LILAC}"/><path d="M0 182 C160 150 420 144 724 170" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".45"/>` +
      `<path d="M0 238 H724 V320 H0 Z" fill="${sky === 3 ? '#7C7690' : LILAC_D}"/><path d="M40 262 h24 M150 290 h18 M300 276 h26 M560 294 h20 M660 258 h22" stroke="${sky === 3 ? '#655F7C' : '#9C92B8'}" stroke-width="2" stroke-linecap="round"/>` +
      arch(502, sky) + `<g opacity=".9">${glint(150, 120, .8)}${glint(240, 70, .6)}${glint(640, 110, .7)}</g>` +
      `<path d="M110 236 q6 -14 12 0 q6 -12 12 0 M620 240 q6 -14 12 0" fill="#7FAE8A"/>`,
    // 潮池：阿殼住的地方，還有一間「空殼招租」小攤
    pool: sky => `<path d="M0 232 H724 V320 H0 Z" fill="${sky === 3 ? '#8C8273' : '#E6D3B0'}"/>` +
      `<path d="M120 300 C110 262 200 246 300 250 C410 254 470 276 450 304 C420 324 160 326 120 300 Z" fill="${sky === 3 ? '#55657F' : '#A9D8D3'}" stroke="#8A8A7A" stroke-width="10" stroke-linejoin="round"/>` +
      `<path d="M190 278 q10 -5 20 0 M300 290 q10 -5 20 0 M370 270 q10 -5 20 0" stroke="${INK}" stroke-opacity=".3" stroke-width="1.2" fill="none"/>` +
      `<g fill="#9A9486" stroke="${INK}" stroke-width="1.1"><path d="M96 300 C90 280 112 270 128 282 C138 290 130 306 112 306 Z"/><path d="M440 290 C444 270 472 268 480 286 C486 300 466 310 450 306 Z"/></g>` +
      `<g transform="translate(540 120)"><path d="M10 0 V118 M110 0 V118" stroke="#8A6E4B" stroke-width="5"/><path d="M0 4 H120" stroke="#8A6E4B" stroke-width="6" stroke-linecap="round"/>
        ${[22, 52, 82].map((x, i) => `<path d="M${x + 10} 4 V${18 + i * 4}" stroke="#8A6E4B" stroke-width="1.2"/><g transform="translate(${x - 4} ${16 + i * 4}) scale(.34)">${strip(hermitShell(['spiral', 'cup', 'spiral'][i])).replace(/F0B9A3/, i === 2 ? 'E9C15F' : 'F0B9A3')}</g>`).join('')}
        <rect x="6" y="64" width="108" height="26" rx="4" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/><text x="60" y="83" text-anchor="middle" font-family="Huninn,sans-serif" font-size="15" fill="#B8533D">空殼招租</text></g>` +
      shell(200, 236) + shell(410, 240, '#E9C15F') + glint(260, 262, .6)
  };
  const baseBg = A.bg;
  A.bg = (kind, sky = 0) => {
    const k = /^mirror-(\w+)$/.exec(kind || '');
    if (!k || !SCENES[k[1]]) return baseBg(kind, sky);
    return baseBg(kind, sky).replace(/<\/svg>\s*$/, SCENES[k[1]](sky) + '</svg>');
  };

  /* ---------- 道具 ---------- */
  // 小手鏡（選項、自畫像卡用）
  const handMirror = (c = '#D9826A') => `<svg viewBox="0 0 60 80" aria-hidden="true"><path d="M30 50 V74" stroke="#8A6E4B" stroke-width="7" stroke-linecap="round"/><circle cx="30" cy="28" r="24" fill="${c}"/><circle cx="30" cy="28" r="18" fill="#DDEEEA"/><path d="M20 22 Q24 14 32 12" fill="none" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="28" r="24" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2 -2)"/></svg>`;
  // 三個看法小遊戲的「那一刻」小圖
  const moments = {
    thunder: `<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M20 22 C18 12 30 6 38 12 C44 2 62 4 64 14 C74 12 80 22 72 28 H22 Z" fill="#8C93A0"/><path d="M46 28 L38 44 H48 L42 58" fill="none" stroke="#E9C15F" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M58 66 C54 48 66 40 80 42 C92 44 96 56 92 66 Z" fill="#A9D8D3"/><path d="M62 52 h8 M74 48 h8" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round"/><path d="M88 46 q10 -10 6 -18" fill="none" stroke="#C9AE86" stroke-width="5" stroke-linecap="round"/></svg>`,
    hat: `<svg viewBox="0 0 100 70" aria-hidden="true">${[14, 30, 46, 62, 78, 92].map((x, i) => `<path d="M${x} ${6 + (i % 2) * 8} l-4 10" stroke="#8CB6C2" stroke-width="2" stroke-linecap="round"/>`).join('')}<g transform="translate(18 26) scale(.36)">${strip((A.squirrel2 || A.squirrel)())}</g><path d="M66 46 Q74 34 84 46 Z" fill="#B3966C" stroke="${INK}" stroke-width="1.2"/><path d="M75 36 V32" stroke="#8A6E4B" stroke-width="2" stroke-linecap="round"/><path d="M58 40 q4 -4 8 0" fill="none" stroke="${INK}" stroke-width="1.3"/></svg>`,
    shout: `<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M8 58 H92" stroke="#A9D8D3" stroke-width="10"/><g transform="translate(6 24) scale(.36)">${strip((A.squirrel2 || A.squirrel)())}</g><path d="M50 8 H92 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 H64 l-10 8 v-8 h-4 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#FBF7EE" stroke="${INK}" stroke-width="1.3"/><text x="71" y="26" text-anchor="middle" font-family="Huninn,sans-serif" font-size="11" fill="#B8533D">我知道！</text></svg>`,
    tree: `<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M70 70 V20" stroke="#8A6E4B" stroke-width="8"/><path d="M70 30 H40" stroke="#8A6E4B" stroke-width="5" stroke-linecap="round"/><circle cx="72" cy="14" r="16" fill="#7FAE8A"/><g transform="translate(30 30) scale(.24) rotate(20)">${strip((A.squirrel2 || A.squirrel)())}</g><path d="M30 34 v16 M36 36 v12" stroke="#B8533D" stroke-width="1.4" stroke-dasharray="2 3"/>${[[8, 52], [16, 60], [92, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#F3D7BF" stroke="${INK}" stroke-width="1"/>`).join('')}</svg>`
  };

  /* ---------- 選擇卡上的小圖示 ---------- */
  const ic = (bg, inner) => `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="${bg}"/>${inner}</svg>`;
  const tinyMirror = (fog) => `<g transform="translate(15 6) scale(.2)">${strip(mirrorGlass({ fog }))}</g>`;
  Object.assign(A.icons, {
    'mirror-yes': ic('#DDEEEA', tinyMirror(0) + glint(44, 14, .6)),
    'mirror-part': ic('#F3E3B0', tinyMirror(1)),
    'mirror-no': ic('#E6E0EE', tinyMirror(3) + '<text x="44" y="20" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="14" font-weight="700" fill="#B8533D">?</text>')
  });

  /* ---------- 想法貼紙（鏡子島） ---------- */
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    'mirror-honest': { c: '#DDEEEA', n: '說真的', why: '誠實回答自己的問題，連「我不知道」也說得出口。', i: `<ellipse cx="50" cy="46" rx="18" ry="23" fill="#C9AE86" ${ST}/><ellipse cx="50" cy="46" rx="12" ry="17" fill="#FBF7EE" ${ST}/><path d="M42 82 L44 66 M58 82 L56 66" ${ST}/><path d="M44 46 l5 6 l9 -12" fill="none" stroke="#4F7F5C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>` },
    'mirror-ask': { c: '#F3D99A', n: '問到底', why: '像鏡子一樣，一個問題接一個問題，不替別人說答案。', i: `${[[30, 62, 16], [48, 46, 20], [68, 30, 24]].map(([x, y, s]) => `<text x="${x}" y="${y + s / 2}" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="${s * 1.3}" font-weight="700" fill="#B8533D" stroke="#2F2E38" stroke-width=".8">?</text>`).join('')}<path d="M24 76 H40 V66 H56 V54" fill="none" ${ST}/>` },
    'mirror-thought': { c: '#F0B9A3', n: '想像實驗', why: '在腦袋裡做實驗：一樣一樣換掉，到哪裡就不是原來的了？', i: `<path d="M24 70 C20 46 42 30 60 38 C72 44 72 62 62 70 C54 76 36 76 24 70 Z" fill="#FBF7EE" ${ST}/><path d="M50 54 a4 4 0 1 1 4 4 a8 8 0 1 1 -8 -8" fill="none" stroke="#C46F58" stroke-width="2.4" stroke-linecap="round"/><path d="M64 26 a14 14 0 0 1 14 14" fill="none" ${ST}/><path d="M74 38 l4 4 l4 -5" fill="none" ${ST}/><text x="74" y="30" font-family="LXGW WenKai TC,serif" font-size="14" font-weight="700" fill="#B8533D">?</text>` },
    'mirror-portrait': { c: '#E6E0EE', n: '自畫像', why: '說得出自己是怎樣的人，也發現自己不只一種樣子。', i: `<rect x="26" y="24" width="48" height="56" rx="3" fill="#FBF7EE" ${ST}/><circle cx="50" cy="48" r="11" fill="#F3D7BF" ${ST}/><path d="M50 37 V59" stroke="#B8533D" stroke-width="2" stroke-dasharray="3 3"/><path d="M36 74 C36 64 42 60 50 60 C58 60 64 64 64 74" fill="#D9826A" ${ST}/>` },
    'mirror-eyes': { c: '#A9D8D3', n: '三面鏡', why: '聽聽別人眼中的自己，再跟自己看到的比一比。', i: `${[[28, 52, -10], [50, 44, 0], [72, 52, 10]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="10" ry="14" fill="#C9AE86" ${ST}/><ellipse cx="${x}" cy="${y}" rx="6" ry="9" fill="#FBF7EE"/></g>`).join('')}<path d="M40 74 Q50 80 60 74" fill="none" ${ST}/>` },
    'mirror-deep': { c: '#F6DDD3', n: '往裡想', why: '對自己多問幾個「為什麼」，找到自己真正在乎的事。', i: `<path d="M24 30 H44 V44 H58 V58 H72 V72" fill="none" ${ST}/><circle cx="72" cy="78" r="6" fill="#E9C15F" ${ST}/><path d="M66 78 l-4 0 M78 78 l4 0 M72 84 v4" stroke="#B8533D" stroke-width="2" stroke-linecap="round"/><text x="34" y="26" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="14" font-weight="700" fill="#B8533D">?</text>` },
    'mirror-badge': { c: '#DDEEEA', n: '清亮小鏡', why: '點亮鏡子島的燈塔。', badge: true, art: 'mirrorBadge' }
  });

  // 徽章：清亮小鏡（一面擦亮的小圓鏡，裡面有一個問號）
  function mirrorBadge() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：清亮小鏡">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#B8533D" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M50 66 V86" stroke="#8A6E4B" stroke-width="8" stroke-linecap="round"/>
      <circle cx="50" cy="42" r="26" fill="#C9AE86"/>
      <circle cx="50" cy="42" r="20" fill="#DDEEEA"/>
      <path d="M38 34 Q42 24 52 22" fill="none" stroke="#FBF7EE" stroke-width="3.4" stroke-linecap="round"/>
      <text x="51" y="51" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="24" font-weight="700" fill="#B8533D">?</text>
      <circle cx="50" cy="42" r="26" fill="none" stroke="#2F2E38" stroke-width="1.6" transform="translate(-2.5 -2.5)"/>
      ${glint(76, 22, .7)}${glint(24, 64, .5)}
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'mirrorBadge') ? mirrorBadge() : baseSticker(id);

  /* ---------- 群島地圖上的島：淡紫色（tone: 'mirror-lilac'）、立鏡地標（landmark: 'mirror-glass'） ---------- */
  const baseIsland = A.island;
  A.island = (shape, tone, landmark) => {
    if (tone !== 'mirror-lilac' && landmark !== 'mirror-glass') return baseIsland(shape, tone, landmark);
    let s = baseIsland(shape, tone === 'mirror-lilac' ? 'green' : tone, landmark === 'mirror-glass' ? 'none' : landmark);
    if (tone === 'mirror-lilac') s = s.replace(/#7FAE8A/g, LILAC).replace(/#6A9A76/g, LILAC_D);
    if (landmark === 'mirror-glass' && tone !== 'locked') s = s.replace(/<\/svg>\s*$/, `<g transform="translate(60 6) scale(.22)">${strip(mirrorGlass({ fog: 0 }))}</g></svg>`);
    return s;
  };

  /* ---------- 島內地圖 ---------- */
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    mirror: { land: LILAC, hill: LILAC_D, deco: `${mtree(300, 446, 8)}${mtree(54, 410, 7)}${mtree(346, 300, 7)}${mtree(100, 160, 8)}${mtree(304, 92, 7)}${mtree(118, 184, 6)}
      ${smallStand(146, 214, .32)}
      <g transform="translate(272 330)">${puddle(26, 12, 30, 12)}${glint(30, 6, .5)}</g>
      ${shell(70, 360)}${shell(250, 470, '#E9C15F')}${shell(330, 196)}
      ${glint(90, 270, .6)}${glint(240, 150, .5)}${glint(340, 420, .5)}` }
  });

  /* ---------- 「這個還是那個」的自畫像：中間是小問，每一題選的東西畫在旁邊 ----------
     每個小圖畫在 60×60 的格子裡（中心 30,30） */
  const P_ICON = {
    book: `<path d="M5 22 L5 49 Q17 44 30 49 Q43 44 55 49 L55 22 Z" fill="#D9826A"/><path d="M8 19 Q19 14 30 19 L30 45 Q19 40 8 45 Z M52 19 Q41 14 30 19 L30 45 Q41 40 52 45 Z" fill="#FBF7EE"/><path d="M13 25 H25 M13 30 H25 M13 35 H22 M35 25 H47 M35 30 H47 M35 35 H44" stroke="${INK}" stroke-width="1.4" opacity=".35" stroke-linecap="round"/>${mis('<path d="M8 19 Q19 14 30 19 Q41 14 52 19 L52 45 Q41 40 30 45 Q19 40 8 45 Z M30 19 V45"/>')}`,
    party: `<path d="M8 54 L20 26 L36 42 Z" fill="#E9C15F"/><path d="M14 40 L26 48 M17 33 L31 44" stroke="#D9826A" stroke-width="3"/>${mis('<path d="M8 54 L20 26 L36 42 Z"/>')}<path d="M26 28 Q30 14 42 14 Q50 14 50 6" fill="none" stroke="#D9826A" stroke-width="3" stroke-linecap="round"/><path d="M32 36 Q44 28 50 36 Q54 42 58 38" fill="none" stroke="#7FB5AE" stroke-width="3" stroke-linecap="round"/><path d="M24 24 Q22 12 28 6" fill="none" stroke="#B8AED0" stroke-width="3" stroke-linecap="round"/>${[[40, 24, '#E9C15F'], [52, 22, '#D9826A'], [46, 46, '#B8AED0'], [14, 14, '#7FB5AE'], [56, 50, '#E9C15F']].map(([x, y, c], i) => `<rect x="${x - 2.5}" y="${y - 2.5}" width="5" height="5" fill="${c}" transform="rotate(${i * 25} ${x} ${y})"/>`).join('')}`,
    shoe: `<path d="M2 26 H10 M0 33 H8 M4 40 H10" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".55"/><path d="M14 42 Q15 26 25 26 L30 32 Q42 34 52 37 Q59 40 57 46 L15 46 Q13 45 14 42 Z" fill="#D9826A"/><path d="M14 45 H57 V49 Q57 51 55 51 H16 Q14 51 14 49 Z" fill="#FBF7EE"/><path d="M30 33 L27 38 M35 34 L32 39 M40 35 L37 40" stroke="#FBF7EE" stroke-width="2" stroke-linecap="round"/>${mis('<path d="M14 42 Q15 26 25 26 L30 32 Q42 34 52 37 Q59 40 57 46 V49 Q57 51 55 51 H16 Q14 51 14 49 Z"/>')}`,
    think: `<path d="M16 34 Q8 27 15 19 Q16 9 29 10 Q39 4 46 13 Q57 15 53 26 Q57 36 45 37 Q38 43 28 39 Q18 43 16 34 Z" fill="#FBF7EE"/><circle cx="14" cy="45" r="4.5" fill="#FBF7EE"/><circle cx="8" cy="53" r="2.8" fill="#FBF7EE"/>${mis('<path d="M16 34 Q8 27 15 19 Q16 9 29 10 Q39 4 46 13 Q57 15 53 26 Q57 36 45 37 Q38 43 28 39 Q18 43 16 34 Z"/><circle cx="14" cy="45" r="4.5"/><circle cx="8" cy="53" r="2.8"/>')}<circle cx="24" cy="25" r="2.6" fill="${INK}"/><circle cx="33" cy="25" r="2.6" fill="${INK}"/><circle cx="42" cy="25" r="2.6" fill="${INK}"/>`,
    bear: `<circle cx="18" cy="16" r="7" fill="#B3966C"/><circle cx="42" cy="16" r="7" fill="#B3966C"/><circle cx="18" cy="16" r="3.4" fill="#E6D3B0"/><circle cx="42" cy="16" r="3.4" fill="#E6D3B0"/><ellipse cx="30" cy="46" rx="15" ry="12" fill="#C9AE86"/><circle cx="30" cy="26" r="14" fill="#C9AE86"/><ellipse cx="30" cy="31" rx="6" ry="4.5" fill="#E6D3B0"/><circle cx="25" cy="24" r="1.9" fill="${INK}"/><circle cx="35" cy="24" r="1.9" fill="${INK}"/><path d="M28.5 29.5 H31.5 L30 31 Z" fill="${INK}"/><path d="M24 40 Q30 44 36 40" fill="none" stroke="#D9826A" stroke-width="3" stroke-linecap="round"/>${mis('<circle cx="30" cy="26" r="14"/><ellipse cx="30" cy="46" rx="15" ry="12"/>')}`,
    friends: `${[[14, '#7FB5AE', '#3B3A48'], [46, '#E9C15F', '#8A6E4B'], [30, '#D9826A', '#3B3A48']].map(([x, c, h]) => `<path d="M${x - 11} 56 Q${x - 11} 38 ${x} 38 Q${x + 11} 38 ${x + 11} 56 Z" fill="${c}"/><circle cx="${x}" cy="${x === 30 ? 26 : 30}" r="9" fill="#F3D7BF"/><path d="M${x - 9} ${x === 30 ? 25 : 29} Q${x} ${x === 30 ? 12 : 16} ${x + 9} ${x === 30 ? 25 : 29} Q${x} ${x === 30 ? 20 : 24} ${x - 9} ${x === 30 ? 25 : 29} Z" fill="${h}"/>`).join('')}${mis('<circle cx="30" cy="26" r="9"/><path d="M19 56 Q19 38 30 38 Q41 38 41 56"/>')}`,
    sun: `${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path d="M30 6 V13" stroke="#E9A93F" stroke-width="3.4" stroke-linecap="round" transform="rotate(${r} 30 30)"/>`).join('')}<circle cx="30" cy="30" r="13" fill="#E9C15F"/><path d="M24 33 Q30 37 36 33" fill="none" stroke="#B8533D" stroke-width="1.8" stroke-linecap="round"/>${mis('<circle cx="30" cy="30" r="13"/>')}`,
    moon: `<path d="M36 8 A22 22 0 1 0 52 40 A17 17 0 1 1 36 8 Z" fill="#F3D99A"/>${mis('<path d="M36 8 A22 22 0 1 0 52 40 A17 17 0 1 1 36 8 Z"/>')}${[[46, 14, 4], [54, 26, 2.6]].map(([x, y, s]) => `<path d="M${x} ${y - s} L${x + s * .3} ${y - s * .3} L${x + s} ${y} L${x + s * .3} ${y + s * .3} L${x} ${y + s} L${x - s * .3} ${y + s * .3} L${x - s} ${y} L${x - s * .3} ${y - s * .3} Z" fill="#B8AED0"/>`).join('')}`,
    plan: `<rect x="12" y="8" width="36" height="46" rx="4" fill="#C9AE86"/><rect x="16" y="14" width="28" height="36" rx="2" fill="#FBF7EE"/><rect x="23" y="5" width="14" height="7" rx="2" fill="#8A6E4B"/>${[22, 31, 40].map(y => `<path d="M19 ${y} l2.5 2.5 l4.5 -5" fill="none" stroke="#4F7F5C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 ${y} H40" stroke="${INK}" stroke-width="1.6" opacity=".4" stroke-linecap="round"/>`).join('')}${mis('<rect x="12" y="8" width="36" height="46" rx="4"/>')}`,
    bulb: `<path d="M8 22 L3 20 M10 10 L6 6 M30 3 V-1 M50 10 L54 6 M52 22 L57 20" stroke="#E9A93F" stroke-width="2.4" stroke-linecap="round"/><path d="M30 8 C18 8 12 18 15 27 C17 33 22 36 22 42 H38 C38 36 43 33 45 27 C48 18 42 8 30 8 Z" fill="#E9C15F"/><path d="M24 30 Q30 22 36 30" fill="none" stroke="#FBF7EE" stroke-width="2" stroke-linecap="round"/><rect x="22" y="42" width="16" height="9" rx="2" fill="#B9B4C2"/><path d="M22 46 H38" stroke="${INK}" stroke-width="1.2" opacity=".4"/><path d="M26 53 H34" stroke="#8C93A0" stroke-width="3" stroke-linecap="round"/>${mis('<path d="M30 8 C18 8 12 18 15 27 C17 33 22 36 22 42 H38 C38 36 43 33 45 27 C48 18 42 8 30 8 Z"/>')}`,
    talk: `<path d="M10 10 H50 Q55 10 55 15 V36 Q55 41 50 41 H26 L15 51 V41 H10 Q5 41 5 36 V15 Q5 10 10 10 Z" fill="#FBF7EE"/>${mis('<path d="M10 10 H50 Q55 10 55 15 V36 Q55 41 50 41 H26 L15 51 V41 H10 Q5 41 5 36 V15 Q5 10 10 10 Z"/>')}<path d="M30 16 C26 23 23 27 23 31 A7 7 0 0 0 37 31 C37 27 34 23 30 16 Z" fill="#8CC6C0"/><path d="M26 31 Q27 34 30 35" fill="none" stroke="#FBF7EE" stroke-width="1.6" stroke-linecap="round"/>`,
    heart: `<path d="M30 54 C14 42 5 32 5 21 C5 12 12 6 20 6 C25 6 28 9 30 12 C32 9 35 6 40 6 C48 6 55 12 55 21 C55 32 46 42 30 54 Z" fill="#F0B9A3"/>${mis('<path d="M30 54 C14 42 5 32 5 21 C5 12 12 6 20 6 C25 6 28 9 30 12 C32 9 35 6 40 6 C48 6 55 12 55 21 C55 32 46 42 30 54 Z"/>')}<path d="M30 20 C27 26 25 29 25 32 A5 5 0 0 0 35 32 C35 29 33 26 30 20 Z" fill="#8CC6C0"/>`,
    idk: `<circle cx="30" cy="30" r="20" fill="#E6E0EE"/>${mis('<circle cx="30" cy="30" r="20"/>')}<text x="30" y="40" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="30" font-weight="700" fill="#B8533D">?</text>`
  };
  // 一題選的東西：a、b 各一樣；「兩樣都有」兩樣各畫一半大；「我不知道」一個問號
  const pickArt = q => q.v === 'a' ? P_ICON[q.ia] || P_ICON.idk : q.v === 'b' ? P_ICON[q.ib] || P_ICON.idk : q.v === 'mix'
    ? `<g transform="translate(-2 -1) scale(.62)">${P_ICON[q.ia] || ''}</g><g transform="translate(25 24) scale(.62)">${P_ICON[q.ib] || ''}</g>` : P_ICON.idk;
  // 圖說旁的小圖（跟畫裡的一樣）
  const portraitIcon = q => `<svg class="mr-pi" viewBox="0 0 60 60" aria-hidden="true">${pickArt(q)}</svg>`;
  // picks: [{ ia, ib, v }]，最多 6 題；label 是給讀螢幕的人聽的一句話
  function mirrorPortrait(picks, label) {
    const tints = ['#DDEEEA', '#F3E3B0', '#F6DDD3', '#E6E0EE', '#DDEEEA', '#F3E3B0'];
    const ys = picks.length > 4 ? [44, 112, 180] : [64, 150];
    const slots = picks.map((q, i) => {
      const x = i % 2 ? 300 : 60, y = ys[Math.floor(i / 2)] || ys[ys.length - 1];
      return `<g><circle cx="${x}" cy="${y}" r="31" fill="${tints[i % tints.length]}"/><circle cx="${x}" cy="${y}" r="31" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 4" opacity=".45"/><g transform="translate(${x - 26} ${y - 26}) scale(.87)">${pickArt(q)}</g></g>`;
    }).join('');
    return `<svg class="mr-pic" viewBox="0 0 360 224" role="img" aria-label="${(label || '我的自畫像').replace(/"/g, '')}">
      <ellipse cx="180" cy="118" rx="78" ry="94" fill="#E6E0EE"/>
      ${[[118, 40], [248, 52], [104, 186], [258, 178]].map(([x, y], i) => glint(x, y, i % 2 ? .45 : .6)).join('')}
      <g transform="translate(96 20) scale(1.05)">${strip((A.kid2 || A.kid)())}</g>
      ${slots}
    </svg>`;
  }

  Object.assign(A, { mirrorGlass, mirrorHermit, mirrorHandGlass: handMirror, mirrorMoments: moments, mirrorBadge, mirrorPortrait, mirrorPortraitIcon: portraitIcon });
})();
