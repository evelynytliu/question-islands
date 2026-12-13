/* 問號群島 · 星空島的角色、小遊戲，和這座島的陪伴設計
   引擎（app.js）會把 window.CAST_EXT 併進角色表、window.VOICE_EXT 併進朗讀聲音、window.GAME_EXT 併進小遊戲。
   小遊戲的寫法：GAME_EXT.名字 = (R, data, g, K) => Promise。K 是引擎給的工具：
   board, unboard, host, hostSay, pend, fx, speak, sayBtn, portrait, name, esc, $, young, reduce
   每個要孩子選的按鈕旁邊都有一顆喇叭（K.sayBtn），按了只念、不會選。所有名字都加 stars- 前綴。

   這座島談死亡，所以另外做了三件事（只在星空島的畫面出現，不動到引擎）：
   1. 第一次進島：跳出「給陪讀的大人」提醒；島上地圖上方也有一顆按鈕可以再打開。
   2. 星空島的關卡畫面上方多一顆「休息」按鈕：跟著星星呼吸，可以繼續，也可以今天先到這裡。
   3. 帶回家的問題單下面，加上給大人的陪讀建議（ISLANDS.stars.takeHome.tips）。 */
(() => {
  const A = window.ART;
  const sb = (K, t, inside) => K.sayBtn ? K.sayBtn(t, !!inside) : '';
  const wait = (R, ms) => new Promise(res => setTimeout(() => res(!R.dead), ms));
  // 泡泡換回操作說明，但不念出來（放對了不用說話，只是把上一句「先找更早的一張」換掉）
  const quiet = t => { const p = document.getElementById('bh'); if (p && t) p.textContent = t; };

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    'stars-owl': { n: '咕咕婆婆', w: 118, ar: 140 / 120, art: o => A.starsOwl(o) },
    'stars-dog': { n: '布丁', w: 100, ar: 100 / 120, art: o => A.starsDog(o) }
  });
  // 朗讀：[音高, 語速]。咕咕婆婆低低的、慢慢的；布丁不說話
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, {
    'stars-owl': [.8, .78], 'stars-dog': [1.4, 1]
  });

  const G = window.GAME_EXT = window.GAME_EXT || {};

  /* ---------- 休息一下：跟著星星呼吸 ---------- */
  const SAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const escH = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // 引擎的喇叭是在 document 上接 [data-say-text] 的點擊，所以畫面外（彈窗）也可以用同樣的標記
  const say = t => ('speechSynthesis' in window) ? `<button type="button" class="say-btn" data-say-text="${escH(t)}" data-say-who="narr" aria-label="念出來：${escH(t)}">${SAY_ICON}</button>` : '';
  const REST_INTRO = '跟著星星慢慢呼吸。星星變大，就吸氣。星星變小，就吐氣。';
  const restHTML = () => `<div class="stars-rest">
      <div class="stars-breath" aria-hidden="true"><div class="stars-bstar"><svg viewBox="0 0 100 100">${A.starsStar(50, 52, 44, '#E9C15F', 'stroke="#2F2E38" stroke-width="2.4" stroke-linejoin="round"')}</svg></div></div>
      <p class="stars-btext" aria-live="polite">吸氣……</p>
      <p class="stars-bnote">${escH(REST_INTRO)}</p>
      <div class="stars-rest-btns">
        <div class="gcell row"><button type="button" class="btn coral big" data-r="go">我好一點了，繼續</button>${say('我好一點了，繼續')}</div>
        <div class="gcell row"><button type="button" class="btn" data-r="stop">今天先到這裡</button>${say('今天先到這裡')}</div>
      </div>
      <p class="small center">也可以去找大人，抱一抱。</p></div>`;
  const breathe = root => {
    const t = root.querySelector('.stars-btext'); let n = 0;
    return setInterval(() => { n++; if (t) t.textContent = n % 2 ? '吐氣……' : '吸氣……'; }, 4000);
  };
  const talk = t => { try { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'zh-TW'; u.rate = .85; speechSynthesis.speak(u); } catch (e) { /* */ } };

  G['stars-rest'] = (R, x, g, K) => {
    const b = K.board(R, restHTML(), 'g-stars-rest');
    K.speak(REST_INTRO, 'narr');
    const tm = breathe(b);
    return K.pend(R, done => {
      R.cleanup = () => clearInterval(tm);
      b.onclick = e => {
        const r = e.target.closest('[data-r]'); if (!r) return;
        clearInterval(tm); K.fx('tap'); K.unboard(); done(r.dataset.r);
      };
    });
  };

  /* ---------- 星座連連看 ----------
     data: { host, demoIntro, demoDone, turnIntro, shape, label, wrong, done }
     先示範連「布丁座」，再換孩子點一閃一閃的星星，把自己選的形狀連起來。 */
  G['stars-connect'] = (R, x, g, K) => {
    const hw = x.host || 'stars-owl';
    const SH = A.starsShapes;
    const b = K.board(R, `${K.host(hw, x.demoIntro)}
      <div class="stars-sky" id="sksky"><svg viewBox="0 0 300 200" aria-hidden="true"><rect width="300" height="200" rx="16" fill="#26304F"/><g id="skbg"></g><g id="sklines"></g></svg><div class="stars-dots" id="skdots"></div></div>
      <p class="stars-cap" id="skcap"></p>
      <div class="row center" id="skrow"></div>`, 'g-stars-connect');
    // 背景的小星星
    K.$('skbg').innerHTML = Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 89) % 300}" cy="${(i * 53 + 17) % 200}" r="${i % 3 ? .9 : 1.4}" fill="#F7F1E5" opacity="${i % 2 ? .5 : .85}"/>`).join('');
    const line = (a, c) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', `M${a[0]} ${a[1]} L${c[0]} ${c[1]}`); p.setAttribute('class', 'stars-ln'); K.$('sklines').appendChild(p); };
    const dots = (S, live) => {
      const pts = S.pts.concat(S.tail ? [S.tail[1]] : []);
      K.$('skdots').innerHTML = pts.map(([px, py], i) => {
        const st = `left:${(px / 3).toFixed(2)}%;top:${(py / 2).toFixed(2)}%`;
        return live && i < S.pts.length ? `<button type="button" class="stars-dot" data-i="${i}" style="${st}" aria-label="第 ${i + 1} 顆星星"><i></i></button>` : `<span class="stars-dot still" style="${st}"><i></i></span>`;
      }).join('');
    };
    const HostSay = t => K.hostSay(t, hw);
    return K.pend(R, done => {
      let phase = 'demo', S = SH.dog, n = 0, busy = false;
      // 示範：一條一條連出布丁座
      dots(S, false);
      K.$('skcap').textContent = '咕咕婆婆的示範：布丁座';
      const segs = [];
      for (let i = 1; i < S.pts.length; i++) segs.push([S.pts[i - 1], S.pts[i]]);
      segs.push([S.pts[S.pts.length - 1], S.pts[0]]); if (S.tail) segs.push(S.tail);
      let k = 0;
      const tick = setInterval(() => {
        if (R.dead) { clearInterval(tick); return; }
        if (k < segs.length) { line(segs[k][0], segs[k][1]); K.fx('tick'); k++; return; }
        clearInterval(tick);
        K.$('sksky').classList.add('lit'); K.fx('sparkle');
        HostSay(x.demoDone);
        K.$('skrow').innerHTML = '<button type="button" class="btn coral big" id="skgo">換我畫 →</button>';
      }, K.reduce ? 30 : 380);
      R.cleanup = () => clearInterval(tick);
      const start = () => {
        phase = 'kid'; S = SH[x.shape] || SH.heart; n = 0;
        K.$('sklines').innerHTML = ''; K.$('sksky').classList.remove('lit');
        K.$('skcap').textContent = `我的星座：${x.label || ''}`;
        K.$('skrow').innerHTML = '';
        dots(S, true); mark();
        HostSay(x.turnIntro);
      };
      const mark = () => b.querySelectorAll('.stars-dot').forEach(d => {
        const i = Number(d.dataset.i);
        d.classList.toggle('next', i === n); d.classList.toggle('on', i < n);
        if (d.tagName === 'BUTTON') d.disabled = i < n;
      });
      b.onclick = e => {
        if (e.target.closest('#skgo')) { K.fx('tap'); start(); return; }
        if (e.target.closest('#skfin')) { K.fx('tap'); K.unboard(); done({ shape: x.shape }); return; }
        const d = e.target.closest('.stars-dot'); if (!d || phase !== 'kid' || busy || d.disabled) return;
        const i = Number(d.dataset.i);
        if (i !== n) { K.fx('wrong'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); HostSay(x.wrong); return; }
        if (n > 0) line(S.pts[n - 1], S.pts[n]);
        K.fx('pop'); n++;
        if (n < S.pts.length) { mark(); return; }
        busy = true;
        if (S.close) line(S.pts[S.pts.length - 1], S.pts[0]);
        mark();
        setTimeout(() => {
          if (R.dead) return;
          K.$('sksky').classList.add('lit'); K.fx('sparkle');
          HostSay(x.done);
          K.$('skrow').innerHTML = '<button type="button" class="btn coral big" id="skfin">好了 →</button>';
        }, K.reduce ? 0 : 300);
      };
    });
  };

  /* ---------- 布丁的相簿：把照片從最早排到最後 ----------
     data: { host, intro, demo, turn, photos: [{ k, t }], hints: { k: '…' }, oks, done } */
  G['stars-album'] = (R, x, g, K) => {
    const hw = x.host || 'stars-owl', P = x.photos, N = P.length;
    const order = P.map((_, i) => i).sort((a, c) => ((a * 7 + 3) % N) - ((c * 7 + 3) % N));
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="stars-tl" aria-label="相簿"><span class="stars-tlend">最早</span><div class="stars-slots" id="saslots">${P.map((_, i) => `<div class="stars-slot" id="sas${i}"><b>${i + 1}</b></div>`).join('')}</div><span class="stars-tlend">最後</span></div>
      <div class="stars-pile" id="sapile">${order.map(i => `<button type="button" class="stars-photo" data-i="${i}" style="--r:${[-4, 3, -2, 4, -3][i % 5]}deg"><span class="pic">${A.starsPhoto(P[i].k)}</span><span class="cap">${K.esc(P[i].t)}</span>${sb(K, P[i].t, true)}</button>`).join('')}</div>
      <div class="row center" id="sarow"></div>`, 'g-stars-album');
    K.hostSay(x.intro, hw);
    let n = 0, phase = 'demo';
    const place = i => {
      const ph = b.querySelector(`.stars-photo[data-i="${i}"]`);
      ph && ph.classList.add('gone'); setTimeout(() => ph && ph.remove(), 280);
      const s = K.$('sas' + n); s.classList.add('on');
      s.innerHTML = `<span class="pic">${A.starsPhoto(P[i].k)}</span><small>${K.esc(P[i].t)}</small>`;
      n++;
    };
    return K.pend(R, done => {
      const tm = setTimeout(() => {
        if (R.dead) return;
        place(0); K.fx('ok'); K.hostSay(x.demo, hw);
        K.$('sarow').innerHTML = '<button type="button" class="btn coral big" id="sago">換我排 →</button>';
      }, K.reduce ? 100 : 1800);
      R.cleanup = () => clearTimeout(tm);
      b.onclick = e => {
        if (e.target.closest('#sago')) { K.fx('tap'); phase = 'kid'; K.$('sarow').innerHTML = ''; K.hostSay(x.turn, hw); return; }
        if (e.target.closest('#safin')) { K.fx('tap'); K.unboard(); done(); return; }
        const ph = e.target.closest('.stars-photo'); if (!ph || phase !== 'kid' || ph.classList.contains('gone')) return;
        const i = Number(ph.dataset.i);
        if (i !== n) {
          K.fx('wrong'); ph.classList.remove('shake'); void ph.offsetWidth; ph.classList.add('shake');
          K.hostSay(`${(x.hints || {})[P[i].k] || '這張比較晚喔。'}先找更早的一張。`, hw);
          return;
        }
        K.fx('ok'); place(i);
        // 放對了：照片自己飛進相簿，不用再說話（x.oks 有給才說）
        if (n < N) { if (x.oks && x.oks.length) K.hostSay(x.oks[n % x.oks.length], hw); else quiet(x.turn); return; }
        phase = 'done'; K.fx('sparkle');
        K.hostSay(x.done, hw);
        K.$('sarow').innerHTML = '<button type="button" class="btn coral big" id="safin">看布丁的一生 →</button>';
      };
    });
  };

  /* ---------- 生命接力圈：四格排成一個圈 ----------
     data: { host, intro, demo: { name, cards }, demoSay: [開頭, （中間，可省）, 結尾], turn, cycles: [{ name, cards, hints }], oks（可省）, done } */
  G['stars-ring'] = (R, x, g, K) => {
    const hw = x.host || 'stars-owl', log = [];
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="stars-ringbox"><svg class="stars-arrows" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="70" fill="none" stroke="#C9AE86" stroke-width="5" stroke-dasharray="14 10"/>${[45, 135, 225, 315].map(a => `<path d="M0 -6 L9 0 L0 6 Z" fill="#B8533D" transform="rotate(${a} 100 100) translate(170 100) rotate(90)"/>`).join('')}</svg>
        <p class="stars-ringname" id="srname"></p>${[0, 1, 2, 3].map(i => `<div class="stars-rslot s${i}" id="srs${i}"><b>${i + 1}</b></div>`).join('')}</div>
      <div class="stars-rcards" id="srcards"></div>
      <div class="row center" id="srrow"></div>`, 'g-stars-ring');
    K.hostSay(x.intro, hw);
    const fill = (i, c) => { const s = K.$('srs' + i); s.classList.add('on'); s.innerHTML = `<span class="pic">${A.starsRing(c.k)}</span><small>${K.esc(c.t)}</small>`; };
    const clear = name => { [0, 1, 2, 3].forEach(i => { const s = K.$('srs' + i); s.classList.remove('on'); s.innerHTML = `<b>${i + 1}</b>`; }); K.$('srname').textContent = name; K.$('srcards').innerHTML = ''; b.querySelector('.stars-ringbox').classList.remove('lit'); };
    let cy = -1, n = 0, cur = null, phase = 'demo';
    const timers = [];
    const nextCycle = () => {
      cy++; cur = x.cycles[cy]; n = 1; phase = 'kid';
      clear(cur.name); fill(0, cur.cards[0]);
      const pick = [1, 2, 3].sort((a, c) => ((a * 5 + cy) % 3) - ((c * 5 + cy) % 3));
      K.$('srcards').innerHTML = pick.map(i => `<button type="button" class="stars-rcard" data-i="${i}"><span class="pic">${A.starsRing(cur.cards[i].k)}</span><span class="cap">${K.esc(cur.cards[i].t)}</span>${sb(K, cur.cards[i].t, true)}</button>`).join('');
      K.$('srrow').innerHTML = '';
      K.hostSay(x.turn, hw);
    };
    return K.pend(R, done => {
      // 示範：種子的接力圈
      clear(x.demo.name);
      x.demo.cards.forEach((c, i) => timers.push(setTimeout(() => { if (R.dead) return; fill(i, c); K.fx('pop'); if (i === 0) K.hostSay(x.demoSay[0], hw); if (i === 2 && x.demoSay.length > 2) K.hostSay(x.demoSay[1], hw); }, (K.reduce ? 100 : 1700) + i * (K.reduce ? 50 : 1300))));
      timers.push(setTimeout(() => {
        if (R.dead) return;
        b.querySelector('.stars-ringbox').classList.add('lit'); K.fx('sparkle'); K.hostSay(x.demoSay[x.demoSay.length - 1], hw);
        K.$('srrow').innerHTML = '<button type="button" class="btn coral big" id="srgo">換我排 →</button>';
      }, (K.reduce ? 400 : 1700 + 4 * 1300)));
      R.cleanup = () => timers.forEach(clearTimeout);
      b.onclick = e => {
        if (e.target.closest('#srgo')) { K.fx('tap'); nextCycle(); return; }
        if (e.target.closest('#srfin')) { K.fx('tap'); K.unboard(); done(log); return; }
        const c = e.target.closest('.stars-rcard'); if (!c || phase !== 'kid' || c.classList.contains('gone')) return;
        const i = Number(c.dataset.i);
        if (i !== n) {
          K.fx('wrong'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake');
          K.hostSay((cur.hints || {})[cur.cards[n].k] || '再想想，下一格會是什麼？', hw);
          return;
        }
        K.fx('ok'); fill(n, cur.cards[i]); c.classList.add('gone'); setTimeout(() => c.remove(), 280); n++;
        if (n < 4) { if (x.oks && x.oks.length) K.hostSay(x.oks[n % x.oks.length], hw); else quiet(x.turn); return; }
        phase = 'done'; log.push(cur.name);
        b.querySelector('.stars-ringbox').classList.add('lit'); K.fx('sparkle');
        K.hostSay(`${x.done}${cur.cards[3].t}，又接回第一格。`, hw);
        K.$('srrow').innerHTML = cy < x.cycles.length - 1 ? '<button type="button" class="btn coral big" id="srgo">下一個圈 →</button>' : '<button type="button" class="btn coral big" id="srfin">完成 →</button>';
      };
    });
  };

  /* ---------- 想念罐：把記得的事放進罐子，罐子越來越亮 ----------
     data: { host, intro, demo: { t, say }, turn, mems: [{ t, say }], min, close, done }
     回傳：孩子放進去的回憶（不含示範那一顆） */
  G['stars-jar'] = (R, x, g, K) => {
    const hw = x.host || 'kuai', picked = [];
    const total = x.mems.length + 1;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="stars-jarbox"><div class="stars-jar" id="sjjar">${A.starsJar(0, total)}</div>
        <div class="stars-mems" id="sjmems"></div></div>
      <div class="row center" id="sjrow"></div>`, 'g-stars-jar');
    K.hostSay(x.intro, hw);
    let n = 0;
    const drop = () => { n++; const j = K.$('sjjar'); j.innerHTML = A.starsJar(n, total); j.classList.remove('gulp'); void j.offsetWidth; j.classList.add('gulp'); };
    return K.pend(R, done => {
      const tm = setTimeout(() => {
        if (R.dead) return;
        K.$('sjmems').innerHTML = `<div class="stars-mem demo"><span class="st" aria-hidden="true">★</span><span>${K.esc(x.demo.t)}</span></div>`;
        setTimeout(() => {
          if (R.dead) return;
          const d = b.querySelector('.stars-mem.demo'); d && d.classList.add('gone');
          drop(); K.fx('sparkle'); K.hostSay(x.demo.say, hw);
          K.$('sjrow').innerHTML = '<button type="button" class="btn coral big" id="sjgo">換我放 →</button>';
        }, K.reduce ? 50 : 1100);
      }, K.reduce ? 50 : 1500);
      R.cleanup = () => clearTimeout(tm);
      const closeBtn = () => { const c = K.$('sjclose'); if (c) c.disabled = picked.length < (x.min || 1); };
      b.onclick = e => {
        if (e.target.closest('#sjgo')) {
          K.fx('tap');
          K.$('sjmems').innerHTML = x.mems.map((m, i) => `<div class="gcell row"><button type="button" class="stars-mem" data-i="${i}"><span class="st" aria-hidden="true">★</span><span>${K.esc(m.t)}</span></button>${sb(K, m.t)}</div>`).join('');
          K.$('sjrow').innerHTML = `<button type="button" class="btn coral big" id="sjclose" disabled>${K.esc(x.close || '蓋上蓋子 ✓')}</button>`;
          K.hostSay(x.turn, hw);
          return;
        }
        if (e.target.closest('#sjclose')) { K.fx('ok'); K.unboard(); done(picked); return; }
        const m = e.target.closest('.stars-mem[data-i]'); if (!m || m.disabled) return;
        const it = x.mems[Number(m.dataset.i)];
        m.disabled = true; m.classList.add('gone');
        const cell = m.parentElement; setTimeout(() => cell && cell.remove(), 320);
        picked.push(it.t); drop(); K.fx('sparkle');
        K.hostSay(it.say || '放進去了。', hw);
        closeBtn();
        if (picked.length === x.mems.length) setTimeout(() => { if (!R.dead) K.hostSay(`全部放進去了！${x.done || ''}按「蓋上蓋子」吧。`, hw); }, 1600);
      };
    });
  };

  /* ---------- 這座島自己的畫面補充（只在星空島出現） ---------- */
  const isle = () => (window.ISLANDS || {}).stars;
  const NOTE_KEY = 'stars-adult-note-v1';
  function overlay(html, cls) {
    document.querySelectorAll('.stars-ovl').forEach(o => o.remove());
    const o = document.createElement('div'); o.className = 'stars-ovl ' + (cls || '');
    o.innerHTML = `<div class="stars-ovl-sheet" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(o);
    setTimeout(() => o.querySelector('.btn.coral')?.focus(), 30);
    return o;
  }
  function adultNote() {
    const n = isle() && isle().adultNote; if (!n) return;
    const o = overlay(`<span class="stars-kicker">星空島 · 建議大人陪讀</span><h3>${escH(n.title)}</h3>
      <ul class="stars-notes">${n.lines.map(t => `<li>${escH(t)}</li>`).join('')}</ul>
      <div class="row center"><button type="button" class="btn coral big" data-close>我知道了</button></div>`, 'stars-adult');
    o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-close]')) { try { localStorage.setItem(NOTE_KEY, '1'); } catch (er) { /* */ } o.remove(); } });
  }
  function restOverlay() {
    try { speechSynthesis.cancel(); } catch (e) { /* */ }
    const o = overlay(restHTML(), 'stars-restm');
    talk(REST_INTRO);
    const tm = breathe(o);
    o.addEventListener('click', e => {
      const r = e.target.closest('[data-r]'); if (!r) return;
      clearInterval(tm); o.remove();
      try { speechSynthesis.cancel(); } catch (er) { /* */ }
      if (r.dataset.r === 'stop') location.hash = 'isle/stars';
    });
  }
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3 A9 9 0 1 0 21 15 A7 7 0 1 1 15 3 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  function enhance() {
    const h = location.hash;
    if (/^#isle\/stars\b/.test(h)) {
      const scr = document.querySelector('.isle-screen');
      if (scr && !scr.querySelector('.stars-adult-bar')) {
        const bar = document.createElement('div'); bar.className = 'stars-adult-bar';
        bar.innerHTML = '<button type="button" class="stars-adult-chip">給陪讀大人的提醒</button>';
        bar.querySelector('button').addEventListener('click', e => { e.stopPropagation(); adultNote(); });
        scr.querySelector('.hud')?.after(bar);
        let seen = false; try { seen = !!localStorage.getItem(NOTE_KEY); } catch (e) { /* */ }
        if (!seen) adultNote();
      }
    }
    if (/^#play\/stars\//.test(h)) {
      const r = document.querySelector('.game .hud-r');
      if (r && !r.querySelector('.stars-rest-hb')) {
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'hb stars-rest-hb'; btn.setAttribute('aria-label', '休息一下');
        btn.innerHTML = `${MOON}<span>休息</span>`;
        btn.addEventListener('click', e => { e.stopPropagation(); restOverlay(); });
        r.prepend(btn);
      }
    }
    // 帶回家的問題單：加上給大人的陪讀建議
    const hm = document.querySelector('.modal.home-m .home-card');
    const t = isle() && isle().takeHome;
    if (hm && t && t.tips && !hm.querySelector('.stars-tips') && (hm.querySelector('h3') || {}).textContent === t.title) {
      const d = document.createElement('div'); d.className = 'stars-tips';
      d.innerHTML = `<b>陪讀建議</b><ul>${t.tips.map(s => `<li>${escH(s)}</li>`).join('')}</ul>`;
      hm.querySelector('ol')?.after(d);
    }
  }
  const watch = () => {
    const app = document.getElementById('app');
    const mo = new MutationObserver(enhance);
    if (app) mo.observe(app, { childList: true });
    mo.observe(document.body, { childList: true });
    enhance();
  };
  window.addEventListener('hashchange', () => { document.querySelectorAll('.stars-ovl.stars-restm').forEach(o => o.remove()); setTimeout(enhance, 0); });
  if (document.body) watch(); else document.addEventListener('DOMContentLoaded', watch);
})();
