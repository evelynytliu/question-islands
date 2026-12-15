/* 快快（松鼠）定案造型 v1（2026-12-15）：使用者在「快快造型編輯器.html」親手排的正面。
 * 底子是 kuai3.js 的方向一（小栗子頭、頂端一撮捲毛、圓耳朵、豆豆眼），尾巴換成方向二的 S 形尾巴（不用雲朵）。
 * 線條預設同色系（line: true）。kuai3.js 保留不動。
 *
 * 正面：每個零件套上使用者排的位置和大小（LAYOUT，跟編輯器「複製排法」的格式一樣，
 *       以零件自己的中心縮放）。動畫用的群組包在 LAYOUT 裡面，所以眨眼、耳朵、眉毛的支點都跟著零件走。
 * 側面：使用者還沒排，先照正面的改法估（腮紅放大、眼睛扁一點、五官往下）。
 *
 *   const k = KUAI4({ view: 'front', line: true });   // view: 'front' | 'side'
 *   k.set({ x, y, s, t, ... })   欄位和 kuai3.js 一樣
 * 錨點、大小和舊版一樣（120×120，錨點在腳下 52,112）。
 */
(() => {
  const R = RIG;
  const COL = {
    coral: { b: '#D9826A', d: '#C46F58', l: '#9A4B38' },
    oat: { b: '#C9AE86', lt: '#E8DABF', d: '#B39670', l: '#86694A' },
    cream: { b: '#F7F1E5', l: '#9A4B38' },
    mustard: { b: '#E9C15F', d: '#D3A845', l: '#A68327' },
    acorn: { b: '#B3966C', l: '#6E5638' }, cap: { b: '#8A6E4B', l: '#5E4A32' },
    red: '#B8533D', ink: '#2F2E38'
  };
  const LW = 1.3;
  // 使用者排的正面（2026-12-15，從編輯器複製）
  const LAYOUT = {"tail":{"tx":-5.66,"ty":-1.26},"footL":{"tx":16.6,"ty":0},"footR":{"tx":-16.6,"ty":0},"torso":{"tx":0,"ty":-2.1,"sx":1.05},"belly":{"tx":-0.01,"ty":-2.1},"scarfTail":{"tx":0,"ty":0},"scarf":{"tx":0,"ty":1.4},"earL":{"tx":-5.5,"ty":5.6},"earR":{"tx":5.5,"ty":5.6},"head":{"tx":0,"ty":2.1,"sx":1.202},"muzzle":{"tx":0,"ty":3.5},"cheekL":{"tx":-4.8,"ty":2.1,"sx":2.65,"sy":2.65},"cheekR":{"tx":4.8,"ty":2.1,"sx":2.65,"sy":2.65},"eyeL":{"tx":-3.5,"ty":4.8,"sx":1.17,"sy":0.85},"eyeR":{"tx":3.5,"ty":4.8,"sx":1.17,"sy":0.85},"nose":{"tx":0,"ty":2.8},"mouth":{"tx":0,"ty":2.1}};
  // 每個零件縮放的中心（編輯器裡零件外框的中心）
  const CEN = { torso: [52.231, 95.145], head: [52, 59.903], cheekL: [42.4, 69.4], cheekR: [61.6, 69.4], eyeL: [47, 64], eyeR: [57, 64] };
  const L = id => { const t = LAYOUT[id] || {}, [cx, cy] = CEN[id] || [0, 0], sx = t.sx || 1, sy = t.sy || 1, tx = t.tx || 0, ty = t.ty || 0;
    return sx === 1 && sy === 1 ? `translate(${tx} ${ty})` : `translate(${cx + tx} ${cy + ty}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`; };
  const W = (id, inner) => `<g transform="${L(id)}">${inner}</g>`;
  const f = v => (+v).toFixed(2);
  const E = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)} Z`;
  // 一串點 → 平順的封閉曲線（Catmull-Rom）
  const smooth = pts => {
    const n = pts.length; let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d + 'Z';
  };
  // 手剪的圓角形：nn = 2 是橢圓，越大越方；amt 是邊緣不完美的程度
  const cut = (cx, cy, rx, ry, seed = 1, nn = 2, amt = .006, rot = 0) => {
    const N = nn > 2 ? 24 : 16, pts = [], cr = Math.cos(rot * Math.PI / 180), sr = Math.sin(rot * Math.PI / 180);
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = 1 + (R.rnd(seed * 31 + i) - .5) * 2 * amt;
      const x = Math.sign(c) * Math.pow(Math.abs(c), 2 / nn) * rx * k, y = Math.sign(s) * Math.pow(Math.abs(s), 2 / nn) * ry * k;
      pts.push([cx + x * cr - y * sr, cy + x * sr + y * cr]);
    }
    return smooth(pts);
  };

  // 一組形狀：B 版先畫一層深色外框（往外 LW），再蓋上色塊；好幾塊疊在一起只會留下外圍的線
  function kit(line) {
    const u = R.id('k4_');
    let n = 0;
    const sh = (ds, c, o = {}) => {
      const arr = Array.isArray(ds) ? ds : [ds], fill = o.fill || c.b;
      // 不畫線時，外框那一圈改成色塊本身的顏色：輪廓大小和有線版一樣，角色不會變瘦
      const oc = line ? c.l : fill;
      const ol = o.line !== false ? arr.map(d => `<path d="${d}" fill="${oc}" stroke="${oc}" stroke-width="${LW * 2}" stroke-linejoin="round"/>`).join('') : '';
      const body = arr.map(d => `<path d="${d}" fill="${fill}"/>`).join('');
      if (!o.inner) return ol + body;
      const cid = `${u}c${++n}`;
      return `<clipPath id="${cid}">${arr.map(d => `<path d="${d}"/>`).join('')}</clipPath>${ol}${body}<g clip-path="url(#${cid})">${o.inner}</g>`;
    };
    return { sh, line, u };
  }

  /* 尾巴 */
  // dir 1：一朵雲（幾個圓疊起來），裡面用淺色的弧線當毛的圖案；puff 時整朵膨起來
  const CLOUD = [[71, 99, 15], [86, 85, 19], [78, 62, 19], [93, 44, 16], [80, 27, 12.5]];
  function cloudTail(K, puff, side) {
    const k = 1 + .22 * puff, sp = 1 + .1 * puff, bx = 64, by = 102;
    const cs = CLOUD.map(([x, y, r]) => [bx + (x - bx) * sp, by + (y - by) * sp, r * k]).map(([x, y, r]) => [side ? 104 - x : x, y, r]);
    const arcs = cs.map(([x, y, r], i) => {
      const m = side ? -1 : 1, rr = r * .58;
      return `<path d="M${f(x - .52 * r * m)} ${f(y + .1 * r)} A${f(rr)} ${f(rr)} 0 0 ${side ? 0 : 1} ${f(x + .22 * r * m)} ${f(y - .52 * r)}" fill="none" stroke="${COL.oat.lt}" stroke-width="2.3" stroke-linecap="round"/>`;
    }).join('');
    return K.sh(cs.map(([x, y, r], i) => cut(x, y, r, r, 40 + i)), COL.oat, { inner: arcs });
  }
  // dir 2：S 形的蓬尾巴，尾端圓的；裡面一道淺色的毛（平塗）。puff 時變粗
  // 中線彎得夠緩（任何地方的彎曲半徑都比尾巴半寬大，膨起來也是），內側才不會折出尖角；兩段接頭的方向一致
  // 第三段是尖端往回勾（使用者說勾的地方線條可以有轉折）
  const BAND = [[[63, 104], [99, 107], [110, 74], [96, 55]], [[96, 55], [85, 40], [75.8, 35.5], [71.5, 23.4]], [[71.5, 23.4], [68.5, 15.1], [69, 7], [76, 3]]];
  function bandTail(K, puff, side) {
    const bz = (p, k) => { const [a, b, c, d] = p, m = 1 - k; return [0, 1].map(j => m * m * m * a[j] + 3 * m * m * k * b[j] + 3 * m * k * k * c[j] + k * k * k * d[j]); };
    const at = s => { const n = BAND.length, i = Math.min(n - 1, Math.floor(s * n)), p = bz(BAND[i], s * n - i); return side ? [104 - p[0], p[1]] : p; };
    // 最胖的地方（三成處）18，尖端 9.5
    const W = s => (s < .3 ? 7.5 + 10.5 * Math.sin(s / .3 * Math.PI / 2) : 18 - 8.5 * (s - .3) / .7) * (1 + .35 * puff);
    const nrm = s => { const q = at(Math.min(1, s + .002)), o = at(Math.max(0, s - .002)); const tx = q[0] - o[0], ty = q[1] - o[1], l = Math.hypot(tx, ty) || 1; return [-ty / l, tx / l, tx / l, ty / l]; };
    // 很密地取兩側的邊，再磨順（彎得急的內側不會折出尖角），最後抽稀畫成平順曲線
    const relax = (pts, n) => { for (let k = 0; k < n; k++) pts = pts.map((p, i) => i === 0 || i === pts.length - 1 ? p : [(pts[i - 1][0] + 2 * p[0] + pts[i + 1][0]) / 4, (pts[i - 1][1] + 2 * p[1] + pts[i + 1][1]) / 4]); return pts; };
    const thin = (pts, k) => pts.filter((_, i) => i % k === 0 || i === pts.length - 1);
    const N = 120, A = [], B = [];
    for (let i = 0; i <= N; i++) { const s = i / N, p = at(s), [nx, ny] = nrm(s), w = W(s); A.push([p[0] + nx * w, p[1] + ny * w]); B.push([p[0] - nx * w, p[1] - ny * w]); }

    // 兩頭都是圓的
    const capAt = (s, dir, n = 6) => { const p = at(s), [nx, ny, tx, ty] = nrm(s), w = W(s), out = [];
      for (let k = 1; k < n; k++) { const an = Math.PI * k / n, c = Math.cos(an), sn = Math.sin(an); out.push([p[0] + (nx * c + tx * sn * dir) * w, p[1] + (ny * c + ty * sn * dir) * w]); } return out; };
    // 尾端的圓頭跟兩側一起磨，接縫才順
    const chain = relax(A.concat(capAt(1, 1, 40), B.slice().reverse()), 45);
    const shape = smooth(thin(chain, 6).concat(capAt(0, -1).reverse()));
    // 裡面那道淺色的毛：靠外側、兩頭收尖
    const sA = [], sB = [], sg = side ? -1 : 1; // 淺色那道毛
    for (let i = 0; i <= 60; i++) { const s = .1 + .76 * i / 60, p = at(s), [mx, my] = nrm(s), w = W(s), h = w * .26 * Math.pow(Math.sin(Math.PI * i / 60), .6), c = w * .3 * sg; sA.push([p[0] + mx * (c + h), p[1] + my * (c + h)]); sB.push([p[0] + mx * (c - h), p[1] + my * (c - h)]); }
    const stripe = `<path d="${smooth(thin(relax(sA, 20), 5).concat(thin(relax(sB, 20), 5).reverse()))}" fill="${COL.oat.lt}"/>`;
    return K.sh(shape, COL.oat, { inner: stripe });
  }


  /* 頭的外形 */
  // dir 1：栗子形，頂端一撮往右捲的毛（p 膨起來）
  const chestnut = (p = 0, side = false) => {
    const k = 1 + .45 * p, T = (x, y) => [52.6 + (x - 52.6) * k, 47 + (y - 47) * k];
    const [a, b, c, d, e, g] = [T(49.4, 44.2), T(50, 41.2), T(53, 40.4), T(55.8, 39.8), T(57.6, 42.2), T(56, 43.6)];
    if (!side) return `M52 79.5 C42.4 79.5 36 74.4 36 66.2 C36 57.6 42.6 50.4 50.2 47 C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])} C${f(d[0])} ${f(d[1])} ${f(e[0])} ${f(e[1])} ${f(g[0])} ${f(g[1])} C55 44.4 54.4 45.6 55 47 C62.2 50.6 68 57.8 68 66.2 C68 74.4 61.6 79.5 52 79.5 Z`;
    // 側面：和正面一樣低、一樣圓的栗子頭，前面一個圓圓的口鼻（米色那塊就是這裡，剪在頭的形狀裡面）
    const S = (q) => `${f(q[0] + 5.4)} ${f(q[1] + 2.1)}`;
    return `M60 81.6 C49 81.6 41 76 41 66.6 C41 57.8 47.2 51.8 55.6 49.1 C${S(a)} ${S(b)} ${S(c)} C${S(d)} ${S(e)} ${S(g)} C60.4 46.5 59.8 47.7 60.4 49.1 C66.4 50.2 72.8 56.6 73.2 61.6 C73.4 63 74.4 63.4 75.8 63.6 C78.4 64 79.8 66.6 79.6 69.8 C79.4 74 76.4 77.4 72.4 77.8 C70.4 78 68.4 80 66 81 C64.2 81.5 62 81.6 60 81.6 Z`;
  };

  const DEFAULT = { x: 0, y: 0, s: 1, flip: false, t: 0, lean: 0, squash: 0, hop: 0, walk: null, run: null, stride: 1, headTurn: 0, headTilt: 0, look: [0, 0], blink: 0, scare: 0, brow: 0, sad: 0, mouth: 0, tremble: 0, tail: 0, bristle: 0, ears: 0, paws: 'hold', acorn: true, blow: 0, air: 0 };

  window.KUAI4 = (opt = {}) => {
    const dir = 1, side = opt.view === 'side', K = kit(opt.line !== false), C = COL, sh = K.sh;
    const tailSVG = p => bandTail(K, p, side);
    let src;
    if (!side) {
      /* ── 正面 ── */
      const torso = dir === 1 ? cut(52, 95, 17, 15.5, 3) : cut(52, 94, 17, 16, 3, 3);
      const head = dir === 1 ? chestnut(0) : cut(52, 61.5, 22, 17.5, 5, 3.4);
      const eyes = dir === 1 ? [47, 57, 64] : [40.4, 63.6, 63.4];
      const ears = dir === 1
        ? W('earL', `<g data-p="earL">${sh(E(41.5, 51.6, 4.8, 5.2), C.coral)}<path d="${E(41.6, 52.2, 2.4, 2.8)}" fill="${C.coral.d}"/></g>`) +
          W('earR', `<g data-p="earR">${sh(E(62.5, 51.6, 4.8, 5.2), C.coral)}<path d="${E(62.4, 52.2, 2.4, 2.8)}" fill="${C.coral.d}"/></g>`)
        : `<g data-p="earL">${sh(cut(35.4, 42.4, 5.6, 8, 8, 3.2, .02, -12), C.coral)}<path d="${cut(35.7, 43.6, 2.8, 4.6, 9, 3, .02, -12)}" fill="${C.coral.d}"/></g>
           <g data-p="earR">${sh(cut(68.6, 45, 5.6, 5.4, 10, 3.2, .02, 10), C.coral)}
             <g data-p="flap">${sh('M62.4 40 C67.6 36.2 74.8 36.6 77.4 41.4 C79 44.6 77.6 50.4 74.2 51.4 C72.4 47.2 67.8 43.4 62.6 42.8 Z', C.coral, { fill: C.coral.d })}</g></g>`;
      src = `<g data-p="root"><g data-p="body">
       ${W('tail', `<g data-p="tail">${tailSVG(0)}</g>`)}
       ${W('footL', `<g data-p="footL">${sh(cut(44.6, 109.4, 5.8, 3, 11), C.coral, { fill: C.coral.d })}</g>`)}
       ${W('footR', `<g data-p="footR">${sh(cut(59.4, 109.4, 5.8, 3, 12), C.coral, { fill: C.coral.d })}</g>`)}
       ${W('torso', `<g data-p="torso">${sh(torso, C.coral, { inner: `<path transform="translate(52.231 0) scale(${f(1 / 1.05)} 1) translate(-52.231 0)" d="${cut(52, 99, 10, 10, 13)}" fill="${C.cream.b}"/><path d="${E(52, 79.4, 17, 4.6)}" fill="${C.coral.d}"/>` })}</g>`)}
       <g data-p="scarf">
        ${W('scarfTail', `<g data-p="scarfTail">${sh('M58.4 82 L64.6 90.6 C63.6 91.6 61.4 91.8 59.8 91 L56.2 83.4 Z', C.mustard)}</g>`)}
        ${W('scarf', sh('M37.6 77.4 Q52 83.4 66.4 77.4 L66 82 Q52 88.2 38 82 Z', C.mustard))}
       </g>
       <g data-p="head">${ears}
        ${W('head', `<g data-p="headShape">${sh(head, C.coral)}</g>`)}
        ${W('muzzle', `<path d="${cut(52, 70.6, 6.4, 4.6, 14)}" fill="${C.cream.b}"/>`)}
        ${W('cheekL', `<circle cx="42.4" cy="69.4" r="1.9" fill="${C.red}"/>`)}${W('cheekR', `<circle cx="61.6" cy="69.4" r="1.9" fill="${C.red}"/>`)}
        ${W('eyeL', `<g data-p="eyeL"><ellipse data-p="puL" cx="${eyes[0]}" cy="${eyes[2]}" rx="1.65" ry="2.25" fill="${C.ink}"/></g>
          <path data-p="shutL" d="M${eyes[0] - 2.2} ${eyes[2]} Q${eyes[0]} ${eyes[2] + 2} ${eyes[0] + 2.2} ${eyes[2]}" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round"/>`)}
        ${W('eyeR', `<g data-p="eyeR"><ellipse data-p="puR" cx="${eyes[1]}" cy="${eyes[2]}" rx="1.65" ry="2.25" fill="${C.ink}"/></g>
          <path data-p="shutR" d="M${eyes[1] - 2.2} ${eyes[2]} Q${eyes[1]} ${eyes[2] + 2} ${eyes[1] + 2.2} ${eyes[2]}" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round"/>`)}
        <g transform="translate(${LAYOUT.eyeL.tx} ${LAYOUT.eyeL.ty})"><path data-p="browL" d="M${eyes[0] - 2.4} ${eyes[2] - 5} L${eyes[0] + 2.4} ${eyes[2] - 5}" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round"/></g>
        <g transform="translate(${LAYOUT.eyeR.tx} ${LAYOUT.eyeR.ty})"><path data-p="browR" d="M${eyes[1] - 2.4} ${eyes[2] - 5} L${eyes[1] + 2.4} ${eyes[2] - 5}" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round"/></g>
        ${W('nose', `<path d="M50.4 67.4 Q52 66.6 53.6 67.4 Q53.2 69 52 69.4 Q50.8 69 50.4 67.4 Z" fill="${C.ink}"/>`)}
        ${W('mouth', `<path data-p="mShut" d="" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
          <path data-p="mOpen" d="" fill="${C.ink}"/>`)}
       </g>
       <g data-p="acorn">${sh(cut(52, 96.6, 4.8, 5.4, 15), C.acorn)}${sh('M46.6 94 C46.8 90.4 49.2 88.8 52 88.8 C54.8 88.8 57.2 90.4 57.4 94 C54.6 95 49.4 95 46.6 94 Z', C.cap)}
         <path d="M52 89 L52.6 86.6" stroke="${K.line ? C.cap.l : C.cap.b}" stroke-width="1.4" stroke-linecap="round"/></g>
       <g data-p="pawL">${sh(cut(46.4, 94.6, 3.6, 3, 16), C.coral, { fill: C.coral.d })}</g>
       <g data-p="pawR">${sh(cut(57.6, 94.6, 3.6, 3, 17), C.coral, { fill: C.coral.d })}</g>
      </g></g>`;
    } else {
      /* ── 側面（臉朝右） ── */
      const head = dir === 1 ? chestnut(0, true) : null;
      const headD2 = [cut(58, 61.6, 18.5, 17, 21, 3.3), cut(73.6, 66.8, 6.6, 5.8, 22)];
      const eye = [68.2, 67.4];
      src = `<g data-p="root"><g data-p="body">
       <g data-p="tail">${tailSVG(0)}</g>
       <g data-p="legFar">${dir === 1 ? sh(cut(50, 109.4, 5.4, 2.8, 23), C.coral, { fill: C.coral.d }) : sh(cut(50, 105, 4.4, 6.6, 23, 3), C.coral, { fill: C.coral.d })}</g>
       <g data-p="armFar">${sh(cut(66.6, 92, 3.2, 2.8, 24), C.coral, { fill: C.coral.d })}</g>
       <g data-p="torso">${sh(dir === 1 ? cut(55, 95, 15.4, 15, 25) : cut(55, 94, 16, 16, 25, 3), C.coral, { inner: `<path d="${cut(66, 98, 8, 10.5, 26)}" fill="${C.cream.b}"/><path d="${E(60, 79.6, 15, 4.4)}" fill="${C.coral.d}"/>` })}</g>
       <g data-p="legNear">${dir === 1 ? sh(cut(57, 109.6, 5.8, 2.9, 27), C.coral, { fill: C.coral.d }) : sh(cut(55, 105.4, 4.8, 7, 27, 3), C.coral, { fill: C.coral.d })}</g>
       <g data-p="scarf">
        <g data-p="scarfTail">${sh('M45.2 80.6 L35.4 85.4 C35.6 87.2 37.2 88.4 39 88 L46.4 84.6 Z', C.mustard)}</g>
        ${sh('M44 77.4 Q56 84 69.6 77.6 L69.2 82.2 Q56 88.8 44.4 82.2 Z', C.mustard)}
       </g>
       <g data-p="head">
        ${dir === 1
          ? `<g data-p="earNear">${sh(E(48.6, 52.6, 4.8, 5.4), C.coral)}<path d="${E(48.4, 53, 2.4, 3)}" fill="${C.coral.d}"/></g>`
          : `<g data-p="earFar">${sh(cut(63, 42.6, 5, 7.6, 28, 3.2, .02, 10), C.coral, { fill: C.coral.d })}</g>`}
        <g data-p="headShape">${dir === 1 ? sh(head, C.coral) : sh(headD2, C.coral)}</g>
        ${dir === 2 ? `<g data-p="earNear">${sh(cut(52.4, 45.6, 5.2, 5.2, 29, 3.2, .02, -8), C.coral)}
           <g data-p="flap">${sh('M47.2 41 C51.4 37.6 57.4 37.8 59.8 41.6 C61.2 44.2 59.4 49 56.2 49.6 C55 46 51.6 43.2 47.4 43.4 Z', C.coral, { fill: C.coral.d })}</g></g>` : ''}
        <clipPath id="${K.u}hc"><path d="${head}"/></clipPath><g clip-path="url(#${K.u}hc)"><g data-p="muzzle"><path d="${cut(75.4, 73, 6.2, 4.9, 30)}" fill="${C.cream.b}"/></g></g>
        <circle data-p="cheek" cx="63.2" cy="74" r="4.4" fill="${C.red}"/>
        <g data-p="eye"><ellipse data-p="pu" cx="${eye[0]}" cy="${eye[1]}" rx="1.75" ry="1.95" fill="${C.ink}"/></g>
        <path data-p="shut" d="M${eye[0] - 2.1} ${eye[1]} Q${eye[0]} ${eye[1] + 2} ${eye[0] + 2.1} ${eye[1]}" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round"/>
        <path data-p="brow" d="M${eye[0] - 2.3} ${eye[1] - 5} L${eye[0] + 2.3} ${eye[1] - 5}" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round"/>
        <g data-p="nose"><path d="M76.6 67.6 Q78.8 66.8 79.5 68.6 Q79.2 70.4 77.6 70.2 Q76.6 69.4 76.6 67.6 Z" fill="${C.ink}"/></g>
        <path data-p="mShut" d="" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round"/>
        <path data-p="mOpen" d="" fill="${C.ink}"/>
        <circle data-p="mO" cx="77" cy="74" r="1.3" fill="${C.ink}"/>
        <g data-p="air" fill="none" stroke-linecap="round"><path d="M84 66 h8 M85 70 h11 M84 74 h7" stroke="${C.cream.b}" stroke-width="2.2"/></g>
       </g>
       <g data-p="acorn">${sh(cut(72, 95.6, 4.8, 5.4, 31), C.acorn)}${sh('M66.6 93 C66.8 89.4 69.2 87.8 72 87.8 C74.8 87.8 77.2 89.4 77.4 93 C74.6 94 69.4 94 66.6 93 Z', C.cap)}</g>
       <g data-p="armNear">${sh(cut(63.4, 93.4, 3.6, 3, 32), C.coral, { fill: C.coral.d })}</g>
      </g></g>`;
    }
    const el = R.svg(src);
    const P = R.parts(el);
    let lastPuff = 0;
    const MOUTH = side ? [75.6, 73.6] : [52, 71.2];

    function set(o) {
      const S = Object.assign({}, DEFAULT, o), t = S.t, tr = S.tremble, sc = S.scare;
      const shake = tr ? R.shiver(t, 1) * 1.1 * tr : 0;
      el.setAttribute('transform', `translate(${S.x} ${S.y}) scale(${S.s * (S.flip ? -1 : 1)} ${S.s}) translate(-52 -112)`);
      let bob = 0, ph = 0, ln = 0;
      if (side && S.run != null) { ph = S.run * Math.PI * 2 * 2.4; bob = Math.abs(Math.sin(ph)) * 4 * S.stride; ln = Math.sin(ph) * S.stride; }
      if (!side && S.walk != null) { ph = S.walk * Math.PI * 2 * 2.2; bob = Math.abs(Math.sin(ph)) * 3; }
      // 害怕時整隻縮起來一點
      const sq = S.squash + sc * .12;
      R.tf(P.body, { x: shake, y: -S.hop - bob, r: S.lean, sx: 1 + sq * .1, sy: 1 - sq * .12, ox: 52, oy: 112 });
      // 尾巴：膨起來時重畫
      const puff = R.clamp(Math.max(S.bristle, sc * .6));
      if (Math.abs(puff - lastPuff) > .004) { lastPuff = puff; P.tail.innerHTML = tailSVG(puff); if (dir === 1) P.headShape.innerHTML = K.sh(chestnut(puff, side), COL.coral); }
      const tailR = S.tail + Math.sin(t * 1.6) * 2.5 + (side && S.run != null ? Math.sin(ph + 1) * 5 * S.stride : 0) + (tr ? R.shiver(t, 2) * 4 * tr : 0);
      R.tf(P.tail, { r: tailR, ox: side ? 40 : 64, oy: 104 });
      const br = Math.sin(t * 2.4) * .012;
      R.tf(P.torso, { sy: 1 + br, ox: 52, oy: 110 });
      const hr = (side ? S.headTilt * .6 : S.headTurn) + (tr ? R.shiver(t, 3) * 1.5 * tr : 0) + Math.sin(t * 1.3 + 1) * 1;
      R.tf(P.head, { r: hr, y: (side ? 0 : S.headTilt * .25) - br * 30 + sc * 1.5, ox: side ? 58 : 52, oy: 79 });
      // 耳朵：正 ears = 豎起；sad、害怕 = 貼平；dir 2 的折耳一直折著
      const flat = R.clamp(sc + S.sad * .8 - S.ears * .3) * (dir === 2 ? 1 : .7);
      const wig = R.wob(t, 2) * 2 + (tr ? R.shiver(t, 5) * 3 * tr : 0);
      if (!side) {
        const fl = dir === 1 ? 40 : 62;
        R.tf(P.earL, { r: -flat * fl + wig, ox: dir === 1 ? 43 : 38, oy: dir === 1 ? 55 : 49 });
        R.tf(P.earR, { r: flat * fl - wig, ox: dir === 1 ? 61 : 66, oy: dir === 1 ? 55 : 49 });
      } else {
        const run = S.run != null ? 1 : 0;
        R.tf(P.earNear, { r: -(flat * (dir === 1 ? 40 : 55) + run * 14) + wig, ox: dir === 1 ? 50 : 53, oy: dir === 1 ? 57 : 50 });
        if (P.earFar) R.tf(P.earFar, { r: -(flat * 55 + run * 14) + wig * .8, ox: 62, oy: 50 });
      }
      // 眼睛：豆豆眼；害怕時變小一點、往上看
      const op = 1 - R.clamp(Math.max(S.blink, S.blow * .6)), open = op > .3;
      const eyeList = side ? [['', P.eye, P.shut, P.pu]] : [['L', P.eyeL, P.shutL, P.puL], ['R', P.eyeR, P.shutR, P.puR]];
      for (const [, g, shut, pu] of eyeList) {
        R.show(g, open); R.show(shut, !open);
        const cx = +pu.getAttribute('cx'), cy = +pu.getAttribute('cy');
        R.tf(pu, { x: S.look[0] * (side ? 1 : 1.2) * (S.flip && !side ? -1 : 1) + (sc ? R.shiver(t, 9) * .25 * sc : 0), y: S.look[1] * 1 - sc * .6, sx: 1 - sc * .2, sy: Math.max(.2, op) * (1 - sc * .2), ox: cx, oy: cy });
      }
      // 眉毛：表情主要靠這裡（正 = 擔心：內側往上）
      const bv = S.brow + sc * .9 + S.sad * .5, bo = R.clamp(Math.abs(bv) * 2.5);
      if (side) { P.brow.setAttribute('opacity', bo.toFixed(2)); R.tf(P.brow, { r: -bv * 22, y: -sc * 1.4, ox: +P.pu.getAttribute('cx'), oy: +P.pu.getAttribute('cy') - 5 }); }
      else {
        P.browL.setAttribute('opacity', bo.toFixed(2)); P.browR.setAttribute('opacity', bo.toFixed(2));
        R.tf(P.browL, { r: -bv * 22, y: -sc * 1.4, ox: +P.puL.getAttribute('cx'), oy: +P.puL.getAttribute('cy') - 5 });
        R.tf(P.browR, { r: bv * 22, y: -sc * 1.4, ox: +P.puR.getAttribute('cx'), oy: +P.puR.getAttribute('cy') - 5 });
      }
      // 嘴巴：小小的
      const m = R.clamp(S.mouth), [mx, my] = MOUTH, d = R.clamp(sc + S.sad);
      const bl = side ? R.clamp(S.blow) : 0;
      if (P.mO) R.show(P.mO, bl > .3);
      R.show(P.mOpen, m > .08 && bl <= .3); R.show(P.mShut, m <= .08 && bl <= .3);
      if (m > .08) {
        const w = 1.6 + m * 1.2, h = 1 + m * 3.4;
        P.mOpen.setAttribute('d', side ? `M${mx - 2.4} ${my - .4} Q${mx} ${my - 1} ${mx + 1.6} ${my - 1} Q${mx + 1} ${my + h} ${mx - .8} ${my + h} Q${mx - 2.6} ${my + h * .6} ${mx - 2.4} ${my - .4} Z`
          : `M${mx - w} ${my - .4} Q${mx} ${my - 1} ${mx + w} ${my - .4} Q${mx + w * .8} ${my + h} ${mx} ${my + h} Q${mx - w * .8} ${my + h} ${mx - w} ${my - .4} Z`);
      } else if (side) {
        P.mShut.setAttribute('d', d > .05 ? `M${mx + 1.6} ${my} Q${mx} ${my - 1.2 * d} ${mx - 2} ${my + .4}` : `M${mx + 1.6} ${my - .4} Q${mx} ${my + 1.2} ${mx - 2} ${my}`);
      } else {
        // 平常：小小的 ω；害怕、難過：一條小波浪
        const wq = sc ? R.shiver(t, 7) * .3 * sc : 0;
        P.mShut.setAttribute('d', d > .05 ? `M${mx - 2.6} ${my + .8} Q${mx - 1.3} ${my - .6 + wq} ${mx} ${my + .4} Q${mx + 1.3} ${my + 1.4 - wq} ${mx + 2.6} ${my}`
          : `M${mx} ${my - 1.6} V${my - .9} M${mx} ${my - .9} Q${mx - 1} ${my + .8} ${mx - 2.2} ${my - .2} M${mx} ${my - .9} Q${mx + 1} ${my + .8} ${mx + 2.2} ${my - .2}`);
      }
      if (side) {
        R.tf(P.muzzle, { s: 1 + bl * .18, ox: 79, oy: 73 });
        R.tf(P.nose, { x: bl * 1.4 }); R.show(P.cheek, bl < .3);
        P.air.setAttribute('opacity', (Math.sin(Math.PI * R.clamp(S.air)) * .95).toFixed(2));
        R.tf(P.air, { x: S.air * 12, ox: 84, oy: 70 });
      }
      R.tf(P.scarfTail, { r: Math.sin(t * 3.1) * 4 + (side && S.run != null ? Math.sin(ph * 1.5) * 8 - 12 : 0), ox: side ? 46 : 57, oy: 82 });
      // 腳和手
      const pj = tr ? R.shiver(t, 8) * .7 * tr : 0;
      if (!side) {
        const PAWS = { hold: [[0, 0], [0, 0]], cheeks: [[-4, -22], [4, -22]], up: [[-8, -30], [8, -30]], down: [[-5, 5], [5, 5]] };
        const pw = typeof S.paws === 'string' ? PAWS[S.paws] || PAWS.hold : [S.paws.l, S.paws.r];
        const scrunch = S.paws === 'hold' ? sc * 1.4 : 0;   // 害怕時把小橡抱更緊
        R.tf(P.pawL, { x: pw[0][0] + pj + scrunch, y: pw[0][1] - scrunch }); R.tf(P.pawR, { x: pw[1][0] - pj - scrunch, y: pw[1][1] - scrunch });
        R.show(P.acorn, S.acorn); R.tf(P.acorn, { x: (pw[0][0] + pw[1][0]) / 2, y: (pw[0][1] + pw[1][1]) / 2 - scrunch });
        if (S.walk != null) { R.tf(P.footL, { y: -Math.max(0, Math.sin(ph)) * 3 }); R.tf(P.footR, { y: -Math.max(0, -Math.sin(ph)) * 3 }); }
        else { R.tf(P.footL, {}); R.tf(P.footR, {}); }
      } else {
        // 跑步：dir 1 腳很短，只看到兩個小腳掌前後划；dir 2 是兩根短短的腿
        if (dir === 1) {
          R.tf(P.legNear, { x: ln * 6, y: -Math.max(0, Math.cos(ph)) * 3 * S.stride });
          R.tf(P.legFar, { x: -ln * 6, y: -Math.max(0, -Math.cos(ph)) * 3 * S.stride });
        } else {
          R.tf(P.legNear, { r: ln * 40, ox: 55, oy: 99 }); R.tf(P.legFar, { r: -ln * 40, ox: 50, oy: 99 });
        }
        const PAWS = { hold: [[0, 0], [0, 0]], push: [[10, -5], [12, -7]], reach: [[8, -12], [10, -14]], down: [[-2, 6], [0, 5]] };
        let pw = PAWS[S.paws] || PAWS.hold;
        if (S.paws === 'swing') pw = [[Math.sin(ph + Math.PI) * 5, -1 + Math.cos(ph) * 2], [Math.sin(ph) * 5, -2]];
        R.tf(P.armNear, { x: pw[0][0] + pj, y: pw[0][1] }); R.tf(P.armFar, { x: pw[1][0] - pj, y: pw[1][1] });
        R.show(P.acorn, S.acorn); R.tf(P.acorn, { x: (pw[0][0] + pw[1][0]) / 2, y: (pw[0][1] + pw[1][1]) / 2 });
      }
    }
    // 只留頭：徽章、貼紙測試
    function headOnly(on) {
      for (const k of ['tail', 'torso', 'scarf', 'acorn', 'footL', 'footR', 'pawL', 'pawR', 'legFar', 'legNear', 'armFar', 'armNear']) if (P[k]) R.show(P[k], !on);
    }
    set({});
    return { el, set, parts: P, headOnly };
  };
})();
