/* 問號群島 · 插畫（全部是 SVG 字串，沿用畫布上的角色與島嶼元件） */
window.ART = (() => {
  const INK = '#2F2E38';

  // 小問：貝雷帽，帽子上的梗可以是「？」或「！」
  function kid(o = {}) {
    const mark = o.mark || '?';
    const stem = mark === '!'
      ? '<path d="M95 46 L95 33" fill="none" stroke="#2F2E38" stroke-width="4.6" stroke-linecap="round"/><circle cx="95" cy="27" r="2.6" fill="#2F2E38"/>'
      : mark === 'droop'   // 被說「不要再問了」：問號梗垂下來，像煮太久的麵條
      ? '<path d="M88 49 C88 38 100 33 108 38 C116 43 119 50 119 61" fill="none" stroke="#2F2E38" stroke-width="4.6" stroke-linecap="round"/>'
      : '<path d="M88 49 L88 43 C88 36 97 32 101 37 C105 42 101 46 96 46" fill="none" stroke="#2F2E38" stroke-width="4.6" stroke-linecap="round"/>';
    const hold = o.hold ? `<g transform="translate(52 140) scale(.8)">${snackInner()}</g>` : '';
    const mouth = o.mouth === 'o'
      ? '<ellipse cx="80" cy="114" rx="3.4" ry="4" fill="#2F2E38"/>'
      : '<path d="M75 112 Q80 116.5 85 112" fill="none" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/>';
    return `<svg viewBox="0 0 160 180" role="img" aria-label="小問">
    <path d="M55 148 C45 154 41 164 42 172" fill="none" stroke="#FBF7EE" stroke-width="12" stroke-linecap="round"/>
    <path d="M105 148 C115 154 119 163 118 170" fill="none" stroke="#FBF7EE" stroke-width="12" stroke-linecap="round"/>
    <path d="M55 148 C45 154 41 164 42 172 M50 156 L58 154 M110 154 L102 156" fill="none" stroke="#3B4A6B" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="42" cy="175" r="5.5" fill="#F3D7BF"/><circle cx="118" cy="173" r="5.5" fill="#F3D7BF"/>
    <path d="M50 179 C50 148 62 132 80 132 C98 132 110 148 110 179 Z" fill="#FBF7EE"/>
    <path d="M58 146 H102 M54 156 H106 M52 166 H108 M51 176 H109" stroke="#3B4A6B" stroke-width="3.4"/>
    <path d="M64 133 L104 168" stroke="#8A6E4B" stroke-width="3" stroke-linecap="round"/>
    <rect x="92" y="158" width="22" height="17" rx="3" fill="#C9AE86"/>
    <path d="M92 161 C92 158 114 158 114 161 L114 166 L92 166 Z" fill="#B3966C"/>
    <circle cx="103" cy="166" r="2.6" fill="#E9C15F"/>
    <rect x="74" y="122" width="12" height="12" rx="3" fill="#EBC7AA"/>
    <path d="M66 132 L94 132 L80 145 Z" fill="#D9826A"/><circle cx="80" cy="134" r="3.4" fill="#C46F58"/>
    <circle cx="46" cy="98" r="6.5" fill="#EBC7AA"/><circle cx="114" cy="98" r="6.5" fill="#EBC7AA"/>
    <circle cx="80" cy="94" r="34" fill="#F3D7BF"/>
    <path d="M46 96 C44 70 60 58 80 58 C100 58 116 70 114 96 C108 84 98 80 88 82 C80 76 64 78 46 96 Z" fill="#3B3A48"/>
    <path d="M62 91 Q67 88 72 90 M88 90 Q93 88 98 91" fill="none" stroke="#3B3A48" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="68" cy="99" r="3.4" fill="#2F2E38"/><circle cx="92" cy="99" r="3.4" fill="#2F2E38"/>
    <circle cx="69.2" cy="97.8" r="1.1" fill="#FBF7EE"/><circle cx="93.2" cy="97.8" r="1.1" fill="#FBF7EE"/>
    <path d="M79 105 Q80 107 81.5 105" fill="none" stroke="#C49A7E" stroke-width="1.4" stroke-linecap="round"/>
    <circle cx="61" cy="109" r="5.5" fill="#D9826A" opacity="0.35"/><circle cx="99" cy="109" r="5.5" fill="#D9826A" opacity="0.35"/>
    ${mouth}
    <g transform="translate(-2.5 -2.5)" fill="none" stroke="#2F2E38" stroke-width="1.4" opacity="0.85" stroke-linejoin="round"><path d="M50 179 C50 148 62 132 80 132 C98 132 110 148 110 179"/><rect x="92" y="158" width="22" height="17" rx="3"/></g>
    ${o.noHat ? '' : `${stem}
    <path d="M38 78 C36 56 62 46 90 48 C116 50 128 64 122 76 C104 86 56 88 38 78 Z" fill="#D9826A"/>
    <path d="M46 76 C70 82 100 80 118 72" fill="none" stroke="#B86A52" stroke-width="1.5"/>
    <g transform="translate(-2.5 -2.5)" fill="none" stroke="#2F2E38" stroke-width="1.4" opacity="0.85"><path d="M38 78 C36 56 62 46 90 48 C116 50 128 64 122 76 C104 86 56 88 38 78 Z"/></g>`}
    ${hold}
    </svg>`;
  }

  // 快快（松鼠）
  function squirrel() {
    return `<svg viewBox="0 0 120 120" role="img" aria-label="松鼠快快">
  <path d="M70 108 C112 106 118 52 96 34 C80 20 60 30 66 48 C70 60 88 60 88 74 C88 88 76 92 66 92 Z" fill="#C9AE86"/>
  <path d="M76 98 C100 94 106 60 92 44 C84 36 74 40 76 50" fill="none" stroke="#E6D3B0" stroke-width="5" stroke-linecap="round"/>
  <path d="M84 40 q6 -2 8 3 M100 60 q5 2 4 7 M98 82 q4 3 1 8" fill="none" stroke="#8A6E4B" stroke-width="1.3" stroke-linecap="round"/>
  <ellipse cx="52" cy="88" rx="24" ry="22" fill="#D9826A"/><ellipse cx="52" cy="94" rx="13" ry="13" fill="#F7EBDD"/>
  <ellipse cx="38" cy="108" rx="8" ry="5" fill="#C46F58"/><ellipse cx="64" cy="108" rx="8" ry="5" fill="#C46F58"/>
  <path d="M34 58 L28 30 L44 46 Z" fill="#D9826A"/><path d="M60 46 L74 28 L72 56 Z" fill="#D9826A"/>
  <path d="M33 50 L31 38 L39 46 Z" fill="#F0B9A3"/><path d="M63 47 L70 37 L69 51 Z" fill="#F0B9A3"/>
  <path d="M28 30 l-3 -6 M28 30 l2 -7 M74 28 l-1 -7 M74 28 l4 -5" stroke="#8A6E4B" stroke-width="1.4" stroke-linecap="round"/>
  <circle cx="51" cy="60" r="21" fill="#D9826A"/><ellipse cx="51" cy="68" rx="12" ry="9" fill="#F7EBDD"/>
  <circle cx="43" cy="58" r="3.2" fill="#2F2E38"/><circle cx="59" cy="58" r="3.2" fill="#2F2E38"/>
  <circle cx="44.1" cy="56.8" r="1" fill="#FBF7EE"/><circle cx="60.1" cy="56.8" r="1" fill="#FBF7EE"/>
  <path d="M48.5 64 L53.5 64 L51 66.6 Z" fill="#2F2E38"/>
  <path d="M51 66.6 Q48.5 70 46 68.5 M51 66.6 Q53.5 70 56 68.5" fill="none" stroke="#2F2E38" stroke-width="1.3" stroke-linecap="round"/>
  <circle cx="36" cy="65" r="4" fill="#C46F58" opacity="0.45"/><circle cx="66" cy="65" r="4" fill="#C46F58" opacity="0.45"/>
  <path d="M34 78 Q51 86 68 78 L66 83 Q51 90 36 83 Z" fill="#E9C15F"/><path d="M60 83 L66 96 L58 93 Z" fill="#E9C15F"/>
  <path d="M40 81 V85 M46 83 V87.5 M52 84 V88 M58 83 V87.5" stroke="#C99E3A" stroke-width="1"/>
  <ellipse cx="51" cy="99" rx="7.5" ry="8.5" fill="#B3966C"/><path d="M43 95 Q51 86 59 95 Z" fill="#8A6E4B"/>
  <path d="M51 89 V86" stroke="#8A6E4B" stroke-width="1.6" stroke-linecap="round"/>
  <ellipse cx="42" cy="98" rx="5" ry="4" fill="#D9826A"/><ellipse cx="60" cy="98" rx="5" ry="4" fill="#D9826A"/>
  <g transform="translate(-2.5 -2.5)" fill="none" stroke="#2F2E38" stroke-width="1.3" opacity="0.85" stroke-linejoin="round" stroke-linecap="round">
    <path d="M70 108 C112 106 118 52 96 34 C88 27 80 26 74 28"/><path d="M31.3 52.8 A21 21 0 0 1 70.7 52.8"/>
    <path d="M31 46 L28 30 L38 40 M64 42 L74 28 L73 44"/><path d="M28 86 C28 100 34 108 40 110 M76 86 C76 100 70 108 64 110"/>
  </g></svg>`;
  }

  // 慢慢（烏龜）
  function turtle(o = {}) {
    const bubble = o.sleepy ? '<circle cx="134" cy="60" r="5" fill="#DDEEEA" stroke="#2F2E38" stroke-width="1" opacity=".9"/>' : '';
    const eyes = o.sleepy
      ? '<path d="M110 51 Q113 53 116 51 M124 51 Q127 53 130 51" fill="none" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round"/>'
      : '<circle cx="114" cy="50.5" r="2.2" fill="#2F2E38"/><circle cx="127" cy="50.5" r="1.9" fill="#2F2E38"/>';
    return `<svg viewBox="0 0 140 100" role="img" aria-label="烏龜慢慢">
  <path d="M14 76 L4 80 L14 82 Z" fill="#A9D8D3"/>
  <rect x="24" y="72" width="16" height="18" rx="7" fill="#A9D8D3"/><rect x="80" y="72" width="16" height="18" rx="7" fill="#A9D8D3"/>
  <path d="M28 86 h8 M84 86 h8" stroke="#7FB6B0" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M100 66 C100 52 104 40 116 40 C130 40 134 54 128 64 C124 72 112 74 104 72 Z" fill="#A9D8D3"/>
  <path d="M12 76 Q12 22 60 22 Q106 22 108 76 Z" fill="#7FAE8A"/>
  <path d="M44 34 L60 29 L76 34 L76 52 L60 58 L44 52 Z" fill="#A3C9A9" stroke="#5F8E6B" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M44 34 L30 42 L26 60 L44 52 M76 34 L90 42 L94 60 L76 52 M44 52 L40 70 M76 52 L80 70 M60 58 V74 M60 29 V22" fill="none" stroke="#5F8E6B" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M54 40 q6 -4 12 0" fill="none" stroke="#FBF7EE" stroke-opacity="0.7" stroke-width="1.6" stroke-linecap="round"/>
  <rect x="8" y="70" width="104" height="10" rx="5" fill="#C9AE86"/>
  <path d="M18 75 h4 M30 75 h4 M42 75 h4 M54 75 h4 M66 75 h4 M78 75 h4 M90 75 h4 M102 75 h4" stroke="#A88F68" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M100 62 Q114 70 128 62 L128 69 Q114 77 100 69 Z" fill="#E9C15F"/>
  <path d="M104 64 V71 M110 66 V73 M116 66 V73 M122 65 V72" stroke="#C99E3A" stroke-width="1"/>
  <path d="M104 70 L100 86 L108 84 Z" fill="#E9C15F"/>
  <circle cx="113" cy="50" r="6" fill="#FBF7EE" fill-opacity="0.5" stroke="#2F2E38" stroke-width="1.4"/>
  <circle cx="127" cy="50" r="5" fill="#FBF7EE" fill-opacity="0.5" stroke="#2F2E38" stroke-width="1.4"/>
  <path d="M119 50 h3" stroke="#2F2E38" stroke-width="1.4"/>
  ${eyes}
  <path d="M118 58 Q122 60.5 126 58" fill="none" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round"/>
  <circle cx="108" cy="57" r="3" fill="#D9826A" opacity="0.4"/>${bubble}
  <g transform="translate(-2.5 -2.5)" fill="none" stroke="#2F2E38" stroke-width="1.3" opacity="0.85" stroke-linejoin="round" stroke-linecap="round">
    <path d="M12 76 Q12 22 60 22 Q90 22 100 44"/><path d="M100 64 C100 52 104 40 116 40 Q121 40 124 42"/>
    <rect x="24" y="72" width="16" height="18" rx="7"/><rect x="80" y="72" width="16" height="18" rx="7"/>
  </g></svg>`;
  }

  // 鵝阿姨（失物招領鵝）：紅圍巾、拿著登記表
  function goose(o = {}) {
    const cloak = o.cloak ? '<path d="M4 40 C20 20 44 22 56 36 L60 96 C44 104 18 104 8 96 Z" fill="#7B8FB0" opacity=".85"/><path d="M14 48 l3 6 M24 44 l2 7 M36 50 l3 5 M20 70 l2 6 M40 76 l3 5" stroke="#E9C15F" stroke-width="1.6" stroke-linecap="round"/>' : '';
    return `<svg viewBox="0 0 120 120" role="img" aria-label="鵝阿姨">
  <ellipse cx="66" cy="112" rx="34" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M58 100 V110 M74 100 V110" stroke="#D9A23F" stroke-width="3" stroke-linecap="round"/>
  <path d="M52 111 H62 M68 111 H78" stroke="#D9A23F" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M92 80 L108 70 L100 90 Z" fill="#FBF7EE"/>
  <ellipse cx="68" cy="86" rx="32" ry="20" fill="#FBF7EE"/>
  <path d="M42 86 C38 66 38 50 41 38 L59 38 C56 52 58 66 63 78 Z" fill="#FBF7EE"/>
  <circle cx="50" cy="31" r="13" fill="#FBF7EE"/>
  <path d="M38 29 Q28 31 25 35.5 Q31 38 39 36.5 Z" fill="#E9C15F"/>
  <path d="M26.5 35 Q32 34.6 38 33.4" stroke="#C99E3A" stroke-width="1" fill="none"/>
  <circle cx="46" cy="28" r="2.4" fill="#2F2E38"/><circle cx="46.8" cy="27.2" r=".8" fill="#FBF7EE"/>
  <path d="M42 23.5 Q45 22 48.5 23" fill="none" stroke="#2F2E38" stroke-width="1.2" stroke-linecap="round"/>
  <circle cx="51" cy="36" r="3.2" fill="#D9826A" opacity=".35"/>
  <path d="M51 18.5 C49 13 55.5 11.5 56 16" stroke="#2F2E38" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M40 54 Q50 60 61 54 L62 61 Q50 67 40 61 Z" fill="#B8533D"/><path d="M54 61 L59 75 L50 72 Z" fill="#B8533D"/>
  <circle cx="45" cy="58.5" r="1.1" fill="#F0B9A3"/><circle cx="51" cy="60" r="1.1" fill="#F0B9A3"/><circle cx="57" cy="58.5" r="1.1" fill="#F0B9A3"/>
  <path d="M64 80 C74 72 92 74 98 86 C90 94 74 94 64 88 Z" fill="#EEE5D3"/>
  <path d="M72 84 Q82 82 90 86" stroke="#C9AE86" stroke-width="1.2" fill="none"/>
  <g transform="translate(22 66) rotate(-8)"><rect width="22" height="28" rx="2" fill="#C9AE86"/><rect x="3" y="4" width="16" height="21" fill="#FBF7EE"/><path d="M6 10 H16 M6 14 H16 M6 18 H13" stroke="#9A8A6E" stroke-width="1.1"/><rect x="7" y="-2" width="8" height="4" rx="1" fill="#8A6E4B"/></g>
  <g transform="translate(-2.5 -2.5)" fill="none" stroke="#2F2E38" stroke-width="1.3" opacity=".85" stroke-linecap="round"><path d="M100 90 C96 104 78 107 64 106 C50 105 42 98 42 88"/><path d="M59 38 C56 52 58 66 63 78"/><path d="M92 80 L108 70 L100 90"/></g>
  ${cloak}
  </svg>`;
  }

  // 阿卡（鵜鶘郵差，為什麼島）：郵差帽、郵包，嘴巴袋子可以塞滿信
  function pelican(o = {}) {
    const pouch = o.full
      ? '<path d="M39 36 Q22 41 9 41 Q9 62 28 61 Q42 58 42 44 Z" fill="#E9C15F"/><path d="M17 47 L28 44 L30 52 L19 55 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/><path d="M26 50 L36 47 L37 54 L27 56 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/>'
      : '<path d="M39 36 Q22 41 9 41 Q16 50 30 49 Q40 47 41 42 Z" fill="#E9C15F"/>';
    return `<svg viewBox="0 0 120 120" role="img" aria-label="鵜鶘阿卡">
  <ellipse cx="68" cy="112" rx="32" ry="4" fill="rgba(47,46,56,.10)"/>
  <path d="M62 98 V110 M76 98 V110" stroke="#D9A23F" stroke-width="3" stroke-linecap="round"/>
  <path d="M56 111 H66 M72 111 H82" stroke="#D9A23F" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M94 76 L111 66 L103 88 Z" fill="#DCE3E6"/>
  <ellipse cx="70" cy="84" rx="32" ry="20" fill="#F4F1EA"/>
  <path d="M66 78 C76 68 96 70 101 84 C93 94 77 94 66 88 Z" fill="#DCE3E6"/>
  <path d="M74 82 Q85 79 95 84" stroke="#A9B6BC" stroke-width="1.2" fill="none"/>
  <path d="M44 86 C40 68 40 52 43 40 L59 40 C56 54 58 68 64 80 Z" fill="#F4F1EA"/>
  <circle cx="51" cy="31" r="13" fill="#F4F1EA"/>
  ${pouch}
  <path d="M41 27 Q22 31 6 39 Q8 41 10 41 Q24 39 41 36 Z" fill="#E9A23F"/>
  <path d="M9 40 Q22 37 40 33" stroke="#C47F2A" stroke-width="1" fill="none"/>
  <circle cx="49" cy="28" r="2.4" fill="#2F2E38"/><circle cx="49.8" cy="27.2" r=".8" fill="#FBF7EE"/>
  <circle cx="54" cy="36" r="3" fill="#D9826A" opacity=".35"/>
  <path d="M40 22 C40 11 63 11 63 22 Z" fill="#3B4A6B"/><rect x="39" y="19.5" width="25" height="4.5" rx="1.5" fill="#B8533D"/>
  <path d="M41 23.5 Q34 24.5 31 28 L42 26 Z" fill="#2F2E38"/><circle cx="52" cy="15.5" r="1.8" fill="#E9C15F"/>
  <path d="M47 50 L86 95" stroke="#8A6E4B" stroke-width="3" stroke-linecap="round"/>
  <rect x="78" y="90" width="24" height="17" rx="3" fill="#C9AE86"/>
  <rect x="82" y="85" width="15" height="9" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1"/><path d="M82 85 L89.5 90 L97 85" fill="none" stroke="#2F2E38" stroke-width="1"/>
  <path d="M78 95 H102" stroke="#8A6E4B" stroke-width="1.4"/>
  <g transform="translate(-2.5 -2.5)" fill="none" stroke="#2F2E38" stroke-width="1.3" opacity=".85" stroke-linecap="round" stroke-linejoin="round"><path d="M103 88 C99 102 82 105 68 104 C54 103 44 96 44 86"/><path d="M59 40 C56 54 58 68 64 80"/><path d="M94 76 L111 66 L103 88"/><path d="M41 27 Q22 31 6 39"/><rect x="78" y="90" width="24" height="17" rx="3"/></g>
  </svg>`;
  }

  // 大餅舅舅（麵包師傅，小問的舅舅）：廚師帽、圍裙、小鬍子；tray = 端著一盤有點焦的麵包
  function baker(o = {}) {
    const mouth = o.mouth === 'o'
      ? '<ellipse cx="70" cy="93" rx="4.5" ry="5" fill="#2F2E38"/>'
      : '<path d="M63 92 Q70 98 77 92" fill="none" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/>';
    const tray = o.tray ? `<g transform="translate(26 140)">${[12, 34, 56, 78].map((x, i) => `<ellipse cx="${x}" cy="6" rx="10" ry="7" fill="${i === 2 ? '#6B4A2E' : '#C98F4E'}"/><path d="M${x - 5} 4 q5 -4 10 0" stroke="#8A5A2E" stroke-width="1.2" fill="none"/>`).join('')}
      <rect x="0" y="10" width="90" height="7" rx="2" fill="#8A6E4B"/><rect x="0" y="10" width="90" height="7" rx="2" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-2 -2)"/></g>` : '';
    return `<svg viewBox="0 0 140 190" role="img" aria-label="大餅舅舅">
  <ellipse cx="70" cy="186" rx="36" ry="4" fill="rgba(47,46,56,.12)"/>
  <rect x="52" y="150" width="15" height="32" rx="4" fill="#3B4A6B"/><rect x="73" y="150" width="15" height="32" rx="4" fill="#3B4A6B"/>
  <ellipse cx="57" cy="184" rx="11" ry="5" fill="#2F2E38"/><ellipse cx="83" cy="184" rx="11" ry="5" fill="#2F2E38"/>
  <path d="M30 160 C30 122 46 106 70 106 C94 106 110 122 110 160 Z" fill="#E9C15F"/>
  <path d="M36 120 C27 132 25 146 28 156 M104 120 C113 132 115 146 112 156" fill="none" stroke="#E9C15F" stroke-width="14" stroke-linecap="round"/>
  <circle cx="28" cy="158" r="7" fill="#F3D7BF"/><circle cx="112" cy="158" r="7" fill="#F3D7BF"/>
  <path d="M48 116 H92 V161 Q70 167 48 161 Z" fill="#FBF7EE"/><path d="M48 117 L41 108 M92 117 L99 108" stroke="#FBF7EE" stroke-width="4"/>
  <rect x="60" y="134" width="20" height="12" rx="2" fill="none" stroke="#C9AE86" stroke-width="1.6"/>
  <circle cx="56" cy="126" r="1.6" fill="#E3DACA"/><circle cx="84" cy="150" r="2" fill="#E3DACA"/><circle cx="78" cy="122" r="1.3" fill="#E3DACA"/>
  <rect x="63" y="96" width="14" height="12" rx="3" fill="#EBC7AA"/>
  <circle cx="44" cy="80" r="6" fill="#EBC7AA"/><circle cx="96" cy="80" r="6" fill="#EBC7AA"/>
  <circle cx="70" cy="78" r="27" fill="#F3D7BF"/>
  <path d="M44 76 C43 64 49 57 56 55 L54 71 Z M96 76 C97 64 91 57 84 55 L86 71 Z" fill="#3B3A48"/>
  <path d="M56 70 Q61 67 66 69 M74 69 Q79 67 84 70" stroke="#3B3A48" stroke-width="2" fill="none" stroke-linecap="round"/>
  <circle cx="61" cy="77" r="3" fill="#2F2E38"/><circle cx="79" cy="77" r="3" fill="#2F2E38"/>
  <circle cx="62" cy="76" r="1" fill="#FBF7EE"/><circle cx="80" cy="76" r="1" fill="#FBF7EE"/>
  <path d="M58 87 Q64 82 70 86 Q76 82 82 87 Q76 90 70 88 Q64 90 58 87 Z" fill="#3B3A48"/>
  ${mouth}
  <circle cx="54" cy="87" r="5" fill="#D9826A" opacity=".35"/><circle cx="86" cy="87" r="5" fill="#D9826A" opacity=".35"/>
  <rect x="47" y="46" width="46" height="12" rx="3" fill="#FBF7EE"/>
  <path d="M46 48 C34 40 38 20 54 24 C56 10 84 10 86 24 C102 20 106 40 94 48 Z" fill="#FBF7EE"/>
  <path d="M58 30 Q60 40 58 46 M82 30 Q80 40 82 46" fill="none" stroke="#E3DACA" stroke-width="1.6"/>
  <g transform="translate(-2.5 -2.5)" fill="none" stroke="#2F2E38" stroke-width="1.4" opacity=".85" stroke-linejoin="round"><path d="M46 48 C34 40 38 20 54 24 C56 10 84 10 86 24 C102 20 106 40 94 48"/><rect x="47" y="46" width="46" height="12" rx="3"/><path d="M30 160 C30 122 46 106 70 106 C94 106 110 122 110 160"/><path d="M45 88 A27 27 0 0 0 95 88"/></g>
  ${tray}
  </svg>`;
  }

  // 小螃蟹（為什麼島）：小小的、有點委屈
  function crab() {
    return `<svg viewBox="0 0 60 44" aria-hidden="true">
      <path d="M14 28 L5 33 M15 32 L8 38 M46 28 L55 33 M45 32 L52 38" stroke="#2F2E38" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M17 20 C8 11 2 16 7 21 C10 24 14 23 17 20 Z M43 20 C52 11 58 16 53 21 C50 24 46 23 43 20 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.3" stroke-linejoin="round"/>
      <ellipse cx="30" cy="29" rx="16" ry="10" fill="#D9826A"/>
      <path d="M25 19 V11 M35 19 V11" stroke="#2F2E38" stroke-width="1.5"/>
      <circle cx="25" cy="10" r="2.6" fill="#2F2E38"/><circle cx="35" cy="10" r="2.6" fill="#2F2E38"/>
      <path d="M26 32 Q30 29.5 34 32" stroke="#2F2E38" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <ellipse cx="30" cy="29" rx="16" ry="10" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-1.5 -1.5)"/>
    </svg>`;
  }

  // 紙條、信、公告：lines 一行一個字串（每行最多 11 個字左右）
  const xesc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function paper(lines, o = {}) {
    const env = o.kind === 'letter' || o.kind === 'old';
    const L = [].concat(lines), top = o.title ? 82 : env ? 84 : 58, h = top + (L.length - 1) * 32 + 30;
    const fill = o.kind === 'old' ? '#EFE2C2' : '#FBF7EE';
    const deco = o.kind === 'letter' || o.kind === 'old'
      ? `<rect x="168" y="22" width="30" height="34" fill="${o.kind === 'old' ? '#C9AE86' : '#7FAE8A'}" stroke="#FBF7EE" stroke-width="3" stroke-dasharray="1 3"/><text x="183" y="46" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="20" font-weight="700" fill="#FBF7EE">?</text>`
      : o.kind === 'notice' ? '<rect x="94" y="6" width="52" height="16" fill="rgba(233,193,95,.9)" transform="rotate(-3 120 14)"/>' : '';
    return `<svg viewBox="0 0 240 ${h + 20}" aria-hidden="true"><g transform="rotate(${o.rot ?? -3} 120 ${h / 2})">
      <rect x="22" y="14" width="196" height="${h}" rx="4" fill="${fill}"/>
      <rect x="22" y="14" width="196" height="${h}" rx="4" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-3 -3)"/>
      ${deco}
      ${o.title ? `<text x="120" y="52" text-anchor="middle" font-family="Huninn, sans-serif" font-size="22" fill="#B8533D">${xesc(o.title)}</text>` : ''}
      ${L.map((t, i) => `<text x="120" y="${top + i * 32}" text-anchor="middle" font-family="Iansui, sans-serif" font-size="${o.size || 19}" fill="#2F2E38">${xesc(t)}</text>`).join('')}
    </g></svg>`;
  }

  // 島嶼元件
  const SHAPES = {
    a: { land: 'M24 62 C18 46 32 34 50 36 C60 22 86 20 98 32 C116 32 126 46 118 60 C112 72 92 76 70 74 C48 76 30 74 24 62 Z', hill: 'M56 54 C58 44 72 40 82 45 C92 50 90 58 80 60 C70 62 56 61 56 54 Z', t1: 'translate(42 52)', t2: 'translate(104 54)', cloud: 'translate(66 16)' },
    b: { land: 'M18 60 C14 48 26 38 42 40 C48 28 70 24 82 31 C96 25 116 33 118 47 C126 58 114 72 94 72 C72 78 40 78 18 60 Z', hill: 'M60 50 C62 41 76 37 86 42 C94 47 92 55 82 56 C72 58 60 57 60 50 Z', t1: 'translate(36 54)', t2: 'translate(104 52)', cloud: 'translate(60 14)' },
    c: { land: 'M24 64 C18 52 32 42 46 44 C54 32 66 26 80 29 C98 25 120 36 118 53 C116 68 96 74 74 74 C50 76 30 74 24 64 Z', hill: 'M54 56 C56 47 70 42 80 47 C88 52 86 59 76 61 C66 63 54 62 54 56 Z', t1: 'translate(40 58)', t2: 'translate(102 56)', cloud: 'translate(64 18)' }
  };
  const TONES = {
    green: { land: '#7FAE8A', hill: '#6A9A76', tree: '#4F7F5C', sand: '#EEDFC0' },
    coral: { land: '#D9826A', hill: '#C46F58', tree: '#6A9A76', sand: '#EEDFC0' },
    yellow: { land: '#E9C15F', hill: '#D9AD48', tree: '#6A9A76', sand: '#EEDFC0' },
    locked: { land: '#E3DACA', hill: '#D6CCB8', tree: '#C3C9BD', sand: '#EDE6D8' }
  };
  function island(shape = 'a', tone = 'green', landmark = 'none') {
    const s = SHAPES[shape] || SHAPES.a, t = TONES[tone] || TONES.green, locked = tone === 'locked';
    const lm = locked ? '' : ({
      lighthouse: '<g transform="translate(64 8)"><path d="M-6 4 L-14 0 M22 4 L30 0 M8 -4 L8 -10" stroke="#B8533D" stroke-width="1.4" stroke-linecap="round"/><path d="M4 14 L12 14 L14 40 L2 40 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2" stroke-linejoin="round"/><path d="M3.2 24 L12.8 24 L13.3 30 L2.7 30 Z" fill="#D9826A"/><rect x="3" y="6" width="10" height="8" rx="1.5" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.2"/><path d="M1 6 L8 0 L15 6 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.2" stroke-linejoin="round"/></g>',
      magnifier: '<g transform="translate(62 18)"><path d="M14 14 L24 27" stroke="#8A6E4B" stroke-width="3.4" stroke-linecap="round"/><circle cx="8" cy="8" r="8" fill="#DDEEEA" stroke="#2F2E38" stroke-width="1.4"/><path d="M4 6 Q6 3 9 3" fill="none" stroke="#FBF7EE" stroke-width="1.6" stroke-linecap="round"/><text x="8" y="12" text-anchor="middle" font-size="10" font-family="serif" fill="#2F2E38">?</text></g>',
      house: '<g transform="translate(62 26)"><rect x="0" y="8" width="18" height="14" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.2"/><path d="M-3 9 L9 -1 L21 9 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.2" stroke-linejoin="round"/><path d="M9 18.5 C5 15.5 4.8 12.6 6.8 11.8 C8 11.3 8.8 12 9 12.8 C9.2 12 10 11.3 11.2 11.8 C13.2 12.6 13 15.5 9 18.5 Z" fill="#B8533D"/></g>',
      mailbox: '<g transform="translate(64 20)"><path d="M6 12 V30" stroke="#8A6E4B" stroke-width="2.4"/><rect x="0" y="0" width="14" height="14" rx="6" fill="#D9826A" stroke="#2F2E38" stroke-width="1.2"/><path d="M3 6 H11" stroke="#2F2E38" stroke-width="1.2"/></g>'
    }[landmark] || '');
    const cloud = locked ? `<g transform="${s.cloud}"><path d="M0 20 C-2 12 6 8 12 10 C14 2 26 0 32 6 C40 2 50 8 48 16 C56 18 56 26 48 28 L4 28 C-4 28 -4 20 0 20 Z" fill="#FBF7EE" fill-opacity="0.94"/><path d="M0 20 C-2 12 6 8 12 10 C14 2 26 0 32 6 C40 2 50 8 48 16 C56 18 56 26 48 28 L4 28 C-4 28 -4 20 0 20 Z" fill="none" stroke="#2F2E38" stroke-opacity="0.45" stroke-width="1" transform="translate(-2 -2)"/></g>` : '';
    return `<svg viewBox="0 0 140 100" aria-hidden="true">
    <ellipse cx="72" cy="82" rx="52" ry="7" fill="rgba(47,46,56,0.10)"/>
    <path d="M8 80 q6 -3 12 0 M120 82 q6 -3 12 0 M30 90 q5 -3 10 0 M98 91 q5 -3 10 0" fill="none" stroke="#2F2E38" stroke-opacity="0.35" stroke-width="1.1" stroke-linecap="round"/>
    <path d="${s.land}" fill="${t.sand}" stroke="${t.sand}" stroke-width="10" stroke-linejoin="round"/>
    <path d="${s.land}" fill="${t.land}"/><path d="${s.hill}" fill="${t.hill}"/>
    <path d="${s.hill}" fill="none" stroke="#2F2E38" stroke-opacity="0.35" stroke-width="0.9" transform="translate(0 6) scale(1 0.92)"/>
    <g transform="${s.t1}"><path d="M0 0 V8" stroke="#8A6E4B" stroke-width="1.6"/><circle cx="0" cy="-3" r="6" fill="${t.tree}"/><circle cx="-1.5" cy="-4.5" r="6" fill="none" stroke="#2F2E38" stroke-width="0.9" stroke-opacity="0.6"/></g>
    <g transform="${s.t2}"><path d="M0 0 V7" stroke="#8A6E4B" stroke-width="1.6"/><circle cx="0" cy="-2" r="4.6" fill="${t.tree}"/><circle cx="-1.2" cy="-3.2" r="4.6" fill="none" stroke="#2F2E38" stroke-width="0.9" stroke-opacity="0.6"/></g>
    <path d="${s.land}" fill="none" stroke="#2F2E38" stroke-width="1.3" stroke-opacity="${locked ? .45 : .9}" stroke-dasharray="${locked ? '3 3' : 'none'}" transform="translate(-2.5 -2.5)"/>
    ${lm}${cloud}</svg>`;
  }

  // 點心：綁紅緞帶的紙包
  function snackInner() {
    return `<ellipse cx="34" cy="31" rx="34" ry="4" fill="rgba(47,46,56,.12)"/>
      <path d="M4 6 L64 6 L60 30 L8 30 Z" fill="#FBF7EE"/>
      <path d="M4 6 L64 6 L60 30 L8 30 Z" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-2 -2)"/>
      <rect x="27" y="6" width="13" height="24" fill="#D9826A"/>
      <path d="M14 0 Q34 12 54 0" fill="none" stroke="#B8533D" stroke-width="2" stroke-linecap="round"/>
      <path d="M33 5 l-6 -6 M35 5 l6 -6" stroke="#B8533D" stroke-width="2" stroke-linecap="round"/>`;
  }
  function snack() { return `<svg viewBox="-2 -4 72 40" aria-hidden="true">${snackInner()}</svg>`; }

  // 小卡片「給今天的我：辛苦了。」
  function note() {
    return `<svg viewBox="0 0 220 140" aria-hidden="true">
      <g transform="rotate(-4 110 70)">
        <rect x="20" y="18" width="180" height="104" rx="4" fill="#FBF7EE"/>
        <rect x="20" y="18" width="180" height="104" rx="4" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-3 -3)"/>
        <path d="M34 92 H186" stroke="#E3DACA" stroke-width="1.2"/>
        <text x="110" y="62" text-anchor="middle" font-family="Iansui, sans-serif" font-size="19" fill="#2F2E38">給今天的我：</text>
        <text x="110" y="88" text-anchor="middle" font-family="Iansui, sans-serif" font-size="22" fill="#B8533D">辛苦了。</text>
        <path d="M150 104 C146 100 146 96 149 95 C151 94 152 95 152.5 96.5 C153 95 154 94 156 95 C159 96 158 100 152.5 104" fill="#D9826A" opacity=".8"/>
      </g></svg>`;
  }

  // 徽章：心窗
  function heartWindow(o = {}) {
    const glow = o.dim ? '#E3DACA' : '#F3D99A';
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：心窗">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#B8533D" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="26" y="24" width="48" height="52" rx="6" fill="${glow}"/>
      <path d="M50 66 C36 56 34 46 40 42 C44 39 48 41 50 45 C52 41 56 39 60 42 C66 46 64 56 50 66 Z" fill="#D9826A"/>
      <path d="M50 24 V76 M26 50 H74" stroke="#8A6E4B" stroke-width="2"/>
      <rect x="26" y="24" width="48" height="52" rx="6" fill="none" stroke="#2F2E38" stroke-width="1.6" transform="translate(-2.5 -2.5)"/>
    </svg>`;
  }

  // 徽章：好奇心郵票（為什麼島）
  function curiousStamp() {
    return `<svg viewBox="0 0 100 100" role="img" aria-label="徽章：好奇心郵票">
      <circle cx="50" cy="50" r="46" fill="#FBF7EE"/>
      <circle cx="50" cy="50" r="46" fill="none" stroke="#4F7F5C" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="24" y="20" width="52" height="60" fill="#FBF7EE" stroke="#C9AE86" stroke-width="6" stroke-dasharray=".1 6.4" stroke-linecap="round"/>
      <rect x="30" y="26" width="40" height="48" fill="#7FAE8A"/>
      <path d="M30 62 C40 54 52 66 70 56 V74 H30 Z" fill="#A9D8D3"/>
      <text x="50" y="58" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="32" font-weight="700" fill="#FBF7EE">?</text>
      <circle cx="62" cy="34" r="4" fill="#F3D99A"/>
      <rect x="30" y="26" width="40" height="48" fill="none" stroke="#2F2E38" stroke-width="1.6" transform="translate(-2.5 -2.5)"/>
    </svg>`;
  }

  // 燈塔（結尾點亮用）
  // 燈塔的光：從燈往外慢慢變淡（左右兩道），邊緣也柔一點
  let beamN = 0;
  function beams(cx, cy, len, half, cls = 'rays') {
    const id = 'bm' + (++beamN);
    const g = (k, x2) => `<linearGradient id="${id}${k}" gradientUnits="userSpaceOnUse" x1="${cx}" y1="${cy}" x2="${x2}" y2="${cy}"><stop offset="0" stop-color="#F3D58A" stop-opacity="1"/><stop offset=".6" stop-color="#F3D58A" stop-opacity=".6"/><stop offset="1" stop-color="#F6DE9C" stop-opacity="0"/></linearGradient>`;
    const ray = (k, dir) => { const x = cx + dir * len; return `<path d="M${cx} ${cy - 3} L${x} ${cy - half} Q${x + dir * 6} ${cy} ${x} ${cy + half} L${cx} ${cy + 3} Z" fill="url(#${id}${k})"/>`; };
    return `<g class="${cls}"><defs>${g('l', cx - len)}${g('r', cx + len)}</defs>${ray('l', -1)}${ray('r', 1)}</g>`;
  }
  function lighthouse() {
    return `<svg viewBox="0 0 240 240" aria-hidden="true">
      ${beams(120, 54, 112, 38)}
      <path d="M30 214 C60 196 180 196 210 214 Z" fill="#7FAE8A"/>
      <path d="M100 84 L140 84 L150 206 L90 206 Z" fill="#FBF7EE"/>
      <path d="M96 128 L144 128 L146 152 L94 152 Z" fill="#D9826A"/>
      <path d="M93 176 L147 176 L148 196 L92 196 Z" fill="#D9826A"/>
      <rect x="100" y="44" width="40" height="40" rx="4" fill="#E9C15F"/>
      <path d="M92 46 L120 20 L148 46 Z" fill="#D9826A"/>
      <path d="M100 84 L140 84 L150 206 L90 206 Z M92 46 L120 20 L148 46 Z" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" transform="translate(-3 -3)"/>
      <rect x="113" y="186" width="14" height="20" rx="7" fill="#8A6E4B"/>
    </svg>`;
  }

  // 海鳥（飛過）
  const gull = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 q8 -9 16 0 q8 -9 16 0" fill="none" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/>`;

  // 有愛心窗的小屋
  const heartHouse = (x, y, s = 1, lit = true) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="26" width="60" height="44" fill="#FBF7EE"/>
    <path d="M-8 28 L30 0 L68 28 Z" fill="#D9826A"/>
    <rect x="18" y="36" width="24" height="22" rx="3" fill="${lit ? '#F3D99A' : '#E3DACA'}"/>
    <path d="M30 54 C24 49 23 44 26 42 C28 41 29.5 42 30 43.5 C30.5 42 32 41 34 42 C37 44 36 49 30 54 Z" fill="#B8533D"/>
    <path d="M0 26 H60 V70 H0 Z M-8 28 L30 0 L68 28" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-2.5 -2.5)" stroke-linejoin="round"/>
  </g>`;

  // 長椅
  const bench = (x, y) => `<g transform="translate(${x} ${y})">
    <rect x="0" y="0" width="190" height="14" rx="3" fill="#C9AE86"/><rect x="0" y="22" width="190" height="14" rx="3" fill="#C9AE86"/>
    <rect x="14" y="36" width="10" height="34" fill="#8A6E4B"/><rect x="166" y="36" width="10" height="34" fill="#8A6E4B"/>
    <g transform="translate(-2.5 -2.5)" fill="none" stroke="#2F2E38" stroke-width="1.2" opacity="0.85"><rect x="0" y="0" width="190" height="14" rx="3"/><rect x="0" y="22" width="190" height="14" rx="3"/></g>
  </g>`;

  // 失物招領亭
  const booth = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="24" width="80" height="56" fill="#FBF7EE"/>
    <path d="M-8 26 L40 0 L88 26 Z" fill="#7FAE8A"/>
    <rect x="12" y="38" width="56" height="26" fill="#E6D3B0"/>
    <path d="M12 50 H68" stroke="#8A6E4B" stroke-width="1.5"/>
    <rect x="16" y="41" width="10" height="8" fill="#D9826A"/><rect x="40" y="42" width="8" height="7" fill="#A9D8D3"/><rect x="50" y="53" width="12" height="9" fill="#E9C15F"/>
    <rect x="14" y="8" width="52" height="14" rx="2" fill="#B8533D"/>
    <text x="40" y="19" text-anchor="middle" font-family="Huninn, sans-serif" font-size="10" fill="#FBF7EE">失物招領</text>
    <path d="M0 24 H80 V80 H0 Z" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-2.5 -2.5)"/>
  </g>`;

  // 為什麼島：答案郵局、郵筒、麵包店
  const postOffice = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="26" width="110" height="62" fill="#EED9B4"/>
    <path d="M-8 28 L55 0 L118 28 Z" fill="#B8533D"/>
    <rect x="25" y="32" width="60" height="17" rx="2" fill="#3B4A6B"/>
    <text x="55" y="44.5" text-anchor="middle" font-family="Huninn, sans-serif" font-size="11" fill="#FBF7EE">答案郵局</text>
    <rect x="44" y="56" width="22" height="32" rx="2" fill="#8A6E4B"/><circle cx="61" cy="73" r="1.6" fill="#E9C15F"/>
    <rect x="10" y="56" width="22" height="18" fill="#A9D8D3"/><rect x="78" y="56" width="22" height="18" fill="#A9D8D3"/>
    <path d="M21 56 V74 M89 56 V74" stroke="#2F2E38" stroke-width="1" opacity=".6"/>
    <path d="M0 26 H110 V88 H0 Z M-8 28 L55 0 L118 28" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-2.5 -2.5)" stroke-linejoin="round"/>
  </g>`;
  const mailbox = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="8" y="34" width="8" height="30" fill="#8A6E4B"/>
    <path d="M0 34 V12 a12 12 0 0 1 24 0 V34 Z" fill="#D9826A"/>
    <rect x="5" y="14" width="14" height="3.5" rx="1.5" fill="#2F2E38"/>
    <path d="M4 24 H20" stroke="#B8533D" stroke-width="1.4"/>
    <path d="M0 34 V12 a12 12 0 0 1 24 0 V34 Z" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-2 -2)"/>
  </g>`;
  const bakeryHouse = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="44" y="-4" width="10" height="20" fill="#B3966C"/>
    <rect x="0" y="26" width="60" height="44" fill="#FBF7EE"/>
    <path d="M-8 28 L30 0 L68 28 Z" fill="#E9C15F"/>
    <rect x="16" y="36" width="28" height="20" rx="10" fill="#F3D99A"/>
    <ellipse cx="30" cy="50" rx="9" ry="5" fill="#C98F4E"/><path d="M25 48 q5 -3 10 0" stroke="#8A5A2E" stroke-width="1.2" fill="none"/>
    <path d="M0 26 H60 V70 H0 Z M-8 28 L30 0 L68 28" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-2.5 -2.5)" stroke-linejoin="round"/>
  </g>`;
  // 信堆
  const letters = (x, y, n = 6) => `<g transform="translate(${x} ${y})">${Array.from({ length: n }, (_, i) => {
    const lx = (i % 3) * 26 - (i > 2 ? -12 : 0), ly = -Math.floor(i / 3) * 14 - (i % 2) * 3, r = [-8, 5, -3, 9, -6, 4][i % 6];
    return `<g transform="translate(${lx} ${ly}) rotate(${r})"><rect width="34" height="22" fill="${['#FBF7EE', '#F3E3C8', '#FBF7EE', '#EFE2C2'][i % 4]}" stroke="#2F2E38" stroke-width="1.1"/><path d="M0 1 L17 12 L34 1" fill="none" stroke="#2F2E38" stroke-width="1"/></g>`;
  }).join('')}</g>`;

  // 場景背景：sky = 天色（0 傍晚 → 3 夜晚）
  const SKY = [['#F4E3C8', '#E9F1EC'], ['#EFCFAE', '#F4E3C8'], ['#D9A98B', '#EFD3B2'], ['#3E4A6B', '#6C6F8E']];
  function bg(kind, sky = 0) {
    const [a, b] = SKY[sky];
    const id = 'sk' + kind + sky;
    const night = sky === 3;
    const ground = night ? '#8C8273' : '#E6D3B0';
    let parts = '';
    const sun = night
      ? '<circle cx="610" cy="58" r="20" fill="#F7F1E5"/><circle cx="618" cy="52" r="18" fill="#3E4A6B"/>' + [[90, 40], [200, 80], [330, 34], [470, 70], [540, 30], [680, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#F7F1E5"/>`).join('')
      : `<circle cx="618" cy="${62 + sky * 30}" r="26" fill="#F3D99A"/><circle cx="615.5" cy="${59.5 + sky * 30}" r="26" fill="none" stroke="#2F2E38" stroke-width="1.2" opacity="0.6"/>`;
    const clouds = night ? '' : '<path d="M70 70 q14 -14 28 0 q12 -10 24 2 q10 2 8 12 H66 q-8 -8 4 -14 Z" fill="#FBF7EE" opacity=".9"/><path d="M420 52 q12 -12 24 0 q10 -8 20 2 q8 2 6 10 H416 q-6 -6 4 -12 Z" fill="#FBF7EE" opacity=".9"/>';
    const sea = `<path d="M0 196 H724 V232 H0 Z" fill="${night ? '#55657F' : '#A9D8D3'}"/><path d="M40 212 q10 -5 20 0 M180 220 q10 -5 20 0 M520 214 q10 -5 20 0 M640 222 q10 -5 20 0" stroke="#2F2E38" stroke-opacity=".3" stroke-width="1.2" fill="none"/>`;
    const groundP = `<path d="M0 232 H724 V320 H0 Z" fill="${ground}"/><path d="M0 232 H724" stroke="#2F2E38" stroke-width="1.2" opacity="0.5"/><path d="M40 262 h24 M120 286 h18 M300 274 h26 M560 292 h20 M660 258 h22" stroke="#B3966C" stroke-width="2" stroke-linecap="round" opacity=".8"/>`;
    if (kind === 'land') parts = sea + groundP + heartHouse(520, 150, 1.05) + bench(140, 168) + '<path d="M0 300 C200 270 420 300 724 262" fill="none" stroke="#C9AE86" stroke-width="18" opacity=".55"/>';
    else if (kind === 'bench') parts = sea + groundP + bench(260, 168);
    else if (kind === 'road') parts = sea + groundP + '<path d="M-10 300 C180 260 400 300 734 250" fill="none" stroke="#C9AE86" stroke-width="22" opacity=".55"/>' + bench(470, 168);
    else if (kind === 'far') parts = `<path d="M0 196 H724 V232 H0 Z" fill="#A9D8D3"/><path d="M500 200 C540 150 660 150 724 190 V232 H480 Z" fill="#7FAE8A"/>` + booth(590, 112, .7) + groundP + '<path d="M0 300 C160 270 360 260 520 230" fill="none" stroke="#C9AE86" stroke-width="22" opacity=".55" stroke-dasharray="40 14"/>';
    else if (kind === 'booth') parts = sea + groundP + booth(370, 100, 1.6);
    else if (kind === 'night') parts = groundP + heartHouse(470, 140, 1.15, true) + '<rect x="0" y="0" width="724" height="320" fill="#1E2340" opacity=".12"/>';
    else if (kind === 'stairs') parts = sea + groundP + `<g transform="translate(420 40)"><path d="M40 40 L100 40 L112 192 L28 192 Z" fill="#FBF7EE"/><path d="M36 96 L104 96 L106 120 L34 120 Z" fill="#D9826A"/><rect x="44" y="6" width="52" height="34" rx="4" fill="#E9C15F"/><path d="M36 8 L70 -24 L104 8 Z" fill="#D9826A"/><path d="M40 40 L100 40 L112 192 L28 192 Z" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-2.5 -2.5)"/></g>` + Array.from({ length: 7 }, (_, i) => `<rect x="${300 + i * 18}" y="${222 - i * 12}" width="26" height="8" fill="#C9AE86" stroke="#2F2E38" stroke-width=".8"/>`).join('') + '<g transform="translate(384 128)"><circle cx="10" cy="8" r="9" fill="#5A5966"/><path d="M0 18 C0 40 20 40 20 18 Z" fill="#7B8FB0"/><path d="M4 38 l-4 14 M16 38 l6 12" stroke="#5A5966" stroke-width="4" stroke-linecap="round"/></g>';
    else if (kind === 'island') parts = `<path d="M0 150 H724 V320 H0 Z" fill="#A9D8D3"/>` + `<path d="M60 230 C80 160 300 140 420 160 C560 150 680 190 660 250 C600 300 140 300 60 230 Z" fill="#E9C15F"/><path d="M60 230 C80 160 300 140 420 160 C560 150 680 190 660 250 C600 300 140 300 60 230 Z" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-3 -3)"/>` + heartHouse(160, 150, .8, false) + heartHouse(470, 140, .8, false) + booth(310, 150, .9);
    else if (kind === 'post') parts = sea + groundP + postOffice(414, 66, 1.9) + mailbox(292, 120, 1.9) + '<path d="M0 300 C200 270 420 300 724 262" fill="none" stroke="#C9AE86" stroke-width="18" opacity=".55"/>';
    else if (kind === 'dinner' || kind === 'dead' || kind === 'bakery') {
      // 室內：牆蓋住天空，只從窗戶看得到外面
      const wall = { dinner: '#F1E1C4', dead: '#D8C3A0', bakery: '#F3E3C8' }[kind];
      const win = (wx, wy, ww, wh) => `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#${id})"/>${night ? `<circle cx="${wx + ww * .7}" cy="${wy + 26}" r="12" fill="#F7F1E5"/>` : ''}<path d="M${wx + ww / 2} ${wy} V${wy + wh} M${wx} ${wy + wh / 2} H${wx + ww}" stroke="#8A6E4B" stroke-width="5"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="none" stroke="#8A6E4B" stroke-width="8"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-4 -4)"/>`;
      const floor = '<path d="M0 238 H724 V320 H0 Z" fill="#C9AE86"/><path d="M0 238 H724" stroke="#2F2E38" stroke-width="1.2" opacity=".5"/><path d="M0 270 H724 M0 300 H724" stroke="#B3966C" stroke-width="1.4"/>';
      parts = `<rect width="724" height="320" fill="${wall}"/><path d="M0 0 H724" stroke="${wall}"/>` + floor;
      if (kind === 'dinner') parts += win(130, 34, 150, 112)
        + '<g transform="translate(400 0)"><path d="M0 0 V40" stroke="#2F2E38" stroke-width="1.4"/><path d="M-22 58 Q0 30 22 58 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.3"/><ellipse cx="0" cy="62" rx="40" ry="10" fill="#F3D99A" opacity=".5"/></g>'
        + '<rect x="220" y="194" width="320" height="14" rx="3" fill="#B3966C"/><rect x="232" y="208" width="12" height="62" fill="#8A6E4B"/><rect x="516" y="208" width="12" height="62" fill="#8A6E4B"/><rect x="220" y="194" width="320" height="14" rx="3" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-2.5 -2.5)"/>'
        + '<g transform="translate(296 160)"><path d="M-2 18 Q-8 4 -2 -6 M10 16 Q4 2 10 -10 M22 18 Q16 4 22 -6" fill="none" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round" opacity=".9"/><path d="M-16 22 H38 Q36 36 11 36 Q-14 36 -16 22 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.3"/><ellipse cx="11" cy="22" rx="27" ry="4" fill="#E9C15F"/></g>'
        + '<g transform="translate(430 166)"><path d="M0 12 H60 L54 30 H6 Z" fill="#C9AE86" stroke="#2F2E38" stroke-width="1.3"/><ellipse cx="18" cy="10" rx="13" ry="8" fill="#C98F4E"/><ellipse cx="40" cy="9" rx="13" ry="8" fill="#D9A23F"/><path d="M12 8 q6 -4 12 0 M34 7 q6 -4 12 0" stroke="#8A5A2E" stroke-width="1.2" fill="none"/></g>';
      if (kind === 'dead') parts += win(560, 40, 80, 70)
        + '<rect x="100" y="96" width="170" height="10" fill="#8A6E4B"/><rect x="460" y="130" width="160" height="10" fill="#8A6E4B"/><rect x="100" y="166" width="170" height="10" fill="#8A6E4B"/>'
        + letters(110, 76, 6) + letters(196, 76, 3) + letters(474, 110, 6) + letters(110, 146, 5) + letters(320, 228, 6) + letters(350, 214, 3) + letters(560, 240, 4) + letters(240, 246, 3)
        + '<path d="M0 0 H724 V320 H0 Z" fill="#2F2E38" opacity=".06"/>';
      if (kind === 'bakery') parts += win(110, 40, 120, 92)
        + '<g transform="translate(440 52)"><path d="M0 186 V60 Q0 0 70 0 Q140 0 140 60 V186 Z" fill="#B8533D"/><path d="M0 40 H140 M0 90 H140 M0 140 H140 M35 0 V40 M105 0 V40 M70 40 V90 M35 90 V140 M105 90 V140" stroke="#8E3E2D" stroke-width="2"/><path d="M30 186 V120 Q30 92 70 92 Q110 92 110 120 V186 Z" fill="#2F2E38"/><path d="M40 186 V126 Q40 104 70 104 Q100 104 100 126 V186 Z" fill="#E9A23F" opacity=".85"/><path d="M0 186 V60 Q0 0 70 0 Q140 0 140 60 V186" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-3 -3)"/></g>'
        + '<rect x="70" y="180" width="300" height="60" fill="#C9AE86"/><rect x="70" y="174" width="300" height="10" fill="#8A6E4B"/><rect x="70" y="174" width="300" height="66" fill="none" stroke="#2F2E38" stroke-width="1.2" transform="translate(-2.5 -2.5)"/>'
        + [100, 150, 200, 250, 300].map((bx, i) => `<ellipse cx="${bx + 20}" cy="166" rx="18" ry="11" fill="${['#C98F4E', '#D9A23F', '#C98F4E', '#B3762E', '#D9A23F'][i]}"/><path d="M${bx + 12} 162 q8 -5 16 0" stroke="#8A5A2E" stroke-width="1.4" fill="none"/>`).join('');
    }
    else parts = sea + groundP;
    return `<svg class="bg" viewBox="62 0 600 320" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
      <rect width="724" height="320" fill="url(#${id})"/>${sun}${clouds}${parts}</svg>`;
  }

  // 選擇卡上的小圖示
  const icons = {
    return: '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><path d="M16 30 H36 Q42 30 42 24 Q42 18 36 18 H30" fill="none" stroke="#2F2E38" stroke-width="2.4" stroke-linecap="round"/><path d="M22 24 L16 30 L22 36" fill="none" stroke="#2F2E38" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    post: '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F6DDD3"/><rect x="16" y="14" width="24" height="30" rx="2" fill="#FBF7EE" stroke="#2F2E38" stroke-width="2"/><path d="M21 23 H35 M21 29 H35 M21 35 H30" stroke="#9A8A6E" stroke-width="2" stroke-linecap="round"/><rect x="22" y="10" width="12" height="6" fill="#E9C15F" transform="rotate(-6 28 13)"/></svg>',
    nopost: '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><rect x="25" y="32" width="6" height="14" fill="#8A6E4B"/><path d="M18 34 V20 a10 10 0 0 1 20 0 V34 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="2" stroke-linejoin="round"/><path d="M28 29 C22 25 22 21 24.5 20 C26 19.5 27.5 20.5 28 21.5 C28.5 20.5 30 19.5 31.5 20 C34 21 34 25 28 29 Z" fill="#FBF7EE"/></svg>',
    table: '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#F3E3B0"/><circle cx="28" cy="28" r="14" fill="#FBF7EE" stroke="#2F2E38" stroke-width="2"/><path d="M28 19 V28 L34 32" fill="none" stroke="#B8533D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 14.5 V16.5 M41.5 28 H39.5 M28 41.5 V39.5 M14.5 28 H16.5" stroke="#2F2E38" stroke-width="1.6"/></svg>',
    keep: '<svg class="ic" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="#DDEEEA"/><path d="M17 20 H39 L37 40 Q28 44 19 40 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 20 Q22 13 28 13 Q34 13 34 20" fill="none" stroke="#2F2E38" stroke-width="2.2" stroke-linecap="round"/></svg>',
    envelope: '<svg viewBox="0 0 56 40" width="56" aria-hidden="true"><rect x="2" y="4" width="52" height="34" rx="3" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6"/><path d="M2 6 L28 24 L54 6" fill="none" stroke="#2F2E38" stroke-width="1.6"/><circle cx="44" cy="30" r="5" fill="#B8533D"/></svg>',
    speaker: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 22 22"><path d="M3 8 H7 L12 4 V18 L7 14 H3 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.4" stroke-linejoin="round"/><path d="M15 8 Q17 11 15 14 M17.5 5.5 Q21 11 17.5 16.5" fill="none" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round"/></svg>',
    mute: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 22 22"><path d="M3 8 H7 L12 4 V18 L7 14 H3 Z" fill="#E3DACA" stroke="#2F2E38" stroke-width="1.4" stroke-linejoin="round"/><path d="M15 8 L20 14 M20 8 L15 14" stroke="#2F2E38" stroke-width="1.4" stroke-linecap="round"/></svg>'
  };

  // 轉盤
  function dial(n, colors) {
    const seg = 360 / n;
    const pt = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; };
    let s = '';
    for (let i = 0; i < n; i++) {
      const [x1, y1] = pt(i * seg - seg / 2, 50), [x2, y2] = pt(i * seg + seg / 2, 50);
      s += `<path d="M50 50 L${x1} ${y1} A50 50 0 0 1 ${x2} ${y2} Z" fill="${colors[i % colors.length]}" stroke="#2F2E38" stroke-width=".8"/>`;
      const [tx, ty] = pt(i * seg, 32);
      s += `<circle cx="${tx}" cy="${ty}" r="4" fill="#FBF7EE"/>`;
    }
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${s}<circle cx="50" cy="50" r="7" fill="#2F2E38"/></svg>`;
  }

  // 想法貼紙：獎勵的是「怎麼想」，不是「選對」
  const ST = 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const STICKERS = {
    reason: { c: '#E9C15F', n: '有理由', why: '選了，也說出為什麼。', i: `<path d="M28 32 h44 a8 8 0 0 1 8 8 v18 a8 8 0 0 1 -8 8 h-24 l-13 11 v-11 h-7 a8 8 0 0 1 -8 -8 v-18 a8 8 0 0 1 8 -8z" fill="#FBF7EE" ${ST}/><text x="50" y="56" text-anchor="middle" font-family="Huninn,sans-serif" font-size="16" fill="#B8533D">因為</text>` },
    hold: { c: '#7FAE8A', n: '守得住', why: '被追問了，還能說出理由，守住想法。', i: `<path d="M26 72 Q50 56 74 72 Z" fill="#FBF7EE" ${ST}/><path d="M50 64 V26" ${ST} fill="none"/><path d="M50 27 L72 35 L50 43 Z" fill="#B8533D" ${ST}/>` },
    change: { c: '#A9D8D3', n: '會轉彎', why: '聽到新的問題，願意改想法，也說得出為什麼改。', i: `<path d="M32 70 C28 40 60 30 66 52" fill="none" stroke="#2F2E38" stroke-width="6" stroke-linecap="round"/><path d="M56 50 L67 61 L76 46" fill="none" stroke="#2F2E38" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` },
    stamp: { c: '#D9826A', n: '想規則', why: '自己訂一條規則，再拿例子考考它。', i: `<rect x="40" y="24" width="20" height="22" rx="7" fill="#8A6E4B" ${ST}/><rect x="30" y="46" width="40" height="11" rx="3" fill="#C9AE86" ${ST}/><rect x="27" y="62" width="46" height="13" rx="2" fill="#FBF7EE" stroke="#B8533D" stroke-width="2.6" stroke-dasharray="5 3"/>` },
    sort: { c: '#C9AE86', n: '分得清', why: '分得出哪些是查得到的事、哪些是自己喜歡的、哪些要講理由。', i: `<rect x="29" y="22" width="42" height="56" rx="4" fill="#FBF7EE" ${ST}/><path d="M29 41 H71 M29 59 H71" ${ST}/><circle cx="50" cy="32" r="2.6" fill="#2F2E38"/><circle cx="50" cy="50" r="2.6" fill="#2F2E38"/><circle cx="50" cy="68" r="2.6" fill="#2F2E38"/>` },
    spin: { c: '#E9C15F', n: '換情況', why: '情況變了，想想自己的答案會不會跟著變。', i: `<circle cx="50" cy="50" r="24" fill="#FBF7EE" ${ST}/><path d="M50 26 V74 M26 50 H74 M33 33 L67 67 M67 33 L33 67" stroke="#D9826A" stroke-width="2.4"/><circle cx="50" cy="50" r="5" fill="#2F2E38"/><path d="M50 18 L45 27 H55 Z" fill="#B8533D"/>` },
    shoes: { c: '#F0B9A3', n: '換位子', why: '站到別人的位子上，想想他的心情。', i: `<path d="M30 66 C26 50 30 34 38 34 C46 34 48 48 46 62 C45 70 32 72 30 66 Z" fill="#FBF7EE" ${ST}/><path d="M54 58 C52 42 56 26 64 26 C72 26 74 40 72 54 C71 62 56 64 54 58 Z" fill="#3B4A6B" ${ST}/>` },
    listen: { c: '#A9D8D3', n: '聽得懂', why: '先聽懂別人在說什麼，再說自己同不同意。', i: `<path d="M42 74 C30 70 31 58 35 50 C39 42 36 30 50 25 C65 21 74 36 68 49 C64 57 57 57 57 66 C57 74 49 77 42 74 Z" fill="#F3D7BF" ${ST}/><path d="M48 42 C55 38 61 45 56 52" fill="none" ${ST}/>` },
    steel: { c: '#7FAE8A', n: '找道理', why: '先找出別人話裡的道理，再好好回應。', i: `<circle cx="45" cy="45" r="16" fill="#DDEEEA" ${ST}/><path d="M56 57 L72 74" stroke="#8A6E4B" stroke-width="7" stroke-linecap="round"/><path d="M45 36 L47.5 42 L54 42.5 L49 46.5 L50.5 53 L45 49.5 L39.5 53 L41 46.5 L36 42.5 L42.5 42 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.4" stroke-linejoin="round"/>` },
    question: { c: '#D9826A', n: '好問題', why: '留下一個自己真的想知道的問題。', i: `<circle cx="50" cy="50" r="25" fill="#FBF7EE" ${ST}/><text x="50" y="62" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="36" font-weight="700" fill="#B8533D">?</text>` },
    // 為什麼島
    factory: { c: '#F0B9A3', n: '會加工', why: '把普通的問題，加工成讓人想更多的問題。', i: `<circle cx="50" cy="50" r="22" fill="none" stroke="#2F2E38" stroke-width="8" stroke-dasharray="6.2 5.3"/><circle cx="50" cy="50" r="19" fill="#FBF7EE" ${ST}/><text x="50" y="61" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="30" font-weight="700" fill="#B8533D">?</text>` },
    unknown: { c: '#C9AE86', n: '不知道也想', why: '說出「我不知道」，還是願意一直想下去。', i: `<path d="M30 62 C21 62 21 47 32 47 C32 35 50 31 56 41 C66 35 79 45 73 55 C79 61 71 69 63 65 L40 65 C36 67 32 65 30 62 Z" fill="#FBF7EE" ${ST}/><circle cx="33" cy="73" r="3.4" fill="#FBF7EE" ${ST}/><circle cx="27" cy="80" r="2" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6"/><text x="51" y="61" text-anchor="middle" font-family="LXGW WenKai TC,serif" font-size="20" font-weight="700" fill="#B8533D">?…</text>` },
    'heart-window': { c: '#F3D99A', n: '心窗徽章', why: '點亮好人島的燈塔。', badge: true, art: 'heartWindow' },
    'curious-stamp': { c: '#7FAE8A', n: '好奇心郵票', why: '點亮為什麼島的燈塔。', badge: true, art: 'curiousStamp' }
  };
  const BADGE_ART = { heartWindow, curiousStamp };
  function sticker(id) {
    const s = STICKERS[id];
    if (!s) return '';
    if (s.badge) return (BADGE_ART[s.art] || heartWindow)();
    return `<svg viewBox="0 0 100 100" role="img" aria-label="貼紙：${s.n}">
      <circle cx="52" cy="53" r="46" fill="rgba(47,46,56,.16)"/><circle cx="50" cy="50" r="46" fill="#FFFFFF"/>
      <circle cx="50" cy="50" r="40" fill="${s.c}"/><path d="M22 34 Q30 20 46 15" fill="none" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>${s.i}</svg>`;
  }

  // 小紙船（地圖上載著三個人）
  function boat() {
    return `<svg viewBox="0 0 130 100" aria-hidden="true">
      <path d="M64 62 V8" stroke="#8A6E4B" stroke-width="3"/>
      <path d="M66 12 L106 56 L66 56 Z" fill="#FBF7EE"/><path d="M66 12 L106 56 L66 56 Z" fill="none" stroke="#2F2E38" stroke-width="1.4" transform="translate(-2 -2)"/>
      <text x="80" y="48" font-family="LXGW WenKai TC,serif" font-size="22" font-weight="700" fill="#B8533D">?</text>
      <path d="M64 8 L52 13 L64 18 Z" fill="#E9C15F"/>
      <circle cx="40" cy="56" r="9" fill="#F3D7BF"/><path d="M30 52 C30 42 50 40 51 50 C44 54 36 54 30 52 Z" fill="#D9826A"/>
      <circle cx="88" cy="60" r="7" fill="#D9826A"/><path d="M83 55 L81 49 L86 53 Z M93 55 L95 49 L90 53 Z" fill="#D9826A"/>
      <path d="M8 62 L122 62 L106 88 L24 88 Z" fill="#D9826A"/>
      <path d="M14 70 H116" stroke="#FBF7EE" stroke-width="2" opacity=".7"/>
      <path d="M8 62 L122 62 L106 88 L24 88 Z" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" transform="translate(-2.5 -2.5)"/>
    </svg>`;
  }

  // 島內關卡地圖（400×520，從碼頭走到燈塔）
  const LAND = 'M200 486 C118 494 46 452 36 380 C26 312 58 262 64 206 C72 130 124 66 206 58 C292 50 356 104 364 176 C372 244 340 286 350 344 C362 418 296 480 200 486 Z';
  // 島內地圖的樣子：新島可以在自己的 art 檔裡往 ART.mapThemes 加一筆 { land, hill, deco }
  const mapThemes = {};
  function islandMap(path, branches = [], theme = 'haoren') {
    const tc = theme === 'why' ? '#4F7F5C' : '#6A9A76';
    const tree = (x, y, r = 9) => `<g transform="translate(${x} ${y})"><path d="M0 0 V10" stroke="#8A6E4B" stroke-width="2.4"/><circle cx="0" cy="-4" r="${r}" fill="${tc}"/><circle cx="-2" cy="-6" r="${r}" fill="none" stroke="#2F2E38" stroke-opacity=".55" stroke-width="1.1"/></g>`;
    const waves = [[30, 60], [330, 40], [20, 200], [370, 300], [40, 470], [340, 470], [110, 20], [250, 505]].map(([x, y]) => `<path d="M${x} ${y} q7 -5 14 0 q7 -5 14 0" fill="none" stroke="#2F2E38" stroke-opacity=".3" stroke-width="1.4" stroke-linecap="round"/>`).join('');
    const lamp = `<g transform="translate(206 22)">${beams(8, 14, 68, 20, 'maprays')}<path d="M0 22 L16 22 L20 66 L-4 66 Z" fill="#FBF7EE"/><path d="M-1 36 L17 36 L18 46 L-2 46 Z" fill="#D9826A"/><rect x="1" y="8" width="14" height="14" rx="2" fill="#E9C15F"/><path d="M-3 9 L8 0 L19 9 Z" fill="#D9826A"/><path d="M0 22 L16 22 L20 66 L-4 66 Z M-3 9 L8 0 L19 9 Z" fill="none" stroke="#2F2E38" stroke-width="1.3" stroke-linejoin="round" transform="translate(-2 -2)"/></g>`;
    const THEMES = {
      haoren: { land: '#E9C15F', hill: '#D9AD48', deco: `${tree(70, 230)}${tree(96, 200, 7)}${tree(320, 130)}${tree(300, 420, 8)}${tree(62, 420, 8)}${tree(340, 250, 7)}${tree(160, 370, 6)}
      <g transform="translate(270 112) scale(.42)">${heartHouse(0, 0)}</g>
      <g transform="translate(92 98) scale(.36)">${heartHouse(0, 0)}</g>
      <g transform="translate(304 356) scale(.34)">${heartHouse(0, 0)}</g>
      <g transform="translate(110 436) scale(.3)">${bench(0, 0)}</g>
      <g transform="translate(232 282) scale(.62)">${booth(0, 0)}</g>` },
      why: { land: '#7FAE8A', hill: '#6A9A76', deco: `${tree(150, 196)}${tree(70, 330, 7)}${tree(322, 128)}${tree(300, 440, 8)}${tree(40, 420, 7)}${tree(352, 262, 7)}${tree(180, 366, 6)}${tree(120, 90, 7)}
      <g transform="translate(150 436) scale(.5)">${postOffice(0, 0)}</g>
      <g transform="translate(296 154) scale(.4)">${bakeryHouse(0, 0)}</g>
      <g transform="translate(66 262) scale(.6)">${mailbox(0, 0)}</g>
      <g transform="translate(232 280) scale(.6)">${mailbox(0, 0)}</g>
      <g transform="translate(300 384) scale(.5)">${mailbox(0, 0)}</g>` }
    };
    const T = mapThemes[theme] || THEMES[theme] || THEMES.haoren;
    return `<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect width="400" height="520" fill="#A9D8D3"/>${waves}
      <rect x="186" y="470" width="28" height="44" fill="#C9AE86" stroke="#2F2E38" stroke-width="1.2"/><path d="M186 482 H214 M186 494 H214 M186 506 H214" stroke="#8A6E4B" stroke-width="1.2"/>
      <path d="${LAND}" fill="#EEDFC0" stroke="#EEDFC0" stroke-width="22" stroke-linejoin="round"/>
      <path d="${LAND}" fill="${T.land}"/>
      <path d="M74 300 C80 262 140 250 160 282 C172 310 110 326 74 300 Z" fill="${T.hill}"/>
      <path d="M250 190 C262 160 320 156 330 190 C338 216 270 222 250 190 Z" fill="${T.hill}"/>
      <path d="M110 150 C122 120 170 116 180 146 C186 168 128 174 110 150 Z" fill="${T.hill}"/>
      ${T.deco}
      ${lamp}
      <path d="${LAND}" fill="none" stroke="#2F2E38" stroke-width="1.4" stroke-opacity=".85" transform="translate(-3 -3)"/>
      ${branches.map(b => `<path d="${b}" fill="none" stroke="#FBF7EE" stroke-width="8" stroke-linecap="round" opacity=".6"/><path d="${b}" fill="none" stroke="#8A6E4B" stroke-width="2.4" stroke-dasharray="1 7" stroke-linecap="round"/>`).join('')}
      <path d="${path}" fill="none" stroke="#FBF7EE" stroke-width="12" stroke-linecap="round" opacity=".75"/>
      <path d="${path}" fill="none" stroke="#B8533D" stroke-width="3.4" stroke-dasharray="2 9" stroke-linecap="round"/>
    </svg>`;
  }

  // 蓋章用的印章
  function rubber(color = '#B8533D') {
    return `<svg viewBox="0 0 80 90" aria-hidden="true"><rect x="27" y="4" width="26" height="34" rx="11" fill="#8A6E4B" stroke="#2F2E38" stroke-width="1.6"/><rect x="12" y="38" width="56" height="18" rx="4" fill="#C9AE86" stroke="#2F2E38" stroke-width="1.6"/><rect x="8" y="58" width="64" height="16" rx="3" fill="${color}" stroke="#2F2E38" stroke-width="1.6"/></svg>`;
  }

  return { kid, squirrel, turtle, goose, pelican, baker, crab, paper, island, snack, note, heartWindow, curiousStamp, lighthouse, bg, gull, icons, dial, sticker, STICKERS, boat, islandMap, mapThemes, rubber };
})();
