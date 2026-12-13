/* 問號群島 · 約定島的角色和小遊戲
   引擎（app.js）會把 window.CAST_EXT 併進角色表、VOICE_EXT 併進朗讀聲音、GAME_EXT 併進小遊戲。
   名字都加 promise- 前綴。小遊戲：GAME_EXT['promise-名字'] = (R, data, g, K) => Promise，
   K 是引擎給的工具：board, unboard, host, hostSay, pend, fx, speak, sayBtn, portrait, name, esc, $, young, reduce
   每個要孩子選的按鈕旁邊都有一顆喇叭（K.sayBtn），按了只念、不會選。 */
(() => {
  const A = window.ART;
  const sb = (K, t, inside) => K.sayBtn ? K.sayBtn(t, !!inside) : '';

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    'promise-octo': { n: '結結阿姨', w: 124, ar: 140 / 130, art: o => A.promiseOcto(o) }
  });
  // 朗讀：[音高, 語速]
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, { 'promise-octo': [1.05, .9] });

  const G = window.GAME_EXT = window.GAME_EXT || {};
  const pick = (arr, n) => arr[n % arr.length];
  const alive = (R, id, K) => !R.dead && K.$(id);

  /* ---------- 快快的行事曆：大家都來約快快，你幫他排明天 ----------
     data: { host, intro, slots: [{ k, l }], asks: [{ who, t, slot }], btns: { yes, no, move }, quips: { yes, no, move }, clash, full, freeMove, end }
     回傳：{ yes, no, moved, clash, day: [{ slot, who }] } */
  G['promise-calendar'] = (R, x, g, K) => {
    const hw = x.host || 'kuai';
    const day = {}; // slot -> { who, t }
    const res = { yes: 0, no: 0, moved: 0, clash: 0 };
    let n = 0, busy = false;
    const slotL = k => x.slots.find(s => s.k === k).l;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="promise-cal">
        <div class="promise-day" id="pcday" aria-label="快快明天的行事曆">${x.slots.map(s => `<div class="promise-slot" id="pcs-${s.k}"><b>${K.esc(s.l)}</b><span class="who">空著</span></div>`).join('')}</div>
        <div class="promise-ask" id="pcask" aria-live="polite"></div>
      </div>
      <div class="promise-btns" id="pcbtns" role="group" aria-label="你要怎麼回？">${['yes', 'no', 'move'].map(k => `<div class="gcell row"><button type="button" class="btn big promise-b-${k}" data-k="${k}">${x.btnIcons ? `<i class="promise-bi" aria-hidden="true">${x.btnIcons[k]}</i>` : ''}${K.esc(x.btns[k])}</button>${sb(K, x.btns[k])}</div>`).join('')}</div>
      <div class="log">${x.asks.map((_, i) => `<span class="lg" id="pcl${i}">${i + 1}</span>`).join('')}</div>`, 'promise-g promise-gcal');
    K.hostSay(x.intro, hw);
    const fill = (slot, a) => {
      day[slot] = a;
      const el = K.$('pcs-' + slot); el.classList.add('on'); el.querySelector('.who').textContent = `${K.name(a.who)}：${a.short}`;
      el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    };
    const show = () => {
      busy = false;
      const a = x.asks[n], line = `${K.name(a.who)}：「${a.t}」`;
      if (n && x.askLine) K.$('bh').textContent = x.askLine;
      K.$('pcask').innerHTML = `<div class="promise-card pop"><span class="promise-pt">${K.portrait(a.who)}</span><p><small>${K.esc(K.name(a.who))}來約快快</small>${K.esc(a.t)}</p>${sb(K, line, 1)}</div>`;
      setTimeout(() => { if (alive(R, 'pcask', K)) K.speak(a.t, a.who); }, 250);
    };
    const next = (mark, cls) => {
      const lg = K.$('pcl' + n); lg.classList.add('on', cls); lg.textContent = mark;
      busy = true;
      setTimeout(() => {
        if (!alive(R, 'pcask', K)) return;
        n++;
        if (n < x.asks.length) { show(); return; }
        K.$('pcask').innerHTML = `<p class="promise-done">${K.esc(x.doneLine || '明天排好了！')}</p>`;
        K.$('pcbtns').innerHTML = '<button type="button" class="btn coral big" id="fin">排好了 →</button>';
        K.hostSay(res.clash ? x.endClash : x.end, hw);
        K.fx('sparkle');
      }, K.reduce ? 100 : 1300);
    };
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(Object.assign(res, { day: x.slots.map(s => ({ slot: s.l, who: day[s.k] ? K.name(day[s.k].who) : '' })) })); return; }
        const btn = e.target.closest('[data-k]');
        if (!btn || busy || n >= x.asks.length) return;
        const a = x.asks[n], k = btn.dataset.k, taken = day[a.slot];
        if (k === 'yes') {
          if (taken) {
            res.clash++; K.fx('wrong');
            const el = K.$('pcs-' + a.slot); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
            K.hostSay(x.clash.replace('{a}', slotL(a.slot)).replace('{b}', K.name(taken.who)), hw);
            return;
          }
          K.fx('ok'); res.yes++; fill(a.slot, a);
          if (x.quips.yes.length) K.hostSay(pick(x.quips.yes, n), hw); next('✓', 'yes');
        } else if (k === 'no') {
          K.fx('tap'); res.no++;
          K.hostSay(pick(x.quips.no, n).replace('{w}', K.name(a.who)), hw); next('✕', 'no');
        } else {
          // 原本的時間還空著：不用換，照原本的時間放進去
          if (!taken) { K.fx('ok'); res.yes++; fill(a.slot, a); K.hostSay(x.freeMove.replace('{w}', K.name(a.who)).replace('{s}', slotL(a.slot)), hw); next('✓', 'yes'); return; }
          const free = x.slots.find(s => !day[s.k]);
          if (!free) { K.fx('wrong'); K.hostSay(x.full, hw); return; }
          K.fx('ok'); res.moved++; fill(free.k, a);
          K.hostSay(pick(x.quips.move, n).replace('{w}', K.name(a.who)).replace('{s}', free.l), hw); next('↷', 'move');
        }
      };
    });
  };

  /* ---------- 約定天平：左邊放約定，右邊放一個理由，你覺得哪一邊比較重？ ----------
     data: { host, intro, promise, cases: [{ t, q }], btns: [{ k: 'promise'|'reason'|'ask', l }], quips: { k: [...] }, end }
     回傳：[{ t, k, l }] */
  G['promise-scale'] = (R, x, g, K) => {
    const hw = x.host || 'promise-octo';
    const log = [];
    let n = 0, busy = false;
    const TILT = { promise: -11, reason: 11, ask: 0 };
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="promise-scale">
        <div class="promise-sv" id="psv">${A.promiseScale(0)}</div>
        <div class="promise-pan-l"><small>約定</small><span>${K.esc(x.promise)}</span></div>
        <div class="promise-pan-r" id="psr"></div>
      </div>
      <div class="promise-btns" id="psbtns" role="group" aria-label="哪一邊比較重？">${x.btns.map(z => `<div class="gcell row"><button type="button" class="btn big promise-s-${z.k}" data-k="${z.k}">${z.i ? `<i class="promise-bi" aria-hidden="true">${z.i}</i>` : ''}${K.esc(z.l)}</button>${sb(K, z.l)}</div>`).join('')}</div>
      <div class="row center" id="psrow"></div>
      <div class="log">${x.cases.map((_, i) => `<span class="lg" id="psl${i}">${i + 1}</span>`).join('')}</div>`, 'promise-g promise-gscale');
    K.hostSay(x.intro, hw);
    const tilt = d => { const beam = b.querySelector('.promise-beam'); if (!beam) return; beam.style.transform = `rotate(${d}deg)`; b.querySelectorAll('.promise-pan').forEach(p => { p.style.transform = `rotate(${-d}deg)`; }); };
    const show = () => {
      busy = false; tilt(0);
      const c = x.cases[n];
      if (n && x.askLine) K.$('bh').textContent = x.askLine;
      K.$('psr').innerHTML = `<small>理由</small><span class="pop">${K.esc(c.t)}</span>`;
      K.$('psbtns').hidden = false; K.$('psrow').innerHTML = '';
      setTimeout(() => { if (alive(R, 'psr', K)) K.speak(n ? c.t : `${x.promise}。可是，${c.t}。哪一邊比較重？`, 'narr'); }, 250);
    };
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        if (e.target.closest('#psnext')) { K.fx('tap'); n++; show(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); return; }
        const btn = e.target.closest('[data-k]');
        if (!btn || busy || n >= x.cases.length) return;
        busy = true; K.fx('stamp');
        const c = x.cases[n], z = x.btns.find(q => q.k === btn.dataset.k);
        log.push({ t: c.t, k: z.k, l: z.l });
        tilt(TILT[z.k]);
        if (z.k === 'ask') { const beam = b.querySelector('.promise-beam'); beam.classList.remove('wob'); void beam.getBoundingClientRect(); beam.classList.add('wob'); }
        const lg = K.$('psl' + n); lg.classList.add('on', z.k); lg.textContent = { promise: '約', reason: '理', ask: '問' }[z.k];
        K.$('psbtns').hidden = true;
        K.hostSay(`${x.quips ? pick(x.quips[z.k], n) : ''}想一想：${c.q}`, hw);
        const last = n === x.cases.length - 1;
        setTimeout(() => {
          if (!alive(R, 'psrow', K)) return;
          K.$('psrow').innerHTML = last ? '<button type="button" class="btn coral big" id="fin">秤完了 →</button>' : '<button type="button" class="btn coral big" id="psnext">下一個理由 →</button>';
          if (last) setTimeout(() => { if (alive(R, 'psrow', K)) K.hostSay(x.end, hw); }, K.reduce ? 0 : 2600);
        }, K.reduce ? 0 : 700);
      };
    });
  };

  /* ---------- 等的人：時鐘一格一格走，你猜等的人心裡在想什麼 ----------
     data: { host, intro, waiter, late, ticks: [{ min, ask, opts: [...], after }], arrive: { say, reason }, end }
     回傳：{ thoughts: [...] } */
  G['promise-wait'] = (R, x, g, K) => {
    const hw = x.host || 'man';
    const thoughts = [];
    let n = 0, busy = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="promise-wait">
        <div class="promise-clock" id="pwc">${A.promiseClock(0, 3)}<b id="pwt">三點</b></div>
        <div class="promise-waiter"><span class="promise-pt">${K.portrait(x.waiter)}</span><ul class="promise-bubbles" id="pwb" aria-label="你猜${K.esc(K.name(x.waiter))}心裡想的"></ul></div>
      </div>
      <p class="promise-q" id="pwq"></p>
      <div class="promise-opts" id="pwo" role="group"></div>
      <div class="row center" id="pwrow"></div>`, 'promise-g promise-gwait');
    K.hostSay(x.intro, hw);
    const show = () => {
      busy = false;
      const t = x.ticks[n];
      if (n && x.waitLine) K.$('bh').textContent = x.waitLine;
      K.$('pwc').innerHTML = `${A.promiseClock(t.min, 3)}<b>${K.esc(t.time)}</b>`;
      if (n) K.fx('tick');
      K.$('pwq').textContent = t.ask;
      K.$('pwo').className = 'promise-opts n' + t.opts.length;
      K.$('pwo').innerHTML = t.opts.map((o, i) => `<div class="ocell"><button type="button" class="opt" data-i="${i}"><span><b>${K.esc(o)}</b></span></button>${sb(K, o)}</div>`).join('');
      setTimeout(() => { if (alive(R, 'pwq', K)) K.speak(t.ask, 'narr'); }, 300);
    };
    const arrive = () => {
      K.$('pwc').innerHTML = `${A.promiseClock(x.arrive.min, 3)}<b>${K.esc(x.arrive.time)}</b>`;
      K.$('pwq').textContent = '';
      K.$('pwo').innerHTML = `<div class="promise-arrive pop"><span class="promise-pt">${K.portrait(x.late)}</span><p><small>${K.esc(K.name(x.late))}跑來了</small>${K.esc(x.arrive.say)}</p>${sb(K, x.arrive.say, 1)}</div>`;
      K.fx('whoosh'); K.speak(x.arrive.say, x.late);
      setTimeout(() => {
        if (!alive(R, 'pwrow', K)) return;
        K.hostSay(x.end, hw);
        K.$('pwrow').innerHTML = '<button type="button" class="btn coral big" id="fin">原來是這樣 →</button>';
      }, K.reduce ? 0 : 3200);
    };
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done({ thoughts }); return; }
        const o = e.target.closest('.opt');
        if (!o || busy) return;
        busy = true; K.fx('pop');
        const t = x.ticks[n], l = t.opts[Number(o.dataset.i)];
        thoughts.push(`${t.time}：${l}`);
        o.classList.add('chosen'); K.$('pwo').querySelectorAll('.opt').forEach(z => { if (z !== o) z.classList.add('fade'); });
        K.$('pwb').insertAdjacentHTML('beforeend', `<li class="pop"><small>${K.esc(t.time)}，你猜：</small>${K.esc(l)}</li>`);
        K.hostSay(t.after, hw);
        setTimeout(() => {
          if (!alive(R, 'pwo', K)) return;
          n++;
          if (n < x.ticks.length) show(); else arrive();
        }, K.reduce ? 200 : 2200);
      };
    });
  };
})();
