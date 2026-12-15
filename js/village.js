/* 問號村其他角色的文創造型（2026-12-15，參考快快定案 kuai4.js）
 * 照 角色造型準則.md：一兩個怪點、其他收斂；平塗；豆豆眼分得稍寬、偏低；大腮紅；小嘴；
 * 同色系的線（line: true），不畫線時外框改塗色塊本身的顏色，輪廓大小一樣。
 * 遊戲（web/）的造型不改；這裡是故事動畫用的版本。
 *
 * 每個角色是一串零件（由後往前），格式和「快快造型編輯器」一樣：
 *   { id, name, pair?: 左右成對的另一個, hide?: 預設隱藏, svg: S => 'svg 字串' }
 *   S.sh(路徑, 顏色, { fill, line, inner })：一塊形狀（有線時先畫一圈深色外框）
 * 地面都在 y = 112。
 *
 *   VILLAGE.CHARS[id]            { name, quirk, box: [x, y, w, h], parts, kids }
 *   VILLAGE.svg(id, { line, layout, mis })   整隻角色的 svg 內容（layout = 編輯器的排法；mis = 遊戲用：不畫線＋錯位墨線）
 */
(() => {
  const f = v => (+v).toFixed(2);
  const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const E = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)} Z`;
  const smooth = pts => { const n = pts.length; let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`; }
    return d + 'Z'; };
  // 手剪的圓角形：nn = 2 橢圓，越大越方；邊緣只留一點點不完美
  const cut = (cx, cy, rx, ry, seed = 1, nn = 2, rot = 0, amt = .006) => { const N = nn > 2 ? 24 : 16, pts = [], cr = Math.cos(rot * Math.PI / 180), sr = Math.sin(rot * Math.PI / 180);
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = 1 + (rnd(seed * 31 + i) - .5) * 2 * amt;
      const x = Math.sign(c) * Math.pow(Math.abs(c), 2 / nn) * rx * k, y = Math.sign(s) * Math.pow(Math.abs(s), 2 / nn) * ry * k;
      pts.push([cx + x * cr - y * sr, cy + x * sr + y * cr]); }
    return smooth(pts); };
  const LW = 1.3;
  let uid = 0;
  const kit = line => {
    const sh = (ds, c, o = {}) => { const arr = Array.isArray(ds) ? ds : [ds], fill = o.fill || c.b, oc = line ? c.l : fill;
      const ol = o.line !== false ? arr.map(d => `<path d="${d}" fill="${oc}" stroke="${oc}" stroke-width="${LW * 2}" stroke-linejoin="round"/>`).join('') : '';
      const body = arr.map(d => `<path d="${d}" fill="${fill}"/>`).join('');
      if (!o.inner) return ol + body;
      const id = 'vg' + (++uid);
      return `<clipPath id="${id}">${arr.map(d => `<path d="${d}"/>`).join('')}</clipPath>${ol}${body}<g clip-path="url(#${id})">${o.inner}</g>`; };
    // 有寬度的線條（耳機頭帶、海草）：有線時外面包一圈深色
    const st = (d, c, w) => `${line ? `<path d="${d}" fill="none" stroke="${c.l}" stroke-width="${w + LW * 2}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${d}" fill="none" stroke="${c.b}" stroke-width="${w + LW * 2}" stroke-linecap="round" stroke-linejoin="round"/>`}<path d="${d}" fill="none" stroke="${c.b}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    return { sh, st, line, o: {} };
  };

  /* ── 顏色：PLAN 色票為主，遊戲裡角色本來的顏色保留 ── */
  const INK = '#2F2E38', RED = '#B8533D';
  const C = {
    coral: { b: '#D9826A', d: '#C46F58', l: '#9A4B38' },
    oat: { b: '#C9AE86', d: '#B39670', l: '#86694A' },
    cream: { b: '#FBF7EE', d: '#E2D9C7', l: '#A69E8E' },
    mustard: { b: '#E9C15F', d: '#D3A845', l: '#A68327' },
    skin: { b: '#F3D7BF', d: '#EBC7AA', l: '#C49A7E' },
    hair: { b: '#3B3A48', l: '#24232C' },
    navy: '#3B4A6B',
    sea: { b: '#A9D8D3', d: '#8FC4BE', l: '#5E9C95' },
    moss: { b: '#7FAE8A', lt: '#A3C9A9', d: '#6B9A77', l: '#4F7F5C' },
    grey: { b: '#B9C0C8', d: '#8C93A0', l: '#6F7684' },
    orange: { b: '#E9A23F', l: '#B67A22' },
    fur: { b: '#A0805A', d: '#8A6E4B', l: '#6B5238' },
    furDark: { b: '#6B5238', l: '#4E3B27' },
    fawn: { b: '#E6D3B0', l: '#B39670' },
    olive: { b: '#7B8F5E', lt: '#8FA36C', d: '#6A7D50', l: '#4E5E3A' },
    jade: { b: '#A3C9A9', d: '#8FB59A', l: '#5F8E6B' },
    weedA: { b: '#4F7F5C', l: '#365A40' }, weedB: { b: '#6A9A76', l: '#4A7556' }
  };
  const bean = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="1.9" ry="2.05" fill="${INK}"/>`;
  const half = (x, y) => `<path d="M${f(x - 2.1)} ${f(y)} A2.1 2.1 0 0 0 ${f(x + 2.1)} ${f(y)} Z" fill="${INK}"/><path d="M${f(x - 2.7)} ${f(y)} H${f(x + 2.7)}" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>`;
  const shut = (x, y, w = 2.2, up = false) => `<path d="M${f(x - w)} ${f(y)} Q${f(x)} ${f(y + (up ? -1.6 : 1.6))} ${f(x + w)} ${f(y)}" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>`;
  // 半垂的豆豆眼，眼皮蓋到哪裡是連續的（動畫用）：lid .2 = 平常的半垂（跟 half 一樣），1 = 閉上
  const lidEye = (x, y, lid, look = 0) => { if (lid >= .93) return shut(x, y + .2);
    const a = 2.1, b = 2.2, yc = lid <= .2 ? -b * .6 * (.2 - lid) / .2 : b * (lid - .2) / .8, xc = a * Math.sqrt(Math.max(0, 1 - (yc / b) ** 2)), px = x + look * .7;
    return `<path d="M${f(px - xc)} ${f(y + yc)} A${a} ${b} 0 ${yc < 0 ? 1 : 0} 0 ${f(px + xc)} ${f(y + yc)} Z" fill="${INK}"/><path d="M${f(x - 2.7)} ${f(y + yc)} H${f(x + 2.7)}" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>`; };
  const dot = (x, y, r, c = RED) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const brow = (x, y) => `<path d="M${f(x - 2.4)} ${f(y)} L${f(x + 2.4)} ${f(y)}" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>`;
  const glasses = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FBF7EE" fill-opacity=".35" stroke="${c}" stroke-width="1"/>`;

  const CHARS = {};

  /* 小問：怪點 = 貝雷帽頂端捲成問號；頭大身體小，眼睛低 */
  CHARS.xiaowen = { name: '小問', quirk: '貝雷帽頂端捲成問號', box: [26, 18, 68, 98], kids: { head: ['earL', 'earR', 'hair', 'beret', 'stem', 'eyeL', 'eyeR', 'cheekL', 'cheekR', 'nose', 'mouth', 'browL', 'browR'] }, parts: [
    { id: 'footL', name: '左腳', pair: 'footR', svg: S => S.sh(cut(53, 111, 5, 2.6, 1), C.hair) },
    { id: 'footR', name: '右腳', pair: 'footL', svg: S => S.sh(cut(67, 111, 5, 2.6, 2), C.hair) },
    { id: 'armL', name: '左手', pair: 'armR', svg: S => S.sh(cut(45.4, 95, 3.8, 7.4, 3, 2, 18), C.cream) + S.sh(E(43.6, 102.6, 3.2), C.skin) },
    { id: 'armR', name: '右手', pair: 'armL', svg: S => S.sh(cut(74.6, 95, 3.8, 7.4, 4, 2, -18), C.cream) + S.sh(E(76.4, 102.6, 3.2), C.skin) },
    { id: 'body', name: '衣服（條紋）', svg: S => S.sh('M44 112 C44 93 50 83 60 83 C70 83 76 93 76 112 Z', C.cream, { inner: `<path d="M30 91.4 H90 V94 H30 Z M30 98.6 H90 V101.2 H30 Z M30 105.8 H90 V108.4 H30 Z" fill="${C.navy}"/>` }) },
    { id: 'strap', name: '背帶', svg: S => `<path d="M49.4 84.6 L52 83 L75.4 103 L73 104.8 Z" fill="${C.oat.l}"/>` },
    { id: 'bag', name: '小包', svg: S => S.sh(cut(75, 106, 6.6, 5.2, 5, 4), C.oat, { inner: `<path d="M66 101 H84 V105.4 H66 Z" fill="${C.oat.d}"/><circle cx="75" cy="105.6" r="1.6" fill="${C.mustard.b}"/>` }) },
    { id: 'kerchief', name: '領巾', svg: S => S.sh('M51.6 82.6 L68.4 82.6 L60 90.6 Z', C.coral) + `<circle cx="60" cy="83.6" r="2.2" fill="${C.coral.d}"/>` },
    { id: 'earL', name: '左耳', pair: 'earR', svg: S => S.sh(E(39.6, 64.6, 3.6), C.skin) },
    { id: 'earR', name: '右耳', pair: 'earL', svg: S => S.sh(E(80.4, 64.6, 3.6), C.skin) },
    { id: 'head', name: '頭', svg: S => S.sh(E(60, 62, 21, 20.5), C.skin) },
    { id: 'hair', name: '頭髮', svg: S => S.sh('M39.2 63 C38.2 48 47 40.6 60 40.6 C73 40.6 81.8 48 80.8 63 C78 57.4 72.4 53.6 65.4 54.6 C61.2 51.4 52.6 51.8 46.4 56.4 C43.6 58.4 41 60.6 39.2 63 Z', C.hair) },
    { id: 'stem', name: '問號帽梗', svg: S => { const m = S.o.mark, k = `fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"`;
      if (m === '!') return `<path d="M67 33.6 V25.6" ${k}/><circle cx="67" cy="21.2" r="1.7" fill="${INK}"/>`;
      if (m === 'droop') return `<path d="M66 33.6 C66 27 73.4 24.4 78 27.6 C82 30.4 83 35 82.6 40.6" ${k}/>`;   // 問號梗垂下來
      return `<path d="M66 33.6 V29.6 C66 24.6 72.4 22.2 75.4 25.8 C78.2 29.2 75.2 32.4 71.6 32.2" ${k}/>`; } },
    { id: 'beret', name: '貝雷帽', svg: S => S.sh('M37 50.5 C35.6 39 50 32.4 64 32.6 C78 32.8 88.4 39.6 84.6 47.6 C73.4 53.8 48.6 54.4 37 50.5 Z', C.coral, { inner: `<path d="${E(60, 52.4, 30, 3.6)}" fill="${C.coral.d}"/>` }) },
    { id: 'cheekL', name: '左腮紅', pair: 'cheekR', svg: S => dot(45.6, 71.4, 4.6, '#E3907A') },
    { id: 'cheekR', name: '右腮紅', pair: 'cheekL', svg: S => dot(74.4, 71.4, 4.6, '#E3907A') },
    { id: 'eyeL', name: '左眼', pair: 'eyeR', svg: S => bean(51.4, 66.6) },
    { id: 'eyeR', name: '右眼', pair: 'eyeL', svg: S => bean(68.6, 66.6) },
    { id: 'browL', name: '左眉毛', pair: 'browR', hide: true, svg: S => brow(51.4, 61.4) },
    { id: 'browR', name: '右眉毛', pair: 'browL', hide: true, svg: S => brow(68.6, 61.4) },
    { id: 'nose', name: '鼻子', svg: S => `<path d="M59 70.2 Q60 71.4 61 70.2" fill="none" stroke="${C.skin.l}" stroke-width="1" stroke-linecap="round"/>` },
    { id: 'mouth', name: '嘴巴', svg: S => S.o.mouth === 'o' ? `<ellipse cx="60" cy="74.6" rx="1.5" ry="1.8" fill="${INK}"/>` : `<path d="M57.8 73.8 Q60 75.8 62.2 73.8" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>` }
  ] };

  /* 慢慢（烏龜，側面朝右）：怪點 = 眼皮永遠半垂＋圓眼鏡；殼上的格紋 */
  CHARS.manman = { name: '慢慢', quirk: '眼皮永遠半垂、戴圓眼鏡', box: [8, 48, 120, 68], kids: { head: ['glasses', 'eyeL', 'eyeR', 'cheekL', 'cheekR', 'mouth', 'browL', 'browR', 'bubble'] }, parts: [
    { id: 'tail', name: '尾巴', svg: S => S.sh('M25 99 C19 100.6 14.6 102.6 12.6 104.6 C15.6 105.6 20.4 105.8 25 105 Z', C.sea) },
    { id: 'legFarB', name: '後面的後腳', svg: S => S.sh(cut(44, 104.4, 4.6, 7, 6, 3), C.sea, { fill: C.sea.d }) },
    { id: 'legFarF', name: '後面的前腳', svg: S => S.sh(cut(89, 104.4, 4.6, 7, 7, 3), C.sea, { fill: C.sea.d }) },
    { id: 'neck', name: '脖子', svg: S => S.sh(cut(96.4, 87.6, 7.6, 11, 8, 2, -35), C.sea) },
    { id: 'shell', name: '殼', svg: S => S.sh('M20 101 Q20 54 58 54 Q96 54 98 101 Z', C.moss, { inner: `<path d="M47 66 L58 61.6 L69 66 L69 80 L58 84.4 L47 80 Z" fill="${C.moss.lt}"/><path d="M27 74 L42 68 L43 86 L26 94 Z M89 74 L74 68 L73 86 L90 94 Z" fill="${C.moss.d}"/>` }) },
    { id: 'rim', name: '殼邊', svg: S => S.sh(cut(59, 99.4, 40, 4.4, 9, 5), C.oat, { inner: [30, 42, 54, 66, 78, 90].map(x => `<path d="M${x} 99.4 h4" stroke="${C.oat.d}" stroke-width="1.4" stroke-linecap="round"/>`).join('') }) },
    { id: 'legB', name: '後腳', svg: S => S.sh(cut(36, 105, 5.6, 7.6, 10, 3), C.sea) },
    { id: 'legF', name: '前腳', svg: S => S.sh(cut(82, 105, 5.6, 7.6, 11, 3), C.sea) },
    { id: 'scarf', name: '圍巾', svg: S => S.sh('M89.6 89.4 L86.6 99.6 L92.2 98.6 Z', C.mustard) + S.sh('M86.6 85.4 Q94.4 91.4 102.4 86.6 L103.2 91.6 Q94.6 96.8 87.2 90.6 Z', C.mustard, { inner: [89, 93, 97, 101].map(x => `<path d="M${x} 84 V98" stroke="${C.mustard.d}" stroke-width="1.2"/>`).join('') }) },
    { id: 'head', name: '頭', svg: S => S.sh(cut(109.4, 70.4, 15, 13.6, 12), C.sea) },
    { id: 'cheekL', name: '後面的腮紅', svg: S => dot(100, 78.8, 4) },
    { id: 'cheekR', name: '前面的腮紅', svg: S => dot(120.2, 78.4, 3.2) },
    { id: 'eyeL', name: '後面的眼睛', svg: S => S.o.lid != null ? lidEye(104.6, 73.4, S.o.lid, S.o.look) : S.o.sleepy ? shut(104.6, 73.6) : half(104.6, 73.4) },
    { id: 'eyeR', name: '前面的眼睛', svg: S => S.o.lid != null ? lidEye(115.6, 73.4, S.o.lid, S.o.look) : S.o.sleepy ? shut(115.6, 73.6) : half(115.6, 73.4) },
    { id: 'glasses', name: '眼鏡', svg: S => glasses(104.6, 73.4, 4.6, C.sea.l) + glasses(115.6, 73.4, 4.2, C.sea.l) + `<path d="M109.2 73.2 H111.4" stroke="${C.sea.l}" stroke-width="1"/>` },
    // 動畫用：mouth 0..1 說話、yawn 0..1 打哈欠（嘴張很大）
    { id: 'mouth', name: '嘴巴', svg: S => { const yw = S.o.yawn || 0, m = Math.max(S.o.mouth || 0, yw * 2.1);
      if (m <= .06) return `<path d="M108.4 80.8 Q110.6 82.4 112.8 80.8" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>`;
      const w = 2 + yw * 1.4, h = 1 + m * 2.6;
      return `<path d="M${f(110.6 - w)} 80.6 Q110.6 ${f(80.1 - yw)} ${f(110.6 + w)} 80.6 Q${f(110.6 + w * .9)} ${f(80.6 + h)} 110.6 ${f(80.6 + h)} Q${f(110.6 - w * .9)} ${f(80.6 + h)} ${f(110.6 - w)} 80.6 Z" fill="${INK}"/>`; } },
    // 動畫用：眉毛（好奇時抬起）。這兩個零件沒有排法，座標已經照頭的排法移過
    { id: 'browL', name: '後面的眉毛（好奇才有）', svg: S => S.o.brow > .02 ? `<path d="M97.4 ${f(70.6 - S.o.brow * 1.2)} Q99.8 ${f(69.6 - S.o.brow * 1.6)} 102.2 ${f(70.6 - S.o.brow * 1.2)}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round" opacity="${f(Math.min(1, S.o.brow))}"/>` : '' },
    { id: 'browR', name: '前面的眉毛（好奇才有）', svg: S => S.o.brow > .02 ? `<path d="M110 ${f(70.8 - S.o.brow * 1.2)} Q112.2 ${f(69.8 - S.o.brow * 1.6)} 114.4 ${f(70.8 - S.o.brow * 1.2)}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round" opacity="${f(Math.min(1, S.o.brow))}"/>` : '' },
    // 睡覺泡泡：遊戲用 sleepy（固定大小）；動畫用 bubble 0..1（從鼻子吹出來，跟著呼吸變大變小）
    { id: 'bubble', name: '睡覺泡泡（睡著才有）', svg: S => { const bs = S.o.bubble || 0;
      if (bs > .02) { const r = 1.2 + bs * 7, cx = 119.4 + r * .8, cy = 80.4 + r * .35;
        return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#DDEEEA" fill-opacity=".85" stroke="${C.sea.l}" stroke-width="1"/><path d="M${f(cx - r * .55)} ${f(cy - r * .15)} Q${f(cx - r * .45)} ${f(cy - r * .55)} ${f(cx - r * .05)} ${f(cy - r * .62)}" fill="none" stroke="#FBF7EE" stroke-width="1" stroke-linecap="round"/>`; }
      return S.o.sleepy ? `<circle cx="125.6" cy="76.4" r="3" fill="#DDEEEA" stroke="${C.sea.l}" stroke-width="1"/><circle cx="124.6" cy="75.4" r=".8" fill="#FBF7EE"/>` : ''; } }
  ] };

  /* 嘎嘎（海鷗電台主持人）：怪點 = 珊瑚色大耳機＋麥克風 */
  CHARS.gaga = { name: '嘎嘎', quirk: '珊瑚色大耳機、翅膀拿麥克風', box: [26, 34, 70, 82], kids: { head: ['band', 'cupL', 'cupR', 'beak', 'eyeL', 'eyeR', 'cheekL', 'cheekR', 'browL', 'browR'] }, parts: [
    { id: 'legL', name: '左腳', pair: 'legR', svg: S => S.sh(cut(55, 105.4, 1.4, 5.6, 13, 4), C.orange) + S.sh(cut(54, 111, 4.6, 1.8, 14), C.orange) },
    { id: 'legR', name: '右腳', pair: 'legL', svg: S => S.sh(cut(65, 105.4, 1.4, 5.6, 15, 4), C.orange) + S.sh(cut(66, 111, 4.6, 1.8, 16), C.orange) },
    { id: 'body', name: '身體', svg: S => S.sh(cut(60, 91, 18.6, 16.6, 17), C.cream, { inner: `<path d="${E(60, 104, 14, 6.6)}" fill="${C.cream.d}"/>` }) },
    { id: 'wingR', name: '右翅膀', pair: 'wingL', svg: S => S.sh(cut(77.6, 92, 6, 12, 18, 2, -16), C.grey, { inner: `<path d="${E(79.4, 102, 6.4, 5)}" fill="${C.grey.d}"/>` }) },
    { id: 'wingL', name: '左翅膀', pair: 'wingR', svg: S => S.sh(cut(42.4, 92, 6, 12, 19, 2, 16), C.grey, { inner: `<path d="${E(40.6, 102, 6.4, 5)}" fill="${C.grey.d}"/>` }) },
    { id: 'held', name: '拿下來的耳機（道歉才有）', svg: S => S.o.sorry ? S.st('M73.6 106 C72.6 95.4 85.4 95.4 84.4 106', C.coral, 2.4) + S.sh(E(73.6, 108, 3, 4), C.coral) + S.sh(E(84.4, 108, 3, 4), C.coral) : '' },
    { id: 'mic', name: '麥克風', svg: S => S.o.sorry ? '' : `<g transform="rotate(-14 40 84)"><rect x="38" y="80" width="4" height="11" rx="1.6" fill="#5A5966"/><rect x="37.2" y="79" width="5.6" height="2.4" rx=".8" fill="${C.coral.b}"/><circle cx="40" cy="75" r="4.6" fill="${INK}"/></g>` },
    { id: 'head', name: '頭', svg: S => S.sh(E(60, 57, 16.6, 15.6), C.cream) },
    { id: 'band', name: '耳機頭帶', svg: S => S.o.sorry ? '' : S.st('M44.4 58 C43.4 39.4 76.6 39.4 75.6 58', C.coral, 3.2) },
    { id: 'cupL', name: '左耳罩', pair: 'cupR', svg: S => S.o.sorry ? '' : S.sh(E(43.4, 60, 4.4, 6), C.coral) + `<path d="${E(43.8, 60, 2.2, 3.6)}" fill="${C.coral.d}"/>` },
    { id: 'cupR', name: '右耳罩', pair: 'cupL', svg: S => S.o.sorry ? '' : S.sh(E(76.6, 60, 4.4, 6), C.coral) + `<path d="${E(76.2, 60, 2.2, 3.6)}" fill="${C.coral.d}"/>` },
    { id: 'cheekL', name: '左腮紅', pair: 'cheekR', svg: S => dot(49, 67.4, 4.2, C.coral.b) },
    { id: 'cheekR', name: '右腮紅', pair: 'cheekL', svg: S => dot(71, 67.4, 4.2, C.coral.b) },
    { id: 'eyeL', name: '左眼', pair: 'eyeR', svg: S => S.o.sorry ? shut(52, 62) : bean(52, 61.6) },
    { id: 'eyeR', name: '右眼', pair: 'eyeL', svg: S => S.o.sorry ? shut(68, 62) : bean(68, 61.6) },
    { id: 'browL', name: '左眉毛', pair: 'browR', hide: true, svg: S => S.o.sorry ? `<path d="M49.6 56.4 L54.2 55" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>` : brow(52, 56.4) },
    { id: 'browR', name: '右眉毛', pair: 'browL', hide: true, svg: S => S.o.sorry ? `<path d="M70.4 56.4 L65.8 55" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>` : brow(68, 56.4) },
    { id: 'beak', name: '嘴喙', svg: S => S.sh('M54 64.6 Q60 61.8 66 64.6 L60 70.4 Z', C.mustard) + `<path d="M56.6 67.4 L60 70.4 L63.4 67.4 Z" fill="${C.mustard.d}"/>` + dot(61.4, 68.2, .9) }
  ] };

  /* 海獺奶奶（村長）：怪點 = 頭頂一顆白色小髮髻＋圓眼鏡 */
  CHARS.otter = { name: '海獺奶奶', quirk: '頭頂白色小髮髻、圓眼鏡', box: [26, 26, 84, 90], kids: { head: ['earL', 'earR', 'bun', 'muzzle', 'whiskers', 'nose', 'mouth', 'eyeL', 'eyeR', 'glasses', 'cheekL', 'cheekR', 'browL', 'browR'] }, parts: [
    { id: 'tail', name: '尾巴', svg: S => S.sh('M78 104 C96 106 104 96 100 86 C96 96 88 100 76 99 Z', C.fur, { fill: C.fur.d }) },
    { id: 'footL', name: '左腳', pair: 'footR', svg: S => S.sh(E(50, 110.4, 7, 3.2), C.furDark) },
    { id: 'footR', name: '右腳', pair: 'footL', svg: S => S.sh(E(70, 110.4, 7, 3.2), C.furDark) },
    { id: 'body', name: '身體', svg: S => S.sh('M38 111 C33 92 38 75 60 73 C82 75 87 92 82 111 Z', C.fur, { inner: `<path d="${E(60, 97, 13, 14.4)}" fill="${C.fawn.b}"/>` }) },
    { id: 'scarf', name: '圍巾', svg: S => S.sh('M40 77 Q60 89 80 77 L79.4 82.4 Q60 95 40.6 82.4 Z', C.mustard) + S.sh('M56.4 88 L60 97 L63.6 88 Z', C.mustard) },
    { id: 'hold', name: '拿著的東西（紙／燈籠）', svg: S => S.o.paper
      ? S.sh(cut(60, 99.6, 14.6, 10.4, 41, 6, -5), C.cream, { inner: `<g transform="rotate(-5 60 99.6)"><path d="M51.6 95.6 L60 104.4 M60 94.4 V104.4 M68.4 96.4 L60 104.4" stroke="${INK}" stroke-width=".8"/>${dot(51.6, 95.6, 2, C.coral.b)}${dot(60, 94.4, 2, C.coral.b)}${dot(68.4, 96.4, 2, C.coral.b)}${dot(60, 104.6, 2.4)}</g>` })
      : S.o.lamp ? `<path d="M60 92 V97" stroke="${C.fur.d}" stroke-width="1.6" stroke-linecap="round"/>` + S.sh(cut(60, 104, 8.4, 7.4, 42, 2.6), C.mustard, { inner: `<path d="M50 101.4 H70 M50 106.6 H70" stroke="${C.mustard.d}" stroke-width="1.4"/>` }) : '' },
    { id: 'pawL', name: '左手', pair: 'pawR', svg: S => S.sh(E(51.4, 93, 5, 4.4), C.fur, { fill: C.fur.d }) },
    { id: 'pawR', name: '右手', pair: 'pawL', svg: S => S.sh(E(68.6, 93, 5, 4.4), C.fur, { fill: C.fur.d }) },
    { id: 'earL', name: '左耳', pair: 'earR', svg: S => S.sh(E(43, 43, 4, 4), C.fur, { fill: C.fur.d }) },
    { id: 'earR', name: '右耳', pair: 'earL', svg: S => S.sh(E(77, 43, 4, 4), C.fur, { fill: C.fur.d }) },
    { id: 'bun', name: '白髮髻', svg: S => S.sh(E(60, 37, 6.4, 5.2), C.cream) },
    { id: 'head', name: '頭', svg: S => S.sh(E(60, 55, 19.6, 17), C.fur, { inner: `<path d="M46 42.4 Q60 34.6 74 42.4 Q67 39.6 60 41.4 Q53 39.6 46 42.4 Z" fill="${C.cream.b}"/>` }) },
    { id: 'muzzle', name: '口鼻', svg: S => `<path d="${E(60, 63.6, 10, 7)}" fill="${C.fawn.b}"/>` },
    { id: 'whiskers', name: '鬍鬚', svg: S => `<path d="M50.4 63 L43 61.4 M50.4 65.6 L43.4 67.2 M69.6 63 L77 61.4 M69.6 65.6 L76.6 67.2" stroke="${C.fur.l}" stroke-width=".8" stroke-linecap="round"/>` },
    { id: 'cheekL', name: '左腮紅', pair: 'cheekR', svg: S => dot(44.4, 61.6, 4.2, C.coral.b) },
    { id: 'cheekR', name: '右腮紅', pair: 'cheekL', svg: S => dot(75.6, 61.6, 4.2, C.coral.b) },
    { id: 'eyeL', name: '左眼', pair: 'eyeR', svg: S => bean(50, 55) },
    { id: 'eyeR', name: '右眼', pair: 'eyeL', svg: S => bean(70, 55) },
    { id: 'glasses', name: '眼鏡', svg: S => glasses(50, 55, 5, C.fur.l) + glasses(70, 55, 5, C.fur.l) + `<path d="M55 54.6 Q60 52.8 65 54.6" fill="none" stroke="${C.fur.l}" stroke-width="1"/>` },
    { id: 'browL', name: '左眉毛', pair: 'browR', hide: true, svg: S => brow(50, 48.2) },
    { id: 'browR', name: '右眉毛', pair: 'browL', hide: true, svg: S => brow(70, 48.2) },
    { id: 'nose', name: '鼻子', svg: S => `<path d="M57.2 59.6 Q60 58.4 62.8 59.6 Q62.4 61.8 60 62.4 Q57.6 61.8 57.2 59.6 Z" fill="${INK}"/>` },
    { id: 'mouth', name: '嘴巴', svg: S => `<path d="M60 62.4 V63.6 M60 63.6 Q58.8 65.6 57.4 64.6 M60 63.6 Q61.2 65.6 62.6 64.6" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>` }
  ] };

  /* 小螃蟹：怪點 = 一大一小的螯；眼睛長在短短的柄上 */
  const PINCER = 'M-9 2 C-10 -6 -3 -10 3 -8.6 C6.4 -7.8 8.4 -5 7.4 -2.8 C6.6 -1 4.2 -.8 2.4 -1.6 C1.2 -.6 1.6 .6 3 1.2 C6 2.2 7.6 4.6 6.2 6.6 C4 9.4 -7 9.6 -9 2 Z';
  const legs = (S, side) => [[41, 103.4, 30], [40, 106.8, 14], [41.6, 110.2, 0]].map(([x, y, r], i) =>
    S.sh(cut(side > 0 ? 120 - x : x, y, 5, 1.7, 20 + i + (side > 0 ? 5 : 0), 2, side > 0 ? -r : r), C.coral, { fill: C.coral.d })).join('');
  CHARS.crab = { name: '小螃蟹', quirk: '一大一小的螯、眼睛在柄上', box: [12, 70, 96, 46], kids: {}, parts: [
    { id: 'legsL', name: '左邊的腳', pair: 'legsR', svg: S => legs(S, -1) },
    { id: 'legsR', name: '右邊的腳', pair: 'legsL', svg: S => legs(S, 1) },
    { id: 'armL', name: '左手臂', svg: S => S.sh(cut(41.4, 95.6, 4.6, 2.2, 26, 2, -28), C.coral, { fill: C.coral.d }) },
    { id: 'armR', name: '右手臂', svg: S => S.sh(cut(79, 97, 3.6, 1.9, 27, 2, 24), C.coral, { fill: C.coral.d }) },
    { id: 'stalkL', name: '左眼柄', pair: 'stalkR', svg: S => S.sh(cut(52.4, 87, 1.3, 4.6, 28, 4), C.coral, { fill: C.coral.d }) },
    { id: 'stalkR', name: '右眼柄', pair: 'stalkL', svg: S => S.sh(cut(67.6, 87, 1.3, 4.6, 29, 4), C.coral, { fill: C.coral.d }) },
    { id: 'body', name: '身體', svg: S => S.sh(cut(60, 100, 18, 10.6, 30, 2.4), C.coral, { inner: `<path d="${E(60, 111.4, 18, 4)}" fill="${C.coral.d}"/>` }) },
    { id: 'clawL', name: '大螯', svg: S => `<g transform="translate(31 88.4) scale(-1.45 1.45) rotate(-18)">${S.sh(PINCER, C.coral)}</g>` },
    { id: 'clawR', name: '小螯', svg: S => `<g transform="translate(86.6 93) scale(.9) rotate(-14)">${S.sh(PINCER, C.coral)}</g>` },
    { id: 'eyeL', name: '左眼', pair: 'eyeR', svg: S => S.sh(E(52.4, 81.4, 3.3), C.coral) + bean(52.4, 81.8) },
    { id: 'eyeR', name: '右眼', pair: 'eyeL', svg: S => S.sh(E(67.6, 81.4, 3.3), C.coral) + bean(67.6, 81.8) },
    { id: 'cheekL', name: '左腮紅', pair: 'cheekR', svg: S => dot(48.6, 101.6, 3.6) },
    { id: 'cheekR', name: '右腮紅', pair: 'cheekL', svg: S => dot(71.4, 101.6, 3.6) },
    { id: 'mouth', name: '嘴巴', svg: S => `<path d="M58 102.6 Q60 104.2 62 102.6" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>` }
  ] };

  /* 海草阿媽（老海龜，側面朝右）：怪點 = 背上長滿海草；殼大到像一座小島 */
  // 海草：從殼頂後面長出來的葉片（底部藏在殼後面），尖端往旁邊飄
  const frond = (x, yb, h, lean, w) => smooth([[x - w * .5, yb], [x - w * .62 + lean * .3, yb - h * .36], [x - w * .34 + lean * .76, yb - h * .72], [x + lean, yb - h], [x + w * .34 + lean * .72, yb - h * .68], [x + w * .6 + lean * .26, yb - h * .3], [x + w * .5, yb]]);
  CHARS.grandma = { name: '海草阿媽', quirk: '背上長滿海草、殼大得像小島', box: [4, 22, 164, 94], kids: { head: ['eyeL', 'eyeR', 'lids', 'cheekL', 'cheekR', 'mouth'] }, parts: [
    { id: 'flipBack', name: '後鰭', svg: S => S.sh('M30 100 C12 106 8 113 18 113.4 C30 113.6 40 108 44 101 Z', C.jade, { fill: C.jade.d }) },
    { id: 'head', name: '頭', svg: S => S.sh('M120 90 C124 72 136 62 148 64 C160 66 163 80 156 88 C150 95 136 97 122 96 Z', C.jade, { inner: `<path d="${E(130, 77, 2.4, 1.8)}${E(137, 70.4, 1.8, 1.4)}${E(126, 86, 1.8, 1.4)}" fill="${C.jade.d}"/>` }) },
    { id: 'weeds', name: '海草', svg: S => [[34, 72, 18, -7, 7, 'weedB'], [48, 60, 28, -9, 8, 'weedA'], [63, 54, 22, 6, 7, 'weedB'], [79, 52, 32, -6, 8.4, 'weedA'], [95, 53, 24, 8, 7, 'weedB'], [110, 57, 30, 10, 8, 'weedA'], [124, 66, 18, 8, 6.4, 'weedB']].map(([x, yb, h, l, w, c]) => S.sh(frond(x, yb, h, l, w), C[c])).join('') },
    { id: 'shell', name: '殼', svg: S => S.sh('M16 102 Q20 50 80 46 Q136 50 138 102 Z', C.olive, { inner: `<path d="M62 62 L80 56 L98 62 L100 84 L80 90 L60 84 Z" fill="${C.olive.lt}"/><path d="M28 76 L54 66 L54 90 L24 98 Z M132 76 L106 66 L106 90 L134 98 Z" fill="${C.olive.d}"/>` }) },
    { id: 'drape', name: '垂下來的海草', svg: S => [[40, 66, 'weedA'], [70, 52, 'weedB'], [100, 54, 'weedA'], [122, 64, 'weedB']].map(([x, y, c]) => S.sh(smooth([[x - 4, y], [x + 4, y], [x + 5, y + 7], [x + 1.6, y + 14], [x - 1, y + 9], [x - 4.6, y + 5]]), C[c])).join('') },
    { id: 'bits', name: '小貝殼', svg: S => dot(66, 44.6, 3.4, C.coral.b) + dot(104, 46, 2.6, C.mustard.b) },
    { id: 'rim', name: '殼邊', svg: S => S.sh(cut(77, 100, 62, 5, 31, 5), C.oat) },
    { id: 'flipFront', name: '前鰭', svg: S => S.sh('M118 100 C134 106 140 113 128 113.4 C116 113.6 108 108 106 101 Z', C.jade) },
    { id: 'cheekL', name: '後面的腮紅', svg: S => dot(134.4, 84.4, 4.4) },
    { id: 'cheekR', name: '前面的腮紅', svg: S => dot(155.2, 83.6, 3.4) },
    { id: 'eyeL', name: '後面的眼睛', svg: S => S.o.sleep ? shut(139.4, 79.4) : bean(139.4, 79) },
    { id: 'eyeR', name: '前面的眼睛', svg: S => S.o.sleep ? shut(150.6, 79.4) : bean(150.6, 79) },
    { id: 'lids', name: '老花眼皮', svg: S => `<path d="M135.6 74.6 Q139.4 72.6 143.2 74.6 M147 74.6 Q150.6 72.6 154.2 74.6" fill="none" stroke="${C.jade.l}" stroke-width="1.1" stroke-linecap="round"/>` },
    { id: 'mouth', name: '嘴巴', svg: S => `<path d="M143.4 88.4 Q146.2 90.2 149 88.4" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>` },
    { id: 'zz', name: 'zz（睡著才有）', svg: S => S.o.sleep ? `<g fill="none" stroke="${C.navy}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M158 56 H164 L158 62 H164"/><path d="M166.4 46 H170.6 L166.4 50.2 H170.6"/></g>` : '' }
  ] };


  /* ── 前三座島還要用到的角色（2026-12-15）：照遊戲裡原本的設定，改成跟大家一樣的文創畫法 ── */
  const PEL = { b: '#F4F1EA', d: '#E4DED2', l: '#ADA595' }, PG = { b: '#DCE3E6', d: '#C3CDD2', l: '#8E9BA2' }, NAVY = { b: '#3B4A6B', d: '#2F3C58', l: '#232D44' },
    SCARF = { b: '#B8533D', l: '#86392A' }, PINK = { b: '#F0B9A3', d: '#E8A6A0', l: '#C46F58' }, CUP = { b: '#F6C9C0', d: '#E8A6A0', l: '#C47F76' },
    WOOD = { b: '#8A6E4B', l: '#5E4A32' }, BUN = { b: '#C98F4E', l: '#8A5A2E' }, BURNT = { b: '#6B4A2E', l: '#4A321E' }, GW = { b: '#EEE5D3', d: '#E2D6BE', l: '#B39C78' };

  /* 阿卡（鵜鶘郵差，為什麼島的主持人）：怪點 = 長長的嘴巴垂到胸口、下面的袋子可以塞滿信；頭頂一頂小郵差帽 */
  CHARS.aka = { name: '阿卡', quirk: '長嘴垂到胸口、嘴下的袋子塞得下信，小郵差帽', box: [28, 36, 66, 80], kids: { head: ['cap', 'eyeL', 'eyeR', 'cheekL', 'cheekR', 'pouch', 'beak'] }, parts: [
    { id: 'footL', name: '左腳', pair: 'footR', svg: S => S.sh(cut(55, 105.6, 1.3, 4.6, 53, 4), C.orange) + S.sh(cut(54, 110.8, 4.6, 2, 51), C.orange) },
    { id: 'footR', name: '右腳', pair: 'footL', svg: S => S.sh(cut(65, 105.6, 1.3, 4.6, 54, 4), C.orange) + S.sh(cut(66, 110.8, 4.6, 2, 52), C.orange) },
    { id: 'wingR', name: '右翅膀', pair: 'wingL', svg: S => S.sh(cut(77.2, 91, 6, 12.4, 55, 2, -14), PG, { inner: `<path d="${E(79, 101, 6.4, 5)}" fill="${PG.d}"/>` }) },
    { id: 'wingL', name: '左翅膀', pair: 'wingR', svg: S => S.sh(cut(42.8, 91, 6, 12.4, 56, 2, 14), PG, { inner: `<path d="${E(41, 101, 6.4, 5)}" fill="${PG.d}"/>` }) },
    { id: 'body', name: '身體', svg: S => S.sh(cut(60, 90.4, 17.6, 17.4, 57), PEL, { inner: `<path d="${E(60, 104, 13, 6)}" fill="${PEL.d}"/>` }) },
    { id: 'strap', name: '郵包背帶', svg: S => `<path d="M45.6 78 L48.2 76.4 L77.6 99.6 L75.2 101.2 Z" fill="${C.oat.l}"/>` },
    { id: 'bag', name: '郵包', svg: S => `<path d="M73 97.4 h8.4 v5 h-8.4 Z" fill="#FBF7EE"/><path d="M73 97.4 l4.2 2.6 l4.2 -2.6" fill="none" stroke="${C.oat.l}" stroke-width=".7"/>` + S.sh(cut(77.4, 104, 7, 5.2, 58, 4), C.oat, { inner: `<path d="M68 98.8 H87 V102.8 H68 Z" fill="${C.oat.d}"/>` }) },
    { id: 'head', name: '頭', svg: S => S.sh(E(60, 60.4, 14, 13.2), PEL) },
    { id: 'cap', name: '郵差帽', svg: S => S.sh('M53.6 50.4 Q50 51.2 48.4 53.6 L55.4 52.8 Z', NAVY) + S.sh(cut(62.4, 47.4, 8.4, 4.4, 59, 4, 8), NAVY, { inner: `<path d="M52 49.4 L74 52.6 L74.6 49.6 L52.6 46.4 Z" fill="${RED}"/>` }) + dot(63.4, 43.6, 1.2, C.mustard.b) },
    { id: 'cheekL', name: '左腮紅', pair: 'cheekR', svg: S => dot(48.8, 65.6, 3.8, C.coral.b) },
    { id: 'cheekR', name: '右腮紅', pair: 'cheekL', svg: S => dot(71.2, 65.6, 3.8, C.coral.b) },
    { id: 'eyeL', name: '左眼', pair: 'eyeR', svg: S => bean(53.8, 60.6) },
    { id: 'eyeR', name: '右眼', pair: 'eyeL', svg: S => bean(66.2, 60.6) },
    { id: 'pouch', name: '嘴下的袋子（塞滿信會變大）', svg: S => S.o.full
      ? S.sh(cut(60, 82.4, 10.8, 10.4, 60), C.mustard, { inner: `<path d="M51.6 78 L59.6 75.6 L60.8 81.4 L52.8 83.8 Z M60.4 80.6 L68.2 79 L69 84.4 L61.2 86 Z" fill="#FBF7EE" stroke="${C.oat.l}" stroke-width=".7"/>` })
      : S.sh(cut(60, 78.6, 5.8, 7.6, 60), C.mustard) },
    { id: 'beak', name: '長嘴巴', svg: S => S.sh('M56.2 62.8 Q60 60.6 63.8 62.8 L62.4 85.4 Q60 89.4 57.6 85.4 Z', C.orange, { inner: `<path d="${E(60, 86.6, 2.8, 2.6)}" fill="${C.orange.l}"/>` }) }
  ] };

  /* 大餅舅舅（麵包師傅，小問的舅舅）：怪點 = 比頭還高的蓬蓬廚師帽、捲捲的八字鬍 */
  CHARS.baker = { name: '大餅舅舅', quirk: '比頭還高的蓬蓬廚師帽、八字鬍', box: [30, 14, 60, 100], kids: { head: ['earL', 'earR', 'hair', 'hat', 'eyeL', 'eyeR', 'browL', 'browR', 'cheekL', 'cheekR', 'nose', 'mustache', 'mouth'] }, parts: [
    { id: 'footL', name: '左腳', pair: 'footR', svg: S => S.sh(E(53.4, 110.6, 6, 2.6), C.hair) },
    { id: 'footR', name: '右腳', pair: 'footL', svg: S => S.sh(E(66.6, 110.6, 6, 2.6), C.hair) },
    { id: 'armL', name: '左手', pair: 'armR', svg: S => S.sh(cut(41, 93.4, 4.4, 9.6, 61, 2, 14), C.mustard) + S.sh(E(39.4, 103.2, 3.2), C.skin) },
    { id: 'armR', name: '右手', pair: 'armL', svg: S => S.sh(cut(79, 93.4, 4.4, 9.6, 62, 2, -14), C.mustard) + S.sh(E(80.6, 103.2, 3.2), C.skin) },
    { id: 'body', name: '身體', svg: S => S.sh('M40.6 108.6 C40 90 47 79.6 60 79.6 C73 79.6 80 90 79.4 108.6 Q60 111.4 40.6 108.6 Z', C.mustard) },
    { id: 'apron', name: '圍裙', svg: S => `<path d="M50.4 85.6 L47.4 80.8 M69.6 85.6 L72.6 80.8" stroke="${C.cream.b}" stroke-width="2.2" stroke-linecap="round"/>` + S.sh('M49.4 85.4 H70.6 V107.8 Q60 110.2 49.4 107.8 Z', C.cream, { inner: `<rect x="55" y="94" width="10" height="6.4" rx="1" fill="none" stroke="${C.oat.b}" stroke-width="1"/><circle cx="52.6" cy="89.6" r=".9" fill="${C.cream.d}"/><circle cx="67" cy="104" r="1.1" fill="${C.cream.d}"/>` }) },
    { id: 'neck', name: '脖子', svg: S => S.sh(cut(60, 77.4, 5, 3.6, 63, 4), C.skin, { fill: C.skin.d }) },
    { id: 'earL', name: '左耳', pair: 'earR', svg: S => S.sh(E(43, 61, 3.2, 3.6), C.skin) },
    { id: 'earR', name: '右耳', pair: 'earL', svg: S => S.sh(E(77, 61, 3.2, 3.6), C.skin) },
    { id: 'head', name: '頭', svg: S => S.sh(E(60, 60, 17, 16.4), C.skin) },
    { id: 'hair', name: '鬢角', svg: S => S.sh(['M43.4 58.6 C43 51.6 45.6 47.6 49.4 46.4 L49 56 Z', 'M76.6 58.6 C77 51.6 74.4 47.6 70.6 46.4 L71 56 Z'], C.hair) },
    { id: 'hat', name: '廚師帽', svg: S => S.sh('M47.2 46.6 C38.4 44 37.6 30.4 47 29.6 C47.8 19.4 58 15.6 63.4 22 C68.4 16.4 79 19.6 77.6 29.8 C86 31.8 83.6 44.6 72.8 46.6 Z', C.cream, { inner: `<path d="M54.6 32 Q56 39 54.8 45.6 M65.4 32 Q64 39 65.2 45.6" stroke="${C.cream.d}" stroke-width="1.2" fill="none"/>` }) + S.sh(cut(60, 46.6, 14.6, 3.6, 64, 5), C.cream, { fill: '#F2EBDD' }) },
    { id: 'cheekL', name: '左腮紅', pair: 'cheekR', svg: S => dot(47.2, 66.4, 4.2, '#E3907A') },
    { id: 'cheekR', name: '右腮紅', pair: 'cheekL', svg: S => dot(72.8, 66.4, 4.2, '#E3907A') },
    { id: 'eyeL', name: '左眼', pair: 'eyeR', svg: S => bean(53.2, 61.2) },
    { id: 'eyeR', name: '右眼', pair: 'eyeL', svg: S => bean(66.8, 61.2) },
    { id: 'browL', name: '左眉毛', pair: 'browR', hide: true, svg: S => brow(53.2, 56.4) },
    { id: 'browR', name: '右眉毛', pair: 'browL', hide: true, svg: S => brow(66.8, 56.4) },
    { id: 'nose', name: '鼻子', svg: S => `<path d="M58.8 64 Q60 65.2 61.2 64" fill="none" stroke="${C.skin.l}" stroke-width="1" stroke-linecap="round"/>` },
    { id: 'mustache', name: '八字鬍', svg: S => `<path d="M60 66 C57.2 63.8 52.6 63.8 50.2 66.8 C49.6 67.6 50.2 68.6 51.2 68.2 C54 67.2 57 68.6 60 68 C63 68.6 66 67.2 68.8 68.2 C69.8 68.6 70.4 67.6 69.8 66.8 C67.4 63.8 62.8 63.8 60 66 Z" fill="${C.hair.b}"/>` },
    { id: 'mouth', name: '嘴巴', svg: S => S.o.mouth === 'o' ? `<ellipse cx="60" cy="71.4" rx="1.7" ry="2" fill="${INK}"/>` : `<path d="M57.8 70.4 Q60 72.4 62.2 70.4" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>` },
    { id: 'tray', name: '一盤麵包（端著才有）', svg: S => S.o.tray ? [47.6, 55.6, 64.4, 72.4].map((x, i) => S.sh(cut(x, 97.4, 4.4, 3.4, 65 + i), i === 2 ? BURNT : BUN)).join('') + S.sh(cut(60, 101.6, 21, 2.2, 69, 5), WOOD) : '' }
  ] };

  /* 鵝阿姨：怪點 = 長長的脖子、紅底粉點的領巾、頭頂一根捲毛；拿著記事板 */
  CHARS.goose = { name: '鵝阿姨', quirk: '長脖子、紅底粉點領巾、頭頂一根捲毛', box: [30, 22, 60, 94], kids: { head: ['tuft', 'eyeL', 'eyeR', 'cheekL', 'cheekR', 'beak', 'browL', 'browR'] }, parts: [
    { id: 'footL', name: '左腳', pair: 'footR', svg: S => S.sh(cut(55, 106, 1.2, 4.4, 73, 4), C.orange) + S.sh(cut(54, 111, 4.6, 1.9, 71), C.orange) },
    { id: 'footR', name: '右腳', pair: 'footL', svg: S => S.sh(cut(65, 106, 1.2, 4.4, 74, 4), C.orange) + S.sh(cut(66, 111, 4.6, 1.9, 72), C.orange) },
    { id: 'wingR', name: '右翅膀', pair: 'wingL', svg: S => S.sh(cut(77, 92, 5.4, 11, 75, 2, -16), GW, { inner: `<path d="${E(78.6, 101, 5.6, 4.6)}" fill="${GW.d}"/>` }) },
    { id: 'wingL', name: '左翅膀', pair: 'wingR', svg: S => S.sh(cut(43, 92, 5.4, 11, 76, 2, 16), GW, { inner: `<path d="${E(41.4, 101, 5.6, 4.6)}" fill="${GW.d}"/>` }) },
    { id: 'body', name: '身體', svg: S => S.sh(cut(60, 92, 17.4, 16.6, 77), C.cream) },
    { id: 'neck', name: '長脖子', svg: S => S.sh('M54.4 82 C54.6 68 53.8 58 55.4 49 H64.6 C66.2 58 65.4 68 65.6 82 Z', C.cream) },
    { id: 'scarf', name: '領巾', svg: S => S.sh('M64.6 79 L68.4 89 L62.4 87 Z', SCARF) + S.sh('M50.8 74.6 Q60 79.6 69.2 74.6 L69.4 79.6 Q60 85 50.6 79.6 Z', SCARF, { inner: [[54, 78.4], [60, 80.4], [66, 78.4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#F0B9A3"/>`).join('') }) },
    { id: 'board', name: '記事板', svg: S => `<g transform="rotate(-8 41.6 98.6)">` + S.sh(cut(41.6, 98.6, 6.4, 8.4, 78, 4), C.oat) + `<rect x="36.4" y="92" width="10.4" height="13" fill="#FBF7EE"/><path d="M38.4 96 H44.8 M38.4 99 H44.8 M38.4 102 H42.6" stroke="#9A8A6E" stroke-width=".8"/><rect x="39.1" y="88.8" width="5" height="2.6" rx=".8" fill="${WOOD.b}"/></g>` },
    { id: 'head', name: '頭', svg: S => S.sh(E(60, 43.4, 12.4, 11.6), C.cream) },
    { id: 'tuft', name: '頭頂捲毛', svg: S => `<path d="M60 31.8 C58.4 27.2 64.4 25.4 64.8 29.6" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>` },
    { id: 'cheekL', name: '左腮紅', pair: 'cheekR', svg: S => dot(51.4, 48.6, 3.4, C.coral.b) },
    { id: 'cheekR', name: '右腮紅', pair: 'cheekL', svg: S => dot(68.6, 48.6, 3.4, C.coral.b) },
    { id: 'eyeL', name: '左眼', pair: 'eyeR', svg: S => bean(55.2, 44.2) },
    { id: 'eyeR', name: '右眼', pair: 'eyeL', svg: S => bean(64.8, 44.2) },
    { id: 'browL', name: '左眉毛', pair: 'browR', hide: true, svg: S => brow(55.2, 39.4) },
    { id: 'browR', name: '右眉毛', pair: 'browL', hide: true, svg: S => brow(64.8, 39.4) },
    { id: 'beak', name: '嘴喙', svg: S => S.sh(cut(60, 49.2, 4.2, 2.6, 79, 3), C.mustard) + `<path d="M58.6 48.4 h2.8" stroke="${C.mustard.l}" stroke-width=".7" stroke-linecap="round"/>` }
  ] };

  /* 阿殼（寄居蟹，鏡子島）：怪點 = 背上的殼會換（螺殼、杯子、水桶，或沒有殼）；一大一小的螯 */
  const SHELLS = {
    spiral: S => S.sh('M45 110 C38 85 58 66 80 70 C96 73 102 92 95 105 C90 112 62 113 45 110 Z', PINK, { inner: `<path d="M80 89 a3.6 3.6 0 1 1 3.6 3.6 a7.2 7.2 0 1 1 -7.2 -7.2 a11.6 11.6 0 1 1 11.6 11.6" fill="none" stroke="${PINK.l}" stroke-width="1.6" stroke-linecap="round"/>` }),
    cup: S => S.st('M96.6 84.4 C105 82 106.4 99.4 96.6 98.6', CUP, 3) + S.sh(cut(78, 92, 19, 15.6, 81, 4), CUP, { inner: `<path d="${E(59.6, 92, 4.4, 15)}" fill="${CUP.d}"/>` + [[72, 84], [86, 96], [77, 102], [90, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#FBF7EE"/>`).join('') }),
    bucket: S => S.st('M62 74 Q78 56 94 74', WOOD, 1.6) + S.sh('M56 74 H100 L95 110 H61 Z', C.sea, { inner: `<path d="M56 84 H100 M56 100 H100" stroke="#FBF7EE" stroke-width="2.4"/>` }),
    none: S => ''
  };
  const CLOUD = 'M2.8 11.2 C1.4 5.6 7 2.8 11.2 4.9 C13.3 0 21 0 22.4 4.9 C26.6 4.2 29.4 8.4 26.6 11.9 Z';
  CHARS.hermit = { name: '阿殼', quirk: '背上的殼會換（螺殼、杯子、水桶）、一大一小的螯', box: [12, 54, 96, 62], kids: { body: ['cheekL', 'cheekR', 'mouth'] }, parts: [
    { id: 'shell', name: '殼（螺殼／杯子／水桶）', svg: S => (SHELLS[S.o.shell] || SHELLS.spiral)(S) },
    { id: 'legs', name: '腳', svg: S => S.sh([cut(33.6, 108.6, 5, 1.6, 82, 2, 28), cut(42, 110.4, 4.6, 1.6, 83, 2, 8), cut(51, 110.4, 4.4, 1.6, 84, 2, -14)], C.coral, { fill: C.coral.d }) },
    { id: 'stalkL', name: '左眼柄', pair: 'stalkR', svg: S => S.sh(cut(37.6, 84, 1.2, 4.6, 85, 4, -8), C.coral, { fill: C.coral.d }) },
    { id: 'stalkR', name: '右眼柄', pair: 'stalkL', svg: S => S.sh(cut(48.4, 84, 1.2, 4.6, 86, 4, 8), C.coral, { fill: C.coral.d }) },
    { id: 'body', name: '身體', svg: S => S.sh(cut(43, 96.6, 14.6, 11, 87), C.coral) },
    { id: 'clawL', name: '大螯', svg: S => `<g transform="translate(25.4 95) scale(-1.05 1.05) rotate(-6)">${S.sh(PINCER, C.coral)}</g>` },
    { id: 'clawR', name: '小螯', svg: S => S.sh(E(57.6, 104.4, 4.2, 2.8), C.coral, { fill: C.coral.d }) },
    { id: 'eyeL', name: '左眼', pair: 'eyeR', svg: S => S.sh(E(36.8, 78.4, 3.2), C.coral) + bean(36.8 + (S.o.cold ? -.9 : 0), 78.8) },
    { id: 'eyeR', name: '右眼', pair: 'eyeL', svg: S => S.sh(E(49.2, 78.4, 3.2), C.coral) + bean(49.2 + (S.o.cold ? -.9 : 0), 78.8) },
    { id: 'goggles', name: '蛙鏡（游泳才有）', svg: S => S.o.swim ? `<g fill="#A9D8D3" fill-opacity=".45" stroke="${C.navy}" stroke-width="1.4"><circle cx="36.8" cy="78.6" r="4.6"/><circle cx="49.2" cy="78.6" r="4.6"/></g><path d="M41.4 78.4 H44.6" stroke="${C.navy}" stroke-width="1.4"/>` : '' },
    { id: 'cheekL', name: '左腮紅', pair: 'cheekR', svg: S => dot(35, 99.6, 3.4) },
    { id: 'cheekR', name: '右腮紅', pair: 'cheekL', svg: S => dot(51, 99.6, 3.4) },
    { id: 'mouth', name: '嘴巴', svg: S => S.o.cold ? `<path d="M41 101.2 H45" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>` : `<path d="M40.8 100.8 Q43 102.6 45.2 100.8" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>` },
    { id: 'tag', name: '名牌（有名字才有）', svg: S => S.o.tag ? `<g transform="translate(70 100) rotate(-6)"><rect x="-1" y="0" width="22" height="9.4" rx="2" fill="#FBF7EE" stroke="${INK}" stroke-width=".8"/><text x="10" y="7" text-anchor="middle" font-family="Huninn,sans-serif" font-size="6.4" fill="${RED}">${S.o.tag}</text></g>` : '' },
    { id: 'forget', name: '忘記的雲（忘記才有）', svg: S => S.o.forget ? `<g transform="translate(13 58)"><path d="${CLOUD}" fill="#FBF7EE" stroke="${INK}" stroke-width=".9"/><text x="15" y="11.4" text-anchor="middle" font-family="Huninn,sans-serif" font-size="8" fill="${RED}">?</text></g>` : '' }
  ] };
  CHARS.hermit.pose = O => O.shy ? { tf: Object.fromEntries(['legs', 'stalkL', 'stalkR', 'body', 'clawL', 'clawR', 'eyeL', 'eyeR', 'goggles', 'cheekL', 'cheekR', 'mouth'].map(k => [k, 'translate(0 6)'])) } : {};

  CHARS.gaga.pose = O => O.sorry ? { tf: Object.fromEntries(['head', 'cheekL', 'cheekR', 'eyeL', 'eyeR', 'browL', 'browR', 'beak'].map(k => [k, 'translate(1.4 4.2) rotate(-10 60 70)'])), show: ['browL', 'browR'] } : {};

  /* 使用者在編輯器排好的排法，直接烤進零件裡（v = 第幾版；編輯器存的排法換版就重來）
   * 大餅舅舅 v3（2026-12-15）：兩眼各往外 0.65
   * 小問 v3（2026-12-15）：兩眼各往外 0.8
   * 鵝阿姨 v3（2026-12-15）：領巾往下 1
   * 阿殼 v3（2026-12-15）：大螯往上舉 7、腮紅放大 1.28 往上往外、嘴往上 5
   * 海草阿媽 v2（2026-12-15）：頭放到殼後面，臉上五官往前一點，眼皮放寬下移，嘴往上 3.4
   * 小螃蟹 v2（2026-12-15）：兩隻螯往上舉（大螯轉 96 度、小螯轉 -101 度），手臂跟著轉，腮紅放大 1.26 往外
   * 小螃蟹 v4（2026-12-15）：第二次排（疊在 v2 上面）：腮紅往上 2、嘴往上 7.8
   * 嘎嘎 v2（2026-12-15）：頭、耳機、五官往下 2.6，腮紅往中間收 1.4，右腮紅放到頭帶後面
   * 慢慢 v2（2026-12-15）：頭和臉往後下移、脖子往後 2，圍巾轉 14.5 度往前
   * 海獺奶奶 v2（2026-12-15）：頭和五官整組往下 9.6，眼睛和眼鏡再低 1.5，圍巾壓扁一點 */
  const LAYOUTS = { otter: {"order":["tail","footL","footR","body","scarf","pawL","pawR","earL","earR","bun","head","muzzle","whiskers","cheekL","cheekR","eyeL","eyeR","glasses","browL","browR","nose","mouth"],"it":{"scarf":{"tx":0.3,"ty":0.4,"sy":0.932,"c":[60,87]},"earL":{"tx":-0.42,"ty":9.64,"c":[43,43]},"earR":{"tx":-0.42,"ty":9.64,"c":[77,43]},"bun":{"tx":-0.42,"ty":9.64,"c":[60,37]},"head":{"tx":-0.42,"ty":9.64,"c":[60,55]},"muzzle":{"tx":-0.42,"ty":9.64,"c":[60,63.6]},"whiskers":{"tx":-0.42,"ty":9.64,"c":[60,64.3]},"cheekL":{"tx":-0.42,"ty":9.64,"c":[44.4,61.6]},"cheekR":{"tx":-0.42,"ty":9.64,"c":[75.6,61.6]},"eyeL":{"tx":-0.08,"ty":11.18,"c":[50,55]},"eyeR":{"tx":0.08,"ty":11.18,"c":[70,55]},"glasses":{"tx":-0.37,"ty":11.07,"c":[60,55]},"browL":{"tx":-0.42,"ty":9.64,"c":[50,48.2]},"browR":{"tx":-0.42,"ty":9.64,"c":[70,48.2]},"nose":{"tx":-0.42,"ty":9.64,"c":[60,60.7]},"mouth":{"tx":-0.42,"ty":9.64,"c":[60,63.67]}}},
    manman: {"order":["tail","legFarB","legFarF","neck","shell","rim","legB","legF","scarf","head","cheekL","cheekR","eyeL","eyeR","glasses","mouth"],"it":{"neck":{"tx":-2.08,"ty":0.09,"c":[96.42,87.59]},"scarf":{"tx":4.61,"ty":-0.33,"r":14.5,"c":[94.9,91.8]},"head":{"tx":-4.72,"ty":4.57,"c":[109.43,70.41]},"cheekL":{"tx":-5.2,"ty":4.29,"c":[100,78.8]},"cheekR":{"tx":-4.31,"ty":4.67,"c":[120.2,78.4]},"eyeL":{"tx":-4.79,"ty":4.52,"c":[104.6,74.45]},"eyeR":{"tx":-3.42,"ty":4.67,"c":[115.6,74.45]},"glasses":{"tx":-4.05,"ty":4.48,"c":[109.9,73.4]},"mouth":{"tx":-4.92,"ty":3.25,"c":[110.6,81.2]}}},
    gaga: {"order":["legL","legR","body","wingR","wingL","mic","head","cheekR","band","cheekL","cupL","cupR","eyeL","eyeR","browL","browR","beak"],"it":{"head":{"ty":2.58,"c":[60,57]},"band":{"tx":0.19,"ty":2.88,"c":[60,51.03]},"cupL":{"ty":2.58,"c":[43.4,60]},"cupR":{"ty":2.58,"c":[76.6,60]},"cheekL":{"tx":1.39,"ty":2.4,"c":[49,67.4]},"cheekR":{"tx":-1.39,"ty":2.4,"c":[71,67.4]},"eyeL":{"ty":2.58,"c":[52,61.6]},"eyeR":{"ty":2.58,"c":[68,61.6]},"browL":{"ty":2.58,"c":[52,56.4]},"browR":{"ty":2.58,"c":[68,56.4]},"beak":{"ty":2.58,"c":[60,66.8]}}},
    crab: [{"order":["legsL","legsR","armL","armR","stalkL","stalkR","body","clawL","clawR","eyeL","eyeR","cheekL","cheekR","mouth"],"it":{"armL":{"tx":-1.47,"ty":-0.22,"sx":1.084,"sy":0.737,"r":37.5,"c":[41.39,95.59]},"armR":{"r":-68.6,"c":[79,97.01]},"clawL":{"tx":1.59,"ty":-6.6,"sx":1.028,"sy":1.028,"r":96.2,"c":[32.1,88.38]},"clawR":{"tx":-3.38,"ty":-4.11,"r":-101.2,"c":[85.92,92.94]},"cheekL":{"tx":-2.12,"ty":-0.07,"sx":1.262,"sy":1.262,"c":[48.6,101.6]},"cheekR":{"tx":2.12,"ty":-0.07,"sx":1.262,"sy":1.262,"c":[71.4,101.6]}}},
      {"order":["legsL","legsR","armL","armR","stalkL","stalkR","body","clawL","clawR","eyeL","eyeR","cheekL","cheekR","mouth"],"it":{"cheekL":{"tx":-0.26,"ty":-2.14,"c":[46.48,101.53]},"cheekR":{"tx":0.26,"ty":-2.14,"c":[73.52,101.53]},"mouth":{"tx":0.25,"ty":-7.75,"c":[60,103]}}}],
    grandma: {"order":["flipBack","head","weeds","shell","drape","bits","rim","flipFront","cheekL","cheekR","eyeL","eyeR","lids","mouth"],"it":{"bits":{"tx":-1.04,"ty":1.6,"c":[84.6,44.9]},"cheekL":{"tx":1.08,"ty":1.42,"c":[134.4,84.4]},"cheekR":{"tx":2.4,"ty":0.9,"c":[155.2,83.6]},"eyeL":{"tx":1.03,"ty":-0.23,"c":[139.4,79]},"eyeR":{"tx":2.64,"ty":-0.11,"c":[150.6,79]},"lids":{"tx":2,"ty":3.16,"sx":1.129,"r":0.4,"c":[144.9,74.1]},"mouth":{"tx":0.75,"ty":-3.39,"c":[146.2,88.85]}}},
    hermit: {"order":["shell","legs","stalkL","stalkR","body","clawL","clawR","eyeL","eyeR","cheekL","cheekR","mouth"],"it":{"clawL":{"tx":-2.85,"ty":-6.96,"c":[26.18,94.82]},"clawR":{"tx":0.71,"ty":-0.76,"c":[57.6,104.4]},"cheekL":{"tx":-3.09,"ty":-4.08,"sx":1.275,"sy":1.275,"c":[35,99.6]},"cheekR":{"tx":3.09,"ty":-4.08,"sx":1.275,"sy":1.275,"c":[51,99.6]},"mouth":{"tx":-0.12,"ty":-5.16,"c":[43,101.25]}}},
    goose: {"order":["footL","footR","wingR","wingL","body","neck","scarf","board","head","tuft","cheekL","cheekR","eyeL","eyeR","browL","browR","beak"],"it":{"scarf":{"tx":-0.1,"ty":1.08,"c":[60,81.8]}}},
    xiaowen: {"order":["footL","footR","armL","armR","body","strap","bag","kerchief","earL","earR","head","hair","stem","beret","cheekL","cheekR","eyeL","eyeR","browL","browR","nose","mouth"],"it":{"eyeL":{"tx":-0.79,"ty":0.09,"c":[51.4,66.6]},"eyeR":{"tx":0.79,"ty":0.09,"c":[68.6,66.6]}}},
    baker: {"order":["footL","footR","armL","armR","body","apron","neck","earL","earR","head","hair","hat","cheekL","cheekR","eyeL","eyeR","browL","browR","nose","mustache","mouth"],"it":{"eyeL":{"tx":-0.65,"ty":0.09,"c":[53.2,61.2]},"eyeR":{"tx":0.65,"ty":0.09,"c":[66.8,61.2]}}} };
  const wrapT = (t, inner) => { const [cx, cy] = t.c;
    return `<g transform="translate(${cx + (t.tx || 0)} ${cy + (t.ty || 0)}) rotate(${t.r || 0}) scale(${t.sx ?? 1} ${t.sy ?? 1}) translate(${-cx} ${-cy})">${inner}</g>`; };
  const withMissing = (order, parts) => { const o = order.filter(k => parts.some(p => p.id === k));
    parts.forEach((p, i) => { if (o.includes(p.id)) return; const prev = parts.slice(0, i).reverse().find(q => o.includes(q.id)); o.splice(prev ? o.indexOf(prev.id) + 1 : 0, 0, p.id); });
    return o; };
  // 一個角色可以排好幾次（陣列）：後一次的排法疊在前一次上面
  for (const id in LAYOUTS) { const ch = CHARS[id], Ls = [].concat(LAYOUTS[id]); ch.v = 2 + Ls.length;   // v3：加了遊戲用的姿勢零件；之後每多排一次 +1
    for (const L of Ls) ch.parts = withMissing(L.order, ch.parts).map(k => ch.parts.find(p => p.id === k))
      .map(p => L.it[p.id] ? { ...p, svg: (fn => S => wrapT(L.it[p.id], fn(S)))(p.svg) } : p); }

  /* 遊戲用的錯位墨線（跟 web/js 的 mis() 一樣：深墨色、1.3 寬、往左上錯開 2.5）
   * 只描這些大塊的外輪廓，而且是斷斷續續的，像印刷沒對準；臉上的東西不錯開 */
  const MIS = { xiaowen: ['beret', 'body'], manman: ['shell', 'legB'], gaga: ['body', 'wingL'],
    otter: ['body', 'tail'], crab: ['body', 'clawL', 'clawR'], grandma: ['shell', 'flipBack'],
    aka: ['body', 'wingL'], baker: ['hat', 'body'], goose: ['body', 'wingL'], hermit: ['shell', 'clawL'] };
  const inkKit = (on, o) => ({ line: false, o, st: () => '',
    sh: (ds, c, o = {}) => !on() || o.line === false ? '' : (Array.isArray(ds) ? ds : [ds]).map((d, i) => { const k = Math.round(rnd(d.length + i) * 60);
      return `<path data-ink="${k}" d="${d}"/>`; }).join('') });
  // 臉的範圍：整顆頭；沒有頭的（小螃蟹）用眼睛那一區、嘴巴腮紅那一區（錯位線一律不能畫進來）
  const FACE = [['head'], ['eyeL', 'eyeR', 'glasses', 'lids', 'browL', 'browR'], ['cheekL', 'cheekR', 'mouth', 'nose', 'beak', 'pouch', 'muzzle', 'whiskers', 'mustache']];
  // 在瀏覽器裡量每塊輪廓（含旋轉縮放），只留朝左上的那一段弧，而且避開臉
  function arcs(ink, body) {
    if (typeof document === 'undefined') return '';
    const NSV = 'http://www.w3.org/2000/svg', tmp = document.createElementNS(NSV, 'svg');
    tmp.setAttribute('style', 'position:absolute;left:0;top:0;width:10px;height:10px;visibility:hidden;overflow:visible');
    document.body.appendChild(tmp); tmp.innerHTML = `<g>${body}</g><g>${ink}</g>`;
    const out = inkCore([...tmp.querySelectorAll('path[data-ink]')], [...tmp.querySelectorAll('[data-p]')], FACE, null);
    tmp.remove();
    return out;
  }
  // els：要描的輪廓 path；faces：有 data-p 的群組（用來找臉）；ref：座標以它為準（null = 最外層 svg）
  function inkCore(els, faces, FACES, ref) {
    const inv = ref ? ref.getCTM().inverse() : null;
    const M = el => { const m = el.getCTM(); return inv ? inv.multiply(m) : m; };
    const zones = FACES.map(ids => { let b = null;
      for (const g of faces) { if (!ids.includes(g.dataset.p)) continue; const r = g.getBBox(), m = M(g);
        if (!r.width && !r.height) continue;
        for (const [x, y] of [[r.x, r.y], [r.x + r.width, r.y], [r.x, r.y + r.height], [r.x + r.width, r.y + r.height]]) {
          const X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f; b = b ? [Math.min(b[0], X), Math.min(b[1], Y), Math.max(b[2], X), Math.max(b[3], Y)] : [X, Y, X, Y]; } }
      return b && { cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2, rx: (b[2] - b[0]) / 2 * 1.12 + 2.5, ry: (b[3] - b[1]) / 2 * 1.12 + 2.5 }; }).filter(Boolean);
    // 錯開以後（往左上 2.5）落在臉上的點不要
    const onFace = (x, y) => zones.some(z => ((x - 2.5 - z.cx) / z.rx) ** 2 + ((y - 2.5 - z.cy) / z.ry) ** 2 <= 1);
    let out = '';
    for (const el of els) {
      const m = M(el), L = el.getTotalLength(), N = 160, P = [];
      for (let i = 0; i < N; i++) { const q = el.getPointAtLength(L * i / N); P.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f]); }
      const xs = P.map(p => p[0]), ys = P.map(p => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
      const rx = (Math.max(...xs) - Math.min(...xs)) / 2 || 1, ry = (Math.max(...ys) - Math.min(...ys)) / 2 || 1;
      const aim = -2.36 + (+(el.dataset.ink || 30) / 60 - .5) * .5, span = 1.15;       // 左上方，每塊稍微不同
      const keep = P.map(([x, y]) => { let d = Math.atan2((y - cy) / ry, (x - cx) / rx) - aim; d = Math.atan2(Math.sin(d), Math.cos(d)); return Math.abs(d) <= span && !onFace(x, y); });
      let st = keep.indexOf(false); if (st < 0) st = 0;
      let run = [];
      const flush = () => { if (run.length > 6) out += `<path d="M${run.map(p => p.map(f).join(' ')).join(' L')}"/>`; run = []; };
      for (let k = 1; k <= N; k++) { const i = (st + k) % N; if (keep[i]) run.push(P[i]); else flush(); }
      flush();
    }
    return `<g fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity=".85">${out}</g>`;
  }
  const onlyInk = h => h.replace(/<(path|circle|ellipse|rect|text)\b(?![^>]*data-ink)[^>]*\/>/g, '').replace(/<text\b[\s\S]*?<\/text>/g, '');

  // 套用編輯器的排法（以零件外框中心縮放旋轉；中心要在瀏覽器裡量，所以排法裡附 c）
  // o.tf：動畫用，每個零件最外層再套一個 transform（例如 { head: 'rotate(5 92 92)' }）
  // o.opt：遊戲原本的選項（例如 { mark: '!' }、{ sleepy: true }、{ paper: true }、{ shell: 'cup', tag: '阿杯' }）
  function svg(id, o = {}) {
    const ch = CHARS[id], O = o.opt || {}, pose = ch.pose ? ch.pose(O) : {};
    const draw = (S, ink) => { const L = o.layout || {};
      const order = withMissing(L.order || ch.parts.map(p => p.id), ch.parts);
      return order.map(k => { const p = ch.parts.find(q => q.id === k), t = (L.it || {})[k] || {};
        if (((t.hide ?? p.hide) && !(pose.show || []).includes(k)) || (pose.hide || []).includes(k)) return '';
        S.cur = k; let inner = p.svg(S); if (ink) inner = onlyInk(inner);
        if (t.c) inner = wrapT(t, inner);
        if (pose.tf && pose.tf[k]) inner = `<g transform="${pose.tf[k]}">${inner}</g>`;
        if (o.tf && o.tf[k]) inner = `<g transform="${o.tf[k]}">${inner}</g>`;
        return ink ? inner : `<g data-p="${k}">${inner}</g>`;
      }).join(''); };
    if (o.mis) { const I = inkKit(() => MIS[id].includes(I.cur), O);
      const body = draw(Object.assign(kit(false), { o: O }), false);
      return body + `<g transform="translate(-2.5 -2.5)">${arcs(draw(I, true), body)}</g>`; }
    return draw(Object.assign(kit(o.line !== false), { o: O }), false);
  }
  // 已經畫在畫面上的角色（例如 kuai4 的快快）加錯位線：parts = 要描的零件 data-p，face = 臉的零件 data-p
  function misOverlay(root, parts, face) {
    const pick = id => [...root.querySelectorAll(`[data-p="${id}"] path`)].find(e => !e.closest('clipPath'));
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', 'translate(-2.5 -2.5)'); g.setAttribute('data-p', 'mis');
    g.innerHTML = inkCore(parts.map(pick).filter(Boolean), [...root.querySelectorAll('[data-p]')], [face], root);
    root.appendChild(g); return g;
  }
  window.VILLAGE = { CHARS, svg, kit, C, misOverlay };
})();
