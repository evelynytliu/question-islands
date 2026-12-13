/* 問號群島 · 木匠島的角色和小遊戲
   引擎（app.js）會把 window.CAST_EXT 併進角色表、window.VOICE_EXT 併進朗讀聲音、window.GAME_EXT 併進小遊戲。
   小遊戲的寫法：GAME_EXT.名字 = (R, data, g, K) => Promise。K 是引擎給的工具：
   board, unboard, host, hostSay, pend, fx, speak, sayBtn, portrait, name, esc, $, young, reduce
   每個要孩子選的按鈕旁邊都有一顆喇叭（K.sayBtn），按了只念、不會選。所有名字都加 carpenter- 前綴。 */
(() => {
  const A = window.ART;
  const sb = (K, t, inside) => K.sayBtn ? K.sayBtn(t, !!inside) : '';

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    'carpenter-beaver': { n: '刨刨師傅', w: 122, ar: 140 / 120, art: o => A.carpenterBeaver(o) },
    'carpenter-magpie': { n: '阿算', w: 118, ar: 130 / 120, art: o => A.carpenterMagpie(o) }
  });
  // 朗讀：[音高, 語速]。刨刨師傅慢慢說、聲音低；阿算說話很快，像在數數
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, {
    'carpenter-beaver': [.75, .82], 'carpenter-magpie': [1.25, 1.18]
  });

  const G = window.GAME_EXT = window.GAME_EXT || {};

  /* ---------- 換個用法：阿算「沒用堆」裡的東西，一樣一樣幫它想一個新用法 ----------
     data: { host, intro, demo: { k, name, use, say }, items: [{ k, name, uses: ['…'], say: { 用法: '回應' } }],
             own: '我想到別的用法……'（10–13 歲才有）, turn, quips, allDone }
     回傳：[{ name, use, own }] */
  G['carpenter-reuse'] = (R, x, g, K) => {
    const hw = x.host || 'carpenter-beaver';
    const log = [];
    let n = -1, busy = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="carpenter-bench">
        <div class="carpenter-card" id="cpcard"></div>
        <div class="carpenter-uses" id="cpuses"></div>
      </div>
      <div class="carpenter-shelf" id="cpshelf" aria-label="變成寶物的東西"></div>`, 'g-carpenter-reuse');
    // 卡片上的新用法寫明是誰想的：示範是「刨刨師傅想到」，孩子點的是「你選了」、自己寫的是「你想到」，看得出不是標準答案
    const card = (it, use, who) => {
      K.$('cpcard').innerHTML = `<div class="carpenter-art">${A.carpenterItem(it.k)}</div>
        <p class="carpenter-nm">${K.esc(it.name)}</p>${sb(K, it.name, true)}
        ${use ? `<p class="carpenter-new"><small>${K.esc({ demo: '刨刨師傅想到', own: '你想到' }[who] || '你選了')}</small><b>${K.esc(use)}</b></p>` : ''}`;
      const c = K.$('cpcard'); c.classList.remove('in', 'done'); void c.offsetWidth; c.classList.add('in');
      if (use) c.classList.add('done');
    };
    // 架子只放「已經換掉卡片」的東西：同一樣東西不會同時出現在卡片和架子上
    const shelf = () => {
      K.$('cpshelf').innerHTML = log.map(l => `<span class="carpenter-shelfit"><span class="a">${A.carpenterItem(l.k)}</span><small>${K.esc(l.use)}</small></span>`).join('');
    };
    // 示範：刨刨師傅先做一次
    const demo = () => {
      const d = x.demo;
      card(d);
      K.$('cpuses').innerHTML = `<p class="carpenter-tip">${K.esc(x.demoTip || '刨刨師傅先做一次給你看。')}</p>`;
      K.hostSay(d.say[0], hw);
      setTimeout(() => {
        if (R.dead) return;
        card(d, d.use, 'demo'); K.fx('sparkle');
        K.hostSay(d.say[1], hw);
        log.push({ k: d.k, name: d.name, use: d.use, demo: true });
        K.$('cpuses').innerHTML = `<div class="row center"><button type="button" class="btn coral big" id="cpgo">${K.esc(x.go || '換我試試 →')}</button></div>`;
      }, K.reduce ? 200 : 2600);
    };
    const next = () => {
      n++;
      shelf();
      if (n >= x.items.length) {
        // 結尾只留刨刨師傅的一句話和架子，不再用卡片重複同一句
        K.$('cpcard').innerHTML = ''; K.$('cpcard').style.display = 'none';
        K.$('cpcard').parentNode.classList.add('alldone');
        K.$('cpuses').innerHTML = '<div class="row center"><button type="button" class="btn coral big" id="fin">完成 →</button></div>';
        K.hostSay(x.allDone, hw); K.fx('ok');
        return;
      }
      const it = x.items[n];
      card(it);
      K.$('cpuses').innerHTML = `<p class="carpenter-ask">${K.esc(x.ask || '你想把它變成什麼？')}</p>` +
        it.uses.map((u, k) => `<div class="gcell row"><button type="button" class="opt carpenter-use" data-u="${k}"><span><b>${K.esc(u)}</b></span></button>${sb(K, u)}</div>`).join('') +
        (x.own ? `<div class="gcell row"><button type="button" class="opt other carpenter-use" data-u="own"><span><b>${K.esc(x.own)}</b></span></button>${sb(K, x.own)}</div>` : '');
      const nx = x.nexts || ['下一個：', '再一個：', '最後一個：'];
      K.hostSay((n === 0 ? x.turn : n === x.items.length - 1 ? nx[2] : nx[Math.min(n - 1, 1)]) + it.name + '。', hw);
      busy = false;
    };
    const pick = (it, use, own) => {
      busy = true; K.fx('stamp');
      card(it, use, own ? 'own' : '');
      log.push({ k: it.k, name: it.name, use, own: !!own });
      K.$('cpuses').innerHTML = '<div class="row center"><button type="button" class="btn coral big" id="cpnext">下一個 →</button></div>';
      K.hostSay((it.say && it.say[use]) || (own ? x.ownSay || '這個用法，我從來沒想過！' : (x.quips || ['好主意。'])[n % (x.quips || ['好主意。']).length]), hw);
    };
    return K.pend(R, done => {
      demo();
      b.onclick = e => {
        if (e.target.closest('#cpgo')) { K.fx('tap'); next(); return; }
        if (e.target.closest('#cpnext')) { K.fx('tap'); next(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log.filter(l => !l.demo)); return; }
        const u = e.target.closest('.carpenter-use');
        if (u && !busy) {
          const it = x.items[n];
          if (u.dataset.u === 'own') {
            K.fx('tap'); busy = true;
            K.$('cpuses').innerHTML = `<div class="write"><textarea id="cpw" rows="2" placeholder="${K.esc(x.ownPh || '我想把它變成……')}"></textarea>
              <div class="row"><button type="button" class="btn ghost" id="cpback">← 回去選</button><button type="button" class="btn coral" id="cpok" disabled>好了</button></div></div>`;
            const w = K.$('cpw'); w.focus(); w.oninput = () => { K.$('cpok').disabled = w.value.trim().length < 2; };
            return;
          }
          pick(it, it.uses[Number(u.dataset.u)]);
          return;
        }
        if (e.target.closest('#cpback')) { K.fx('tap'); n--; next(); return; }
        if (e.target.closest('#cpok')) { const t = K.$('cpw').value.trim(); if (t.length >= 2) pick(x.items[n], t, true); }
      };
    });
  };

  /* ---------- 有用機：想像一座只留下「有用東西」的島 ----------
     阿算先示範收走一樣，接著孩子點東西：點一下收進機器，再點一下放回島上。收走越多，島的顏色越淡。
     data: { host, intro, demo: 'k', demoSay, turn, things: [{ k, name, gone, back }], fin, empty }
     回傳：{ removed: [名字], kept: [名字] } */
  G['carpenter-machine'] = (R, x, g, K) => {
    const hw = x.host || 'carpenter-magpie';
    const out = new Set();
    let ready = false;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="carpenter-lab">
        <div class="carpenter-mach" id="cpmach">${A.carpenterMachine(0)}</div>
        <div class="carpenter-isle" id="cpisle">${x.things.map(t => `<div class="gcell carpenter-tcell"><button type="button" class="carpenter-thing" data-k="${t.k}" aria-pressed="false"><span class="a">${A.carpenterThing(t.k)}</span><b>${K.esc(t.name)}</b><i class="carpenter-gonetag" aria-hidden="true">收進機器了</i></button>${sb(K, t.name)}</div>`).join('')}</div>
      </div>
      <p class="carpenter-meter" id="cpmeter" aria-live="polite"></p>
      <div class="row center" id="cprow"></div>`, 'g-carpenter-machine');
    const paint = () => {
      const f = out.size / x.things.length;
      K.$('cpisle').style.setProperty('--cp-gray', f.toFixed(2));
      K.$('cpmach').innerHTML = A.carpenterMachine(out.size);
      x.things.forEach(t => {
        const bt = b.querySelector(`.carpenter-thing[data-k="${t.k}"]`);
        bt.classList.toggle('gone', out.has(t.k)); bt.setAttribute('aria-pressed', out.has(t.k));
        bt.setAttribute('aria-label', `${t.name}${out.has(t.k) ? '，收進機器了，再點一下放回來' : ''}`);
      });
      K.$('cpmeter').textContent = out.size ? `島上少了 ${out.size} 樣東西。` : '島上的東西都還在。';
    };
    const toggle = (k, quiet) => {
      const t = x.things.find(z => z.k === k);
      if (out.has(k)) { out.delete(k); K.fx('pop'); if (!quiet) K.hostSay(t.back || `${t.name}回來了。`, hw); }
      else {
        out.add(k); K.fx('gulp');
        const m = K.$('cpmach'); m.classList.remove('chomp'); void m.offsetWidth; m.classList.add('chomp');
        if (!quiet) K.hostSay(t.gone, hw);
      }
      paint();
    };
    return K.pend(R, done => {
      paint();
      // 示範：阿算先收一樣
      const t0 = setTimeout(() => {
        if (R.dead) return;
        const d = x.things.find(z => z.k === x.demo);
        toggle(x.demo, true); K.hostSay(x.demoSay || d.gone, hw);
        setTimeout(() => {
          if (R.dead) return;
          ready = true; K.hostSay(x.turn, hw);
          K.$('cprow').innerHTML = `<button type="button" class="btn coral big" id="fin">${K.esc(x.fin || '這樣就好 →')}</button>`;
        }, K.reduce ? 300 : 3800);
      }, K.reduce ? 200 : 2400);
      R.cleanup = () => clearTimeout(t0);
      b.onclick = e => {
        if (!ready) return;
        if (e.target.closest('#fin')) {
          K.fx('tap'); K.unboard();
          done({ removed: x.things.filter(t => out.has(t.k)).map(t => t.name), kept: x.things.filter(t => !out.has(t.k)).map(t => t.name) });
          return;
        }
        const t = e.target.closest('.carpenter-thing');
        if (t) toggle(t.dataset.k);
      };
    });
  };
})();
