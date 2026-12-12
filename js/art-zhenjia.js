/* 問號群島 · 真假島的插畫
   沿用 art.js 的畫法（錯位墨線、米紙、珊瑚、芥末黃），只往 window.ART 上加東西：
   角色（海獺奶奶、廣播海鷗嘎嘎、海草阿嬤）、場景、道具、貼紙、徽章、島內地圖。 */
(() => {
  const A = window.ART;
  if (!A) return;
  const INK = '#2F2E38';
  const mis = (d, w = 1.3) => `<g transform="translate(-2.5 -2.5)" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round">${d}</g>`;

  // 海獺奶奶（村長）：圓眼鏡、芥末黃披肩、頭頂一撮白毛
  function otter(o = {}) {
    const hold = o.paper
      ? '<g transform="translate(40 84) rotate(-6)"><rect width="40" height="28" rx="2" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2"/><circle cx="9" cy="9" r="3" fill="#D9826A"/><circle cx="20" cy="7" r="3" fill="#D9826A"/><circle cx="31" cy="10" r="3" fill="#D9826A"/><path d="M9 12 L20 22 M20 10 L20 22 M31 13 L20 22" stroke="#2F2E38" stroke-width="1"/><circle cx="20" cy="23" r="3.4" fill="#B8533D"/></g>'
      : o.lamp
      ? '<g transform="translate(46 70)"><path d="M14 0 V10" stroke="#8A6E4B" stroke-width="2"/><path d="M2 12 Q14 6 26 12 L24 34 Q14 38 4 34 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.2"/><path d="M6 18 H22 M5 26 H23" stroke="#D9A23F" stroke-width="1.4"/></g>'
      : '';
    return `<svg viewBox="0 0 120 140" role="img" aria-label="海獺奶奶">
  <ellipse cx="62" cy="134" rx="32" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M80 122 C104 124 114 106 108 94 C104 108 92 114 78 112 Z" fill="#8A6E4B"/>
  <ellipse cx="48" cy="131" rx="11" ry="5" fill="#6B5238"/><ellipse cx="74" cy="131" rx="11" ry="5" fill="#6B5238"/>
  <path d="M34 130 C26 100 30 72 60 68 C90 72 94 100 86 130 Z" fill="#A0805A"/>
  <ellipse cx="60" cy="106" rx="18" ry="22" fill="#E6D3B0"/>
  <path d="M34 78 Q60 96 86 78 L85 90 Q60 106 35 90 Z" fill="#E9C15F"/>
  <path d="M40 84 l3 5 M50 89 l2 5 M70 89 l-2 5 M80 84 l-3 5" stroke="#C99E3A" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M56 96 L60 108 L64 96 Z" fill="#E9C15F"/>
  <ellipse cx="49" cy="104" rx="7" ry="6" fill="#8A6E4B"/><ellipse cx="71" cy="104" rx="7" ry="6" fill="#8A6E4B"/>
  ${hold}
  <circle cx="41" cy="30" r="6.5" fill="#8A6E4B"/><circle cx="79" cy="30" r="6.5" fill="#8A6E4B"/>
  <circle cx="60" cy="48" r="24" fill="#A0805A"/>
  <path d="M48 26 Q60 14 72 26 Q66 22 60 24 Q54 22 48 26 Z" fill="#F7F1E5"/>
  <ellipse cx="60" cy="57" rx="15" ry="11" fill="#E6D3B0"/>
  <circle cx="51" cy="45" r="7" fill="#FBF7EE" fill-opacity=".45" stroke="#2F2E38" stroke-width="1.4"/>
  <circle cx="69" cy="45" r="7" fill="#FBF7EE" fill-opacity=".45" stroke="#2F2E38" stroke-width="1.4"/>
  <path d="M58 45 h4" stroke="#2F2E38" stroke-width="1.4"/>
  <circle cx="51" cy="45.5" r="2.3" fill="#2F2E38"/><circle cx="69" cy="45.5" r="2.3" fill="#2F2E38"/>
  <ellipse cx="60" cy="52" rx="4.4" ry="3.2" fill="#2F2E38"/>
  <path d="M55 58 Q60 62 65 58" fill="none" stroke="#2F2E38" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M46 56 L34 54 M46 59 L35 61 M74 56 L86 54 M74 59 L85 61" stroke="#6B5238" stroke-width="1" stroke-linecap="round"/>
  <circle cx="45" cy="54" r="3.4" fill="#D9826A" opacity=".35"/><circle cx="75" cy="54" r="3.4" fill="#D9826A" opacity=".35"/>
  ${mis('<path d="M34 130 C26 100 30 72 56 68"/><path d="M37 40 A24 24 0 0 1 83 40"/><path d="M80 122 C104 124 114 106 108 94"/>')}
  </svg>`;
  }

  // 嘎嘎（廣播海鷗）：戴珊瑚色耳機、拿麥克風。sorry：低著頭、拿下耳機
  function gaga(o = {}) {
    const sorry = !!o.sorry;
    const head = sorry
      ? `<g transform="translate(6 12) rotate(18 50 44)"><circle cx="50" cy="44" r="17" fill="#FBF7EE"/><path d="M34 44 L18 50 L34 52 Z" fill="#E9C15F"/><circle cx="24" cy="50" r="1.8" fill="#B8533D"/>
        <path d="M41 41 Q45 44 49 41" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/><circle cx="52" cy="50" r="3.2" fill="#D9826A" opacity=".45"/>
        <circle cx="50" cy="44" r="17" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-2 -2)" opacity=".8"/></g>`
      : `<circle cx="50" cy="44" r="17" fill="#FBF7EE"/><path d="M34 41 L14 46 L34 52 Z" fill="#E9C15F"/><path d="M16 46 L34 47" stroke="#C99E3A" stroke-width="1"/><circle cx="22" cy="48" r="2" fill="#B8533D"/>
        <circle cx="45" cy="40" r="2.6" fill="#2F2E38"/><circle cx="45.8" cy="39.2" r=".8" fill="#FBF7EE"/><path d="M40 34.5 Q44 32.5 49 34" fill="none" stroke="#2F2E38" stroke-width="1.3" stroke-linecap="round"/>
        <circle cx="51" cy="50" r="3.2" fill="#D9826A" opacity=".4"/>
        <path d="M38 36 Q48 16 64 34" fill="none" stroke="#D9826A" stroke-width="4.4" stroke-linecap="round"/>
        <rect x="58" y="32" width="11" height="15" rx="5" fill="#D9826A" stroke="#2F2E38" stroke-width="1.2"/>
        <circle cx="50" cy="44" r="17" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-2.5 -2.5)" opacity=".8"/>`;
    const mic = sorry
      ? '<g transform="translate(78 92) rotate(30)"><path d="M0 0 Q10 -14 22 0" fill="none" stroke="#D9826A" stroke-width="3.4" stroke-linecap="round"/><rect x="-3" y="-2" width="7" height="9" rx="3" fill="#D9826A"/><rect x="18" y="-2" width="7" height="9" rx="3" fill="#D9826A"/></g>'
      : '<g transform="translate(22 58) rotate(-20)"><rect x="-2" y="8" width="5" height="16" rx="2" fill="#5A5966"/><circle cx="0.5" cy="5" r="6.4" fill="#2F2E38"/><path d="M-3 3 Q0.5 0 4 3" stroke="#FBF7EE" stroke-width="1" fill="none" opacity=".6"/></g>';
    return `<svg viewBox="0 0 120 130" role="img" aria-label="海鷗嘎嘎">
  <ellipse cx="66" cy="124" rx="30" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M58 104 V120 M72 104 V120" stroke="#E9A23F" stroke-width="3" stroke-linecap="round"/>
  <path d="M51 121 H63 M66 121 H78" stroke="#E9A23F" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M90 82 L114 72 L104 96 Z" fill="#8C93A0"/>
  <ellipse cx="66" cy="88" rx="30" ry="22" fill="#FBF7EE"/>
  <path d="M40 90 C36 72 38 58 42 50 L60 52 C56 64 58 76 64 84 Z" fill="#FBF7EE"/>
  <path d="M54 78 C66 66 94 68 100 86 C90 98 72 98 58 92 Z" fill="#B9C0C8"/>
  <path d="M84 88 L100 86 L94 96 Z" fill="#5A5966"/>
  <path d="M66 80 Q80 76 92 82" stroke="#8C93A0" stroke-width="1.2" fill="none"/>
  ${mic}
  ${head}
  ${mis('<path d="M96 96 C88 108 74 110 62 109 C50 108 42 100 40 90"/><path d="M60 52 C56 64 58 76 64 84"/><path d="M90 82 L114 72 L104 96"/>')}
  </svg>`;
  }

  // 海草阿嬤：背上長滿海草的老海龜（就是大家說的「怪獸」）
  function grandma(o = {}) {
    const eyes = o.sleep
      ? '<path d="M164 58 Q168 61 172 58" fill="none" stroke="#2F2E38" stroke-width="1.8" stroke-linecap="round"/>'
      : '<circle cx="168" cy="57" r="3" fill="#2F2E38"/><circle cx="169" cy="56" r="1" fill="#FBF7EE"/><path d="M162 51 Q168 48 174 51" fill="none" stroke="#2F2E38" stroke-width="1.3" stroke-linecap="round"/>';
    const zz = o.sleep ? '<text x="182" y="30" font-family="Huninn,sans-serif" font-size="16" fill="#3B4A6B">z</text><text x="192" y="18" font-family="Huninn,sans-serif" font-size="12" fill="#3B4A6B">z</text>' : '';
    const weed = (x, h, c) => `<path d="M${x} 40 C${x - 6} ${40 + h * .4} ${x + 6} ${40 + h * .7} ${x - 2} ${40 + h}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 210 120" role="img" aria-label="海草阿嬤（老海龜）">
  <ellipse cx="104" cy="114" rx="92" ry="6" fill="rgba(47,46,56,.12)"/>
  <path d="M26 96 C8 104 4 114 16 114 C30 114 40 106 44 98 Z" fill="#8FB59A"/>
  <path d="M150 96 C170 104 176 114 162 114 C148 114 138 106 136 98 Z" fill="#8FB59A"/>
  <path d="M150 84 C156 60 170 44 184 48 C198 52 200 70 190 80 C182 88 166 92 150 92 Z" fill="#A3C9A9"/>
  <path d="M158 72 q6 3 12 0 M176 76 q4 2 8 -1" stroke="#7FA88A" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  ${eyes}
  <path d="M180 70 Q186 72 190 69" fill="none" stroke="#2F2E38" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="176" cy="66" r="3.4" fill="#D9826A" opacity=".35"/>
  <path d="M14 98 Q20 26 96 22 Q166 24 168 98 Z" fill="#7B8F5E"/>
  <path d="M60 40 L96 30 L132 40 L136 70 L96 80 L56 70 Z" fill="#8FA36C" stroke="#5E7046" stroke-width="2" stroke-linejoin="round"/>
  <path d="M60 40 L34 56 L28 86 M132 40 L156 56 L160 86 M56 70 L50 96 M136 70 L142 96 M96 80 V98" fill="none" stroke="#5E7046" stroke-width="2"/>
  ${weed(40, 56, '#4F7F5C')}${weed(62, 50, '#6A9A76')}${weed(84, 62, '#4F7F5C')}${weed(108, 48, '#6A9A76')}${weed(128, 60, '#4F7F5C')}${weed(148, 44, '#6A9A76')}
  <path d="M30 40 C40 22 70 14 96 14 C130 14 156 26 166 44" fill="none" stroke="#4F7F5C" stroke-width="7" stroke-linecap="round"/>
  <circle cx="74" cy="22" r="4" fill="#D9826A"/><circle cx="122" cy="24" r="3" fill="#E9C15F"/>
  <rect x="10" y="94" width="160" height="10" rx="5" fill="#C9AE86"/>
  ${mis('<path d="M14 98 Q20 26 96 22 Q166 24 168 98"/><path d="M150 84 C156 60 170 44 184 48 C198 52 200 70 190 80"/>', 1.4)}
  ${zz}
  </svg>`;
  }

  // 海星（傳話接力用）
  const starfish = (c = '#E9A23F') => `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4 L37 22 L56 22 L41 34 L47 54 L30 42 L13 54 L19 34 L4 22 L23 22 Z" fill="${c}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="25" cy="28" r="2" fill="${INK}"/><circle cx="35" cy="28" r="2" fill="${INK}"/><path d="M26 34 Q30 37 34 34" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/></svg>`;

  // 海膽、魚、水母……（消息圖上的十隻動物，用簡單的圓臉代表）
  const face = (x, y, c, r = 11) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}" stroke="${INK}" stroke-width="1.3"/><circle cx="-3.5" cy="-1.5" r="1.6" fill="${INK}"/><circle cx="3.5" cy="-1.5" r="1.6" fill="${INK}"/><path d="M-3 3.5 Q0 6 3 3.5" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/></g>`;

  // 消息圖：十個說有怪獸的人，全都聽同一隻螃蟹說的
  function newsmap() {
    const cs = ['#A9D8D3', '#E9C15F', '#F0B9A3', '#7FAE8A', '#C9AE86', '#A9D8D3', '#E9C15F', '#F0B9A3', '#7FAE8A', '#C9AE86'];
    const pts = Array.from({ length: 10 }, (_, i) => { const a = (-160 + i * 36) * Math.PI / 180; return [130 + Math.cos(a) * 92, 92 + Math.sin(a) * 62]; });
    return `<svg viewBox="0 0 260 190" aria-hidden="true"><g transform="rotate(-2 130 95)">
      <rect x="6" y="6" width="248" height="178" rx="4" fill="#FBF7EE"/><rect x="6" y="6" width="248" height="178" rx="4" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/>
      <rect x="100" y="0" width="60" height="16" fill="rgba(233,193,95,.85)" transform="rotate(-3 130 8)"/>
      <text x="130" y="30" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="15" font-weight="700" fill="${INK}">嘎嘎的消息圖</text>
      ${pts.map(([x, y]) => `<path d="M${x} ${y} L130 108" stroke="#B8533D" stroke-width="1.4" stroke-dasharray="3 3"/>`).join('')}
      ${pts.map(([x, y], i) => face(x, y + 10, cs[i])).join('')}
      <g transform="translate(108 96) scale(.75)">${A.crab().replace('<svg', '<svg width="60" height="44"')}</g>
      <circle cx="130" cy="113" r="26" fill="none" stroke="#B8533D" stroke-width="2.4"/>
      <text x="130" y="170" text-anchor="middle" font-family="Iansui,sans-serif" font-size="14" fill="#B8533D">全部都是聽牠說的！</text>
    </g></svg>`;
  }

  // 沙灘上的大腳印：形狀像一朵花（其實是海草阿嬤的鰭印）
  const footprint = () => `<svg viewBox="0 0 120 90" aria-hidden="true"><g fill="#C9AE86" stroke="#9A7E58" stroke-width="1.6">
    <ellipse cx="60" cy="56" rx="24" ry="20"/><ellipse cx="28" cy="34" rx="12" ry="10"/><ellipse cx="50" cy="18" rx="11" ry="10"/><ellipse cx="74" cy="18" rx="11" ry="10"/><ellipse cx="94" cy="36" rx="12" ry="10"/></g>
    <path d="M44 56 q16 -8 32 0" fill="none" stroke="#9A7E58" stroke-width="1.4" opacity=".7"/></svg>`;

  // 漁夫阿伯的照片：clear = 清楚一點的那張（還是一團黑影，只是大很多）
  const photo = (clear = false) => `<svg viewBox="0 0 200 150" aria-hidden="true"><g transform="rotate(${clear ? 3 : -4} 100 75)">
    <rect x="10" y="8" width="180" height="134" fill="#FBF7EE"/><rect x="22" y="20" width="156" height="94" fill="#8CB6C2"/>
    <rect x="22" y="20" width="156" height="40" fill="#C9D6DA"/>
    <path d="M22 60 H178" stroke="#6F98A4" stroke-width="2"/>
    ${clear ? '<path d="M50 96 C56 58 132 52 150 92 Z" fill="#3B4A4A" opacity=".85"/><path d="M60 80 q6 -10 12 0 M96 70 q6 -10 12 0 M124 76 q6 -10 12 0" stroke="#2F3A3A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>'
      : '<ellipse cx="104" cy="74" rx="22" ry="11" fill="#3B4A4A" opacity=".75" filter="url(#blr)"/>'}
    <defs><filter id="blr"><feGaussianBlur stdDeviation="3"/></filter></defs>
    <text x="100" y="134" text-anchor="middle" font-family="Iansui,sans-serif" font-size="14" fill="${INK}">${clear ? '第二張：清楚一點' : '漁夫阿伯拍的'}</text>
    <rect x="10" y="8" width="180" height="134" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/></g></svg>`;

  // 嘎嘎拍到的「會飛的阿嬤」：仔細看，是用海草剪貼的
  const flyingPhoto = () => `<svg viewBox="0 0 200 150" aria-hidden="true"><g transform="rotate(2 100 75)">
    <rect x="10" y="8" width="180" height="134" fill="#FBF7EE"/><rect x="22" y="20" width="156" height="94" fill="#D4E6EE"/>
    <path d="M30 50 q14 -12 28 0 M140 40 q10 -8 20 0" stroke="#FBF7EE" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g transform="translate(64 44) rotate(-12)"><path d="M0 30 Q6 0 40 0 Q74 0 80 30 Z" fill="#7B8F5E" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 2"/><path d="M-14 18 L4 26 M94 18 L76 26" stroke="#4F7F5C" stroke-width="7" stroke-linecap="round"/><circle cx="90" cy="30" r="8" fill="#A3C9A9" stroke="${INK}" stroke-width="1.2"/></g>
    <path d="M60 40 l6 -4 M120 36 l4 6 M70 82 l-5 4" stroke="#B8533D" stroke-width="1.2"/>
    <rect x="58" y="34" width="20" height="8" fill="rgba(233,193,95,.8)" transform="rotate(-20 68 38)"/>
    <text x="100" y="134" text-anchor="middle" font-family="Iansui,sans-serif" font-size="14" fill="${INK}">嘎嘎拍到的</text>
    <rect x="10" y="8" width="180" height="134" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/></g></svg>`;

  // 燈籠
  const lantern = (lit = true, c = '#E9C15F') => `<svg viewBox="0 0 40 52" aria-hidden="true">${lit ? '<circle cx="20" cy="28" r="20" fill="#F3D99A" opacity=".45"/>' : ''}<path d="M20 2 V8" stroke="#8A6E4B" stroke-width="2"/><path d="M6 12 Q20 4 34 12 L32 40 Q20 46 8 40 Z" fill="${c}" stroke="${INK}" stroke-width="1.4"/><path d="M8 20 H32 M7 30 H33" stroke="rgba(47,46,56,.25)" stroke-width="1.4"/><rect x="13" y="42" width="14" height="5" rx="1" fill="#8A6E4B"/></svg>`;

  // 收音機（快訊從這裡播出來）
  const radio = () => `<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M86 22 L104 2" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><circle cx="104" cy="2" r="3" fill="#B8533D"/>
    <rect x="8" y="22" width="104" height="62" rx="10" fill="#D9826A"/><circle cx="40" cy="53" r="19" fill="#FBF7EE" stroke="${INK}" stroke-width="1.4"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${26 + i * 2} ${45 + i * 5} H${54 - i * 2}" stroke="#C9AE86" stroke-width="2"/>`).join('')}
    <rect x="70" y="38" width="32" height="14" rx="3" fill="#F3D99A" stroke="${INK}" stroke-width="1.2"/><path d="M80 38 V52" stroke="#B8533D" stroke-width="1.6"/>
    <circle cx="78" cy="68" r="6" fill="#E9C15F" stroke="${INK}" stroke-width="1.2"/><circle cx="96" cy="68" r="6" fill="#E9C15F" stroke="${INK}" stroke-width="1.2"/>
    <rect x="8" y="22" width="104" height="62" rx="10" fill="none" stroke="${INK}" stroke-width="1.4" transform="translate(-3 -3)"/></svg>`;

  // 棉被裡的快快：只露出尾巴
  const quilt = () => `<svg viewBox="0 0 130 80" aria-hidden="true"><path d="M86 30 C110 10 126 30 112 44 C104 52 94 46 96 38" fill="#C9AE86" stroke="${INK}" stroke-width="1.3"/>
    <path d="M8 72 C4 40 30 22 62 24 C94 26 104 46 100 72 Z" fill="#A9D8D3"/><path d="M20 40 h10 M44 32 h10 M70 34 h10 M30 56 h10 M58 52 h10 M82 56 h10" stroke="#FBF7EE" stroke-width="5" stroke-linecap="round"/>
    <path d="M8 72 C4 40 30 22 62 24 C94 26 104 46 100 72" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-2.5 -2.5)"/>
    <path d="M40 22 l-3 -5 M46 21 l0 -6" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/></svg>`;

  // 場景：在 art.js 的天空、海、沙地上，再加真假島的東西
  const radioHut = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M70 -96 L70 4" stroke="#5A5966" stroke-width="4"/><path d="M58 -60 L70 -96 L82 -60 M60 -30 L70 -60 L80 -30" fill="none" stroke="#5A5966" stroke-width="2.4"/>
    <circle cx="70" cy="-100" r="5" fill="#B8533D"/><path d="M52 -112 q-8 12 0 24 M88 -112 q8 12 0 24 M42 -118 q-14 18 0 36 M98 -118 q14 18 0 36" fill="none" stroke="#B8533D" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <rect x="0" y="10" width="140" height="92" fill="#C9AE86"/><path d="M-12 14 L70 -22 L152 14 Z" fill="#D9826A"/>
    <rect x="18" y="32" width="44" height="34" fill="#F3D99A" stroke="#8A6E4B" stroke-width="3"/><path d="M40 32 V66 M18 49 H62" stroke="#8A6E4B" stroke-width="2"/>
    <rect x="84" y="40" width="34" height="62" fill="#8A6E4B"/><circle cx="110" cy="72" r="2.4" fill="#E9C15F"/>
    <rect x="22" y="-6" width="96" height="22" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.3"/>
    <text x="70" y="10" text-anchor="middle" font-family="Huninn,sans-serif" font-size="15" fill="#B8533D">海鷗電台</text>
    <path d="M0 10 H140 V102 H0 Z M-12 14 L70 -22 L152 14" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)" stroke-linejoin="round"/></g>`;
  const speakerPole = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 V110" stroke="#8A6E4B" stroke-width="4"/><path d="M0 8 L26 -6 L26 26 L0 14 Z" fill="#E9C15F" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/><path d="M32 0 q6 8 0 16 M38 -6 q10 14 0 28" fill="none" stroke="#B8533D" stroke-width="1.8" stroke-linecap="round"/></g>`;
  const otterHouse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 40 Q0 0 60 0 Q120 0 120 40 V96 H0 Z" fill="#FBF7EE"/><path d="M-10 44 Q60 -30 130 44 Z" fill="#E9C15F"/>
    <path d="M40 96 V64 Q40 50 60 50 Q80 50 80 64 V96 Z" fill="#8A6E4B"/><circle cx="74" cy="76" r="2.2" fill="#E9C15F"/>
    <circle cx="20" cy="62" r="10" fill="#A9D8D3" stroke="#8A6E4B" stroke-width="3"/><circle cx="100" cy="62" r="10" fill="#A9D8D3" stroke="#8A6E4B" stroke-width="3"/>
    <rect x="34" y="18" width="52" height="18" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.2"/><text x="60" y="32" text-anchor="middle" font-family="Huninn,sans-serif" font-size="12" fill="${INK}">村長家</text>
    <path d="M0 40 V96 H120 V40 M-10 44 Q60 -30 130 44" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)" stroke-linejoin="round"/></g>`;
  const lanternString = (y, n = 9) => `<path d="M60 ${y} Q362 ${y + 40} 680 ${y}" fill="none" stroke="#8A6E4B" stroke-width="1.6"/>` +
    Array.from({ length: n }, (_, i) => { const t = (i + .5) / n, x = 60 + t * 620, yy = y + 40 * 4 * t * (1 - t) * .5 + 2; return `<g transform="translate(${x - 9} ${yy}) scale(.45)">${lantern(false, ['#E9C15F', '#D9826A', '#FBF7EE'][i % 3]).replace(/<\/?svg[^>]*>/g, '')}</g>`; }).join('');
  const floating = (sky) => [[196, 160], [300, 176], [404, 156], [508, 180], [612, 164]].map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(.7)">${lantern(sky === 3, ['#E9C15F', '#D9826A', '#FBF7EE', '#E9C15F', '#F0B9A3'][i]).replace(/<\/?svg[^>]*>/g, '')}</g><path d="M${x - 4} ${y + 34} q14 -5 28 0" stroke="#2F2E38" stroke-opacity=".3" stroke-width="1.2" fill="none"/>`).join('');
  const bigFoot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity=".9"><g fill="#C9AE86" stroke="#9A7E58" stroke-width="1.6"><ellipse cx="60" cy="56" rx="24" ry="20"/><ellipse cx="28" cy="34" rx="12" ry="10"/><ellipse cx="50" cy="18" rx="11" ry="10"/><ellipse cx="74" cy="18" rx="11" ry="10"/><ellipse cx="94" cy="36" rx="12" ry="10"/></g></g>`;
  const shell = (x, y, c = '#F0B9A3') => `<path transform="translate(${x} ${y})" d="M0 8 Q8 -6 16 8 Z" fill="${c}" stroke="${INK}" stroke-width="1"/>`;
  const tree = (x, y) => `<g transform="translate(${x} ${y})"><path d="M30 160 C26 100 22 60 40 10 L80 10 C96 60 92 110 90 160 Z" fill="#8A6E4B"/><ellipse cx="60" cy="96" rx="16" ry="22" fill="#3B3A48"/>
    <circle cx="20" cy="0" r="40" fill="#6A9A76"/><circle cx="74" cy="-16" r="46" fill="#7FAE8A"/><circle cx="120" cy="8" r="36" fill="#6A9A76"/>
    <g transform="translate(78 108) rotate(6)"><rect width="66" height="26" rx="3" fill="#FBF7EE" stroke="${INK}" stroke-width="1.3"/><text x="33" y="18" text-anchor="middle" font-family="Iansui,sans-serif" font-size="13" fill="#B8533D">此路不通</text></g>
    <path d="M30 160 C26 100 22 60 40 10 M80 10 C96 60 92 110 90 160" fill="none" stroke="${INK}" stroke-width="1.3" transform="translate(-3 -3)"/></g>`;

  const SCENES = {
    radio: () => speakerPole(150, 120) + radioHut(420, 130, 1.05),
    beach: () => '<path d="M0 214 H724 V320 H0 Z" fill="#EFE0C0"/><path d="M0 214 C120 206 240 220 360 212 C480 204 600 218 724 210" fill="none" stroke="#FBF7EE" stroke-width="6" opacity=".8"/>' +
      bigFoot(330, 250, .8) + shell(150, 280) + shell(520, 296, '#E9C15F') + shell(600, 262),
    hall: () => otterHouse(460, 132, 1.05) + lanternString(30),
    bay: sky => `<path d="M0 150 H724 V250 H0 Z" fill="${sky === 3 ? '#4A5A76' : '#A9D8D3'}"/><path d="M0 150 H724" stroke="#2F2E38" stroke-opacity=".3"/>` +
      `<path d="M0 248 H724 V320 H0 Z" fill="${sky === 3 ? '#7A6E5E' : '#C9AE86'}"/><path d="M0 252 H724 M0 276 H724 M0 300 H724" stroke="${sky === 3 ? '#5E5446' : '#A88F68'}" stroke-width="2"/>` +
      `<path d="M0 248 H724" stroke="#2F2E38" stroke-width="1.2" opacity=".5"/>` + floating(sky),
    empty: sky => `<path d="M0 150 H724 V250 H0 Z" fill="${sky === 3 ? '#4A5A76' : '#A9D8D3'}"/><path d="M80 200 q10 -5 20 0 M300 220 q10 -5 20 0 M520 190 q10 -5 20 0" stroke="#2F2E38" stroke-opacity=".3" stroke-width="1.2" fill="none"/>` +
      `<path d="M0 248 H724 V320 H0 Z" fill="${sky === 3 ? '#7A6E5E' : '#C9AE86'}"/><path d="M0 252 H724 M0 276 H724 M0 300 H724" stroke="${sky === 3 ? '#5E5446' : '#A88F68'}" stroke-width="2"/>`,
    tree: () => tree(120, 70)
  };
  const baseBg = A.bg;
  A.bg = (kind, sky = 0) => {
    if (!SCENES[kind]) return baseBg(kind, sky);
    return baseBg('zj-' + kind, sky).replace(/<\/svg>\s*$/, SCENES[kind](sky) + '</svg>');
  };

  // 想法貼紙（真假島）
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  Object.assign(A.STICKERS, {
    clue: { c: '#A9D8D3', n: '找線索', why: '先找線索，再問「你怎麼知道？」。', i: `<g transform="translate(22 52) scale(.36)"><g fill="#C9AE86" stroke="#2F2E38" stroke-width="4"><ellipse cx="60" cy="56" rx="24" ry="20"/><ellipse cx="28" cy="34" rx="12" ry="10"/><ellipse cx="50" cy="18" rx="11" ry="10"/><ellipse cx="74" cy="18" rx="11" ry="10"/><ellipse cx="94" cy="36" rx="12" ry="10"/></g></g><circle cx="58" cy="44" r="15" fill="#FBF7EE" fill-opacity=".7" ${ST}/><path d="M69 55 L78 66" stroke="#8A6E4B" stroke-width="6" stroke-linecap="round"/>` },
    source: { c: '#F0B9A3', n: '追源頭', why: '問「是誰看到的？」，一路追到消息從哪裡來。', i: `<circle cx="28" cy="36" r="7" fill="#FBF7EE" ${ST}/><circle cx="28" cy="64" r="7" fill="#FBF7EE" ${ST}/><circle cx="50" cy="26" r="7" fill="#FBF7EE" ${ST}/><circle cx="72" cy="36" r="7" fill="#FBF7EE" ${ST}/><circle cx="72" cy="64" r="7" fill="#FBF7EE" ${ST}/><path d="M33 40 L45 47 M33 60 L45 53 M50 33 V43 M67 40 L55 47 M67 60 L55 53" ${ST}/><circle cx="50" cy="52" r="9" fill="#B8533D" ${ST}/>` },
    weigh: { c: '#E9C15F', n: '秤證據', why: '想一想：怎樣才算證據？再拿例子考考自己的規則。', i: `<path d="M50 24 V72 M36 76 H64" ${ST}/><path d="M26 36 H74" ${ST}/><path d="M26 36 L18 54 H34 Z M74 36 L66 50 H82 Z" fill="#FBF7EE" ${ST}/><circle cx="50" cy="24" r="4" fill="#B8533D" ${ST}/>` },
    factop: { c: '#7FAE8A', n: '查得到', why: '分得出「可以查證的事」和「每個人想法不同的事」。', i: `<rect x="20" y="30" width="28" height="36" rx="3" fill="#FBF7EE" ${ST} transform="rotate(-8 34 48)"/><path d="M27 48 l5 6 l9 -12" fill="none" stroke="#4F7F5C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-8 34 48)"/><path d="M54 32 h22 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-12 l-8 7 v-7 h-2 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="#FBF7EE" ${ST}/><path d="M60 42 h14 M60 48 h10" stroke="#B8533D" stroke-width="2.4" stroke-linecap="round"/>` },
    slow: { c: '#DDEEEA', n: '慢半拍', why: '推理時停一下，連自己跳太快也看得出來。', i: `<path d="M38 26 H62 M38 74 H62" ${ST}/><path d="M40 26 C40 42 58 44 58 50 C58 56 40 58 40 74 H60 C60 58 42 56 42 50 C42 44 60 42 60 26 Z" fill="#FBF7EE" ${ST}/><path d="M44 70 Q50 62 56 70 Z" fill="#E9C15F"/><circle cx="50" cy="50" r="2" fill="#B8533D"/>` },
    relay: { c: '#F3D99A', n: '照原樣', why: '傳話的時候，不加料，也說得出「還不確定」。', i: `<path d="M18 36 h26 a6 6 0 0 1 6 6 v10 a6 6 0 0 1 -6 6 h-14 l-8 6 v-6 h-4 a6 6 0 0 1 -6 -6 v-10 a6 6 0 0 1 6 -6z" fill="#FBF7EE" ${ST}/><path d="M56 44 h26 a6 6 0 0 1 6 6 v10 a6 6 0 0 1 -6 6 h-4 v6 l-8 -6 h-14 a6 6 0 0 1 -6 -6 v-10 a6 6 0 0 1 6 -6z" fill="#FBF7EE" ${ST}/><text x="31" y="52" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="13" font-weight="700" fill="#B8533D">?</text><text x="69" y="60" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="13" font-weight="700" fill="#B8533D">?</text>` },
    forgive: { c: '#F6DDD3', n: '給機會', why: '對說錯話的人：可以笑這件事，不笑這個人。', i: `<path d="M50 74 C28 60 22 46 28 36 C34 26 46 28 50 38 C54 28 66 26 72 36 C78 46 72 60 50 74 Z" fill="#D9826A" ${ST}/><rect x="36" y="44" width="28" height="12" rx="5" fill="#FBF7EE" ${ST} transform="rotate(-30 50 50)"/><circle cx="46" cy="50" r="1.4" fill="#C9AE86"/><circle cx="54" cy="48" r="1.4" fill="#C9AE86"/>` },
    'evidence-lens': { c: '#A9D8D3', n: '證據放大鏡', why: '點亮真假島的燈塔。', badge: true, art: 'evidenceLens' }
  });

  // 徽章：證據放大鏡
  function evidenceLens() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：證據放大鏡">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#B8533D" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M58 58 L78 80" stroke="#8A6E4B" stroke-width="9" stroke-linecap="round"/>
      <circle cx="44" cy="44" r="24" fill="#DDEEEA"/>
      <g transform="translate(29 31) scale(.26)"><g fill="#C9AE86" stroke="#9A7E58" stroke-width="5"><ellipse cx="60" cy="56" rx="24" ry="20"/><ellipse cx="28" cy="34" rx="12" ry="10"/><ellipse cx="50" cy="18" rx="11" ry="10"/><ellipse cx="74" cy="18" rx="11" ry="10"/><ellipse cx="94" cy="36" rx="12" ry="10"/></g></g>
      <path d="M30 36 Q34 26 44 24" fill="none" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round"/>
      <circle cx="44" cy="44" r="24" fill="none" stroke="#2F2E38" stroke-width="1.8" transform="translate(-2.5 -2.5)"/>
      <circle cx="44" cy="44" r="24" fill="none" stroke="#D9826A" stroke-width="3.4"/>
    </svg>`;
  }
  const baseSticker = A.sticker;
  A.sticker = id => (A.STICKERS[id] && A.STICKERS[id].art === 'evidenceLens') ? evidenceLens() : baseSticker(id);

  // 島內地圖的樣子（art.js 的 islandMap 會讀 A.mapThemes）
  const mtree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#8A6E4B" stroke-width="2.4"/><circle cx="0" cy="-4" r="${r}" fill="#6A9A76"/><circle cx="-2" cy="-6" r="${r}" fill="none" stroke="#2F2E38" stroke-opacity=".55" stroke-width="1.1"/></g>`;
  A.mapThemes = Object.assign(A.mapThemes || {}, {
    zhenjia: { land: '#E8A88F', hill: '#D9826A', deco: `${mtree(64, 236)}${mtree(330, 140)}${mtree(306, 430, 8)}${mtree(44, 410, 7)}${mtree(176, 382, 6)}
      <g transform="translate(286 312) scale(.42)">${radioHut(0, 0)}</g>
      <g transform="translate(84 102) scale(.36)">${otterHouse(0, 0)}</g>
      ${bigFoot(108, 440, .3)}${bigFoot(300, 206, .26)}
      <g transform="translate(40 296) scale(.5)">${lantern(false, '#E9C15F').replace(/<\/?svg[^>]*>/g, '')}</g>
      <g transform="translate(336 360) scale(.5)">${lantern(false, '#FBF7EE').replace(/<\/?svg[^>]*>/g, '')}</g>` }
  });

  // 選擇卡上的小圖示：照常辦、取消、延一天
  Object.assign(A.icons, {
    go: `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F3E3B0"/><g transform="translate(17 9) scale(.56)">${lantern(true).replace(/<\/?svg[^>]*>/g, '')}</g><path d="M12 44 q8 -4 16 0 q8 -4 16 0" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    cancel: `<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><g transform="translate(17 9) scale(.56)" opacity=".55">${lantern(false, '#FBF7EE').replace(/<\/?svg[^>]*>/g, '')}</g><path d="M16 16 L40 40 M40 16 L16 40" stroke="#B8533D" stroke-width="3.4" stroke-linecap="round"/></svg>`,
    wait: '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><circle cx="25" cy="25" r="11" fill="#FBF7EE" stroke="#2F2E38" stroke-width="2"/><path d="M33 33 L42 42" stroke="#8A6E4B" stroke-width="4" stroke-linecap="round"/><path d="M25 19 V25 L29 28" fill="none" stroke="#B8533D" stroke-width="2" stroke-linecap="round"/></svg>'
  });

  Object.assign(A, { otter, gaga, grandma, starfish, newsmap, footprint, photo, flyingPhoto, lantern, radio, quilt, evidenceLens });
})();
