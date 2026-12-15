/* 問號群島 · 真假島的小遊戲和角色
   引擎（app.js）會把 window.GAME_EXT 併進小遊戲、window.CAST_EXT 併進角色表、window.VOICE_EXT 併進朗讀聲音。
   小遊戲的寫法：GAME_EXT.名字 = (R, data, g, K) => Promise。K 是引擎給的工具：
   board, unboard, host, hostSay, pend, fx, speak, portrait, name, esc, $, young, reduce */
(() => {
  const A = window.ART;

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    otter: { n: '海獺奶奶', w: 120, ar: 140 / 120, art: o => (A.otter2 || A.otter)(o) },
    gaga: { n: '嘎嘎', w: 120, ar: 130 / 120, art: o => (A.gaga2 || A.gaga)(o) },
    crab: { n: '小螃蟹', w: 62, ar: 44 / 60, art: () => (A.crab2 || A.crab)() },
    grandma: { n: '海草阿媽', w: 250, ar: 120 / 210, art: o => (A.grandma2 || A.grandma)(o) }
  });
  // 朗讀：[音高, 語速]
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, {
    otter: [.85, .8], gaga: [1.3, 1.25], crab: [1.75, .85], grandma: [.5, .62]
  });

  const G = window.GAME_EXT = window.GAME_EXT || {};
  const pick = (arr, n) => arr[n % arr.length];

  /* ---------- 事實還是意見：卡片往左滑或往右滑 ----------
     data: { host, intro, sides: { L: { k, l, sub }, R: { k, l, sub } }, cards: [{ t, k, k2 }], hints: { k: '…' },
             oks, second: { intro, sides, hints } }（second 只給 10–13 歲：把右邊那疊再分一次） */
  G.swipe = (R, x, g, K) => {
    const hw = x.host || 'otter';
    const log = [];
    let phase = 1, sides = x.sides, deck = x.cards.slice(), n = 0, busy = false, tries = 0;
    const counts = { L: 0, R: 0 };
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="sw-table">
        <div class="sw-binc l"><button type="button" class="sw-bin l" data-side="L"><b id="swlL"></b><small id="swsL"></small><span class="cnt" id="swcL">0</span></button><span class="sw-say" id="swsayL"></span></div>
        <div class="sw-deck" id="swdeck" aria-live="polite"></div>
        <div class="sw-binc r"><button type="button" class="sw-bin r" data-side="R"><b id="swlR"></b><small id="swsR"></small><span class="cnt" id="swcR">0</span></button><span class="sw-say" id="swsayR"></span></div>
      </div>
      <div class="sw-btns" id="swbtns"></div>
      <div class="log" id="swlog"></div>`, 'g-swipe');
    K.hostSay(x.intro, hw);
    const label = () => {
      ['L', 'R'].forEach(s => {
        K.$('swl' + s).textContent = sides[s].l; K.$('sws' + s).textContent = sides[s].sub || '';
        counts[s] = 0; K.$('swc' + s).textContent = '0';
      });
      // 兩個籃子本身就是按鈕（點籃子＝放進去），喇叭在各自籃子旁邊（先聽再選）。
      // 以前籃子下面還有一排一樣字的按鈕，同一件事出現兩次，孩子不知道要按哪個，所以拿掉。
      ['L', 'R'].forEach(s => { K.$('swsay' + s).innerHTML = K.sayBtn(sides[s].l + (sides[s].sub ? '，' + sides[s].sub : '')); });
      K.$('swbtns').innerHTML = '';
      K.$('swlog').innerHTML = deck.map((_, i) => `<span class="lg" id="swd${i}">${i + 1}</span>`).join('');
    };
    const keyOf = c => phase === 1 ? c.k : c.k2;
    const show = () => {
      tries = 0;
      const c = deck[n];
      K.$('swdeck').innerHTML = `${n < deck.length - 1 ? '<div class="sw-card under" aria-hidden="true"></div>' : ''}<div class="sw-card top in" id="swcard" tabindex="0" aria-label="${K.esc(c.t)}"><span class="n">${n + 1} / ${deck.length}</span><p>${K.esc(c.t)}</p>${K.sayBtn(c.t, true)}<span class="tagL">${K.esc(sides.L.l)}</span><span class="tagR">${K.esc(sides.R.l)}</span></div>`;
      setTimeout(() => K.speak(c.t, 'narr'), 250);
      bindDrag();
    };
    const decide = side => {
      const c = deck[n], card = K.$('swcard');
      if (busy || n >= deck.length || !card) return; // 換下一輪的空檔還沒有卡片，按了不算
      tries++;
      if (sides[side].k === keyOf(c)) {
        busy = true; K.fx('ok');
        card.style.transition = ''; card.style.transform = '';
        card.classList.add(side === 'L' ? 'flyL' : 'flyR');
        counts[side]++; K.$('swc' + side).textContent = counts[side];
        const bin = b.querySelector(`.sw-bin[data-side=${side}]`); bin.classList.remove('gulp'); void bin.offsetWidth; bin.classList.add('gulp');
        const lg = K.$('swd' + n); lg.classList.add('on', side === 'L' ? 'fact' : 'op'); lg.textContent = side === 'L' ? '查' : '想';
        log.push({ phase, t: c.t, side: sides[side].l, tries });
        // oks 給空陣列＝分對了不念話（卡片飛進籃子就看得到），泡泡裡留著原本的話
        const ok = tries > 1 && c.after ? c.after : (x.oks && !x.oks.length ? '' : pick(x.oks || ['對。', '放好了。', '嗯哼。', '好眼力。'], n));
        if (ok) K.hostSay(ok, hw);
        setTimeout(() => {
          busy = false; n++;
          if (n < deck.length) { show(); return; }
          if (phase === 1 && x.second && !K.young()) {
            phase = 2; sides = x.second.sides; deck = x.cards.filter(z => z.k2); n = 0;
            K.$('swdeck').innerHTML = ''; label();
            K.hostSay(x.second.intro, hw);
            busy = true;
            setTimeout(() => { busy = false; show(); }, 500);
            return;
          }
          K.$('swdeck').innerHTML = '<p class="sw-done">全部分好了！</p>';
          K.$('swbtns').innerHTML = '<button type="button" class="btn coral big" id="fin">完成 →</button>';
          if (x.allDone !== '') K.hostSay(x.allDone || '全部分好了！', hw);
        }, K.reduce ? 60 : 420);
      } else {
        K.fx('wrong');
        card.style.transition = ''; card.style.transform = '';
        card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
        const hints = phase === 1 ? x.hints : x.second.hints;
        K.hostSay(c.hint && phase === 1 ? c.hint : hints[keyOf(c)], hw);
      }
    };
    // 拖拉：手指往左或往右滑，超過一段距離就放進那一邊
    let drag = null;
    const bindDrag = () => {
      const card = K.$('swcard'); if (!card) return;
      card.addEventListener('pointerdown', e => {
        if (busy || e.target.closest('.say-btn')) return; // 按卡片上的喇叭，不要開始拖
        drag = { x0: e.clientX, y0: e.clientY, dx: 0, pid: e.pointerId };
        try { card.setPointerCapture(e.pointerId); } catch (err) {}
        card.style.transition = 'none';
      });
      card.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.pid) return;
        drag.dx = e.clientX - drag.x0;
        card.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx / 14}deg)`;
        card.classList.toggle('leanL', drag.dx < -30); card.classList.toggle('leanR', drag.dx > 30);
      });
      const end = e => {
        if (!drag || e.pointerId !== drag.pid) return;
        const dx = drag.dx; drag = null;
        card.classList.remove('leanL', 'leanR');
        card.style.transition = ''; card.style.transform = '';
        if (Math.abs(dx) > 70) decide(dx < 0 ? 'L' : 'R');
      };
      card.addEventListener('pointerup', end);
      card.addEventListener('pointercancel', end);
      card.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') decide('L'); if (e.key === 'ArrowRight') decide('R'); });
    };
    return K.pend(R, done => {
      label(); show();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); return; }
        const s = e.target.closest('[data-side]');
        if (s) decide(s.dataset.side);
      };
    });
  };

  /* ---------- 推理偵探：一段推理一步一步排好，找出跳太快的那一步 ----------
     7–9 歲（mode 'pick'）：推理只有兩步，從三個選項裡選「哪裡怪怪的」。
     10–13 歲（mode 'tap'）：每一步都可以點，點了就有人回應；全部跳太快的步驟都找到才結案。
     data: { host, intro, next, cases: [{ who, steps: [{ t, kind: 'ok'|'maybe'|'jump', say, by }], ask, opts: [{ l, ok, say, by }], found, foundBy, done: [[who, text]] }] } */
  G.sleuth = (R, x, g, K) => {
    const hw = x.host || 'man';
    const log = [];
    let n = 0, solved = false, tries = 0, seen = new Set();
    const STAMP = { ok: '查得到', maybe: '有可能', jump: '跳太快！' };
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="chain" id="sch" aria-live="polite"></div>
      <div class="sl-opts" id="sopts"></div>
      <div class="row center" id="srow"></div>
      <div class="log">${x.cases.map((_, i) => `<span class="lg" id="sl${i}">${i + 1}</span>`).join('')}</div>`, 'g-detect g-sleuth');
    const talk = (t, who = hw) => {
      if (!t) return; // 沒有台詞的那一步：只蓋章、不說話，泡泡留著上一句
      const pt = b.querySelector('.bhost .pt');
      if (pt && !pt.classList.contains('pt-' + who)) pt.outerHTML = K.portrait(who);
      const p = K.$('bh'); if (p) { p.textContent = t; p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
      K.speak(t, who);
    };
    talk(x.intro);
    const tapMode = () => !K.young();
    const show = () => {
      solved = false; tries = 0; seen = new Set();
      const c = x.cases[n], who = c.who || 'kuai';
      K.$('srow').innerHTML = ''; K.$('sopts').innerHTML = '';
      K.$('sch').innerHTML = `<p class="who">${K.portrait(who)}<span>${K.esc(K.name(who))}的推理（${c.steps.length} 步）</span></p>` +
        c.steps.map((s, i) => `${i ? `<span class="arr" id="sa${i}" aria-hidden="true">↓</span>` : ''}<div class="ocell"><${tapMode() ? 'button type="button"' : 'div'} class="step" data-i="${i}"><i>${i + 1}</i><span>${K.esc(s.t)}</span><em class="sk"></em></${tapMode() ? 'button' : 'div'}>${K.sayBtn(s.t)}</div>`).join('');
      [...K.$('sch').querySelectorAll('.step')].forEach((z, i) => { z.style.animationDelay = (i * 90) + 'ms'; });
      if (!tapMode()) {
        setTimeout(() => {
          K.$('sopts').innerHTML = `<p class="sl-ask">${K.esc(c.ask)}</p>` + c.opts.map((o, k) => `<div class="ocell"><button type="button" class="opt" data-o="${k}"><span><b>${K.esc(o.l)}</b></span></button>${K.sayBtn(o.l)}</div>`).join('');
          K.speak(c.ask, 'kid');
        }, K.reduce ? 0 : 500);
      } else talk(c.tapIntro || x.tapIntro || '點點看每一步。哪一步……跳太快了？', hw);
    };
    const finish = () => {
      solved = true;
      const c = x.cases[n];
      const lg = K.$('sl' + n); lg.classList.add('on'); lg.textContent = '✓';
      K.fx('sparkle');
      const lines = (c.done || []).slice();
      const step = () => {
        if (lines.length) { const [w, t] = lines.shift(); talk(t, w); K.$('srow').innerHTML = `<button type="button" class="btn ghost" id="smore">${lines.length ? '然後呢？' : '嗯'} ▸</button>`; return; }
        K.$('srow').innerHTML = `<button type="button" class="btn coral big" id="snext">${n < x.cases.length - 1 ? '下一段推理 →' : '結案 →'}</button>`;
      };
      R.sleuthMore = step;
      step();
    };
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        const c = x.cases[n];
        if (e.target.closest('#smore')) { K.fx('tap'); R.sleuthMore && R.sleuthMore(); return; }
        if (e.target.closest('#snext')) {
          K.fx('tap'); n++;
          if (n < x.cases.length) { talk(x.next, hw); show(); } else { K.unboard(); done(log); }
          return;
        }
        if (solved) return;
        // 7–9 歲：選哪裡怪怪的
        const o = e.target.closest('[data-o]');
        if (o) {
          const op = c.opts[Number(o.dataset.o)];
          tries++;
          if (op.ok) {
            K.fx('ok'); o.classList.add('chosen');
            K.$('sopts').querySelectorAll('.opt').forEach(z => { if (z !== o) z.classList.add('fade'); });
            const j = c.steps.findIndex(s => s.kind === 'jump');
            const st = K.$('sch').querySelector(`.step[data-i="${j}"]`); st && st.classList.add('jump');
            const ar = K.$('sa' + j); ar && ar.classList.add('jumped');
            log.push({ n, pick: op.l, tries });
            talk(op.say, op.by || hw);
            setTimeout(finish, K.reduce ? 0 : 1600);
          } else {
            K.fx('wrong'); o.classList.add('fade'); o.disabled = true;
            talk(op.say, op.by || hw);
          }
          return;
        }
        // 10–13 歲：點每一步
        const st = e.target.closest('.step');
        if (st && tapMode()) {
          const i = Number(st.dataset.i), s = c.steps[i];
          tries++;
          if (!seen.has(i)) { seen.add(i); log.push({ n, step: s.t, kind: s.kind }); }
          st.classList.remove('shake', 'fine', 'maybe'); void st.offsetWidth;
          st.querySelector('.sk').textContent = STAMP[s.kind];
          if (s.kind === 'jump') { K.fx('stamp'); st.classList.add('jump'); }
          else { K.fx(s.kind === 'ok' ? 'tap' : 'pop'); st.classList.add(s.kind === 'ok' ? 'fine' : 'maybe'); }
          talk(s.say, s.by || hw);
          const left = c.steps.filter((z, k) => z.kind === 'jump' && !seen.has(k)).length;
          if (!left) setTimeout(finish, K.reduce ? 0 : 1700);
        }
      };
      R.cleanup = () => { R.sleuthMore = null; };
    });
  };

  /* ---------- 傳話接力：一個消息一站一站傳下去，你決定每一站怎麼傳 ----------
     data: { host, intro, start, from, ladder: ['…', …], stops: [{ who, art, name }], last } */
  G.relay = (R, x, g, K) => {
    const hw = x.host || 'gaga';
    let lvl = 0, unsure = false, hop = 0;
    const picks = [];
    const msg = () => x.ladder[Math.min(lvl, x.ladder.length - 1)] + (unsure ? '還不確定喔。' : '');
    const st = x.stops;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="relay" id="rl">${st.map((s, i) => `${i ? '<span class="rarr" aria-hidden="true">→</span>' : ''}<div class="rstop" id="rs${i}"><span class="rface">${s.art}</span><small>${K.esc(s.name)}</small></div>`).join('')}</div>
      <div class="rmsg" id="rmsg"><small id="rwho"></small><p class="hand" id="rtext"></p><span id="rsay"></span></div>
      <div class="rpick" id="rpick"></div>`, 'g-relay');
    K.hostSay(x.intro, hw);
    const mark = () => st.forEach((_, i) => { const e = K.$('rs' + i); e.classList.toggle('on', i === hop || i === hop + 1); e.classList.toggle('past', i < hop); });
    const showMsg = (who, t) => { K.$('rwho').textContent = who; const p = K.$('rtext'); p.textContent = `「${t}」`; K.$('rsay').innerHTML = K.sayBtn(who + t, true); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); };
    const turn = () => {
      mark();
      const me = st[hop], next = st[hop + 1];
      showMsg(`${hop ? st[hop - 1].name : x.from}跟${me.name}說：`, hop ? msg() : x.start);
      const heard = hop ? msg() : x.start;
      const bigger = x.ladder[Math.min(lvl + 1, x.ladder.length - 1)];
      const opts = [
        { k: 'same', l: `照樣說：「${heard}」` },
        { k: 'more', l: `加一點：「${bigger}」` },
        { k: 'from', l: `說是聽來的：「我聽${hop ? st[hop - 1].name : x.from}說，${x.ladder[Math.min(lvl, x.ladder.length - 1)]}還不確定喔。」` }
      ];
      const order = [[0, 1, 2], [1, 2, 0], [2, 0, 1]][hop % 3];
      K.$('rpick').innerHTML = `<p class="sl-ask">你是${K.esc(me.name)}。你想怎麼告訴${K.esc(next.name)}？</p>` + order.map(i => `<div class="ocell"><button type="button" class="opt" data-k="${opts[i].k}"><span><b>${K.esc(opts[i].l)}</b></span></button>${K.sayBtn(opts[i].l)}</div>`).join('');
      K.speak(`你是${me.name}。你想怎麼告訴${next.name}？`, 'narr');
    };
    const end = () => {
      hop = st.length - 1; mark();
      const final = msg();
      // 最後那句話已經在下面「一開始 → 最後」比給孩子看了，上面的訊息框就收起來，不要同一句出現好幾次
      K.$('rmsg').hidden = true;
      // 下面兩顆喇叭唸的，跟原本訊息框唸的是同一句（「小螃蟹跟海星說：…」「傳到嘎嘎這裡：…」），不新增要錄的句子
      const grew = lvl > 0;
      const said = grew ? x.grewLine.replace('{a}', x.start).replace('{b}', x.ladder[Math.min(lvl, x.ladder.length - 1)]) : unsure ? x.sameUnsure : x.sameLine;
      K.$('rpick').innerHTML = `<div class="rcompare"><div><small>一開始</small><p class="hand">「${K.esc(x.start)}」</p>${K.sayBtn(`${x.from}跟${st[0].name}說：` + x.start)}</div><span aria-hidden="true">→</span><div><small>最後</small><p class="hand">「${K.esc(final)}」</p>${K.sayBtn(`傳到${st[st.length - 1].name}這裡：` + final)}</div></div>
        <div class="row center"><button type="button" class="btn coral big" id="fin">好 →</button></div>`;
      K.hostSay(said, hw);
      K.fx(grew ? 'pop' : 'sparkle');
    };
    return K.pend(R, done => {
      turn();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done({ lvl, unsure, picks }); return; }
        const o = e.target.closest('[data-k]'); if (!o) return;
        const k = o.dataset.k;
        K.fx(k === 'more' ? 'pop' : 'ok');
        if (k === 'more') { lvl++; unsure = false; }
        if (k === 'from') unsure = true;
        picks.push(k);
        K.$('rpick').innerHTML = '';
        K.hostSay(pick(x.quips[k], hop), hw);
        hop++;
        setTimeout(() => { if (hop < st.length - 1) turn(); else end(); }, K.reduce ? 0 : 900);
      };
    });
  };
})();
