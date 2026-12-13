/* 問號群島 · 鄰居島的角色和小遊戲
   引擎（app.js）會把 window.CAST_EXT 併進角色表、window.VOICE_EXT 併進朗讀聲音、window.GAME_EXT 併進小遊戲。
   小遊戲的寫法：GAME_EXT.名字 = (R, data, g, K) => Promise。K 是引擎給的工具：
   board, unboard, host, hostSay, pend, fx, speak, sayBtn, portrait, name, esc, $, young, reduce
   每個要孩子選的按鈕旁邊都有一顆喇叭（K.sayBtn），按了只念、不會選。所有名字都加 neighbor- 前綴。 */
(() => {
  const A = window.ART;
  const sb = (K, t, inside) => K.sayBtn ? K.sayBtn(t, !!inside) : '';

  // 新角色：w 是舞台寬度（600），ar 是高 / 寬
  window.CAST_EXT = Object.assign(window.CAST_EXT || {}, {
    'neighbor-beaver': { n: '阿橋', w: 116, ar: 140 / 120, art: o => A.neighborBeaver(o) },
    'neighbor-hippo': { n: '波波', w: 118, ar: 130 / 120, art: o => A.neighborHippo(o) },
    'neighbor-crane': { n: '細細', w: 92, ar: 150 / 100, art: o => A.neighborCrane(o) }
  });
  // 朗讀：[音高, 語速]。阿橋穩穩的；波波大聲、快一點；細細輕輕的、慢一點
  window.VOICE_EXT = Object.assign(window.VOICE_EXT || {}, {
    'neighbor-beaver': [.9, .88], 'neighbor-hippo': [1.15, 1.08], 'neighbor-crane': [1.5, .88]
  });

  const G = window.GAME_EXT = window.GAME_EXT || {};
  const pick = (arr, n) => arr[n % arr.length];

  // 主持人說話：換頭像、換字、念出來
  // spoken：念出來的話可以比對話框多（例如把卡片上的事也念出來），對話框裡就不用再寫一次
  const talker = (b, K, hw) => (t, who = hw, spoken) => {
    const pt = b.querySelector('.bhost .pt');
    if (pt && !pt.classList.contains('pt-' + who)) pt.outerHTML = K.portrait(who);
    const p = K.$('bh'); if (p) { p.textContent = t; p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
    K.speak(spoken || t, who);
  };
  const later = (R, K, fn, ms) => setTimeout(() => { if (!R.dead) fn(); }, K.reduce ? 60 : ms);

  /* ---------- 換雙眼睛：一句心裡的話，猜猜是誰想的 ----------
     data: { host, intro, demoSay: [三句], go, events: [{ t, thoughts: [{ who, t, hint, demo }], same, sameSay }], allDone }
     events[0] 裡 demo: true 的那一句由主持人示範。same: true 的事件不用猜，兩句一起出現。
     回傳：[{ t, who, tries }] */
  G['neighbor-eyes'] = (R, x, g, K) => {
    const hw = x.host || 'neighbor-beaver';
    const ASK = '誰會這樣想？';
    const log = [];
    const queue = [];
    x.events.forEach(ev => {
      if (ev.same) queue.push({ ev, same: true });
      else ev.thoughts.forEach(th => { if (!th.demo) queue.push({ ev, th }); });
    });
    let q = -1, cur = null, tries = 0, busy = true;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="neighbor-ev" id="nev"></div>
      <div class="neighbor-thinks" id="nth" aria-live="polite"></div>
      <div class="neighbor-whos" id="nwho" role="group" aria-label="是誰想的"></div>
      <div class="row center" id="nrow"></div>
      <div class="log">${queue.map((_, i) => `<span class="lg" id="nel${i}">${i + 1}</span>`).join('')}</div>`, 'g-neighbor-eyes');
    const talk = talker(b, K, hw);
    talk(x.intro);
    const event = t => { const e = K.$('nev'); e.innerHTML = `<small>發生了一件事</small><p>${K.esc(t)}</p>${sb(K, t, true)}`; e.classList.remove('in'); void e.offsetWidth; e.classList.add('in'); };
    const bubble = (t, who) => `<div class="neighbor-think in${who ? ' known' : ''}">${who ? `<span class="neighbor-face">${K.portrait(who)}</span>` : '<span class="neighbor-face q">？</span>'}<p>${who ? `<b>${K.esc(K.name(who))}心裡想：</b>` : '<b>有人心裡想：</b>'}「${K.esc(t)}」</p>${sb(K, t, true)}</div>`;
    const whoBtns = whos => {
      K.$('nwho').innerHTML = `<p class="neighbor-ask">${ASK}</p><div class="neighbor-whorow">${whos.map(w => `<div class="gcell row"><button type="button" class="neighbor-whob" data-who="${w}"><span class="neighbor-face">${K.portrait(w)}</span><b>${K.esc(K.name(w))}</b><i class="neighbor-specs" aria-hidden="true">${A.neighborGlasses ? A.neighborGlasses() : ''}</i></button>${sb(K, K.name(w) + '會這樣想')}</div>`).join('')}</div>`;
    };
    const whosOf = ev => [...new Set(ev.thoughts.map(t => t.who))];
    const think = t => `有人心裡想：「${t}」`;
    const demo = () => {
      const ev = x.events[0], th = ev.thoughts.find(t => t.demo) || ev.thoughts[0];
      event(ev.t);
      talk(x.demoSay[0], hw, `${x.demoSay[0]}發生了一件事：${ev.t}`);
      later(R, K, () => {
        K.$('nth').innerHTML = bubble(th.t);
        whoBtns(whosOf(ev));
        b.querySelectorAll('.neighbor-whob').forEach(z => { z.disabled = true; });
        later(R, K, () => {
          const w = b.querySelector(`.neighbor-whob[data-who="${th.who}"]`); w && w.classList.add('on');
          K.$('nth').innerHTML = bubble(th.t, th.who);
          K.fx('pop');
          talk(x.demoSay[1], hw, think(th.t) + x.demoSay[1]);
          K.$('nrow').innerHTML = `<button type="button" class="btn coral big" id="ngo">${K.esc(x.go || '換我試試 →')}</button>`;
        }, 1800);
      }, 1600);
    };
    const next = () => {
      q++; tries = 0; busy = false;
      K.$('nrow').innerHTML = '';
      if (q >= queue.length) {
        K.$('nev').innerHTML = `<p>${K.esc(x.allDone)}</p>`;
        K.$('nth').innerHTML = ''; K.$('nwho').innerHTML = '';
        K.$('nrow').innerHTML = '<button type="button" class="btn coral big" id="fin">完成 →</button>';
        talk(x.allDone); K.fx('ok');
        return;
      }
      cur = queue[q];
      const ev = cur.ev;
      const fresh = K.$('nev').dataset.t !== ev.t;
      if (fresh) { event(ev.t); K.$('nev').dataset.t = ev.t; }
      // 對話框只說「下一句」；發生的事、心裡的話在卡片上，念的時候一起念，問句只有按鈕上面那一句

      if (cur.same) {
        busy = true;
        K.$('nwho').innerHTML = '';
        K.$('nth').innerHTML = ev.thoughts.map(t => bubble(t.t, t.who)).join('');
        const t0 = q === 0 ? x.demoSay[2] : '最後一件事。戴上兩副眼鏡，一起看看……';
        talk(t0, hw, fresh && q > 0 ? `最後一件事：${ev.t}戴上兩副眼鏡，一起看看……` : t0);
        later(R, K, () => {
          K.fx('sparkle');
          talk(ev.sameSay);
          log.push({ t: ev.t, who: 'same', tries: 1 });
          const lg = K.$('nel' + q); lg.classList.add('on'); lg.textContent = '✓';
          K.$('nrow').innerHTML = `<button type="button" class="btn coral big" id="nnext">${q < queue.length - 1 ? '下一句 →' : '好了 →'}</button>`;
        }, fresh ? 5200 : 2600);   // 有新的事要念，等念完再說下一句
        return;
      }
      K.$('nth').innerHTML = bubble(cur.th.t);
      whoBtns(whosOf(ev));
      const t1 = q === 0 ? x.demoSay[2] : fresh ? '下一件事。' : '下一句。';
      talk(t1, hw, (q > 0 && fresh ? `下一件事：${ev.t}` : t1) + think(cur.th.t) + ASK);
    };
    return K.pend(R, done => {
      demo();
      b.onclick = e => {
        if (e.target.closest('#ngo')) { K.fx('tap'); K.$('nev').dataset.t = x.events[0].t; next(); return; }
        if (e.target.closest('#nnext')) { K.fx('tap'); next(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); return; }
        const w = e.target.closest('.neighbor-whob');
        if (!w || w.disabled || busy || !cur || cur.same) return;
        tries++;
        if (w.dataset.who === cur.th.who) {
          busy = true; K.fx('ok');
          b.querySelectorAll('.neighbor-whob').forEach(z => { z.disabled = true; if (z !== w) z.classList.add('fade'); });
          w.classList.add('on');
          K.$('nth').innerHTML = bubble(cur.th.t, cur.th.who);
          // 心裡的話已經在泡泡裡，對話框不再寫一次
          talk(`對，是${K.name(cur.th.who)}想的！`);
          log.push({ t: cur.th.t, who: cur.th.who, tries });
          const lg = K.$('nel' + q); lg.classList.add('on'); lg.textContent = '✓';
          later(R, K, () => { K.$('nrow').innerHTML = `<button type="button" class="btn coral big" id="nnext">${q < queue.length - 1 ? '下一句 →' : '好了 →'}</button>`; }, 900);
        } else {
          K.fx('wrong');
          w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake');
          talk(`嗯……再想想。${cur.th.hint || ''}`);
        }
      };
    });
  };

  /* ---------- 習慣翻譯機：把一個習慣放進機器，先猜，再看翻譯出來的話 ----------
     data: { host, intro, demo: { t, means, say }, go, guessAsk, habits: [{ t, who, village, opts: ['…'], a, means, say }], oks, misses, allDone }
     a 是 opts 裡「翻譯出來的那句」的位置；7–9 歲只出兩個選項（翻譯那句＋第一個別的）。猜不中不扣分。
     回傳：[{ t, hit }] */
  G['neighbor-translate'] = (R, x, g, K) => {
    const hw = x.host || 'neighbor-beaver';
    const log = [], outs = [];
    let n = -1, busy = true;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="neighbor-mach" id="nmach">
        <div class="neighbor-in" id="nin"></div>
        <div class="neighbor-box" id="nbox" aria-hidden="true">${A.neighborMachine()}</div>
        <div class="neighbor-out" id="nout"></div>
      </div>
      <div class="neighbor-guess" id="nguess"></div>
      <div class="row center" id="nrow"></div>
      <div class="log">${x.habits.map((_, i) => `<span class="lg" id="ntl${i}">${i + 1}</span>`).join('')}</div>`, 'g-neighbor-translate');
    const talk = talker(b, K, hw);
    talk(x.intro);
    const card = (t, who, village) => {
      const c = K.$('nin');
      c.innerHTML = `${who ? `<span class="neighbor-face">${K.portrait(who)}</span><small>${K.esc(village || '')}・${K.esc(K.name(who))}</small>` : '<small>習慣</small>'}<p>${K.esc(t)}</p>${sb(K, t, true)}`;
      c.classList.remove('in', 'feed'); void c.offsetWidth; c.classList.add('in');
      K.$('nout').innerHTML = '<p class="wait">？</p>';
    };
    const run = (means, then) => {
      const c = K.$('nin'), m = K.$('nbox');
      c.classList.add('feed'); m.classList.remove('neighbor-run'); void m.offsetWidth; m.classList.add('neighbor-run');
      K.fx('whoosh');
      later(R, K, () => {
        K.fx('pop');
        const o = K.$('nout'); o.innerHTML = `<small>翻譯出來：</small><p>「${K.esc(means)}」</p>${sb(K, means, true)}`;
        o.classList.remove('in'); void o.offsetWidth; o.classList.add('in');
        then();
      }, 1300);
    };
    const optsOf = h => {
      const all = h.opts.map((l, i) => ({ l, i }));
      if (!K.young()) return all;
      const other = all.find(z => z.i !== h.a);
      return all.filter(z => z.i === h.a || z === other);
    };
    const demo = () => {
      const d = x.demo;
      card(d.t);
      later(R, K, () => run(d.means, () => {
        talk(d.say, hw, `${d.say}「${d.means}」`);
        K.$('nrow').innerHTML = `<button type="button" class="btn coral big" id="ngo">${K.esc(x.go || '換我試試 →')}</button>`;
      }), 1400);
    };
    const next = () => {
      n++; busy = false;
      K.$('nrow').innerHTML = '';
      if (n >= x.habits.length) {
        K.$('nmach').innerHTML = `<div class="neighbor-strip">${outs.map(o => `<div class="neighbor-slip"><small>${K.esc(o.t)}</small><p>「${K.esc(o.means)}」</p></div>`).join('')}</div>`;
        K.$('nguess').innerHTML = '';
        K.$('nrow').innerHTML = '<button type="button" class="btn coral big" id="fin">好 →</button>';
        talk(x.allDone);
        K.fx('sparkle');
        return;
      }
      const h = x.habits[n];
      card(h.t, h.who, h.village);
      K.$('nguess').innerHTML = `<p class="neighbor-ask">${K.esc(x.guessAsk)}</p>` + optsOf(h).map(o => `<div class="gcell row"><button type="button" class="opt" data-i="${o.i}"><span><b>${K.esc(o.l)}</b></span></button>${sb(K, o.l)}</div>`).join('');
      // 習慣在卡片上、問句在選項上面：對話框只說「換你／下一個」，念的時候整句念
      const lead = n === 0 ? '換你。' : '下一個。';
      talk(lead, hw, `${lead}${h.village}的${K.name(h.who)}會「${h.t}」。${x.guessAsk}`);
    };
    let after = null;
    return K.pend(R, done => {
      demo();
      b.onclick = e => {
        if (e.target.closest('#ngo')) { K.fx('tap'); next(); return; }
        if (e.target.closest('#nhear')) { K.fx('tap'); after && after(); return; }
        if (e.target.closest('#nnext')) { K.fx('tap'); next(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); return; }
        const o = e.target.closest('.opt[data-i]');
        if (!o || busy) return;
        busy = true;
        const h = x.habits[n], i = Number(o.dataset.i), hit = i === h.a;
        K.fx('tap');
        K.$('nguess').querySelectorAll('.opt').forEach(z => { z.disabled = true; if (z !== o) z.classList.add('fade'); else z.classList.add('chosen'); });
        log.push({ t: h.t, hit });
        outs.push({ t: h.t, means: h.means });
        run(h.means, () => {
          const fb = hit ? pick(x.oks, n) : pick(x.misses, n);
          talk(fb, hw, `「${h.means}」${fb}`);
          const lg = K.$('ntl' + n); lg.classList.add('on'); lg.textContent = '✓';
          // 「聽聽他怎麼說」可以不聽：翻譯出來的話已經在畫面上，想多知道再點
          const nextBtn = `<button type="button" class="btn coral big" id="nnext">${n < x.habits.length - 1 ? '下一個 →' : '好了 →'}</button>`;
          K.$('nrow').innerHTML = `<button type="button" class="btn ghost" id="nhear">聽聽${K.esc(K.name(h.who))}怎麼說 ▸</button>${nextBtn}`;
          after = () => {
            K.$('nguess').innerHTML = '';
            talk(h.say, h.who);
            K.$('nrow').innerHTML = nextBtn;
          };
        });
      };
    });
  };

  /* ---------- 兩張餐桌找不同：左右兩張圖，點不一樣的地方 ----------
     data: { host, intro, demoSay, go, diffs: [{ k, l, say, demo }], found, allDone }
     圖和熱點的位置在 art-neighbor.js（A.neighborTable、A.neighborSpots）。點任一邊都算找到。
     回傳：[找到的 l, …] */
  G['neighbor-spot'] = (R, x, g, K) => {
    const hw = x.host || 'neighbor-beaver';
    const keys = x.diffs.map(d => d.k);
    const SP = A.neighborSpots;
    const got = new Set(), log = [];
    let playing = false;
    const panel = v => `<div class="neighbor-tbl" data-v="${v}"><small>${v === 'hulu' ? '呼嚕村' : '悄悄村'}</small><div class="neighbor-pic">${A.neighborTable(v, keys)}
      ${x.diffs.map(d => { const p = SP[d.k][v]; return `<button type="button" class="neighbor-hot" data-k="${d.k}" style="left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;height:${p[3]}%" aria-label="${v === 'hulu' ? '呼嚕村' : '悄悄村'}的${K.esc(d.l)}"><i></i></button>`; }).join('')}</div></div>`;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="neighbor-tables" id="ntbls">${panel('hulu')}${panel('qiao')}</div>
      <p class="neighbor-count" id="ncnt">找到 0 / ${x.diffs.length}</p>
      <div class="row center" id="nrow"></div>`, 'g-neighbor-spot');
    const talk = talker(b, K, hw);
    talk(x.intro);
    const mark = k => {
      got.add(k);
      b.querySelectorAll(`.neighbor-hot[data-k="${k}"]`).forEach(z => { z.classList.add('found'); z.disabled = true; });
      K.$('ncnt').textContent = `找到 ${got.size} / ${x.diffs.length}`;
      log.push(x.diffs.find(d => d.k === k).l);
    };
    const hintRow = () => {
      K.$('nrow').innerHTML = `<div class="gcell row"><button type="button" class="btn ghost" id="nhint">給我一個提示</button>${sb(K, '給我一個提示')}</div>`;
    };
    const finish = () => {
      playing = false;
      K.$('nrow').innerHTML = '<button type="button" class="btn coral big" id="fin">好 →</button>';
      later(R, K, () => { talk(x.allDone); K.fx('sparkle'); }, 1600);
    };
    const demo = () => {
      const d = x.diffs.find(z => z.demo) || x.diffs[0];
      b.querySelectorAll('.neighbor-hot').forEach(z => { z.disabled = true; });
      later(R, K, () => {
        talk(x.demoSay);
        b.querySelectorAll(`.neighbor-hot[data-k="${d.k}"]`).forEach(z => z.classList.add('demo'));
        later(R, K, () => {
          mark(d.k); K.fx('ok');
          K.$('nrow').innerHTML = `<button type="button" class="btn coral big" id="ngo">${K.esc(x.go || '換我找找 →')}</button>`;
        }, 2600);
      }, 1800);
    };
    return K.pend(R, done => {
      demo();
      b.onclick = e => {
        if (e.target.closest('#ngo')) {
          K.fx('tap'); playing = true;
          b.querySelectorAll('.neighbor-hot').forEach(z => { if (!got.has(z.dataset.k)) z.disabled = false; z.classList.remove('demo'); });
          // 手機上兩張圖是上下排的，不說「左邊、右邊」
          talk(`換你。還有 ${x.diffs.length - got.size} 個不一樣，點哪一張圖都可以。`);
          hintRow();
          if (got.size >= x.diffs.length) finish();
          return;
        }
        if (e.target.closest('#nhint')) {
          K.fx('tap');
          const d = x.diffs.find(z => !got.has(z.k));
          if (d) {
            talk(`看看兩張圖的「${d.l}」，一樣嗎？`);
            b.querySelectorAll(`.neighbor-hot[data-k="${d.k}"]`).forEach(z => { z.classList.remove('peek'); void z.offsetWidth; z.classList.add('peek'); });
          }
          return;
        }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); return; }
        const h = e.target.closest('.neighbor-hot');
        if (!h || h.disabled || !playing) return;
        const d = x.diffs.find(z => z.k === h.dataset.k);
        K.fx('ok');
        mark(d.k);
        talk(`${pick(x.found, got.size)}${d.say}`);
        if (got.size >= x.diffs.length) finish();
      };
    });
  };

  /* ---------- 可以，還是不行？習慣卡放進「只是不一樣」或「會傷害人」（10–13 歲多一個「還不確定」） ----------
     data: { host, intro, demo: { at, say }, go, turn, bins: { ok: { l, sub }, stop, ask }, cards: [{ t, ok: ['ok'|'stop'|'ask'], hint, demo }], allDone }
     ok 是可以放的格子（有的卡不只一個）。放對了只有動畫和音效；放到別的格子，阿橋會給一個提示，再放一次。
     回傳：[{ t, bin, tries }] */
  G['neighbor-fence'] = (R, x, g, K) => {
    const hw = x.host || 'neighbor-beaver';
    const bins = Object.keys(x.bins);
    const log = [];
    const counts = {};
    bins.forEach(k => { counts[k] = 0; });
    const dm = x.cards.findIndex(c => c.demo);
    const deck = x.cards.filter((c, i) => i !== dm);
    let n = -1, tries = 0, busy = true;
    const b = K.board(R, `${K.host(hw, x.intro)}
      <div class="neighbor-fcard" id="nfc"></div>
      <div class="neighbor-bins n${bins.length}" id="nbins" role="group" aria-label="放進哪一格">${bins.map(k => `<div class="gcell"><button type="button" class="neighbor-bin b-${k}" data-bin="${k}"><b>${K.esc(x.bins[k].l)}</b><small>${K.esc(x.bins[k].sub || '')}</small><span class="cnt" id="nbc-${k}">0</span></button>${sb(K, x.bins[k].l + '，' + (x.bins[k].sub || ''))}</div>`).join('')}</div>
      <div class="row center" id="nrow"></div>
      <div class="log">${deck.map((_, i) => `<span class="lg" id="nfl${i}">${i + 1}</span>`).join('')}</div>`, 'g-neighbor-fence');
    const talk = talker(b, K, hw);
    talk(x.intro);
    const card = t => { const c = K.$('nfc'); c.innerHTML = `<p>${K.esc(t)}</p>${sb(K, t, true)}`; c.classList.remove('in', 'flyok', 'flystop', 'flyask', 'shake'); void c.offsetWidth; c.classList.add('in'); };
    const lock = on => b.querySelectorAll('.neighbor-bin').forEach(z => { z.disabled = on; });
    const drop = k => {
      counts[k]++; K.$('nbc-' + k).textContent = counts[k];
      const bin = b.querySelector(`.neighbor-bin[data-bin="${k}"]`); bin.classList.remove('gulp'); void bin.offsetWidth; bin.classList.add('gulp');
      K.$('nfc').classList.add('fly' + k);
    };
    const demo = () => {
      const c = x.cards[dm >= 0 ? dm : 0];
      card(c.t); lock(true);
      later(R, K, () => {
        talk(x.demo.say);
        later(R, K, () => {
          K.fx('ok'); drop(c.ok[0]);
          K.$('nrow').innerHTML = `<button type="button" class="btn coral big" id="ngo">${K.esc(x.go || '換我放放看 →')}</button>`;
        }, 2600);
      }, 1400);
    };
    const next = () => {
      n++; tries = 0; busy = false;
      K.$('nrow').innerHTML = '';
      if (n >= deck.length) {
        K.$('nfc').innerHTML = `<p>${K.esc(x.allDone)}</p>`; K.$('nfc').classList.remove('flyok', 'flystop', 'flyask');
        lock(true);
        K.$('nrow').innerHTML = '<button type="button" class="btn coral big" id="fin">好 →</button>';
        talk(x.allDone); K.fx('sparkle');
        return;
      }
      lock(false);
      card(deck[n].t);
      // 卡片上已經寫了，對話框不再寫一次；念的時候把卡片一起念
      const lead = n === 0 ? x.turn : n === deck.length - 1 ? '最後一張。' : '下一張。';
      talk(lead, hw, `${lead}${n === 0 ? '第一張：' : ''}${deck[n].t}`);
    };
    return K.pend(R, done => {
      demo();
      b.onclick = e => {
        if (e.target.closest('#ngo')) { K.fx('tap'); next(); return; }
        if (e.target.closest('#fin')) { K.fx('tap'); K.unboard(); done(log); return; }
        const bt = e.target.closest('.neighbor-bin');
        if (!bt || bt.disabled || busy) return;
        const c = deck[n], k = bt.dataset.bin;
        tries++;
        if (c.ok.includes(k)) {
          busy = true; K.fx('ok'); lock(true); drop(k);
          log.push({ t: c.t, bin: x.bins[k].l, tries });
          const lg = K.$('nfl' + n); lg.classList.add('on', 'b-' + k); lg.textContent = '✓';
          later(R, K, next, 1100);
        } else {
          K.fx('wrong');
          const cd = K.$('nfc'); cd.classList.remove('shake'); void cd.offsetWidth; cd.classList.add('shake');
          talk(c.hint || '再想想看：有沒有人會因為這個習慣，受傷、生病，或是被笑？');
        }
      };
    });
  };
})();
