/* 問號群島 · 美麗島的角色和小遊戲
   引擎（app.js）會把 window.CAST_EXT 併進角色表、window.VOICE_EXT 併進朗讀聲音、window.GAME_EXT 併進小遊戲。
   小遊戲的寫法：GAME_EXT.名字 = (R, data, g, K) => Promise。K 是引擎給的工具：
   board, unboard, host, hostSay, pend, fx, speak, sayBtn, portrait, name, esc, $, young, reduce
   每個要孩子選的按鈕旁邊都有一顆喇叭（K.sayBtn），按了只念、不會選。所有名字都加 beauty- 前綴。 */
(() => {
  const A = window.ART;
  const sb = (K, t, inside) => K.sayBtn ? K.sayBtn(t, !!inside) : '';

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    'beauty-octo': { n: '墨墨', w: 124, ar: 140 / 120, art: o => A.beautyOcto(o) },
    'beauty-mole': { n: '花生婆婆', w: 118, ar: 140 / 120, art: o => A.beautyMole(o) },
    'beauty-cricket': { n: '小提', w: 74, ar: 80 / 90, art: o => A.beautyCricket(o) }
  });
  // 朗讀：[音高, 語速]。墨墨說話輕快；花生婆婆低、慢；小提小小聲
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, {
    'beauty-octo': [1.15, 1.06], 'beauty-mole': [.7, .78], 'beauty-cricket': [1.6, .9]
  });

  const G = window.GAME_EXT = window.GAME_EXT || {};

  /* ---------- 尺還是心：展覽卡上的每一句話，是「查得到的事」，還是「我的感覺」？ ----------
     墨墨先示範一張。分完以後，挑一句「我的感覺」，幫它加上「因為」。
     data: { host, intro, sides: { fact: { l, sub, ic }, feel: { l, sub, ic } }, demo: { t, a, k, say }（intro 先說「我先放一張」，say 是放好以後說的話）, go,
             cards: [{ t, a, k, hint, after }]（after：放對以後墨墨多說的一句）, hints: { fact, feel }, oks（可省略）, turn, allDone,
             up: { t, a, ask, opts: ['…'], own, after } }
     回傳：{ log: [{ t, tries }], up: '因為……' } */
  G['beauty-label'] = (R, x, g, K) => {
    const hw = x.host || 'beauty-octo';
    const log = [];
    const counts = { fact: 0, feel: 0 };
    let n = -1, busy = true, tries = 0, phase = 'demo';
    const sides = x.sides;
    const jarBtn = k => `<div class="gcell"><button type="button" class="beauty-jar ${k}" data-k="${k}" disabled>${A.icons[sides[k].ic] || ''}<b>${K.esc(sides[k].l)}</b><small>${K.esc(sides[k].sub)}</small><span class="cnt" id="bl-c-${k}">0</span></button>${sb(K, sides[k].l + '，' + sides[k].sub)}</div>`;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="beauty-lb-table">${jarBtn('fact')}<div class="beauty-lb-deck" id="bl-deck" aria-live="polite"></div>${jarBtn('feel')}</div>
      <div class="row center" id="bl-row"></div>
      <div class="log" id="bl-log">${x.cards.map((_, i) => `<span class="lg" id="bl-d${i}">${i + 1}</span>`).join('')}</div>`, 'g-beauty-label');
    K.hostSay(x.intro, hw);
    const jars = on => b.querySelectorAll('.beauty-jar').forEach(j => { j.disabled = !on; });
    const showCard = (c, cnt) => {
      K.$('bl-deck').innerHTML = `<div class="beauty-lb-card in" id="bl-card">${cnt ? `<span class="n">${cnt}</span>` : ''}<span class="beauty-lb-art">${A.beautyThing(c.a)}</span><p>${K.esc(c.t)}</p>${sb(K, c.t, true)}</div>`;
    };
    const fly = k => {
      const card = K.$('bl-card'); if (card) card.classList.add(k === 'fact' ? 'beauty-flyL' : 'beauty-flyR');
      const j = b.querySelector(`.beauty-jar[data-k=${k}]`); j.classList.remove('gulp'); void j.offsetWidth; j.classList.add('gulp');
      counts[k]++; K.$('bl-c-' + k).textContent = counts[k];
    };
    // 示範：墨墨先放一張
    const demo = () => {
      const d = x.demo;
      showCard(d, '示範');
      const t1 = setTimeout(() => {
        if (R.dead) return;
        K.fx('ok'); fly(d.k);
        K.hostSay(d.say, hw);
        counts[d.k]--; K.$('bl-c-' + d.k).textContent = counts[d.k];   // 示範的那張不算數
        K.$('bl-row').innerHTML = `<button type="button" class="btn coral big" id="bl-go">${K.esc(x.go || '換我試試 →')}</button>`;
      }, K.reduce ? 300 : 4200);
      R.cleanup = () => clearTimeout(t1);
    };
    const next = () => {
      n++; tries = 0;
      if (n >= x.cards.length) { upgrade(); return; }
      const c = x.cards[n];
      showCard(c, `${n + 1} / ${x.cards.length}`);
      setTimeout(() => { if (!R.dead && n < x.cards.length && x.cards[n] === c) K.speak(c.t, 'narr'); }, 250);
      busy = false; jars(true);
    };
    const decide = k => {
      if (busy || phase !== 'sort') return;
      const c = x.cards[n];
      tries++;
      if (c.k === k) {
        busy = true; jars(false); K.fx('ok'); fly(k);
        const lg = K.$('bl-d' + n); lg.classList.add('on', 'beauty-' + k); lg.textContent = k === 'fact' ? '尺' : '心';
        log.push({ t: c.t, tries });
        const ok = c.after || (x.oks && x.oks.length ? x.oks[n % x.oks.length] : '');
        if (ok) K.hostSay(ok, hw);   // 沒有 oks 就不說話，對話框留著上一句
        setTimeout(() => { if (!R.dead) next(); }, K.reduce ? 60 : 650);
      } else {
        K.fx('wrong');
        const card = K.$('bl-card'); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
        K.hostSay(c.hint || x.hints[c.k], hw);
      }
    };
    // 分完了：挑一句「我的感覺」，加上「因為」
    const upgrade = () => {
      phase = 'up'; jars(false);
      b.querySelector('.beauty-lb-table').classList.add('beauty-upping');   // 罐子收起來，只留下這張卡
      K.$('bl-log').style.display = 'none';   // 分卡的「尺／心」記號也收起來，畫面只剩現在要選的「因為」
      const u = x.up;
      K.$('bl-deck').innerHTML = `<div class="beauty-lb-card wide in"><span class="beauty-lb-art">${A.beautyThing(u.a)}</span><p>${K.esc(u.t)}，<span class="beauty-because" id="bl-bc">因為……</span></p>${sb(K, u.t + '，因為', true)}</div>`;
      K.$('bl-row').innerHTML = `<div class="beauty-ups">${u.opts.map((o, k) => `<div class="gcell row"><button type="button" class="opt beauty-up" data-u="${k}"><span><b>因為${K.esc(o)}</b></span></button>${sb(K, '因為' + o)}</div>`).join('')}${u.own ? `<div class="gcell row"><button type="button" class="opt other beauty-up" data-u="own"><span><b>${K.esc(u.own)}</b></span></button>${sb(K, u.own)}</div>` : ''}</div>`;
      K.hostSay(u.ask, hw);
    };
    let upText = '';
    const finishUp = t => {
      upText = t;
      K.fx('sparkle');
      const bc = K.$('bl-bc'); bc.textContent = '因為' + t.replace(/^因為/, '') + '。'; bc.classList.add('on');
      K.$('bl-row').innerHTML = '<button type="button" class="btn coral big" id="fin">完成 →</button>';
      if (x.up.after) K.hostSay(x.up.after, hw);
    };
    return K.pend(R, done => {
      demo();
      b.onclick = e => {
        if (e.target.closest('#bl-go')) { K.fx('tap'); K.$('bl-row').innerHTML = ''; phase = 'sort'; K.hostSay(x.turn, hw); next(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done({ log, up: upText }); return; }
        const j = e.target.closest('.beauty-jar');
        if (j) { decide(j.dataset.k); return; }
        const u = e.target.closest('.beauty-up');
        if (u && phase === 'up') {
          if (u.dataset.u === 'own') {
            K.fx('tap');
            K.$('bl-row').innerHTML = `<div class="write"><textarea id="bl-w" rows="2" placeholder="因為……"></textarea>
              <div class="row"><button type="button" class="btn ghost" id="bl-back">← 回去選</button><button type="button" class="btn coral" id="bl-ok" disabled>好了</button></div></div>`;
            const w = K.$('bl-w'); w.focus(); w.oninput = () => { K.$('bl-ok').disabled = w.value.trim().length < 2; };
            return;
          }
          phase = 'upd'; K.fx('ok');
          finishUp(x.up.opts[Number(u.dataset.u)]);
          return;
        }
        if (e.target.closest('#bl-back')) { K.fx('tap'); upgrade(); return; }
        if (e.target.closest('#bl-ok')) { const t = K.$('bl-w').value.trim(); if (t.length >= 2) { phase = 'upd'; finishUp(t); } }
      };
      // 鍵盤：左右鍵也可以分
      b.onkeydown = e => { if (phase !== 'sort') return; if (e.key === 'ArrowLeft') decide('fact'); if (e.key === 'ArrowRight') decide('feel'); };
    });
  };

  /* ---------- 我的小畫框（畫畫說說）：選紙的顏色、放進最多三樣東西，再說出為什麼覺得它美 ----------
     墨墨先給你看她的畫框。
     data: { host, intro, demo: { bg, items, title, say }（intro 先介紹，say 是說她為什麼覺得美）, go,
             bgAsk, bgs: [{ k, l, c }], itemAsk, items: [{ k, l }], max, whyAsk, whys: ['…'], own,
             titleAsk, titles: ['…'], fin, allDone }
     titles 沒給（7–9 歲）就自動叫「我的畫」。回傳：{ bg, items: [名字], why, title } */
  G['beauty-paint'] = (R, x, g, K) => {
    const hw = x.host || 'beauty-octo';
    const max = x.max || 3;
    let bg = null, items = [], why = '', title = '', step = 'demo';
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="beauty-studio">
        <div class="beauty-easel" id="bp-frame"></div>
        <div class="beauty-tools" id="bp-tools"></div>
      </div>`, 'g-beauty-paint');
    K.hostSay(x.intro, hw);
    const paint = (t) => { K.$('bp-frame').innerHTML = A.beautyFrame(bg ? bg.c : '#FBF7EE', items, t || ''); };
    const tools = h => { K.$('bp-tools').innerHTML = h; };
    // 每一步的問題只放在墨墨的對話框（最上面），畫框下面不再重複一次
    const ask = () => '';
    const demo = () => {
      const d = x.demo;
      K.$('bp-frame').innerHTML = A.beautyFrame(d.bg, d.items, d.title);
      tools(`<p class="beauty-tip">${K.esc(x.demoTip || '墨墨先給你看她的畫框。')}</p>`);
      const t1 = setTimeout(() => {
        if (R.dead) return;
        K.hostSay(d.say, hw); K.fx('sparkle');
        tools(`<div class="row center"><button type="button" class="btn coral big" id="bp-go">${K.esc(x.go || '換我畫 →')}</button></div>`);
      }, K.reduce ? 300 : 4200);
      R.cleanup = () => clearTimeout(t1);
    };
    const stepBg = () => {
      step = 'bg'; bg = null; items = []; paint();
      tools(ask(x.bgAsk) + `<div class="beauty-swatches">${x.bgs.map(s => `<div class="gcell"><button type="button" class="beauty-swatch" data-bg="${s.k}" style="--sw:${s.c}"><i aria-hidden="true"></i><b>${K.esc(s.l)}</b></button>${sb(K, s.l)}</div>`).join('')}</div>`);
      K.hostSay(x.bgAsk, hw);
    };
    const stepItems = () => {
      step = 'items';
      const draw = () => {
        paint();
        tools(ask(x.itemAsk) + `<div class="beauty-bits">${x.items.map(it => `<div class="gcell"><button type="button" class="beauty-bit" data-it="${it.k}" aria-pressed="${items.includes(it.k)}"><span class="a">${A.beautyBit(it.k)}</span><b>${K.esc(it.l)}</b></button>${sb(K, it.l)}</div>`).join('')}</div>
          <p class="beauty-count">${items.length} / ${max}</p>
          <div class="row center"><button type="button" class="btn coral big" id="bp-ok" ${items.length ? '' : 'disabled'}>就這樣 ✓</button></div>`);
      };
      draw();
      return draw;
    };
    let redraw = null;
    const stepWhy = () => {
      step = 'why';
      tools(ask(x.whyAsk) + `<div class="beauty-ups">${x.whys.map((w, k) => `<div class="gcell row"><button type="button" class="opt beauty-why" data-w="${k}"><span><b>${K.esc(w)}</b></span></button>${sb(K, w)}</div>`).join('')}${x.own ? `<div class="gcell row"><button type="button" class="opt other beauty-why" data-w="own"><span><b>${K.esc(x.own)}</b></span></button>${sb(K, x.own)}</div>` : ''}</div>`);
      K.hostSay(x.whyAsk, hw);
    };
    const stepTitle = () => {
      if (!x.titles || !x.titles.length) { title = x.autoTitle || '我的畫'; finish(); return; }
      step = 'title';
      tools(ask(x.titleAsk) + `<div class="beauty-ups">${x.titles.map((t, k) => `<div class="gcell row"><button type="button" class="opt beauty-title" data-t="${k}"><span><b>「${K.esc(t)}」</b></span></button>${sb(K, t)}</div>`).join('')}</div>`);
      K.hostSay(x.titleAsk, hw);
    };
    const finish = () => {
      step = 'done'; paint(title); K.fx('sparkle');
      const f = K.$('bp-frame'); f.classList.remove('beauty-hang'); void f.offsetWidth; f.classList.add('beauty-hang');
      tools(`<p class="beauty-said hand">你說：「${K.esc(why)}」</p><div class="row center"><button type="button" class="btn coral big" id="fin">${K.esc(x.fin || '掛到牆上 →')}</button></div>`);
      K.hostSay(x.allDone, hw);
    };
    const writeOwn = () => {
      tools(`<div class="write"><textarea id="bp-w" rows="2" placeholder="${K.esc(x.ownPh || '我覺得它美，因為……')}"></textarea>
        <div class="row"><button type="button" class="btn ghost" id="bp-back">← 回去選</button><button type="button" class="btn coral" id="bp-wok" disabled>好了</button></div></div>`);
      const w = K.$('bp-w'); w.focus(); w.oninput = () => { K.$('bp-wok').disabled = w.value.trim().length < 2; };
    };
    return K.pend(R, done => {
      demo();
      b.onclick = e => {
        if (e.target.closest('#bp-go')) { K.fx('tap'); stepBg(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done({ bg: bg ? bg.l : '', items: items.map(k => (x.items.find(z => z.k === k) || {}).l), why, title }); return; }
        const s = e.target.closest('.beauty-swatch');
        if (s && step === 'bg') { K.fx('pop'); bg = x.bgs.find(z => z.k === s.dataset.bg); redraw = stepItems(); K.hostSay(x.itemAsk, hw); return; }
        const it = e.target.closest('.beauty-bit');
        if (it && step === 'items') {
          const k = it.dataset.it;
          if (items.includes(k)) { items = items.filter(z => z !== k); K.fx('tap'); }
          else if (items.length >= max) { K.fx('wrong'); K.hostSay(x.full || `最多放 ${max} 樣喔。想換的話，先點一下拿掉一樣。`, hw); return; }
          else { items.push(k); K.fx('pop'); }
          redraw(); return;
        }
        if (e.target.closest('#bp-ok') && step === 'items' && items.length) { K.fx('ok'); stepWhy(); return; }
        const w = e.target.closest('.beauty-why');
        if (w && step === 'why') {
          if (w.dataset.w === 'own') { K.fx('tap'); writeOwn(); return; }
          K.fx('ok'); why = x.whys[Number(w.dataset.w)]; stepTitle(); return;
        }
        if (e.target.closest('#bp-back')) { K.fx('tap'); stepWhy(); return; }
        if (e.target.closest('#bp-wok')) { const t = K.$('bp-w').value.trim(); if (t.length >= 2) { K.fx('ok'); why = t; stepTitle(); } return; }
        const t = e.target.closest('.beauty-title');
        if (t && step === 'title') { K.fx('ok'); title = x.titles[Number(t.dataset.t)]; finish(); }
      };
    });
  };
})();
