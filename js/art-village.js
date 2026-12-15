/* 問號群島 · 問號村新造型（文創畫法、錯位線）接進遊戲（2026-12-15）
   先只給前三座島用：為什麼島、真假島、鏡子島。舊的 A.kid、A.squirrel……都留著，後面的島照舊。
   造型本身在 video/故事系列/rig/（village.js、kuai4.js、rig.js 是從那裡複製過來的，不要在這裡改造型）。

   做法：每個新函式回傳的 <svg> 跟舊圖「一樣的 viewBox」，新角色縮放後放進去：
   - 高度跟舊圖差不多（太寬就縮到放得下），腳底對齊舊圖的腳底、左右置中在舊圖的位置；
   - 所以 CAST 的 w、ar，各島寫死的寬度、鏡頭、strip() 嵌進別的圖，都不用改。
   - svg 上有 class="v2"，對話框頭像的裁切寫在 css/village.css。
   錯位線要在瀏覽器裡量路徑（getPointAtLength），所以畫好就存起來，同樣的姿勢不再量第二次。 */
(() => {
  const A = window.ART, V = window.VILLAGE;
  if (!A || !V || !window.KUAI4) return;

  // 舊圖的 viewBox [寬, 高]、縮放 s、舊圖角色的中心 x 和腳底 y、新角色（預設姿勢）的中心 x 和腳底 y
  const FIT = {
    kid:      { id: 'xiaowen', vb: [160, 180], s: 1.63, cx: 79.5, by: 179.5, ncx: 60, nby: 113.6, label: '小問' },
    squirrel: { id: 'kuai',    vb: [120, 120], s: .92,  cx: 66.8, by: 113,   ncx: 73.6, nby: 112.5, label: '松鼠快快' },
    turtle:   { id: 'manman',  vb: [140, 100], s: 1.15, cx: 68,   by: 90,    ncx: 66.2, nby: 112.6, label: '烏龜慢慢' },
    crab:     { id: 'crab',    vb: [60, 44],   s: .62,  cx: 30,   by: 39,    ncx: 54.8, nby: 115.4, label: '小螃蟹' },
    gaga:     { id: 'gaga',    vb: [120, 130], s: 1.5,  cx: 64.9, by: 128,   ncx: 59,   nby: 112.8, label: '廣播海鷗嘎嘎' },
    otter:    { id: 'otter',   vb: [120, 140], s: 1.4,  cx: 63,   by: 138,   ncx: 67.4, nby: 113.6, label: '海獺奶奶' },
    grandma:  { id: 'grandma', vb: [210, 120], s: 1.14, cx: 102.7, by: 119.5, ncx: 85.6, nby: 113.4, label: '海草阿媽' },
    pelican:  { id: 'aka',     vb: [120, 120], s: 1.45, cx: 57.3, by: 116,   ncx: 60.4, nby: 112.8, label: '鵜鶘阿卡' },
    baker:    { id: 'baker',   vb: [140, 190], s: 1.85, cx: 70,   by: 189.5, ncx: 60,   nby: 113.2, label: '大餅舅舅' },
    goose:    { id: 'goose',   vb: [120, 120], s: 1.2,  cx: 64.9, by: 115.9, ncx: 59.1, nby: 112.9, label: '鵝阿姨' },
    mirrorHermit: { id: 'hermit', vb: [110, 90], s: 1.1, cx: 56, by: 89,    ncx: 56.1, nby: 112.3, label: '寄居蟹阿殼' }
  };
  const NS = 'http://www.w3.org/2000/svg';
  const f = v => (+v).toFixed(2);

  // 同一張圖放好幾份（舞台上的角色＋對話框頭像）時，clipPath 的 id 不能重複：每次回傳都換新的 id
  let uid = 0;
  const reid = s => {
    const n = ++uid, map = {};
    s = s.replace(/\sid="([^"]+)"/g, (m, k) => ` id="${map[k] = `${k}_v${n}`}"`);
    return s.replace(/url\(#([^)]+)\)/g, (m, k) => `url(#${map[k] || k})`).replace(/href="#([^"]+)"/g, (m, k) => `href="#${map[k] || k}"`);
  };

  // 快快：kuai4.js 是動畫用的骨架，放到畫面上擺好、加錯位線，再存成字串
  function kuaiInner() {
    const tmp = document.createElementNS(NS, 'svg');
    tmp.setAttribute('style', 'position:absolute;left:0;top:0;width:10px;height:10px;visibility:hidden;overflow:visible');
    document.body.appendChild(tmp);
    const q = KUAI4({ view: 'front', line: false });
    tmp.appendChild(q.el); q.set({ x: 52, y: 112, s: 1, t: 1.3 });
    V.misOverlay(q.el, ['torso', 'tail'], ['head']);
    const s = q.el.outerHTML; tmp.remove();
    return s;
  }

  const cache = {};
  function draw(name, o = {}) {
    const F = FIT[name], key = name + JSON.stringify(o || {});
    if (!cache[key]) {
      const inner = name === 'squirrel' ? kuaiInner() : V.svg(F.id, { mis: true, opt: o || {} });
      const tx = F.cx - F.s * F.ncx, ty = F.by - F.s * F.nby;
      cache[key] = `<svg class="v2" viewBox="0 0 ${F.vb[0]} ${F.vb[1]}" role="img" aria-label="${F.label}"><g transform="translate(${f(tx)} ${f(ty)}) scale(${F.s})">${inner}</g></svg>`;
    }
    return reid(cache[key]);
  }

  // 新函式：名字跟舊的一樣，後面加 2。選項照舊（例如 kid2({ mark: '!' })、gaga2({ sorry: true })、mirrorHermit2({ shell: 'cup', tag: '阿杯' })）
  for (const name in FIT) A[name + '2'] = o => draw(name, o);
})();
