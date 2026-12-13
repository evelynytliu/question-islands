/* 問號群島 · 學校島的角色和小遊戲
   引擎（app.js）會把 window.CAST_EXT 併進角色表、window.VOICE_EXT 併進朗讀聲音、window.GAME_EXT 併進小遊戲。
   小遊戲的寫法：GAME_EXT.名字 = (R, data, g, K) => Promise。K 是引擎給的工具：
   board, unboard, host, hostSay, pend, fx, speak, sayBtn, portrait, name, esc, $, young, reduce
   每個要孩子選的按鈕旁邊都有一顆喇叭（K.sayBtn），按了只念、不會選。所有名字都加 school- 前綴。 */
(() => {
  const A = window.ART;
  const sb = (K, t, inside) => K.sayBtn ? K.sayBtn(t, !!inside) : '';

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    'school-owl': { n: '咕咕老師', w: 120, ar: 150 / 120, art: o => A.schoolOwl(o) },
    'school-mole': { n: '嘟嘟', w: 104, ar: 1, art: o => A.schoolMole(o) },
    'school-rabbit': { n: '阿滿', w: 92, ar: 150 / 100, art: o => A.schoolRabbit(o) }
  });
  // 朗讀：[音高, 語速]。咕咕老師溫和、慢；嘟嘟小聲、慢吞吞；阿滿說話快又清楚
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, {
    'school-owl': [.9, .84], 'school-mole': [1.25, .82], 'school-rabbit': [1.5, 1.1]
  });

  const G = window.GAME_EXT = window.GAME_EXT || {};

  // 主持人說話：換頭像、換字、念出來（跟推理偵探的寫法一樣）
  // spoken：要念的字（沒給就念畫面上的字）
  const talker = (b, K, hw) => (t, who = hw, spoken) => {
    const pt = b.querySelector('.bhost .pt');
    if (pt && !pt.classList.contains('pt-' + who)) pt.outerHTML = K.portrait(who);
    const p = K.$('bh'); if (p) { p.textContent = t; p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
    K.speak(spoken || t, who);
  };

  /* ---------- 站一站（立場光譜）：老師念一句話，孩子站到線上的一個位置，再看快快和慢慢站在哪 ----------
     data: { host, intro, stops: ['同意', …], demo: { t, at, say }, go, items: [{ t, kuai: [位置, 話], man: [位置, 話] }], allDone }
     位置是 stops 的索引。回傳：[{ t, pick }] */
  G['school-line'] = (R, x, g, K) => {
    const hw = x.host || 'school-owl';
    const stops = x.stops, N = stops.length;
    const log = [];
    let n = -1, phase = 'demo', busy = false;
    const pct = i => (N === 1 ? 50 : 6 + i / (N - 1) * 88).toFixed(2) + '%';
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="school-card" id="slcard"></div>
      <div class="school-track" id="sltrack">
        <div class="school-line" aria-hidden="true">${stops.map((s, i) => `<i style="left:${pct(i)}"></i>`).join('')}</div>
        <span class="school-end l" aria-hidden="true">${K.esc(stops[0])}</span><span class="school-end r" aria-hidden="true">${K.esc(stops[N - 1])}</span>
        <span class="school-tok school-me" id="tk-me" hidden>${K.portrait('kid')}<b>我</b></span>
        <span class="school-tok school-k" id="tk-kuai" hidden>${K.portrait('kuai')}<b>快快</b></span>
        <span class="school-tok school-m" id="tk-man" hidden>${K.portrait('man')}<b>慢慢</b></span>
        <span class="school-tok school-h" id="tk-host" hidden>${K.portrait(hw)}</span>
      </div>
      <div class="school-stops n${N}" id="slstops" role="group" aria-label="站的位置">${stops.map((s, i) => `<div class="gcell"><button type="button" class="school-stop" data-i="${i}"><i class="dot" aria-hidden="true"></i><b>${K.esc(s)}</b></button>${sb(K, s)}</div>`).join('')}</div>
      <div class="row center" id="slrow"></div>
      <div class="log" id="sllog">${x.items.map((_, i) => `<span class="lg" id="sll${i}">${i + 1}</span>`).join('')}</div>`, 'g-school-line');
    const talk = talker(b, K, hw);
    talk(x.intro);
    const tok = (id, i) => { const t = K.$('tk-' + id); t.classList.remove('pair', 'at0', 'atN'); if (i == null) { t.hidden = true; return; } t.hidden = false; t.style.left = pct(i); t.classList.remove('drop'); void t.offsetWidth; t.classList.add('drop'); };
    const card = t => { const c = K.$('slcard'); c.innerHTML = `<p>${K.esc(t)}</p>${sb(K, t, true)}`; c.classList.remove('in'); void c.offsetWidth; c.classList.add('in'); };
    const lock = on => b.querySelectorAll('.school-stop').forEach(z => { z.disabled = on; z.classList.remove('on'); });
    const demo = () => {
      const d = x.demo;
      card(d.t); lock(true);
      setTimeout(() => {
        if (R.dead) return;
        tok('host', d.at); K.fx('pop');
        const st = b.querySelector(`.school-stop[data-i="${d.at}"]`); st && st.classList.add('on');
        talk(d.say, hw);
        K.$('slrow').innerHTML = `<button type="button" class="btn coral big" id="slgo">${K.esc(x.go || '換我試試 →')}</button>`;
      }, K.reduce ? 100 : 2200);
    };
    const next = () => {
      n++; phase = 'pick'; busy = false;
      ['me', 'kuai', 'man', 'host'].forEach(id => tok(id, null));
      K.$('slrow').innerHTML = '';
      if (n >= x.items.length) {
        K.$('slcard').innerHTML = `<p>${K.esc(x.allDoneCard || '每一句都站好了！')}</p>`;
        lock(true);
        K.$('slrow').innerHTML = '<button type="button" class="btn coral big" id="fin">完成 →</button>';
        talk(x.allDone, hw); K.fx('ok');
        return;
      }
      const it = x.items[n];
      card(it.t); lock(false);
      const ask = n === 0 ? (x.turn || '換你。你覺得呢？站到線上一個地方。') : (n === x.items.length - 1 ? (x.lastL || '最後一句：') : (x.nextL || '下一句：'));
      if (x.nextL) talk(ask, hw, ask + it.t); else talk(ask + it.t, hw);
    };
    const others = () => {
      const it = x.items[n];
      phase = 'kuai';
      tok('kuai', it.kuai[0]); K.fx('pop');
      talk(`快快站在「${stops[it.kuai[0]]}」。${it.kuai[1]}`, 'kuai');
      K.$('slrow').innerHTML = '<button type="button" class="btn ghost" id="slmore">那慢慢呢？ ▸</button>';
    };
    const others2 = () => {
      const it = x.items[n];
      phase = 'man';
      tok('man', it.man[0]); K.fx('pop');
      if (it.man[0] === it.kuai[0]) {
        // 站在最左或最右那一格時，兩個頭像往裡面排，才不會跑出畫面
        const edge = it.man[0] === 0 ? 'at0' : it.man[0] === N - 1 ? 'atN' : '';
        ['tk-kuai', 'tk-man'].forEach(id => { K.$(id).classList.add('pair'); if (edge) K.$(id).classList.add(edge); });
      }
      talk(`慢慢站在「${stops[it.man[0]]}」。${it.man[1]}`, 'man');
      const lg = K.$('sll' + n); lg.classList.add('on'); lg.textContent = '✓';
      K.$('slrow').innerHTML = `<button type="button" class="btn coral big" id="slnext">${n < x.items.length - 1 ? '下一句 →' : '好了 →'}</button>`;
    };
    return K.pend(R, done => {
      demo();
      b.onclick = e => {
        if (e.target.closest('#slgo')) { K.fx('tap'); next(); return; }
        if (e.target.closest('#slmore')) { K.fx('tap'); others2(); return; }
        if (e.target.closest('#slnext')) { K.fx('tap'); next(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); return; }
        const s = e.target.closest('.school-stop');
        if (!s || s.disabled || phase !== 'pick' || busy) return;
        busy = true;
        const i = Number(s.dataset.i);
        K.fx('ok'); lock(true); s.classList.add('on');
        tok('me', i);
        log.push({ t: x.items[n].t, pick: stops[i] });
        // 自己的頭像已經站到線上，不用再念「你站在……」，直接看快快站哪
        setTimeout(() => { if (!R.dead) others(); }, K.reduce ? 100 : 900);
      };
    });
  };

  /* ---------- 練習場：等黑色指針走進中間的格子，按「試一次」。沒中也沒關係，每練一次，格子就變大一點 ----------
     data: { host, intro, demoSay: [示範前, 示範後], turn, skills: [{ k, name, miss: ['…'], steps: [第一步, 第二步, 學會了] }], allDone }
     回傳：[{ name, tries }] */
  G['school-practice'] = (R, x, g, K) => {
    const hw = x.host || 'kuai';
    const log = [];
    let n = -1, stage = 0, tries = 0, zone = x.zone || .2, ready = false, raf = 0, pos = 0, t0 = 0, grew = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="school-pcard" id="spcard"></div>
      <div class="school-meter" id="spmeter" aria-hidden="true"><span class="zone" id="spzone"><b>這裡</b></span><span class="needle" id="spneedle"></span></div>
      <div class="row center" id="sprow"></div>
      <div class="log">${x.skills.map((_, i) => `<span class="lg" id="spl${i}">${i + 1}</span>`).join('')}</div>`, 'g-school-practice');
    const talk = talker(b, K, hw);
    talk(x.intro);
    const zoneAt = () => { const z = K.$('spzone'); z.style.left = ((1 - zone) / 2 * 100).toFixed(1) + '%'; z.style.width = (zone * 100).toFixed(1) + '%'; };
    const loop = ts => {
      if (R.dead) return;
      if (!t0) t0 = ts;
      pos = (1 - Math.cos((ts - t0) / 1100 * Math.PI)) / 2;   // 0 → 1 → 0，來回擺
      const nd = K.$('spneedle'); if (nd) nd.style.left = (pos * 100).toFixed(2) + '%';
      raf = requestAnimationFrame(loop);
    };
    const go = () => { cancelAnimationFrame(raf); t0 = 0; if (K.reduce) { pos = .5; K.$('spneedle').style.left = '50%'; } else raf = requestAnimationFrame(loop); };
    const stop = () => cancelAnimationFrame(raf);
    const card = () => {
      const sk = x.skills[n];
      K.$('spcard').innerHTML = `<p class="nm">${K.esc(sk.name)}</p>${sb(K, sk.name, true)}<div class="art">${A.schoolSkill(sk.k, stage)}</div>
        <p class="dots" aria-label="練了 ${stage} / 3 步">${[0, 1, 2].map(i => `<i class="${i < stage ? 'on' : ''}"></i>`).join('')}</p>`;
    };
    const tryBtn = () => {
      K.$('sprow').innerHTML = `<div class="gcell row"><button type="button" class="btn coral big" id="sptry">${K.esc(x.tryL || '試一次！')}</button>${sb(K, x.tryL || '試一次')}</div>`;
    };
    const attempt = auto => {
      const sk = x.skills[n];
      stop(); tries++;
      const hit = auto ? false : K.reduce || Math.abs(pos - .5) <= zone / 2 + .02;
      if (hit) {
        stage++; K.fx(stage === 3 ? 'sparkle' : 'ok');
        card();
        const line = sk.steps[stage - 1];
        talk(line, hw);
        if (stage === 3) {
          log.push({ name: sk.name, tries });
          const lg = K.$('spl' + n); lg.classList.add('on'); lg.textContent = '✓';
          const c = K.$('spcard'); c.classList.remove('yay'); void c.offsetWidth; c.classList.add('yay');
          K.$('sprow').innerHTML = `<button type="button" class="btn coral big" id="spnext">${n < x.skills.length - 1 ? '下一個 →' : '好了 →'}</button>`;
          return;
        }
      } else {
        K.fx('wrong');
        zone = Math.min(.9, zone + .12); zoneAt();
        const miss = sk.miss[(tries - 1) % sk.miss.length];
        // 「格子變大了」只在孩子第一次沒中的時候說，之後只念沒中的樣子
        const line = auto || grew ? miss : `${miss}${x.grow || '沒關係，中間的格子變大了一點。'}`;
        if (!auto) grew = true;
        talk(line, hw);
        const c = K.$('spcard'); c.classList.remove('oops'); void c.offsetWidth; c.classList.add('oops');
      }
      setTimeout(() => { if (!R.dead && stage < 3) { go(); if (!auto) tryBtn(); } }, K.reduce ? 50 : 700);
    };
    const next = () => {
      n++; stage = 0; tries = 0; zone = x.zone || .2;
      K.$('sprow').innerHTML = '';
      if (n >= x.skills.length) {
        stop();
        K.$('spcard').innerHTML = `<p class="nm">${K.esc(x.allDoneCard || '全部練會了！')}</p>`;
        K.$('spmeter').hidden = true;
        K.$('sprow').innerHTML = '<button type="button" class="btn coral big" id="fin">完成 →</button>';
        talk(x.allDone, hw); K.fx('ok');
        return;
      }
      card(); zoneAt(); go();
      const sk = x.skills[n];
      if (x.nextL) { const t = n === 0 ? x.turn : (n === x.skills.length - 1 ? x.lastL : x.nextL); talk(t, hw, sk.name + '。' + t); }
      else talk((n === 0 ? x.turn : (n === x.skills.length - 1 ? '最後一個：' : '下一個：')) + sk.name + '。', hw);
      tryBtn(); ready = true;
    };
    // 示範：快快先試一次（沒中），讓孩子看到格子會變大
    const demo = () => {
      n = 0; card(); zoneAt(); go();
      K.$('sprow').innerHTML = '';
      const t1 = setTimeout(() => {
        if (R.dead) return;
        talk(x.demoSay[0], hw);
        const t2 = setTimeout(() => {
          if (R.dead) return;
          pos = .08; attempt(true);
          const t3 = setTimeout(() => {
            if (R.dead) return;
            talk(x.demoSay[1], hw);
            K.$('sprow').innerHTML = `<button type="button" class="btn coral big" id="spgo">${K.esc(x.go || '換我試試 →')}</button>`;
          }, K.reduce ? 200 : 1800);
          R.cleanup = () => { clearTimeout(t3); stop(); };
        }, K.reduce ? 200 : 2600);
        R.cleanup = () => { clearTimeout(t2); stop(); };
      }, K.reduce ? 100 : 1600);
      R.cleanup = () => { clearTimeout(t1); stop(); };
    };
    return K.pend(R, done => {
      demo();
      b.onclick = e => {
        if (e.target.closest('#spgo')) { K.fx('tap'); n = -1; next(); return; }
        if (e.target.closest('#sptry') && ready) { K.$('sprow').innerHTML = ''; attempt(false); return; }
        if (e.target.closest('#spnext')) { K.fx('tap'); next(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); stop(); K.unboard(); done(log); }
      };
    });
  };
})();
