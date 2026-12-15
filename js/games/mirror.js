/* 問號群島 · 鏡子島的角色和小遊戲
   引擎（app.js）會把 window.CAST_EXT 併進角色表、VOICE_EXT 併進朗讀聲音、GAME_EXT 併進小遊戲。
   名字都加 mirror- 前綴。小遊戲：GAME_EXT['mirror-名字'] = (R, data, g, K) => Promise，
   K 是引擎給的工具：board, unboard, host, hostSay, pend, fx, speak, sayBtn, portrait, name, esc, $, young, reduce
   老鏡子只會問問題，所以它在小遊戲裡說的每一句，也都是問句。 */
(() => {
  const A = window.ART;
  // 先聽再選：每個要孩子選的按鈕都有一顆喇叭（舊版引擎沒有 sayBtn 就不放）
  const sb = (K, t, inside) => K.sayBtn ? K.sayBtn(t, !!inside) : '';
  // 選項旁的小圖：只給眼睛看，不會被念出來
  const emo = e => e ? `<span class="ic mr-emo" aria-hidden="true">${e}</span>` : '';

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    'mirror-glass': { n: '老鏡子', w: 128, ar: 170 / 130, art: o => A.mirrorGlass(o) },
    'mirror-hermit': { n: '阿殼', w: 104, ar: 90 / 110, art: o => (A.mirrorHermit2 || A.mirrorHermit)(o) }
  });
  // 朗讀：[音高, 語速]
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, {
    'mirror-glass': [.78, .8], 'mirror-hermit': [1.45, .92]
  });

  const G = window.GAME_EXT = window.GAME_EXT || {};
  const pick = (arr, n) => arr[n % arr.length];
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const glass = fog => `<div class="mr-glass" aria-hidden="true">${A.mirrorGlass({ fog, glow: fog === 0 })}</div>`;
  const fogAfter = (i, n) => Math.max(0, 3 - Math.round((i + 1) * 3 / n));

  // 在小遊戲畫面上直接回答：題目要看的東西（自畫像、連好的線、走過的路）還在畫面上，不用憑記憶。
  // opts: [{ v, l, e }]，一個一列、喇叭在右；other: { l, ph } 讓 10–13 歲自己寫。回傳 { v, l }
  const answerHere = (R, K, box, opts, other) => new Promise(res => {
    const list = () => {
      box.innerHTML = `<div class="mr-ans" role="group">${opts.map((o, i) => `<div class="ocell"><button type="button" class="opt" data-a="${i}">${emo(o.e)}<span><b>${K.esc(o.l)}</b></span></button>${sb(K, o.l)}</div>`).join('')}${other ? `<div class="ocell"><button type="button" class="opt other" data-a="other"><span><b>${K.esc(other.l)}</b></span></button></div>` : ''}</div>`;
    };
    const own = () => {
      box.innerHTML = `<div class="write mr-write"><textarea id="mrwr" rows="2" placeholder="${K.esc(other.ph || '寫下來……')}"></textarea>
        <div class="row center"><button type="button" class="btn ghost" data-a="back">← 回去選</button><button type="button" class="btn coral" data-a="ok" disabled>好了</button></div></div>`;
      const t = K.$('mrwr'); t.oninput = () => { box.querySelector('[data-a=ok]').disabled = t.value.trim().length < 2; }; t.focus();
    };
    list();
    box.onclick = e => {
      const a = e.target.closest('[data-a]'); if (!a || a.disabled || R.dead) return;
      const k = a.dataset.a;
      if (k === 'other') { K.fx('tap'); own(); return; }
      if (k === 'back') { K.fx('tap'); list(); return; }
      box.onclick = null; K.fx('ok');
      if (k === 'ok') { res({ v: '__other', l: K.$('mrwr').value.trim() }); return; }
      a.classList.add('chosen'); a.setAttribute('aria-pressed', 'true');
      box.querySelectorAll('.opt').forEach(z => { if (z !== a) { z.classList.add('fade'); z.disabled = true; } });
      res({ v: opts[+k].v, l: opts[+k].l });
    };
  });
  // 在小遊戲畫面上寫一句話（sayOut：不想打字的孩子可以用說的）。回傳寫的字，用說的就回傳 ''
  const writeHere = (R, K, box, o) => new Promise(res => {
    box.innerHTML = `<div class="write mr-write"><p class="mr-wq"><span aria-hidden="true">✎</span>${K.esc(o.prompt)}</p><textarea id="mrwr" rows="2" placeholder="${K.esc(o.ph || '')}"></textarea>
      <div class="row center">${o.sayOut ? '<button type="button" class="btn ghost" data-w="say">我用說的（說給旁邊的人聽）</button>' : ''}<button type="button" class="btn coral" data-w="ok" disabled>好了</button></div></div>`;
    K.speak(o.prompt, 'narr');
    const t = K.$('mrwr'); t.oninput = () => { box.querySelector('[data-w=ok]').disabled = t.value.trim().length < 2; };
    box.onclick = e => {
      const w = e.target.closest('[data-w]'); if (!w || w.disabled || R.dead) return;
      box.onclick = null; K.fx('ok');
      res(w.dataset.w === 'ok' ? t.value.trim() : '');
    };
  });

  /* ---------- 問到底：像鏡子一樣，只問問題，幫快快看清楚自己 ----------
     data: { host, who, intro, tip, rounds: [{ say, note, cards: [{ k, q, a } | { k: 'tell', q, no }] }] }
     回傳：[{ say, q, k, a, wrong }]（wrong = 先拿了幾張「不是問題」的卡） */
  G['mirror-ladder'] = (R, x, g, K) => {
    const hw = x.host || 'mirror-glass', who = x.who || 'kuai';
    const log = [];
    let n = 0, wrong = 0, busy = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="mr-ladder">
        <div class="mr-talk"><span class="mr-pt">${K.portrait(who)}</span><div class="mr-say"><b>${K.esc(K.name(who))}</b><p class="mr-you" id="mryou" hidden></p><p id="mrsay"></p></div></div></div>
      <p class="mr-tip" id="mrtip"></p>
      <div class="mr-cards" id="mrcards" role="group" aria-label="問題卡"></div>
      <div class="row center" id="mrrow"></div>
      <div class="log mr-log" id="mrlog"><span class="mr-logglass" id="mrg">${glass(3)}</span>${x.rounds.map((_, i) => `<span class="lg" id="mrl${i}">${i + 1}</span>`).join('')}</div>`, 'g-mirror g-mladder');
    // 老鏡子的話不要留著：換到下一輪、或孩子已經選對了，對話框就換成現在這一步的話
    const bh = t => { const p = K.$('bh'); if (p && t) p.textContent = t; };
    K.hostSay(x.intro, hw);
    const show = () => {
      const r = x.rounds[n];
      wrong = 0; busy = false;
      K.$('mryou').hidden = true; K.$('mrrow').innerHTML = '';
      K.$('mrsay').textContent = r.say; K.$('mrsay').classList.remove('pop'); void K.$('mrsay').offsetWidth; K.$('mrsay').classList.add('pop');
      K.$('mrtip').textContent = n === 0 ? x.tip : (x.tipNext || x.tip);
      if (n > 0) bh(x.askNext);
      K.$('mrcards').innerHTML = shuffle(r.cards).map(c => `<button type="button" class="mr-card" data-k="${c.k}"><span class="q">？</span><span>${K.esc(c.q)}</span>${sb(K, c.q, 1)}</button>`).join('');
      setTimeout(() => { if (G_alive()) K.speak(r.say, who); }, 200);
    };
    const G_alive = () => !R.dead && K.$('mrsay');
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        const c = e.target.closest('.mr-card');
        if (c && !busy && !c.classList.contains('used')) {
          const r = x.rounds[n], card = r.cards.find(z => z.k === c.dataset.k);
          if (card.k === 'tell') {
            wrong++; K.fx('wrong');
            c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake', 'used');
            K.hostSay(card.no, hw);
            return;
          }
          busy = true; K.fx('ok');
          b.querySelectorAll('.mr-card').forEach(z => z.classList.toggle('fade', z !== c));
          c.classList.add('chosen');
          bh(x.okAsk);
          log.push({ say: r.say, q: card.q, k: card.k, a: card.a, wrong });
          const you = K.$('mryou'); you.hidden = false; you.textContent = `你問：「${card.q}」`;
          setTimeout(() => {
            if (!G_alive()) return;
            K.$('mrsay').textContent = card.a; K.$('mrsay').classList.remove('pop'); void K.$('mrsay').offsetWidth; K.$('mrsay').classList.add('pop');
            K.speak(card.a, who);
            K.$('mrg').innerHTML = glass(fogAfter(n, x.rounds.length)); K.fx('sparkle');
            const lg = K.$('mrl' + n); lg.classList.add('on'); lg.textContent = '?';
            K.$('mrcards').innerHTML = '';
            K.$('mrtip').textContent = '';
            const last = n === x.rounds.length - 1;
            if (last) bh(x.end);
            K.$('mrrow').innerHTML = `<button type="button" class="btn coral big" id="${last ? 'fin' : 'mrnext'}">${last ? '問完了 →' : '再問下去 →'}</button>`;
          }, K.reduce ? 0 : 520);
          return;
        }
        if (e.target.closest('#mrnext')) { K.fx('tap'); n++; show(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); }
      };
    });
  };

  /* ---------- 換到第幾樣？（思想實驗）：阿殼一樣一樣換，還是阿殼嗎？ ----------
     data: { host, intro, who, steps: [{ t, icon, art }], btns: [{ k, l }], quips: { k: [...] } }
     回傳：{ answers: [{ t, k, l }], line }（line = 第一次選「不是了」的那一步，從 1 算；沒有就是 0） */
  G['mirror-swap'] = (R, x, g, K) => {
    const hw = x.host || 'mirror-glass';
    const answers = [];
    let n = 0, busy = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="mr-swap"><div class="mr-crab" id="mrcrab"></div>
        <ol class="mr-changes" id="mrch" aria-label="你答過的改變"></ol></div>
      <p class="mr-step" id="mrstep" aria-live="polite"></p>
      <div class="mr-btns" id="mrbtns" role="group" aria-label="還是阿殼嗎？">${x.btns.map(z => `<div class="gcell row"><button type="button" class="btn big mr-${z.k}" data-k="${z.k}">${K.esc(z.l)}</button>${sb(K, z.l)}</div>`).join('')}</div>`, 'g-mirror g-mswap');
    K.hostSay(x.intro, hw);
    const draw = (art, big) => {
      const c = K.$('mrcrab'); c.innerHTML = (A.mirrorHermit2 || A.mirrorHermit)(art); c.classList.toggle('big', !!big);
      c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
    };
    draw({}, false);
    const show = () => {
      const s = x.steps[n];
      busy = false;
      draw(s.art, s.art.big); K.fx('whoosh');
      // 問題只放在對話框，而且每一次都是同一句（第一次的開場白最後一句就是它）
      const bh = K.$('bh'); if (n > 0 && bh) bh.textContent = x.ask;
      // 現在這一次的改變只放在卡片裡；清單只列已經回答過的
      K.$('mrstep').innerHTML = `<small>第 ${n + 1} 次改變（共 ${x.steps.length} 次）</small>${K.esc(s.t)}`;
      setTimeout(() => { if (!R.dead) K.speak(s.t + x.ask, 'narr'); }, 250);
      K.$('mrbtns').querySelectorAll('button').forEach(z => { z.disabled = false; });
    };
    return K.pend(R, done => {
      setTimeout(() => { if (!R.dead && K.$('mrch')) show(); }, K.reduce ? 0 : 700);
      b.onclick = e => {
        const btn = e.target.closest('[data-k]');
        if (btn && !busy && n < x.steps.length && K.$('mrstep').textContent) {
          busy = true; K.fx('stamp');
          const k = btn.dataset.k, z = x.btns.find(q => q.k === k);
          answers.push({ t: x.steps[n].t, k, l: z.l });
          // 章上寫「你說：…」，看得出是孩子自己的答案，不是標準答案
          K.$('mrch').insertAdjacentHTML('beforeend', `<li id="mrc${n}"><i>${n + 1}</i><span>${K.esc(x.steps[n].t)}</span><b class="mk ${k}">你說：${K.esc(z.short || z.l)}</b></li>`);
          K.$('mrbtns').querySelectorAll('button').forEach(q => { q.disabled = true; });
          // 每次回答後的一句回應可以不要（台詞精簡）：沒有 quips 就只看畫面上的章
          const qk = x.quips && x.quips[k]; if (qk && qk.length) K.hostSay(pick(qk, n), hw);
          setTimeout(() => {
            if (R.dead || !K.$('mrch')) return;
            n++;
            if (n < x.steps.length) { show(); return; }
            const line = answers.findIndex(a => a.k === 'not') + 1;
            K.$('mrstep').innerHTML = `<b>${K.esc(line ? x.lineAt.replace('{n}', line) : x.noLine)}</b>`;
            K.$('mrbtns').innerHTML = '<button type="button" class="btn coral big" id="fin">想好了 →</button>';
            K.hostSay(x.end, hw);
          }, K.reduce ? 200 : 2000);
          return;
        }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done({ answers, line: answers.findIndex(a => a.k === 'not') + 1 }); }
      };
    });
  };

  /* ---------- 這個還是那個？：很快地選，最後變成一張自畫像 ----------
     data: { host, intro, pairs: [{ a, b }], mix, idk, quips: { pick, mix, idk }, end, likes, likeSay, write }
     回傳：{ picks: [{ a, b, v }], lines: [...], like, more }（like = 孩子說自畫像像不像；more = 10–13 歲寫的一句） */
  G['mirror-pairs'] = (R, x, g, K) => {
    const hw = x.host || 'mirror-glass';
    const picks = [];
    let n = 0, busy = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="mr-pairs"><div class="mr-pair" id="mrpair" aria-live="polite"></div></div>
      <div class="mr-small" id="mrsmall"><div class="gcell row"><button type="button" class="btn" data-v="mix">${K.esc(x.mix)}</button>${sb(K, x.mix)}</div><div class="gcell row"><button type="button" class="btn ghost" data-v="idk">${K.esc(x.idk)}</button>${sb(K, x.idk)}</div></div>
      <div class="log mr-log" id="mrlog"><span class="mr-logglass" id="mrg">${glass(3)}</span>${x.pairs.map((_, i) => `<span class="lg" id="mrl${i}">${i + 1}</span>`).join('')}</div>`, 'g-mirror g-mpairs');
    K.hostSay(x.intro, hw);
    const show = () => {
      const p = x.pairs[n]; busy = false;
      // 問題每一次都是同一句；上一題的回應不要留在畫面上
      const bh = K.$('bh'); if (n > 0 && bh && x.ask) bh.textContent = x.ask;
      // 答案一個一列，喇叭在右邊
      K.$('mrpair').innerHTML = `<div class="gcell row"><button type="button" class="mr-half a" data-v="a">${emo(p.ea)}<span>${K.esc(p.a)}</span></button>${sb(K, p.a)}</div><span class="or">還是</span><div class="gcell row"><button type="button" class="mr-half b" data-v="b">${emo(p.eb)}<span>${K.esc(p.b)}</span></button>${sb(K, p.b)}</div>`;
      setTimeout(() => { if (!R.dead) K.speak(`${p.a}，還是${p.b}？`, 'narr'); }, 200);
    };
    const line = (p, v) => v === 'a' ? p.a : v === 'b' ? p.b : v === 'mix' ? `有時候${p.a}，有時候${p.b}` : `${p.a}，還是${p.b}，我還不知道`;
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        const c = e.target.closest('[data-v]');
        if (c && !busy && n < x.pairs.length) {
          busy = true; K.fx(c.dataset.v === 'idk' ? 'tap' : 'ok');
          const p = x.pairs[n], v = c.dataset.v;
          picks.push({ a: p.a, b: p.b, v });
          if (v === 'a' || v === 'b') c.classList.add('chosen');
          K.$('mrg').innerHTML = glass(fogAfter(n, x.pairs.length));
          const lg = K.$('mrl' + n); lg.classList.add('on', v); lg.textContent = '✓'; // 答過了就打勾（不要用 1、2，會跟題號搞混）
          const qv = x.quips && x.quips[v === 'a' || v === 'b' ? 'pick' : v]; if (qv && qv.length) K.hostSay(pick(qv, n), hw);
          setTimeout(() => {
            if (R.dead || !K.$('mrpair')) return;
            n++;
            if (n < x.pairs.length) { show(); return; }
            const lines = picks.map((q, i) => line(x.pairs[i], q.v));
            K.fx('sparkle');
            // 真的畫一張自畫像：中間是小問，每一題選的東西畫在旁邊；文字清單變成小小的圖說
            const qs = picks.map((q, i) => ({ ia: x.pairs[i].ia, ib: x.pairs[i].ib, v: q.v }));
            const pic = A.mirrorPortrait ? A.mirrorPortrait(qs, `${x.title}：${lines.join('、')}`) : '';
            K.$('mrpair').innerHTML = `<div class="mr-portrait${pic ? ' has-pic' : ''}"><span class="tape" aria-hidden="true"></span><b>${K.esc(x.title)}</b>${pic}<ul${pic ? ' aria-hidden="true"' : ''}>${lines.map((t, i) => `<li>${pic && A.mirrorPortraitIcon ? A.mirrorPortraitIcon(qs[i]) : ''}<span>${K.esc(t)}</span></li>`).join('')}</ul></div>`;
            K.$('mrlog').remove();
            // 「像不像你」就在自畫像下面回答：問題只問這一次，回答的時候看得到自畫像
            const box = K.$('mrsmall'); box.classList.add('mr-end');
            K.hostSay(x.end, hw);
            if (!x.likes) { box.innerHTML = '<button type="button" class="btn coral big" id="fin">收下自畫像 →</button>'; b.dataset.lines = JSON.stringify(lines); return; }
            answerHere(R, K, box, x.likes.map(l => ({ v: l, l }))).then(async like => {
              if (R.dead || !K.$('mrpair')) return;
              const miss = like.v === x.likes[x.likes.length - 1], L = x.likeSay || {};
              if (!g.young) {
                // 10–13 歲：在自畫像下面寫一句卡片上沒有的自己
                K.hostSay(miss ? L.miss : L.whole, hw);
                const more = await writeHere(R, K, box, x.write);
                if (R.dead || !K.$('mrpair')) return;
                K.unboard(); done({ picks, lines, like: like.l, more });
                return;
              }
              K.hostSay(miss ? L.missYoung : L.again, hw);
              setTimeout(() => {
                if (R.dead || !K.$('mrpair')) return;
                box.insertAdjacentHTML('beforeend', '<div class="row center"><button type="button" class="btn coral big" id="fin">收下自畫像 →</button></div>');
                b.dataset.like = like.l; b.dataset.lines = JSON.stringify(lines);
                const f = K.$('fin'); if (f.scrollIntoView) f.scrollIntoView({ block: 'nearest', behavior: K.reduce ? 'auto' : 'smooth' });
              }, K.reduce ? 0 : 600);
            });
          }, K.reduce ? 150 : 1300);
          return;
        }
        if (e.target.closest('#fin')) { K.fx('tap'); const lines = JSON.parse(b.dataset.lines || '[]'), like = b.dataset.like || ''; K.unboard(); done({ picks, lines, like }); }
      };
    });
  };

  /* ---------- 三面鏡子：每個人眼中的快快，是在哪一刻看到的？ ----------
     data: { host, intro, views: [{ id, who, t }], moments: [{ id, t, art }], oks, hint, end, reals, realOther }（view.id 和 moment.id 一樣就是一對）
     回傳：{ got: [{ who, t, moment }], real: { v, l } }（沒有 reals 的舊資料：只回傳 got 陣列） */
  G['mirror-match'] = (R, x, g, K) => {
    const hw = x.host || 'mirror-glass';
    const got = [];
    let selV = null, selM = null, finish = null;   // finish：K.pend 給的 done（tryPair 在外面，要存起來才叫得到）
    const ms = shuffle(x.moments);
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="mr-match">
        <div class="mr-col" role="group" aria-label="${K.esc(x.headV)}"><p class="mr-h v"><i>1</i>${K.esc(x.headV)}</p>${x.views.map(v => `<button type="button" class="mr-view" data-v="${v.id}"><span class="mr-pt">${K.portrait(v.who)}</span><span><small>${K.esc(K.name(v.who))}說</small>「${K.esc(v.t)}」</span>${sb(K, K.name(v.who) + '說：' + v.t, 1)}</button>`).join('')}</div>
        <div class="mr-col" role="group" aria-label="${K.esc(x.headM)}"><p class="mr-h m"><i>2</i>${K.esc(x.headM)}</p>${ms.map(m => `<button type="button" class="mr-moment" data-m="${m.id}"><span class="art" aria-hidden="true">${A.mirrorMoments[m.art] || ''}</span><span>${K.esc(m.t)}</span>${sb(K, m.t, 1)}</button>`).join('')}</div>
      </div>
      <div class="row center" id="mrrow"></div>`, 'g-mirror g-mmatch');
    K.hostSay(x.intro, hw);
    const colors = ['#A9D8D3', '#E9C15F', '#F0B9A3', '#CFC6DE'];
    const mark = () => {
      b.querySelectorAll('.mr-view').forEach(z => z.setAttribute('aria-pressed', z.dataset.v === selV));
      b.querySelectorAll('.mr-moment').forEach(z => z.setAttribute('aria-pressed', z.dataset.m === selM));
      // 下一步要點哪一邊，就把那一邊的標題亮起來
      b.classList.toggle('want-m', !!selV && !selM); b.classList.toggle('want-v', !!selM && !selV);
      const ws = selV && !selM ? '.mr-h.m' : selM && !selV ? '.mr-h.v' : '', want = ws && b.querySelector(ws);
      if (want && want.scrollIntoView) want.scrollIntoView({ block: 'nearest', behavior: K.reduce ? 'auto' : 'smooth' });
    };
    const tryPair = () => {
      if (!selV || !selM) return;
      const v = b.querySelector(`.mr-view[data-v="${selV}"]`), m = b.querySelector(`.mr-moment[data-m="${selM}"]`);
      if (selV === selM) {
        K.fx('ok');
        const c = colors[got.length % colors.length];
        [v, m].forEach(z => { z.classList.add('done'); z.style.setProperty('--mc', c); z.disabled = true; z.setAttribute('aria-pressed', 'false'); });
        const view = x.views.find(z => z.id === selV), mo = x.moments.find(z => z.id === selM);
        got.push({ who: K.name(view.who), t: view.t, moment: mo.t });
        const left = x.views.length - got.length;
        const ok = left === 1 && x.okOne ? x.okOne : x.oks && x.oks.length ? pick(x.oks, got.length - 1) : '';
        if (left > 0) { if (ok) K.hostSay(ok, hw); }
        else {
          K.hostSay(x.end, hw);
          setTimeout(() => {
            const row = K.$('mrrow'); if (R.dead || !row) return;
            // 「哪一個才是真正的快快」就在連好的卡片下面回答，不用憑記憶，也不會再問一次
            if (!x.reals) { row.innerHTML = '<button type="button" class="btn coral big" id="fin">都連好了 →</button>'; }
            else {
              row.classList.add('mr-end');
              answerHere(R, K, row, x.reals.map(l => ({ v: l, l })), g.young ? null : x.realOther).then(real => {
                setTimeout(() => { if (!R.dead && K.$('mrrow')) { K.unboard(); finish({ got, real }); } }, K.reduce ? 0 : 450);
              });
            }
            const f = row.firstElementChild; if (f && f.scrollIntoView) f.scrollIntoView({ block: 'nearest', behavior: K.reduce ? 'auto' : 'smooth' });
          }, 700);
        }
      } else {
        K.fx('wrong');
        [v, m].forEach(z => { z.classList.remove('shake'); void z.offsetWidth; z.classList.add('shake'); });
        K.hostSay(x.hint, hw);
      }
      selV = selM = null; mark();
    };
    return K.pend(R, done => {
      finish = done;
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(got); return; }
        const v = e.target.closest('.mr-view'), m = e.target.closest('.mr-moment');
        if (v && !v.disabled) { K.fx('tap'); selV = selV === v.dataset.v ? null : v.dataset.v; mark(); if (selV) { const t = x.views.find(z => z.id === selV); K.speak(t.t, t.who); } tryPair(); return; }
        if (m && !m.disabled) { K.fx('tap'); selM = selM === m.dataset.m ? null : m.dataset.m; mark(); if (selM) K.speak(x.moments.find(z => z.id === selM).t, 'narr'); tryPair(); }
      };
    });
  };

  /* ---------- 往心裡走三步：對自己多問幾個為什麼 ----------
     data: { host, starts: [{ id, l }], ask1, ask2, ask2Stuck, ask3, whys: { id: [...] }, values: [...], stuck }
     回傳：{ start, why, value, knew }（knew：走到最裡面時，孩子說以前知不知道；說不出來就沒有） */
  G['mirror-steps'] = (R, x, g, K) => {
    const hw = x.host || 'mirror-glass';
    const res = {};
    let step = 0;
    const b = K.board(R, `${K.host(hw, x.ask1)}
      <div class="mr-steps"><div class="mr-stair" aria-hidden="true">${[0, 1, 2].map(i => `<i id="mrs${i}"></i>`).join('')}<span class="mr-well" id="mrwell">${glass(3)}</span></div>
        <div class="mr-trail" id="mrtrail"></div></div>
      <div class="mr-opts" id="mropts" role="group"></div>`, 'g-mirror g-msteps');
    const asks = [x.ask1, x.ask2, x.ask3];
    const opts = () => step === 0 ? x.starts.map(s => ({ v: s.id, l: s.l, e: s.e })) : step === 1 ? (x.whys[res.start] || x.whys.other).map(l => ({ v: l, l })) : x.values.map(l => ({ v: l, l, e: (x.valueE || {})[l] }));
    const show = () => {
      K.hostSay((step === 1 && res.start === 'other' && x.ask2Stuck ? x.ask2Stuck : asks[step]).replace('{a}', res.startL || '').replace('{b}', (res.why || '').replace(/^因為/, '')), hw);
      K.$('mropts').innerHTML = opts().concat([{ v: '__stuck', l: x.stuck }]).map(o => `<div class="ocell"><button type="button" class="opt${o.v === '__stuck' ? ' other' : ''}" data-v="${K.esc(o.v)}">${emo(o.e)}<span><b>${K.esc(o.l)}</b></span></button>${sb(K, o.l)}</div>`).join('');
    };
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(res); return; }
        const o = e.target.closest('.opt'); if (!o) return;
        K.fx('ok');
        const v = o.dataset.v, l = o.querySelector('b').textContent;
        if (step === 0) { res.start = v === '__stuck' ? 'other' : v; res.startL = v === '__stuck' ? x.stuckStart : l; }
        else if (step === 1) res.why = v === '__stuck' ? '' : l;
        else res.value = v === '__stuck' ? '' : l;
        K.$('mrs' + step).classList.add('on');
        K.$('mrtrail').insertAdjacentHTML('beforeend', `<p class="pop"><small>${['我喜歡', '為什麼', '再往裡'][step]}</small>${K.esc(l)}</p>`);
        step++;
        K.$('mrwell').innerHTML = glass(3 - step);
        if (step < 3) { show(); return; }
        K.fx('sparkle');
        K.hostSay(res.value ? x.endFound.replace('{c}', res.value) : x.endStuck, hw);
        // 走到最裡面了：「你以前就知道嗎？」就在走過的路下面回答，看得到自己走了哪三步
        if (res.value && x.knows) {
          const box = K.$('mropts'); box.classList.add('mr-end'); b.onclick = null;
          answerHere(R, K, box, x.knows.map(l => ({ v: l, l }))).then(k => {
            res.knew = k;
            setTimeout(() => { if (!R.dead && K.$('mropts')) { K.unboard(); done(res); } }, K.reduce ? 0 : 450);
          });
          return;
        }
        K.$('mropts').innerHTML = '<div class="row center"><button type="button" class="btn coral big" id="fin">走到底了 →</button></div>';
      };
    });
  };
})();
