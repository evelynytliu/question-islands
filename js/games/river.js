/* 問號群島 · 河流島的角色和小遊戲
   引擎（app.js）會把 window.CAST_EXT 併進角色表、VOICE_EXT 併進朗讀聲音、GAME_EXT 併進小遊戲。
   名字都加 river- 前綴。小遊戲：GAME_EXT['river-名字'] = (R, data, g, K) => Promise，
   K 是引擎給的工具：board, unboard, host, hostSay, pend, fx, speak, sayBtn, portrait, name, esc, $, young, reduce
   每個要孩子選的按鈕旁邊都有一顆喇叭（K.sayBtn），按了只念、不會選。 */
(() => {
  const A = window.ART;
  const sb = (K, t, inside) => K.sayBtn ? K.sayBtn(t, !!inside) : '';
  // 按鈕前面的小圖（emoji），不念出來
  const em = e => e ? `<span class="rv-em" aria-hidden="true">${e}</span>` : '';

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    'river-beaver': { n: '阿槳', w: 132, ar: 132 / 140, art: o => A.riverBeaver(o) },
    'river-bug': { n: '小點', w: 104, ar: 72 / 110, art: o => A.riverBug(o) },
    'river-heron': { n: '白鷺伯', w: 108, ar: 172 / 120, art: o => A.riverHeron(o) }
  });
  // 朗讀：[音高, 語速]
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, {
    'river-beaver': [.92, 1.08], 'river-bug': [1.6, .9], 'river-heron': [.72, .78]
  });

  const G = window.GAME_EXT = window.GAME_EXT || {};
  const pick = (arr, n) => arr[n % arr.length];

  /* ---------- 逆流而上：幫阿槳一段一段划到上游 ----------
     每一段河都不一樣。每一段選一種划法：用力划、順著水，或這一段特別的方法。
     不會失敗：沒前進就再選一次；力氣用完，阿槳會在岸邊休息一下再出發。
     data: { host, intro, segs: [{ k, name, desc, push: { pass, cost, say }, flow: {…}, other: { l, pass, cost, say } }], labels: { push, flow }, restLine, hintLine, doneLine }
     回傳：{ log: [{ seg, pick, pass }], rests } */
  G['river-paddle'] = (R, x, g, K) => {
    const hw = x.host || 'river-beaver';
    const MAX = 5;
    const segs = x.segs;
    let n = 0, power = MAX, rests = 0, busy = false, stays = 0;
    const log = [];
    const map = () => {
      const h = 300, step = h / segs.length;
      return `<svg viewBox="0 0 90 ${h + 40}" aria-hidden="true">
        <path d="M45 ${h + 34} C20 ${h * .75} 70 ${h * .5} 40 ${h * .25} C30 ${h * .12} 52 12 46 6" fill="none" stroke="#8CC6D6" stroke-width="26" stroke-linecap="round"/>
        <path d="M45 ${h + 34} C20 ${h * .75} 70 ${h * .5} 40 ${h * .25} C30 ${h * .12} 52 12 46 6" fill="none" stroke="#FBF7EE" stroke-width="2" stroke-dasharray="6 10" class="river-flowup"/>
        <g transform="translate(30 0) scale(.36)">${A.riverBerries().replace(/<\/?svg[^>]*>/g, '')}</g>
        ${segs.map((s, i) => { const y = h + 20 - (i + .5) * step; return `<g class="rv-mk${i < n ? ' done' : i === n ? ' now' : ''}"><circle cx="45" cy="${y}" r="9" fill="${i < n ? '#7FAE8A' : '#FBF7EE'}" stroke="#2F2E38" stroke-width="1.6"/><text x="45" y="${y + 4.5}" text-anchor="middle" font-family="Huninn,sans-serif" font-size="12" fill="#2F2E38">${i < n ? '✓' : i + 1}</text></g>`; }).join('')}
        <g transform="translate(18 ${Math.max(0, h + 20 - (Math.min(n, segs.length - 1) + .5) * step - 26)}) scale(.4)">${A.riverBeaver({ boat: true, row: true, noBasket: true }).replace(/<\/?svg[^>]*>/g, '')}</g>
      </svg>`;
    };
    const pow = () => `<span class="rv-pow" aria-label="力氣還有 ${power} 格"><b>力氣</b>${Array.from({ length: MAX }, (_, i) => `<i class="${i < power ? 'on' : ''}"></i>`).join('')}</span>`;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="rv-paddle"><div class="rv-map" id="rvmap"></div>
        <div class="rv-right"><div class="rv-seg" id="rvseg"></div><div id="rvpow"></div><div class="rv-opts" id="rvopts"></div></div></div>`, 'g-river g-rvpaddle');
    const ic = x.icons || {};
    const optsOf = s => [
      { k: 'push', l: x.labels.push, e: ic.push, o: s.push },
      { k: 'flow', l: x.labels.flow, e: ic.flow, o: s.flow },
      { k: 'other', l: s.other.l, e: s.other.e, o: s.other }
    ];
    const draw = () => {
      K.$('rvmap').innerHTML = map();
      K.$('rvpow').innerHTML = pow();
      const s = segs[n];
      K.$('rvseg').innerHTML = `<small>第 ${n + 1} 段，共 ${segs.length} 段</small><b>${K.esc(s.name)}</b><p>${K.esc(s.desc)}</p>${sb(K, s.name + '。' + s.desc, true)}`;
      K.$('rvopts').innerHTML = optsOf(s).map(z => `<div class="gcell row"><button type="button" class="btn ${z.k === 'push' ? 'coral' : z.k === 'flow' ? 'sea' : 'mustard'} big rv-opt" data-k="${z.k}">${em(z.e)}${K.esc(z.l)}</button>${sb(K, z.l)}</div>`).join('');
    };
    // 對話框只放問題（每一段都同一句）；這一段的水怎麼樣，只寫在卡片上，念的時候一起念
    // 再試一次（同一段）不再念：這一段剛剛聽過了，問題寫在對話框
    const intro = retry => {
      draw();
      const first = n === 0 && !log.length, bh = K.$('bh');
      if (bh) bh.textContent = first ? x.intro : x.ask;
      if (!retry) K.speak((first ? x.intro.replace(x.ask, '') : '') + segs[n].desc + x.ask, hw);
    };
    const finish = () => {
      K.$('rvmap').innerHTML = map(); K.$('rvpow').innerHTML = pow();
      K.$('rvseg').innerHTML = '<b>到了！</b>';
      K.$('rvopts').innerHTML = '<div class="row center"><button type="button" class="btn coral big" id="fin">好 →</button></div>';
      K.hostSay(x.doneLine, hw); K.fx('sparkle');
    };
    return K.pend(R, done => {
      intro();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done({ log, rests }); return; }
        if (e.target.closest('#rvgo')) { K.fx('tap'); if (n >= segs.length) finish(); else intro(!log[log.length - 1].pass); return; }
        const o = e.target.closest('.rv-opt'); if (!o || busy) return;
        const s = segs[n], z = optsOf(s).find(q => q.k === o.dataset.k), r = z.o;
        busy = true;
        log.push({ seg: s.name, pick: z.l, pass: !!r.pass });
        power = Math.max(0, Math.min(MAX, power - (r.cost || 0) + (r.gain || 0)));
        K.fx(r.pass ? 'ok' : 'wrong');
        let say = r.say;
        if (r.pass) stays = 0; else { stays++; if (stays >= 2) say += x.hintLine; }
        // 最後一段划上去了就到了，不用再休息
        if (power === 0 && !(r.pass && n === segs.length - 1)) { rests++; power = 3; say += x.restLine; }
        K.hostSay(say, hw);
        b.querySelectorAll('.rv-opt').forEach(q => { q.disabled = true; q.classList.toggle('chosen', q === o); });
        setTimeout(() => {
          busy = false;
          if (R.dead || !K.$('rvopts')) return;
          if (r.pass) n++;
          // 讓孩子先看完結果，再按「繼續」看下一段（最後一段也一樣，不會一下子被蓋掉）
          K.$('rvmap').innerHTML = map(); K.$('rvpow').innerHTML = pow();
          K.$('rvopts').innerHTML = `<div class="row center"><button type="button" class="btn coral big" id="rvgo">${n >= segs.length ? '到上游了 →' : r.pass ? '划到下一段 →' : '再試一次 →'}</button></div>`;
        }, K.reduce ? 60 : 700);
      };
    });
  };

  /* ---------- 快快的豆芽：幾天以後要比賽「誰的豆芽最高」 ----------
     每天選一件事：照顧它、把它拉高一點、今天先不管它。
     拉高的那天看起來長很多，可是隔天會軟軟地垂下來；照顧幾次就會站回來（不會死掉）。
     data: { host, intro, days, acts: [{ k: 'care'|'pull'|'skip', l }], lines: {…} }
     回傳：{ care, pull, skip, h, droop } */
  G['river-sprout'] = (R, x, g, K) => {
    const hw = x.host || 'kuai';
    const L = x.lines;
    let day = 1, h = 2, droop = false, pulled = false, dry = 0, busy = false;
    const cnt = { care: 0, pull: 0, skip: 0 };
    const pot = () => {
      // 土面在 y=112，每長高 1 就高 10
      const hh = Math.max(1, Math.min(8, h)), top = 112 - hh * 10;
      const stem = droop ? `M60 112 C60 ${top + 6} 60 ${top} 67 ${top} C74 ${top} 78 ${top + 6} 80 ${top + 16}` : `M60 112 V${top}`;
      const lx = droop ? 80 : 60, ly = droop ? top + 16 : top;
      const leaves = droop
        ? `<path d="M${lx} ${ly} C${lx - 10} ${ly + 2} ${lx - 12} ${ly + 12} ${lx - 6} ${ly + 18} C${lx - 2} ${ly + 10} ${lx} ${ly + 6} ${lx} ${ly} Z M${lx} ${ly} C${lx + 10} ${ly + 2} ${lx + 12} ${ly + 12} ${lx + 6} ${ly + 18} C${lx + 2} ${ly + 10} ${lx} ${ly + 6} ${lx} ${ly} Z" fill="#B7C27E" stroke="#2F2E38" stroke-width="1.4"/>`
        : `<path d="M${lx} ${ly} C${lx - 14} ${ly} ${lx - 20} ${ly - 8} ${lx - 20} ${ly - 16} C${lx - 8} ${ly - 16} ${lx} ${ly - 10} ${lx} ${ly} Z M${lx} ${ly - 2} C${lx + 14} ${ly - 2} ${lx + 20} ${ly - 10} ${lx + 20} ${ly - 18} C${lx + 8} ${ly - 18} ${lx} ${ly - 12} ${lx} ${ly - 2} Z" fill="#7FAE8A" stroke="#2F2E38" stroke-width="1.4"/>`;
      const mid = h > 3.5 && !droop ? `<path d="M60 ${top + 34} C50 ${top + 34} 46 ${top + 28} 46 ${top + 22} C54 ${top + 22} 60 ${top + 26} 60 ${top + 34} Z" fill="#7FAE8A" stroke="#2F2E38" stroke-width="1.2"/>` : '';
      return `<svg viewBox="0 0 120 170" aria-hidden="true">
        ${[2, 4, 6, 8].map(m => `<path d="M100 ${112 - m * 10} h10" stroke="#B3966C" stroke-width="1.4"/><text x="114" y="${116 - m * 10}" font-family="Huninn,sans-serif" font-size="9" fill="#5A5448">${m}</text>`).join('')}
        <path d="M100 112 V24" stroke="#B3966C" stroke-width="1.4"/>
        <path d="M34 116 H86 L80 160 H40 Z" fill="#D9826A"/><path d="M30 112 H90 V122 H30 Z" fill="#C46F58"/><ellipse cx="60" cy="113" rx="26" ry="3" fill="#8A6E4B"/>
        <path d="${stem}" fill="none" stroke="#5F8E6B" stroke-width="3.4" stroke-linecap="round"/>${mid}${leaves}
        ${dry >= 1 && !droop ? '<path d="M44 113 l4 -3 M58 114 l3 -3 M72 113 l4 -3" stroke="#B3966C" stroke-width="1.2"/>' : ''}
        <path d="M30 112 H90 V122 H30 Z M34 122 L40 160 H80 L86 122" fill="none" stroke="#2F2E38" stroke-width="1.3" transform="translate(-2 -2)"/>
      </svg>`;
    };
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="rv-garden"><div class="rv-day" id="rvday"></div><div class="rv-pot" id="rvpot"></div><p class="rv-gnote hand" id="rvgn"></p></div>
      <div class="rv-acts" id="rvacts"></div>
      <div class="log" id="rvglog">${Array.from({ length: x.days }, (_, i) => `<span class="lg" id="rvd${i}">${i + 1}</span>`).join('')}</div>`, 'g-river g-rvsprout');
    K.hostSay(x.intro, hw);
    // 早上：對話框問同一句；昨晚發生的事（例如垂下來了）寫在花盆旁邊，一起念
    const ask = note => { const bh = K.$('bh'); if (bh) bh.textContent = note ? L.ask : pick(L.morning, day) + L.ask; K.speak((note || pick(L.morning, day)) + L.ask, hw); };
    const paint = note => {
      K.$('rvday').textContent = day > x.days ? '比賽那天早上' : `第 ${day} 天（一共 ${x.days} 天）`;
      K.$('rvpot').innerHTML = pot();
      K.$('rvgn').textContent = note || '';
    };
    const acts = () => {
      K.$('rvacts').innerHTML = x.acts.map(a => `<div class="gcell row"><button type="button" class="btn ${a.k === 'care' ? 'sea' : a.k === 'pull' ? 'coral' : ''} big rv-act" data-k="${a.k}">${em(a.e)}${K.esc(a.l)}</button>${sb(K, a.l)}</div>`).join('');
    };
    // 一天開始：前一天拉高的，今天會垂下來
    const morning = () => {
      let note = '';
      if (pulled) { pulled = false; droop = true; h = Math.max(1, h - 1); note = L.droopPull; }
      return note;
    };
    return K.pend(R, done => {
      paint(); acts();
      b.onclick = e => {
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(Object.assign({ h: Math.round(h * 10) / 10, droop }, cnt)); return; }
        if (e.target.closest('#rvnext')) {
          K.fx('tap'); day++;
          const note = morning();
          if (day > x.days) {
            paint(note);
            const said = cnt.pull ? (droop ? L.endPullDroop : L.endPull) : droop ? L.endDry : L.endCare;
            K.hostSay(said, hw); K.fx(droop ? 'pop' : 'sparkle');
            K.$('rvacts').innerHTML = '<div class="row center"><button type="button" class="btn coral big" id="fin">好 →</button></div>';
            return;
          }
          paint(note); acts();
          ask(note);
          return;
        }
        const a = e.target.closest('.rv-act'); if (!a || busy) return;
        const k = a.dataset.k; cnt[k]++;
        let say = '';
        if (k === 'care') { dry = 0; if (droop) { droop = false; h += .5; say = L.careUp; } else { h += 1; say = L.care; } K.fx('ok'); }
        if (k === 'pull') { h += 1.6; pulled = true; say = L.pull; K.fx('pop'); }
        if (k === 'skip') {
          if (dry >= 1) { droop = true; say = L.dry; K.fx('wrong'); }
          else { if (!droop) h += .5; say = droop ? L.skipDroop : L.skip; K.fx('tap'); }
          dry++;
        }
        const lg = K.$('rvd' + (day - 1)); lg.classList.add('on', 'rv-' + k); lg.textContent = { care: '水', pull: '拉', skip: '休' }[k];
        // 花盆旁邊寫「你選了：…」，快快的話只在對話框
        paint(`你選了：${x.acts.find(z => z.k === k).l}`); K.hostSay(say, hw);
        K.$('rvacts').innerHTML = `<div class="row center"><button type="button" class="btn coral big" id="rvnext">${day < x.days ? '過了一天 →' : '到比賽那天 →'}</button></div>`;
      };
    });
  };

  /* ---------- 用力量尺：每一件事，你會站在「拚命」和「順著」中間的哪裡？ ----------
     先點一格（會念出來、可以換），再按「放在這裡」。放好以後，看看快快、慢慢、阿槳、小點站在哪裡、為什麼。
     data: { host, intro, notches: [5 個字], items: [{ t, others: [[角色 id, 格子 0–4, 理由]] }], next, last }
     回傳：[{ t, pos, l }] */
  G['river-scale'] = (R, x, g, K) => {
    const hw = x.host || 'river-heron';
    const log = [];
    let n = 0, sel = -1, placed = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="rv-sit" id="rvsit"></div>
      <div class="rv-track" id="rvtr"></div>
      <div class="rv-who" id="rvwho"></div>
      <div class="row center" id="rvrow"></div>`, 'g-river g-rvscale');
    K.hostSay(x.intro, hw);
    const track = () => {
      const it = x.items[n];
      const marks = i => placed ? it.others.filter(o => o[1] === i).map(o => `<span class="rv-pin" title="${K.esc(K.name(o[0]))}">${K.portrait(o[0])}</span>`).join('') : '';
      K.$('rvtr').innerHTML = `<div class="rv-ends"><span>${K.esc(x.notches[0])}</span><span>${K.esc(x.notches[x.notches.length - 1])}</span></div>
        <div class="rv-line">${x.notches.map((l, i) => `<button type="button" class="rv-notch${sel === i ? ' on' : ''}" data-i="${i}" ${placed ? 'disabled' : ''} aria-pressed="${sel === i}" aria-label="${K.esc(l)}"><span class="dot">${sel === i ? K.portrait('kid') : ''}</span><small>${K.esc(l)}</small><span class="pins">${marks(i)}</span></button>`).join('')}</div>`;
    };
    const show = () => {
      sel = -1; placed = false;
      const it = x.items[n];
      K.$('rvsit').innerHTML = `<small>${n + 1} / ${x.items.length}</small><p>${K.esc(it.t)}</p>${sb(K, it.t, true)}`;
      K.$('rvwho').innerHTML = '';
      K.$('rvrow').innerHTML = '<p class="small">先點一格，會念給你聽。想換就再點別格。</p>';
      track();
      setTimeout(() => { if (!R.dead && K.$('rvsit')) K.speak(it.t, 'narr'); }, 250);
    };
    return K.pend(R, done => {
      show();
      b.onclick = e => {
        const nb = e.target.closest('.rv-notch');
        if (nb && !placed) {
          sel = Number(nb.dataset.i); K.fx('tap'); K.speak(x.notches[sel], 'kid'); track();
          K.$('rvrow').innerHTML = `<div class="gcell row"><button type="button" class="btn coral big" id="rvput">放在「${K.esc(x.notches[sel])}」 ✓</button>${sb(K, '放在' + x.notches[sel])}</div>`;
          return;
        }
        if (e.target.closest('#rvput') && sel >= 0 && !placed) {
          placed = true; K.fx('stamp');
          const it = x.items[n];
          log.push({ t: it.t, pos: sel, l: x.notches[sel] });
          track();
          K.$('rvwho').innerHTML = it.others.map(([who, p, why]) => `<div class="rv-why"><span class="rv-pt">${K.portrait(who)}</span><p><b>${K.esc(K.name(who))}・${K.esc(x.notches[p])}</b>${K.esc(why)}</p>${sb(K, `${K.name(who)}：${why}`)}</div>`).join('');
          const same = it.others.filter(o => o[1] === sel).map(o => K.name(o[0]));
          K.hostSay(same.length ? `${same.join('和')}跟你站在同一格。其他人的理由，聽聽看？` : x.alone, hw);
          K.$('rvrow').innerHTML = `<button type="button" class="btn coral big" id="rvnx">${n < x.items.length - 1 ? '下一件事 →' : '放完了 →'}</button>`;
          return;
        }
        if (e.target.closest('#rvnx')) {
          K.fx('tap'); n++;
          if (n < x.items.length) { K.hostSay(n === x.items.length - 1 ? x.last : x.next, hw); show(); }
          else { K.unboard(); done(log); }
        }
      };
    });
  };
})();
