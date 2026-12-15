/* 問號群島 故事系列：剪紙動畫共用工具（整季都用）
 * 每一格都從時間 t 算出來（不靠 requestAnimationFrame 的狀態），所以逐格輸出和預覽一模一樣。
 * 用法見 rig/README.md
 */
window.RIG = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const INK = '#2F2E38';
  let uid = 0;
  const id = p => `${p}${++uid}`;

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const E = {
    lin: k => k,
    in: k => k * k,
    out: k => 1 - (1 - k) * (1 - k),
    inOut: k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2,
    back: k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },   // 衝過頭再回來
    bounce: k => { const n = 7.5625, d = 2.75; if (k < 1 / d) return n * k * k; if (k < 2 / d) return n * (k -= 1.5 / d) * k + .75; if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + .9375; return n * (k -= 2.625 / d) * k + .984375; },
    step: k => k < 1 ? 0 : 1
  };
  // 0..1：t 在 [a, b] 之間走到哪裡
  const prog = (t, a, b, ease = 'inOut') => E[ease](clamp((t - a) / (b - a)));

  /* 關鍵格：keys = [[時間, 值, 緩動], ...]，值可以是數字或 {x, y, ...}（同樣的欄位）。
     緩動寫在「到達」那一格上。 */
  function track(keys, t) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [t1, v1, ez] = keys[i];
      if (t <= t1) {
        const [t0, v0] = keys[i - 1];
        const k = E[ez || 'inOut'](clamp((t - t0) / ((t1 - t0) || 1)));
        if (typeof v0 === 'number') return lerp(v0, v1, k);
        const o = {}; for (const f in v1) o[f] = typeof v1[f] === 'number' ? lerp(v0[f] ?? v1[f], v1[f], k) : (k < 1 ? v0[f] : v1[f]); return o;
      }
    }
    return keys[keys.length - 1][1];
  }

  // 平滑的「亂動」：幾個不同頻率的 sin 疊起來，seed 不同就不同步
  const wob = (t, seed = 0, speed = 1) => (Math.sin(t * 1.7 * speed + seed * 3.1) * .5 + Math.sin(t * 2.9 * speed + seed * 1.7) * .3 + Math.sin(t * 5.3 * speed + seed * .7) * .2);
  // 發抖：快而小
  const shiver = (t, seed = 0) => Math.sin(t * 71 + seed) * .6 + Math.sin(t * 113 + seed * 2) * .4;
  // 決定性的亂數
  const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  /* 眨眼：每隔 2.4～4.6 秒眨一次，一次 0.16 秒。extra = 額外指定的眨眼時間（例如轉頭時）。回傳閉眼程度 0..1 */
  function blink(t, seed = 0, extra = []) {
    let c = 0, at = rnd(seed) * 2;
    const one = s => { const d = t - s; return d >= 0 && d < .16 ? Math.sin(Math.PI * d / .16) : 0; };
    for (let i = 0; at < t + 1 && i < 200; i++) { c = Math.max(c, one(at)); at += 2.4 + rnd(seed * 7 + i) * 2.2; }
    for (const s of extra) c = Math.max(c, one(s));
    return clamp(c * 1.15);
  }

  /* 嘴型：lines = [{key, at}]（key 是 envelopes.js 裡的錄音名稱，at 是開始時間）。
     依照錄音每格的音量開合，前後各平滑一格，避免抖動。回傳 0..1 */
  function mouth(lines, t, fps = 30) {
    let m = 0;
    for (const L of lines) {
      const env = window.ENV && window.ENV[L.key]; if (!env) continue;
      const f = (t - L.at) * fps; if (f < -1 || f > env.v.length + 1) continue;
      const g = i => env.v[Math.max(0, Math.min(env.v.length - 1, i))] || 0;
      const i = Math.floor(f), k = f - i;
      const v = lerp(g(i), g(i + 1), k) * .6 + (g(i - 1) + g(i + 2)) * .2;
      m = Math.max(m, v * (L.gain ?? 1));
    }
    return clamp(m, 0, 1);
  }
  // 這句錄音在 t 時是不是正在講（給字幕和表情用）
  const speaking = (L, t) => { const env = window.ENV && window.ENV[L.key]; return env && t >= L.at && t <= L.at + env.dur; };

  // 設定變形：x, y 位置；r 旋轉（度）；sx, sy 縮放；ox, oy 旋轉／縮放的中心（零件自己的座標）
  function tf(el, o = {}) {
    const { x = 0, y = 0, r = 0, s = 1, sx = s, sy = s, ox = 0, oy = 0 } = o;
    el.setAttribute('transform', `translate(${(x + ox).toFixed(2)} ${(y + oy).toFixed(2)}) rotate(${r.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${-ox} ${-oy})`);
  }

  // 字串 → SVG 節點
  function svg(str) {
    const box = document.createElementNS(NS, 'svg');
    box.innerHTML = str;
    const g = document.createElementNS(NS, 'g');
    while (box.firstChild) g.appendChild(box.firstChild);
    return g;
  }
  // 找零件：data-p="名字"
  function parts(root) {
    const o = {}; root.querySelectorAll('[data-p]').forEach(e => o[e.dataset.p] = e); return o;
  }
  const show = (el, on) => el.setAttribute('display', on ? 'inline' : 'none');

  // 錯位墨線（問號群島的印刷感）：把同一條路徑往左上偏 2.5，只描邊
  const ink = (d, w = 1.3, extra = '') => `<path class="ink" d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" opacity=".85" stroke-linejoin="round" stroke-linecap="round" transform="translate(-2.5 -2.5)" ${extra}/>`;

  /* 錯位墨線的距離：遊戲裡角色小，錯開 2.5 剛好；影片特寫時放大好幾倍，會錯得太開。
     inkFit(根節點, 畫面上要錯開幾像素, 這個節點在畫面上的總縮放, 是否臉朝左, 選擇器) → 底下所有 .ink 一起調整。
     場景自己畫的墨線用別的 class（例：.wink），才不會和角色的混在一起。
     臉朝左（flip）時也維持往左上錯開。 */
  function inkFit(root, px, scale, flip = false, sel = '.ink') {
    const k = Math.min(2.5, px / scale), dx = flip ? k : -k, key = dx.toFixed(2) + ',' + k.toFixed(2);
    if (root.__ink === key) return; root.__ink = key;
    root.querySelectorAll(sel).forEach(e => e.setAttribute('transform', `translate(${dx.toFixed(2)} ${(-k).toFixed(2)})`));
  }

  return { NS, INK, id, clamp, lerp, E, prog, track, wob, shiver, rnd, blink, mouth, speaking, tf, svg, parts, show, ink, inkFit };
})();
