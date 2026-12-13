/* 問號群島 · 岔路島的角色和小遊戲
   引擎（app.js）會把 window.CAST_EXT 併進角色表、VOICE_EXT 併進朗讀聲音、GAME_EXT 併進小遊戲。名字都加 fork- 前綴。
   小遊戲：GAME_EXT['fork-名字'] = (R, data, g, K) => Promise，K 是引擎給的工具：
   board, unboard, host, hostSay, pend, fx, speak, sayBtn, portrait, name, esc, $, young, reduce
   每個要孩子選的按鈕旁邊都有一顆喇叭（K.sayBtn），按了只念、不會選。 */
(() => {
  const A = window.ART;
  const sb = (K, t, inside) => K.sayBtn ? K.sayBtn(t, !!inside) : '';
  // 換下一張時不說話：泡泡換回玩法說明，上一張的回應才不會留在畫面上（有 next 才照舊說出來）
  const quiet = (K, x, hw) => { if (x.next) { K.hostSay(x.next, hw); return; } const p = K.$('bh'); if (p) p.textContent = x.intro; };

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    'fork-sign': { n: '路牌爺爺', w: 118, ar: 170 / 120, art: o => A.forkSign(o) },
    'fork-frog': { n: '豆豆', w: 84, ar: 90 / 100, art: o => A.forkFrog(o) }
  });
  // 朗讀：[音高, 語速]
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, {
    'fork-sign': [.62, .8], 'fork-frog': [1.55, 1.02]
  });

  const G = window.GAME_EXT = window.GAME_EXT || {};

  /* ---------- 腳印花園：每一天一件小事，選一個你會做的，那條路就開一朵花 ----------
     data: { host, intro, kinds: { k: { n, c } }, days: [{ t, a: { l, k }, b: { l, k } }], grew, doneLine }
     回傳：{ counts: { k: n }, top: [k], log: [{ t, l, k }] } */
  G['fork-garden'] = (R, x, g, K) => {
    const hw = x.host || 'fork-sign';
    const counts = {}; Object.keys(x.kinds).forEach(k => { counts[k] = 0; });
    const log = [];
    let n = 0, busy = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="fk-beds" id="fkbeds">${Object.entries(x.kinds).map(([k, v]) => `<div class="fk-bed" data-k="${k}"><b style="--c:${v.c}">${K.esc(v.n)}</b><div class="fk-row" id="fkr-${k}"></div></div>`).join('')}</div>
      <div class="fk-day" id="fkday"></div>
      <div class="fk-picks" id="fkpicks"></div>
      <div class="log" id="fklog">${x.days.map((_, i) => `<span class="lg" id="fkl${i}">${i + 1}</span>`).join('')}</div>`, 'g-fork g-fgarden');
    K.hostSay(x.intro, hw);
    const show = () => {
      const d = x.days[n];
      busy = false;
      K.$('fkday').innerHTML = `<small>第 ${n + 1} 天</small><p>${K.esc(d.t)}</p>${sb(K, d.t, 1)}`;
      K.$('fkday').classList.remove('pop'); void K.$('fkday').offsetWidth; K.$('fkday').classList.add('pop');
      K.$('fkpicks').innerHTML = ['a', 'b'].map(s => `<div class="gcell row"><button type="button" class="opt fk-opt" data-s="${s}"><span><b>${K.esc(d[s].l)}</b></span></button>${sb(K, d[s].l)}</div>`).join('');
      setTimeout(() => { if (!R.dead && K.$('fkday')) K.speak(d.t, 'narr'); }, 250);
    };
    const finish = () => {
      const max = Math.max(...Object.values(counts));
      const top = Object.keys(counts).filter(k => counts[k] === max);
      b.querySelectorAll('.fk-bed').forEach(z => z.classList.toggle('top', top.includes(z.dataset.k)));
      K.$('fkday').innerHTML = `<p>${K.esc(x.doneLine.replace('{k}', top.map(k => x.kinds[k].n).join('和')))}</p>`;
      K.$('fkpicks').innerHTML = '<button type="button" class="btn coral big" id="fin">看好了 →</button>';
      K.hostSay('這些花，都是你一天一天選出來的。', hw);
      K.fx('sparkle');
      return top;
    };
    let top = [];
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done({ counts, top, log }); return; }
        const o = e.target.closest('.fk-opt');
        if (!o || busy) return;
        busy = true;
        const d = x.days[n], pick = d[o.dataset.s], kind = x.kinds[pick.k];
        K.fx('pop'); o.classList.add('chosen');
        b.querySelectorAll('.fk-opt').forEach(z => { if (z !== o) z.classList.add('fade'); });
        counts[pick.k]++; log.push({ t: d.t, l: pick.l, k: pick.k });
        const row = K.$('fkr-' + pick.k);
        row.insertAdjacentHTML('beforeend', `<span class="fk-fl">${A.forkFlower(kind.c)}</span>`);
        const lg = K.$('fkl' + n); lg.classList.add('on'); lg.style.background = kind.c; lg.textContent = '✿';
        if (x.grew) K.hostSay(x.grew.replace('{k}', kind.n), hw); // 沒有 grew 就不說話：花開在畫面上就看得到
        setTimeout(() => {
          n++;
          if (n < x.days.length) show(); else top = finish();
        }, K.reduce ? 200 : 1300);
      };
    });
  };

  /* ---------- 能選？不能選？：一張一張放進兩個籃子。沒有放錯，路牌爺爺會回應你放的地方 ----------
     data: { host, intro, sides: { can, cant }, cards: [{ t, can, cant }], next, allDone }
     回傳：[{ t, side }] */
  G['fork-sort'] = (R, x, g, K) => {
    const hw = x.host || 'fork-sign';
    const log = [];
    const cnt = { can: 0, cant: 0 };
    let n = 0, busy = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="fk-sort">
        <div class="fk-card" id="fkcard" aria-live="polite"></div>
        <div class="fk-bins">${['can', 'cant'].map(s => `<div class="gcell"><button type="button" class="fk-bin ${s}" data-side="${s}"><span class="fk-ic" aria-hidden="true">${s === 'can' ? '✋' : '☁'}</span><b>${K.esc(x.sides[s])}</b><span class="cnt" id="fkc-${s}">0</span></button>${sb(K, x.sides[s])}</div>`).join('')}</div>
      </div>
      <div class="row center" id="fkrow"></div>
      <div class="log">${x.cards.map((_, i) => `<span class="lg" id="fks${i}">${i + 1}</span>`).join('')}</div>`, 'g-fork g-fsort');
    K.hostSay(x.intro, hw);
    const show = () => {
      busy = false;
      const c = x.cards[n];
      K.$('fkrow').innerHTML = '';
      b.querySelectorAll('.fk-bin').forEach(z => { z.disabled = false; });
      K.$('fkcard').innerHTML = `<div class="fk-slip in"><span class="n">${n + 1} / ${x.cards.length}</span><p>${K.esc(c.t)}</p>${sb(K, c.t, 1)}</div>`;
      setTimeout(() => { if (!R.dead && K.$('fkcard')) K.speak(c.t, 'narr'); }, 250);
    };
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); return; }
        if (e.target.closest('#fknext')) {
          K.fx('tap'); n++;
          if (n < x.cards.length) { show(); quiet(K, x, hw); return; }
          K.$('fkcard').innerHTML = ''; K.$('fkcard').hidden = true; // 爺爺已經說了「分完了」，中間不再重複一次
          K.$('fkrow').innerHTML = '<button type="button" class="btn coral big" id="fin">完成 →</button>';
          K.hostSay(x.allDone, hw); K.fx('sparkle');
          return;
        }
        const bin = e.target.closest('.fk-bin');
        if (!bin || busy) return;
        busy = true;
        const side = bin.dataset.side, c = x.cards[n];
        K.fx('ok');
        const slip = b.querySelector('.fk-slip'); slip && slip.classList.add(side === 'can' ? 'toL' : 'toR');
        cnt[side]++; K.$('fkc-' + side).textContent = cnt[side];
        bin.classList.remove('gulp'); void bin.offsetWidth; bin.classList.add('gulp');
        b.querySelectorAll('.fk-bin').forEach(z => { z.disabled = true; });
        const lg = K.$('fks' + n); lg.classList.add('on', side); lg.textContent = side === 'can' ? '✋' : '☁';
        log.push({ t: c.t, side: x.sides[side] });
        K.hostSay(c[side], hw);
        setTimeout(() => { if (!R.dead && K.$('fkrow')) K.$('fkrow').innerHTML = `<button type="button" class="btn coral big" id="fknext">${n < x.cards.length - 1 ? '下一張 →' : '分完了 →'}</button>`; }, K.reduce ? 0 : 500);
      };
    });
  };

  /* ---------- 交給骰子？：快快每件事都丟骰子決定。丟完以後，要不要照骰子做，還是你幫快快決定 ----------
     data: { host, intro, rounds: [{ q, a, b, force, obey, own }], ask, obeyL, ownL }
     a 是丟到 1、2、3 要做的事，b 是 4、5、6；force: 'b' = 這一顆骰子一定丟到 b
     回傳：[{ q, got, obey }] */
  G['fork-dice'] = (R, x, g, K) => {
    const hw = x.host || 'kuai';
    const log = [];
    let n = 0, busy = false, got = null;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="fk-dice">
        <div class="fk-q" id="fkq"></div>
        <div class="fk-roll"><div class="fk-die" id="fkdie">${A.forkDie(0)}</div>
          <div class="fk-faces" id="fkfaces"></div></div>
      </div>
      <div class="fk-picks" id="fkdp"></div>
      <div class="log">${x.rounds.map((_, i) => `<span class="lg" id="fkd${i}">${i + 1}</span>`).join('')}</div>`, 'g-fork g-fdice');
    K.hostSay(x.intro, hw);
    const show = () => {
      const r = x.rounds[n];
      busy = false; got = null;
      K.$('fkq').innerHTML = `<small>快快要決定</small><p>${K.esc(r.q)}</p>${sb(K, '快快要決定：' + r.q, 1)}`; K.$('fkq').hidden = false;
      K.$('fkdie').innerHTML = A.forkDie(0);
      K.$('fkfaces').innerHTML = ['a', 'b'].map(s => `<div class="fk-face" data-s="${s}"><small>${s === 'a' ? '丟到 1、2、3' : '丟到 4、5、6'}</small><b>${K.esc(r[s])}</b></div>`).join('');
      K.$('fkdp').innerHTML = '<button type="button" class="btn mustard big" id="fkroll">丟骰子！</button>';
      setTimeout(() => { if (!R.dead && K.$('fkq')) K.speak('快快要決定：' + r.q, 'narr'); }, 250);
    };
    const roll = () => {
      busy = true;
      const r = x.rounds[n];
      const pickB = r.force ? r.force === 'b' : Math.random() < .5;
      const v = pickB ? 4 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 3);
      K.$('fkdp').innerHTML = '';
      const die = K.$('fkdie');
      die.classList.remove('spin'); void die.offsetWidth; die.classList.add('spin');
      let t = 0;
      const tick = setInterval(() => { K.fx('tick'); die.innerHTML = A.forkDie(1 + (t++ % 6)); }, 90);
      R.cleanup = () => clearInterval(tick);
      setTimeout(() => {
        clearInterval(tick); R.cleanup = null;
        if (R.dead || !K.$('fkdie')) return;
        K.fx('stamp'); die.innerHTML = A.forkDie(v); die.classList.remove('spin');
        got = pickB ? 'b' : 'a';
        b.querySelectorAll('.fk-face').forEach(z => z.classList.toggle('on', z.dataset.s === got));
        K.hostSay(`骰子說：${r[got]}！`, hw);
        K.$('fkdp').innerHTML = `<p class="fk-ask">${K.esc(x.ask)}</p>` + [['obey', x.obeyL], ['own', x.ownL]].map(([k, l]) => `<div class="gcell row"><button type="button" class="opt fk-opt" data-k="${k}"><span><b>${K.esc(l)}</b></span></button>${sb(K, l)}</div>`).join('');
        busy = false;
      }, K.reduce ? 100 : 1200);
    };
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); return; }
        if (e.target.closest('#fknext')) {
          K.fx('tap'); n++;
          if (n < x.rounds.length) { show(); quiet(K, x, hw); return; }
          K.$('fkq').hidden = true; // 快快已經說了「三件事都丟完了」，不再重複一次
          K.$('fkfaces').innerHTML = ''; K.$('fkdp').innerHTML = '<button type="button" class="btn coral big" id="fin">好 →</button>';
          K.hostSay(x.allDone, hw);
          return;
        }
        if (e.target.closest('#fkroll') && !busy) { K.fx('whoosh'); roll(); return; }
        const o = e.target.closest('.fk-opt');
        if (!o || busy || !got) return;
        busy = true;
        const r = x.rounds[n], obey = o.dataset.k === 'obey';
        K.fx('ok'); o.classList.add('chosen');
        b.querySelectorAll('.fk-opt').forEach(z => { if (z !== o) z.classList.add('fade'); });
        log.push({ q: r.q, got: r[got], obey });
        const lg = K.$('fkd' + n); lg.classList.add('on'); lg.textContent = obey ? '🎲' : '🐿️';
        K.hostSay((obey ? r.obey : r.own)[got], hw);
        setTimeout(() => { if (!R.dead && K.$('fkdp')) K.$('fkdp').insertAdjacentHTML('beforeend', `<div class="row center"><button type="button" class="btn coral big" id="fknext">${n < x.rounds.length - 1 ? '下一件 →' : '丟完了 →'}</button></div>`); }, K.reduce ? 0 : 600);
      };
    });
  };
})();
