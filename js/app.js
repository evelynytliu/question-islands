/* 問號群島 · 遊戲引擎
   畫面：群島（大地圖）→ 島內關卡地圖 → 關卡（舞台 + 對話框 + 小遊戲）
   關卡內容寫在 js/islands/*.js 的 levels，用 g.say / g.choose / g.game 這些工具串起來。 */
{
const A = window.ART, I = window.ISLANDS;
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => { const d = new Date(); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`; };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const $ = id => document.getElementById(id);

/* ---------- 進度：先存在這個瀏覽器；大人用 Google 登入後，也存到雲端 ---------- */
const KEY = 'wenhao-islands-v2';
const CLOUD = window.CLOUD || { configured: false, canLogin: false, state: 'off', onChange() {}, start() {}, logPlay() {} };
const blank = () => ({ age: 'young', music: true, sfx: true, voice: true, unlockAll: false, prog: {}, stickers: {}, records: [], questions: [], badges: [], uid: null });
const load = () => { try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return blank(); } };
let pushTimer = null;
const save = () => {
  curKid().data = S;
  persist();
  if (CLOUD.user && FAM.uid === CLOUD.user.id) { clearTimeout(pushTimer); pushTimer = setTimeout(() => CLOUD.push(famOut()).catch(() => {}), 1200); }
};

// 兩份進度合在一起：關卡、貼紙、徽章、紀錄、問題都取聯集，不會因為換裝置而少掉
const fresh = a => !Object.values(a.prog || {}).some(p => (p.done || []).length) && !Object.keys(a.stickers || {}).length && !(a.records || []).length;
function merge(a, b) {
  if (!b) return a;
  if (fresh(a)) return Object.assign(blank(), b, { uid: a.uid });
  const o = Object.assign(blank(), b, { age: a.age, music: a.music, sfx: a.sfx, voice: a.voice, unlockAll: a.unlockAll || b.unlockAll, uid: a.uid });
  o.prog = {};
  new Set([...Object.keys(a.prog || {}), ...Object.keys(b.prog || {})]).forEach(id => {
    const p = (a.prog || {})[id] || {}, q = (b.prog || {})[id] || {};
    const mine = (p.plays || 0) >= (q.plays || 0);
    o.prog[id] = { done: [...new Set([...(p.done || []), ...(q.done || [])])], plays: Math.max(p.plays || 0, q.plays || 0),
      mem: (mine ? p.mem : q.mem) || p.mem || q.mem || {}, seen: !!(p.seen || q.seen) };
  });
  o.stickers = Object.assign({}, b.stickers);
  Object.entries(a.stickers || {}).forEach(([k, n]) => { o.stickers[k] = Math.max(n, o.stickers[k] || 0); });
  o.badges = [...new Set([...(a.badges || []), ...(b.badges || [])])];
  const rk = r => r.t || `${r.date}|${r.level}|${(r.lines || []).join('/')}`;
  const recs = new Map(); [...(a.records || []), ...(b.records || [])].forEach(r => { if (!recs.has(rk(r))) recs.set(rk(r), r); });
  o.records = [...recs.values()].sort((x, y) => (y.t || 0) - (x.t || 0));
  const qk = q => `${q.date}|${q.text}`;
  const qs = new Map();
  [...(a.questions || []), ...(b.questions || [])].forEach(q => {
    const k = qk(q), had = qs.get(k);
    if (!had) { qs.set(k, Object.assign({}, q)); return; }
    if (!had.letter && q.letter) { had.letter = q.letter; had.due = false; }
    had.unread = !!(had.unread && q.unread);
  });
  o.questions = [...qs.values()];
  return o;
}

/* ---------- 家裡的孩子：一個大人帳號，底下好幾個孩子，各自有自己的進度 ----------
   存法：{ cur: 現在在玩的孩子, kids: [{ id, name, av: 動物頭像, data: 那個孩子的遊戲進度 }], gone: 刪掉的孩子 id }
   S 永遠是「現在這個孩子」的進度，其他程式照舊用 S。 */
const FKEY = 'wenhao-family-v1';
const AVS = (() => {
  const E = '<circle cx="25" cy="36" r="2.6" fill="#2F2E38" stroke="none"/><circle cx="39" cy="36" r="2.6" fill="#2F2E38" stroke="none"/>';
  const CH = '<circle cx="19" cy="43" r="3.2" fill="#E9A08A" stroke="none" opacity=".7"/><circle cx="45" cy="43" r="3.2" fill="#E9A08A" stroke="none" opacity=".7"/>';
  const SM = '<path d="M28.5 44.5 Q32 47.5 35.5 44.5" fill="none"/>';
  return {
    fox: ['小狐狸', '<path d="M15 28 L14 8 L29 19 Z" fill="#D9826A"/><path d="M49 28 L50 8 L35 19 Z" fill="#D9826A"/><circle cx="32" cy="36" r="20" fill="#D9826A"/><ellipse cx="32" cy="45" rx="11" ry="7.5" fill="#FBF7EE"/>' + E + '<circle cx="32" cy="42" r="2.6" fill="#2F2E38" stroke="none"/>'],
    cat: ['小貓', '<path d="M15 27 L17 11 L28 19 Z" fill="#E9C15F"/><path d="M49 27 L47 11 L36 19 Z" fill="#E9C15F"/><circle cx="32" cy="36" r="20" fill="#E9C15F"/>' + E + CH + '<path d="M30 41 H34 L32 43.5 Z" fill="#D9826A" stroke-width="1.6"/><path d="M32 43.5 Q30 46.5 27.5 45 M32 43.5 Q34 46.5 36.5 45 M11 39 H19 M11 44.5 L19 42.5 M53 39 H45 M53 44.5 L45 42.5" fill="none" stroke-width="1.8"/>'],
    rabbit: ['小兔子', '<ellipse cx="24" cy="15" rx="5.5" ry="13" fill="#FBF7EE"/><ellipse cx="40" cy="15" rx="5.5" ry="13" fill="#FBF7EE"/><ellipse cx="24" cy="16" rx="2.4" ry="8" fill="#E9A08A" stroke="none"/><ellipse cx="40" cy="16" rx="2.4" ry="8" fill="#E9A08A" stroke="none"/><circle cx="32" cy="38" r="19" fill="#FBF7EE"/>' + E + CH + '<path d="M30 41.5 H34 L32 44 Z" fill="#D9826A" stroke-width="1.6"/>' + SM],
    bear: ['小熊', '<circle cx="16" cy="21" r="7.5" fill="#C9AE86"/><circle cx="48" cy="21" r="7.5" fill="#C9AE86"/><circle cx="16" cy="21" r="3.4" fill="#F1DDB0" stroke="none"/><circle cx="48" cy="21" r="3.4" fill="#F1DDB0" stroke="none"/><circle cx="32" cy="36" r="20" fill="#C9AE86"/><ellipse cx="32" cy="44" rx="9" ry="6.5" fill="#F1DDB0"/>' + E + '<ellipse cx="32" cy="41.5" rx="3" ry="2.2" fill="#2F2E38" stroke="none"/>'],
    frog: ['小青蛙', '<ellipse cx="32" cy="40" rx="23" ry="17" fill="#7FAE8A"/><circle cx="21" cy="24" r="8.5" fill="#7FAE8A"/><circle cx="43" cy="24" r="8.5" fill="#7FAE8A"/><circle cx="21" cy="24" r="5" fill="#FBF7EE"/><circle cx="43" cy="24" r="5" fill="#FBF7EE"/><circle cx="21" cy="24.5" r="2.4" fill="#2F2E38" stroke="none"/><circle cx="43" cy="24.5" r="2.4" fill="#2F2E38" stroke="none"/>' + CH + '<path d="M22 42 Q32 50 42 42" fill="none"/>'],
    penguin: ['小企鵝', '<circle cx="32" cy="36" r="20" fill="#2F2E38"/><circle cx="25" cy="38" r="9" fill="#FBF7EE" stroke="none"/><circle cx="39" cy="38" r="9" fill="#FBF7EE" stroke="none"/><ellipse cx="32" cy="45" rx="13" ry="8" fill="#FBF7EE" stroke="none"/><circle cx="25" cy="36.5" r="2.6" fill="#2F2E38" stroke="none"/><circle cx="39" cy="36.5" r="2.6" fill="#2F2E38" stroke="none"/>' + CH + '<path d="M28 42 H36 L32 47 Z" fill="#E9C15F" stroke-width="1.8"/>'],
    owl: ['貓頭鷹', '<path d="M14 23 L15 8 L26 17 Z" fill="#C9AE86"/><path d="M50 23 L49 8 L38 17 Z" fill="#C9AE86"/><circle cx="32" cy="36" r="20" fill="#C9AE86"/><circle cx="24" cy="34" r="8" fill="#FBF7EE"/><circle cx="40" cy="34" r="8" fill="#FBF7EE"/><circle cx="24" cy="34.5" r="3.3" fill="#2F2E38" stroke="none"/><circle cx="40" cy="34.5" r="3.3" fill="#2F2E38" stroke="none"/><path d="M29 42 H35 L32 47.5 Z" fill="#E9C15F" stroke-width="1.8"/>'],
    whale: ['小鯨魚', '<path d="M32 16 V9 M32 10 Q27 4 22 7 M32 10 Q37 4 42 7" fill="none"/><circle cx="32" cy="37" r="20" fill="#A9D8D3"/><ellipse cx="32" cy="47" rx="13" ry="6.5" fill="#FBF7EE" stroke="none"/>' + E + CH + SM],
  };
})();
const AV_IDS = Object.keys(AVS);
const avatar = av => `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#2F2E38" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${(AVS[av] || AVS.fox)[1]}</g></svg>`;
const kidName = k => (k && k.name) || (AVS[k && k.av] || AVS.fox)[0];
// 舊版只有一份進度：變成家裡的第一個孩子（id 固定 k0，這樣跟雲端上的舊存檔會合在一起，不會多出一個孩子）
const asFam = d => !d ? null : d.kids ? d : { v: 2, cur: 'k0', gone: [], kids: [{ id: 'k0', name: '', av: 'fox', data: d }] };
function loadFam() {
  let f = null;
  try { f = JSON.parse(localStorage.getItem(FKEY) || 'null'); } catch (e) { /* */ }
  if (!f || !f.kids || !f.kids.length) { const old = load(); f = asFam(old); f.uid = old.uid || null; }
  return tidyFam(f);
}
function tidyFam(f) {
  f.gone = f.gone || [];
  f.kids.forEach(k => { k.data = Object.assign(blank(), k.data); if (!AVS[k.av]) k.av = 'fox'; });
  if (!f.kids.some(k => k.id === f.cur)) f.cur = f.kids[0].id;
  return f;
}
let FAM = loadFam();
const kidOf = id => FAM.kids.find(k => k.id === id);
const curKid = () => kidOf(FAM.cur) || FAM.kids[0];
let S = curKid().data;
const famOut = () => ({ v: 2, cur: FAM.cur, gone: FAM.gone, kids: FAM.kids.map(k => ({ id: k.id, name: k.name, av: k.av, tester: !!k.tester, testerAt: k.testerAt || 0, data: k.data })) });
function persist() { try { localStorage.setItem(FKEY, JSON.stringify(Object.assign(famOut(), { uid: FAM.uid || null }))); } catch (e) { /* 沒有儲存空間也能玩 */ } }
// 兩台裝置的家人合在一起：同一個孩子（同 id）的進度用 merge 合併；只在這台、還沒玩過也沒取名的空白孩子丟掉
function mergeFam(a, b) {
  if (!b) return a;
  const gone = [...new Set([...(a.gone || []), ...(b.gone || [])])];
  const ids = [...new Set([...a.kids.map(k => k.id), ...b.kids.map(k => k.id)])].filter(id => !gone.includes(id));
  let kids = ids.map(id => {
    const x = a.kids.find(k => k.id === id), y = b.kids.find(k => k.id === id);
    if (!x) return { id, name: y.name, av: y.av, tester: !!y.tester, testerAt: y.testerAt || 0, data: Object.assign(blank(), y.data) };
    if (!y) return x;
    const t = (y.testerAt || 0) > (x.testerAt || 0) ? y : x;   // 「大人試玩用」看哪一台最後改的
    return { id, name: x.name || y.name, av: x.name || !y.name ? x.av : y.av, tester: !!t.tester, testerAt: t.testerAt || 0, data: merge(x.data, y.data) };
  });
  const remote = new Set(b.kids.map(k => k.id));
  const kept = kids.filter(k => remote.has(k.id) || k.name || !fresh(k.data));
  if (kept.length) kids = kept;
  if (!kids.length) kids = [{ id: 'k0', name: '', av: 'fox', data: blank() }];
  return tidyFam({ v: 2, uid: a.uid, cur: kids.some(k => k.id === a.cur) ? a.cur : kids[0].id, gone, kids });
}
function useKid(id) {
  if (!kidOf(id)) return;
  save(); FAM.cur = id; S = curKid().data; save();
  SND.music(S.music); stopSpeech();
}
const young = () => S.age === 'young';
const prog = id => S.prog[id] || (S.prog[id] = { done: [], plays: 0, mem: {}, seen: false });
const stickerCount = () => Object.values(S.stickers).reduce((a, b) => a + b, 0);

/* ---------- 聲音：音效和背景音樂都是即時合成的 ---------- */
const SND = (() => {
  let ctx = null, out = null, mus = null, timer = null, step = 0, last = 4;
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ctx = new AC(); } catch (e) { return; }
    out = ctx.createGain(); out.gain.value = .9; out.connect(ctx.destination);
    mus = ctx.createGain(); mus.gain.value = 0; mus.connect(out);
    music(S.music);
  }
  function tone(f, d, { type = 'sine', v = .15, at = 0, to = null, dest = null } = {}) {
    if (!ctx) return; const t = ctx.currentTime + at;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(dest || out); o.start(t); o.stop(t + d + .05);
  }
  function noise(d, { v = .2, at = 0, f = 800, q = 1, type = 'lowpass' } = {}) {
    if (!ctx) return; const t = ctx.currentTime + at;
    const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * d), ctx.sampleRate), a = b.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(); s.buffer = b;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(fl); fl.connect(g); g.connect(out); s.start(t);
  }
  const FX = {
    tap: () => tone(720, .07, { type: 'triangle', v: .08 }),
    type: () => tone(1100 + Math.random() * 400, .025, { v: .015 }),
    pop: () => tone(480, .14, { v: .14, to: 980 }),
    stamp: () => { noise(.16, { v: .55, f: 380 }); tone(120, .2, { v: .3, to: 55 }); },
    ok: () => [523, 659, 784].forEach((f, i) => tone(f, .22, { type: 'triangle', v: .1, at: i * .07 })),
    wrong: () => tone(320, .28, { type: 'square', v: .035, to: 190 }),
    sparkle: () => [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, .32, { v: .05, at: i * .06 })),
    fanfare: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i === 5 ? .7 : .17, { type: 'triangle', v: .11, at: i * .11 })),
    whoosh: () => noise(.45, { v: .14, f: 1200, type: 'bandpass', q: .7 }),
    tick: () => tone(1700, .02, { type: 'square', v: .018 }),
    flip: () => noise(.12, { v: .12, f: 3000, type: 'highpass' }),
    gulp: () => { tone(190, .2, { v: .22, to: 85 }); tone(150, .22, { v: .18, to: 70, at: .24 }); },
    open: () => tone(300, .16, { type: 'triangle', v: .08, to: 620 }),
    light: () => { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .9, { v: .06, at: i * .09 })); noise(1.2, { v: .05, f: 4000, type: 'highpass' }); }
  };
  function fx(n) { if (!S.sfx || !ctx) return; try { FX[n] && FX[n](); } catch (e) {} }
  // 背景音樂：C 大調五聲音階，慢慢散步
  const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784];
  const BASS = [131, 110, 87, 98];
  function beat() {
    const bar = Math.floor(step / 8) % 4, s = step % 8;
    if (s === 0) tone(BASS[bar], 1.8, { v: .08, dest: mus });
    if (s === 4) tone(BASS[bar] * 1.5, 1.2, { v: .04, dest: mus });
    if (Math.random() < (s % 2 ? .3 : .65)) {
      last = Math.max(0, Math.min(SCALE.length - 1, last + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
      tone(SCALE[last], .55, { type: 'triangle', v: .06, dest: mus });
    }
    step++;
  }
  function music(on) {
    if (!ctx) return;
    clearInterval(timer); timer = null;
    mus.gain.cancelScheduledValues(ctx.currentTime);
    mus.gain.setTargetAtTime(on ? .55 : 0, ctx.currentTime, .4);
    if (on) timer = setInterval(beat, 320);
  }
  return { init, fx, music };
})();
const fx = n => SND.fx(n);
document.addEventListener('pointerdown', () => SND.init(), { capture: true });
document.addEventListener('keydown', () => SND.init(), { capture: true });
// 手機切到別的 App 再回來：iOS 的朗讀常常卡在「說話中」，之後的句子都排不進去；回來時把它清掉，聲音也重新接上
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  stopSpeech();
  SND.init();
});

/* ---------- 朗讀：有錄好的語音就播錄音（js/voice-<島>.js 的 VOICE_CLIPS），沒有才用瀏覽器語音 ---------- */
const hasTTS = 'speechSynthesis' in window;
const CLIPS = window.VOICE_CLIPS || {};
const canSpeak = hasTTS || Object.keys(CLIPS).length > 0;
const VOICE = { kuai: [1.6, 1.12], man: [.7, .74], goose: [1.15, .95], aka: [.95, 1.05], baker: [.8, .95], kid: [1.3, 1], narr: [1, .92] };
let seqId = 0;   // 連續朗讀（題目＋每個選項）的編號；任何新的朗讀或停止都會讓舊的那串停下來
// 同一個 audio 元素重複用：手機要第一次點擊時先「解鎖」它，之後才能自動播放
const clip = new Audio(); clip.preload = 'auto';
let clipEnd = null;
const clipKey = t => t.replace(/[\s「」『』（）()]/g, '');
window.__voiceMiss = new Set();   // 沒有錄音、改用瀏覽器朗讀的句子（除錯用）
document.addEventListener('pointerdown', function unlock() {
  document.removeEventListener('pointerdown', unlock, true);
  if (!Object.keys(CLIPS).length) return;
  const n = 800, buf = new ArrayBuffer(44 + n * 2), d = new DataView(buf);
  [[0, 'RIFF'], [8, 'WAVEfmt '], [36, 'data']].forEach(([o, s]) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))));
  [[4, 36 + n * 2, 4], [16, 16, 4], [20, 1, 2], [22, 1, 2], [24, 8000, 4], [28, 16000, 4], [32, 2, 2], [34, 16, 2], [40, n * 2, 4]]
    .forEach(([o, v, b]) => (b === 4 ? d.setUint32(o, v, true) : d.setUint16(o, v, true)));
  if (clip.src) return;
  clip.src = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  clip.play().catch(() => {});
}, true);
function stopClip() { const f = clipEnd; clipEnd = null; clip.onended = clip.onerror = null; try { clip.pause(); } catch (e) {} return f; }
// 小遊戲主持人的回應（例如「勇敢花開了一朵」）要讓它說完：說的時候自動冒出的下一句，會排在後面、停一下再念
let holdLine = null, queued = null;
// 剛剛才念過的問題（上一句台詞，或哲學家卡片背面的「你同意他嗎？」）：下一題如果是同一個問題，題目只顯示、不再念一次
let justAsked = '';
function releaseHold() {
  if (!holdLine) return;
  clearTimeout(holdLine.safety); holdLine = null;
  const q = queued; queued = null;
  if (q) { const id = seqId; setTimeout(() => { if (id === seqId && !holdLine) { if (q.seq) speakSeq(q.seq); else { stopSpeech(); utter(q.text, q.who); } } }, 350); }
}
function stopSpeech() { holdLine = null; queued = null; seqId++; document.querySelectorAll('.reading').forEach(e => e.classList.remove('reading')); stopClip(); if (hasTTS) try { speechSynthesis.cancel(); } catch (e) {} }
// 先找「講者|句子」：同一句話不同角色說（例如阿卡和海獺奶奶都說「好眼力。」）時，各播各的錄音
function utter(text, who, onend) {
  const src = CLIPS[(who || 'narr') + '|' + clipKey(text)] || CLIPS[clipKey(text)];
  if (src) {
    stopClip();
    let fell = false;
    const fall = () => { if (fell) return; fell = true; clipEnd = null; ttsUtter(text, who, onend); };
    clipEnd = onend || null;
    clip.onended = () => { const f = clipEnd; clipEnd = null; f && f(); };
    clip.onerror = fall;
    clip.src = src;
    const p = clip.play();
    if (p && p.catch) p.catch(e => { if (e && e.name !== 'AbortError') fall(); });
    return;
  }
  window.__voiceMiss.add(text);
  ttsUtter(text, who, onend);
}
function ttsUtter(text, who, onend) {
  if (!hasTTS) { onend && onend(); return; }
  const vs = speechSynthesis.getVoices();
  const v = vs.find(x => x.lang === 'zh-TW') || vs.find(x => /zh[-_](TW|Hant)/i.test(x.lang)) || vs.find(x => /^zh/i.test(x.lang));
  const u = new SpeechSynthesisUtterance(text.replace(/……/g, '，').replace(/[「」『』（）]/g, ''));
  const [p, r] = VOICE[who] || VOICE.narr;
  u.lang = 'zh-TW'; u.pitch = p; u.rate = r; if (v) u.voice = v;
  if (onend) { u.onend = onend; u.onerror = onend; }
  try { speechSynthesis.speak(u); } catch (e) { onend && onend(); }
}
// force：孩子自己按了「念出來」，就算朗讀關著也要念
function speak(text, who = 'narr', force = false, hold = false) {
  if (!canSpeak || !text || !(S.voice || force)) return;
  if (!force && !hold && holdLine) { queued = { text, who }; return; }
  stopSpeech();
  if (!hold) { utter(text, who); return; }
  const h = holdLine = { safety: setTimeout(() => { if (holdLine === h) releaseHold(); }, 1500 + [...text].length * 320) };
  utter(text, who, () => { if (holdLine === h) releaseHold(); });
}
// 依序念一串：[{ text, who, el }]，念到哪一個，那個元素就亮起來
function speakSeq(items) {
  if (!canSpeak || !S.voice) return;
  if (holdLine) { queued = { seq: items }; return; }
  stopSpeech(); const id = seqId;
  const next = i => {
    document.querySelectorAll('.reading').forEach(e => e.classList.remove('reading'));
    if (id !== seqId || i >= items.length) return;
    const it = items[i];
    if (it.el && document.body.contains(it.el)) it.el.classList.add('reading');
    utter(it.text, it.who || 'narr', () => setTimeout(() => next(i + 1), 220));
  };
  next(0);
}
// 念出來按鈕（所有年齡都一樣）：選項旁邊一顆大喇叭，按了只念、不會選。
// sayBtn(字) 產生獨立的喇叭按鈕（放在選項旁邊）；sayBtn(字, true) 產生放在大按鈕角落裡的版本。
// 喇叭在 document 的捕捉階段就被接走，所以不會觸發小遊戲自己的點擊。
function sayBtn(text, inside = false, who = 'narr') {
  if (!canSpeak || !text) return '';
  const a = `class="say-btn${inside ? ' in' : ''}" data-say-text="${esc(text)}" data-say-who="${who}" aria-label="念出來：${esc(text)}"`;
  return inside ? `<span ${a} role="button" tabindex="0">${SAY_ICON}</span>` : `<button type="button" ${a}>${SAY_ICON}</button>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-say-text]'); if (!b) return;
  e.preventDefault(); e.stopPropagation(); fx('tap');
  speak(b.dataset.sayText, b.dataset.sayWho || 'narr', true);
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}, true);
// 舊的「按兩下」做法已經改成喇叭按鈕；留著這兩個名字，讓已經寫好的小遊戲不會壞
const listenFirst = () => false;
function armTap() { stopSpeech(); return true; }
if (hasTTS) speechSynthesis.onvoiceschanged = () => {};

/* ---------- 共用小元件 ---------- */
// 問號村新造型（art-village.js 的 A.kid2 這些）：前三座島、首頁、大地圖、開場故事用新圖；後面的島（玩關卡、島上地圖）照舊
// only = true：只屬於後面的島的角色（鵝阿姨），只有在前三座島裡才用新圖，首頁照舊
const NEWLOOK = ['why', 'zhenjia', 'mirror'];
const curIsle = () => G ? G.id : (location.hash.match(/^#(?:isle|play)\/(\w+)/) || [])[1];
const newLook = only => { if (!A.kid2) return false; const id = curIsle(); return id ? NEWLOOK.includes(id) : !only; };
const lookArt = (name, only) => o => (newLook(only) ? A[name + '2'] : A[name])(o);
const CAST = {
  kid: { n: '小問', w: 150, ar: 180 / 160, art: lookArt('kid') },
  kuai: { n: '快快', w: 96, ar: 1, art: () => lookArt('squirrel')() },
  man: { n: '慢慢', w: 126, ar: 100 / 140, art: lookArt('turtle') },
  goose: { n: '鵝阿姨', w: 124, ar: 1, art: lookArt('goose', true) },
  aka: { n: '阿卡', w: 124, ar: 1, art: lookArt('pelican') },
  baker: { n: '大餅舅舅', w: 140, ar: 190 / 140, art: lookArt('baker') }
};
// 新島可以在自己的檔案裡用 window.CAST_EXT / VOICE_EXT 加角色和朗讀聲音（要在 app.js 之前載入）
Object.assign(CAST, window.CAST_EXT || {});
Object.assign(VOICE, window.VOICE_EXT || {});
const portrait = who => `<span class="pt pt-${who}">${CAST[who].art({})}</span>`;
const SAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ICON = {
  music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17 V5 L19 3 V15" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="6.5" cy="17.5" rx="3" ry="2.4" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="16.5" cy="15.5" rx="3" ry="2.4" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17 Q7 15 7 10 a5 5 0 0 1 10 0 Q17 15 19 17 Z" fill="#E9C15F" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="12" cy="19.5" r="1.8" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M2.5 8 Q3 5 5 3.5 M21.5 8 Q21 5 19 3.5" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  voice: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9 H8 L13 5 V19 L8 15 H4 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M16 9 Q18 12 16 15 M18.5 6.5 Q22 12 18.5 17.5" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6 L9 4 L15 6 L21 4 V18 L15 20 L9 18 L3 20 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M9 4 V18 M15 6 V20" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M11 12 L13 10 M11 10 L13 12" fill="none" stroke="#B8533D" stroke-width="1.8" stroke-linecap="round"/></svg>',
  again: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12 a7 7 0 1 0 2.2 -5.1" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"/><path d="M4 3.5 V8 H8.5" fill="none" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"/></svg>',
  cast: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="3.2" fill="#D9826A" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M2.5 19 a5.5 5.5 0 0 1 11 0 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="16.5" cy="8" r="2.8" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M13.5 13.5 a5 5 0 0 1 8 4.5 H15" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm8.6 5-1.9-.4a7 7 0 0 1-.7 1.6l1.1 1.6-1.9 1.9-1.6-1.1a7 7 0 0 1-1.6.7l-.4 1.9h-2.8l-.4-1.9a7 7 0 0 1-1.6-.7l-1.6 1.1-1.9-1.9 1.1-1.6a7 7 0 0 1-.7-1.6l-1.9-.4v-2.8l1.9-.4a7 7 0 0 1 .7-1.6L4.8 6.5l1.9-1.9 1.6 1.1a7 7 0 0 1 1.6-.7l.4-1.9h2.8l.4 1.9a7 7 0 0 1 1.6.7l1.6-1.1 1.9 1.9-1.1 1.6a7 7 0 0 1 .7 1.6l1.9.4Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.5" fill="#2F2E38"/><rect x="14" y="5" width="4" height="14" rx="1.5" fill="#2F2E38"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 L8 12 L15 19" fill="none" stroke="#2F2E38" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mail: '<svg viewBox="0 0 28 20" aria-hidden="true"><rect x="1" y="1" width="26" height="18" rx="2" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.5"/><path d="M1 2 L14 12 L27 2" fill="none" stroke="#2F2E38" stroke-width="1.5"/></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4 H11 Q12 4 12 6 V20 Q12 18 10 18 H4 Z M20 4 H13 Q12 4 12 6 V20 Q12 18 14 18 H20 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5 L19 12 L8 19 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" fill="#E3DACA" stroke="#2F2E38" stroke-width="1.5"/><path d="M8 10 V7 a4 4 0 0 1 8 0 V10" fill="none" stroke="#2F2E38" stroke-width="1.5"/></svg>'
};
// over：在關卡裡按，日記用蓋在上面的方式打開，關掉就回到同一句，不會把這一關中斷
const stickerChip = (over = false) => `<button type="button" class="hb wide" ${over ? 'data-act="diaryOver"' : 'data-go="diary/stickers"'} aria-label="貼紙簿，已收集 ${stickerCount()} 張"><span class="mini-stk">${A.sticker('reason')}</span><b>${stickerCount()}</b></button>`;

function toast(t) {
  const n = document.createElement('div'); n.className = 'toast'; n.textContent = t; n.setAttribute('role', 'status');
  document.body.appendChild(n); setTimeout(() => n.remove(), 2600);
}
function confetti(n = 60) {
  if (reduce) return;
  const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  const cs = ['#D9826A', '#E9C15F', '#7FAE8A', '#A9D8D3', '#B8533D', '#FBF7EE'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${Math.random() * 100}%;background:${cs[i % cs.length]};--d:${(Math.random() * 1.2 + 1.4).toFixed(2)}s;--x:${(Math.random() * 160 - 80).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;animation-delay:${(Math.random() * .4).toFixed(2)}s;width:${6 + Math.random() * 8}px;height:${8 + Math.random() * 10}px`;
    box.appendChild(p);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3400);
}
// 彈出視窗（設定、回信、關卡說明……）
// sticky：點視窗外面不會關掉（過關、卡住這種關掉就沒路走的視窗），只會輕輕晃一下提醒按按鈕
function modal(html, cls = '', o = {}) {
  closeModals();
  const m = document.createElement('div'); m.className = 'modal ' + cls;
  m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(m);
  m.addEventListener('click', e => {
    if (e.target.closest('[data-close]') || (e.target === m && !o.sticky)) { fx('tap'); m.remove(); return; }
    if (e.target === m) { const s = m.querySelector('.sheet'); s.classList.remove('nudge'); void s.offsetWidth; s.classList.add('nudge'); }
  });
  setTimeout(() => (m.querySelector('.btn.coral') || m.querySelector('button'))?.focus(), 30);
  return m;
}
function closeModals() { document.querySelectorAll('.modal').forEach(m => m.remove()); }

/* ---------- 大地圖：群島 ---------- */
const SEAS = [
  { name: '第一片海域 · 思考工具', isles: [
    { no: 'No.01', n: '為什麼島', id: 'why', s: 'a', t: 'green', lm: 'mailbox', st: 'open' },
    { no: 'No.02', n: '真假島', id: 'zhenjia', s: 'b', t: 'coral', lm: 'magnifier', st: 'open' },
    { no: 'No.03', n: '鏡子島', id: 'mirror', s: 'c', t: 'mirror-lilac', lm: 'mirror-glass', st: 'open' }, { no: 'No.04', n: '岔路島', id: 'fork', s: 'a', t: 'fork-sand', lm: 'fork-sign', st: 'open' }] },
  { name: '第二片海域 · 東方智慧', isles: [
    { no: 'No.05', n: '好人島', id: 'haoren', s: 'c', t: 'yellow', lm: 'house', st: 'open' },
    { no: 'No.06', n: '約定島', id: 'promise', s: 'b', t: 'promise-blue', lm: 'promise-post', st: 'open' },
    { no: 'No.07', n: '河流島', id: 'river', s: 'a', t: 'river-teal', lm: 'river-leaf', st: 'open' },
    { no: 'No.08', n: '木匠島', id: 'carpenter', s: 'c', t: 'carpenter-wood', lm: 'carpenter-tree', st: 'open' }] },
  { name: '第三片海域 · 生命大問題', isles: [
    { no: 'No.09', n: '美麗島', id: 'beauty', s: 'b', t: 'beauty-rose', lm: 'beauty-easel', st: 'open' },
    { no: 'No.10', n: '星空島', id: 'stars', s: 'a', t: 'stars-dusk', lm: 'stars-scope', st: 'open' },
    { no: 'No.11', n: '學校島', id: 'school', s: 'c', t: 'school-rose', lm: 'school-bell', st: 'open' }, { no: 'No.12', n: '鄰居島', id: 'neighbor', s: 'b', t: 'neighbor-apricot', lm: 'neighbor-bowls', st: 'open' }] }
];
// 預覽還沒上線的新島：網址加 ?preview=<島的 id>（js/preview.js 會先載入那座島的檔案），只在這次開啟時當作已開放
const PREVIEW = (location.search.match(/[?&]preview=(\w+)/) || [])[1];
if (PREVIEW && I[PREVIEW]) SEAS.forEach(s => s.isles.forEach(z => {
  if (z.id !== PREVIEW) return;
  const v = I[PREVIEW].isle || {};
  Object.assign(z, { st: 'open', no: I[PREVIEW].no || z.no, s: v.shape || z.s, t: v.tone || z.t || 'green', lm: v.landmark || z.lm });
}));
// 錄好語音的島才對孩子開放；其他島在正式網址顯示「建造中」。
// 本機、file://、嵌在別的頁面裡（試玩預覽）照樣全部能玩；正式網址加 ?preview=<島> 或 ?preview=all 也能試玩。本機加 ?live 可以看孩子看到的樣子。
const VOICED = ['why', 'zhenjia', 'mirror'];
const DEV = !/[?&]live\b/.test(location.search) && (location.protocol === 'file:' || /^(localhost|127\.|\[::1\])/.test(location.hostname) || CLOUD.framed);
if (!DEV && PREVIEW !== 'all') SEAS.forEach(s => s.isles.forEach(z => { if (z.st === 'open' && !VOICED.includes(z.id) && z.id !== PREVIEW) { z.st = 'build'; z.kidLock = true; } }));
// 大人試玩用的玩家（kid.tester）：等於試玩模式＋全部關卡打開；換回一般孩子，建造中的島又鎖起來。每次換畫面（route）都會重算
const tester = () => !!curKid().tester;
function applyTester() { const t = tester(); SEAS.forEach(s => s.isles.forEach(z => { if (z.kidLock) z.st = t ? 'open' : 'build'; })); }
applyTester();
const isleOpen = id => SEAS.some(s => s.isles.some(z => z.id === id && z.st === 'open'));
const islandDone = id => S.badges.includes(I[id].badge.id);

// 開放的島（照地圖順序）；「下一站」= 玩到一半的島，不然是第一座還沒點亮的島
const openIsles = () => SEAS.flatMap(s => s.isles).filter(z => z.st === 'open' && I[z.id]);
function nextStop() {
  const open = openIsles();
  return open.find(z => !islandDone(z.id) && prog(z.id).done.length) || open.find(z => !islandDone(z.id)) || null;
}

function isleHTML(x, stop) {
  if (!x.st) return `<div class="isle locked">${A.island(x.s, 'locked')}<span class="tag">${x.n}</span></div>`;
  if (x.st === 'build' || !I[x.id]) return `<button type="button" class="isle" data-act="building" data-val="${x.n}" aria-label="${x.n}，還在建造中">${A.island(x.s, x.t, x.lm)}<span class="tag">${x.n}</span><span class="soon">建造中</span></button>`;
  const lit = islandDone(x.id), p = prog(x.id), lv = I[x.id].levels.filter(l => l.main);
  const n = lv.filter(l => p.done.includes(l.id)).length;
  return `<button type="button" class="isle open${lit ? ' lit' : ''}" data-act="sail" data-val="${x.id}" aria-label="${x.n}，主線 ${n} / ${lv.length} 關${lit ? '，燈塔已點亮' : ''}">
    ${lit ? '<span class="glow"></span>' : ''}${stop === x.id ? '<span class="flag">下一站！</span>' : ''}
    ${A.island(x.s, x.t, x.lm)}<span class="tag">${x.n}</span>
    <span class="pips">${lv.map(l => `<i class="${p.done.includes(l.id) ? 'on' : ''}"></i>`).join('')}</span>
    ${stop === x.id ? `<span class="boat">${A.boat()}</span>` : ''}</button>`;
}

function dueLetters() {
  // 孩子留下的問題，下次打開大地圖時會收到阿卡的回信
  S.questions.forEach((q, n) => {
    if (q.due && !q.letter) { const L = I[q.island] && I[q.island].myq && I[q.island].myq.letters; if (!L || !L.length) return; q.letter = L[n % L.length]; q.unread = true; q.due = false; }
  });
  save();
}

function lobby() {
  dueLetters();
  const unread = S.questions.filter(q => q.unread).length;
  const nx = nextStop(), open = openIsles(), lit = open.filter(z => islandDone(z.id));
  const stop = nx ? nx.id : (open[0] || {}).id;
  const line = unread ? '阿卡送信來了！是你上次留下的問題的回信。'
    : !nx ? `${lit.map(z => z.n).join('和')}的燈塔都亮了！下一座島還在蓋。想不想回去，試試別的選擇？`
    : prog(nx.id).done.length ? `${nx.n}還沒點亮。我們繼續吧！`
    : lit.length ? `${lit[lit.length - 1].n}的燈塔亮了！下一站：${nx.n}。點一下島，我們出發！`
    : `下一站：${nx.n}。點一下島，我們出發！`;
  app.innerHTML = `<main class="lobby">
    <header class="hud">
      <div class="brand"><div class="seal" aria-hidden="true">問</div><h1>問號群島</h1></div>
      <div class="hud-r">${stickerChip()}
        <button type="button" class="hb${unread ? ' has' : ''}" data-act="letter" aria-label="信箱${unread ? `，有 ${unread} 封新信` : ''}">${ICON.mail}${unread ? `<i class="dot">${unread}</i>` : ''}</button>
        ${kidBtn()}<button type="button" class="hb" data-act="settings" aria-label="設定">${ICON.gear}</button></div>
    </header>
    <div class="ocean" id="ocean">
      ${SEAS.map(s => `<section class="seaband"><h2 class="ribbon">${s.name}</h2><div class="isles">${s.isles.map(z => isleHTML(z, stop)).join('')}</div></section>`).join('')}
      <div class="ocean-end">更多島嶼，慢慢浮上來中……</div>
    </div>
    <div class="dock">
      <button type="button" class="crew" data-act="crewIntro" aria-label="認識小問、快快和慢慢"><span>${lookArt('kid')()}</span><span>${lookArt('squirrel')()}</span><span>${lookArt('turtle')()}</span><small>認識大家</small></button>
      <p class="bub"><b>小問</b>${line}</p>
      ${unread ? '<button type="button" class="btn coral big" data-act="letter">打開信</button>' : `<button type="button" class="btn coral big" data-act="sail" data-val="${stop}">出發！</button>`}
    </div>
  </main>`;
  // 捲到下一站附近
  fitHud();
  if (!S.introSeen) setTimeout(() => { if (document.body.dataset.screen === 'map' && !document.querySelector('.modal')) storyIntro(); }, 450);
  requestAnimationFrame(() => { const b = document.querySelector(`.isle[data-val="${stop}"]`); if (b && b.getBoundingClientRect().top > innerHeight * .6) b.scrollIntoView({ block: 'center' }); });
}

function letterModal() {
  const q = S.questions.find(x => x.unread) || S.questions.find(x => x.letter);
  if (!q) { toast('信箱是空的。在島上留下一個問題，阿卡就會送回信來。'); return; }
  q.unread = false; save();
  fx('open');
  modal(`<div class="envelope">${A.icons.envelope}</div>
    <div class="letter"><h3>阿卡的回信</h3>
    <p class="small">你在${esc(I[q.island].name)}留下的問題：</p>
    <p class="hand qq">「${esc(q.text)}」</p>
    <p>${esc(q.letter)}</p>
    <p class="small">回信不給答案，只給下一個問題。</p></div>
    <div class="row center"><button type="button" class="btn coral big" data-close>收進思考日記</button></div>`, 'letter-m');
  speak(q.letter, 'narr');
  const hud = document.querySelector('.hb.has'); if (hud) { hud.classList.remove('has'); hud.querySelector('.dot')?.remove(); }
}

/* ---------- 開場故事：故事背景＋角色介紹（第一次進群島自動播；點碼頭的角色、設定、暫停都可以再看） ---------- */
const ACORN = `<svg viewBox="0 0 100 110" aria-hidden="true">
  <path d="M50 8 L52 20" stroke="#2F2E38" stroke-width="4" stroke-linecap="round"/>
  <path d="M18 44 C16 26 32 18 50 18 C68 18 84 26 82 44 Z" fill="#8A6A47" stroke="#2F2E38" stroke-width="3" stroke-linejoin="round"/>
  <path d="M26 30 L34 40 M42 24 L48 40 M58 24 L54 40 M74 30 L66 40" stroke="#6B4F33" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M22 44 C22 74 36 100 50 102 C64 100 78 74 78 44 Z" fill="#C9AE86" stroke="#2F2E38" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="40" cy="62" r="3.6" fill="#2F2E38"/><circle cx="60" cy="62" r="3.6" fill="#2F2E38"/>
  <path d="M44 72 Q50 77 56 72" fill="none" stroke="#2F2E38" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="34" cy="71" r="4" fill="#E8A08A" opacity=".7"/><circle cx="66" cy="71" r="4" fill="#E8A08A" opacity=".7"/></svg>`;
const INTRO = () => [
  { art: `<div class="ip-isles">${A.island('a', 'green', 'none')}${A.island('b', 'green', 'none')}</div>`,
    lines: ['海上有一群小島，叫做問號群島。', '每座島上，都藏著一個大問題。'] },
  { art: A.lighthouse(),
    lines: ['大問題沒有標準答案。', '大家一起想，說出自己的理由，', '島上的燈塔就會亮起來。'] },
  { art: lookArt('kid')(), name: '小問',
    lines: ['這是小問。', '小問什麼都想問：「為什麼？」', '你看，他的帽子也捲成一個問號。'] },
  { art: lookArt('squirrel')(), name: '快快',
    lines: ['這是快快，一隻松鼠。', '快快動作很快，想得也很快。', '有時候，他太快就說出答案了。'] },
  { art: ACORN, name: '小橡',
    lines: ['這是小橡，一顆橡實。', '小橡是快快最好的朋友。', '小橡不會說話。', '快快常常問它：「對吧，小橡？」'] },
  { art: lookArt('turtle')(), name: '慢慢',
    lines: ['這是慢慢，一隻烏龜。', '慢慢做事，慢慢來。', '他最常問：「你怎麼知道？」'] },
  { art: `<div class="ip-crew">${lookArt('kid')()}${lookArt('squirrel')()}${lookArt('turtle')()}</div>`,
    lines: ['你也一起上船吧！', '和小問、快快、慢慢一起，', '去每座島想一想。', '每座島上，還會遇到新朋友喔！'] }
];
function storyIntro() {
  const pages = INTRO();
  let n = 0;
  S.introSeen = true; save();
  const m = modal('<div class="intro" id="intro"></div>', 'intro-m');
  const show = () => {
    const pg = pages[n], said = pg.lines.join('');
    $('intro').innerHTML = `<div class="ip-art${pg.name ? ' who' : ''}">${pg.art}</div>
      ${pg.name ? `<p class="ip-name">${pg.name}</p>` : ''}
      <div class="ip-text">${pg.lines.map(t => `<p>${esc(t)}</p>`).join('')}${sayBtn(said)}</div>
      <p class="ip-dots" aria-label="第 ${n + 1} 頁，共 ${pages.length} 頁">${pages.map((_, i) => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</p>
      <div class="row center">${n ? '<button type="button" class="btn ghost" data-ip="back">← 上一頁</button>' : '<button type="button" class="btn ghost" data-ip="skip">跳過</button>'}
        <button type="button" class="btn coral big" data-ip="next">${n < pages.length - 1 ? '下一頁 →' : '出發！'}</button></div>`;
    stopSpeech(); speak(said, 'narr');
    setTimeout(() => m.querySelector('[data-ip=next]')?.focus(), 30);
  };
  m.addEventListener('click', e => {
    const b = e.target.closest('[data-ip]'); if (!b) { if (e.target === m) stopSpeech(); return; }
    fx('tap');
    const k = b.dataset.ip;
    if (k === 'back') { n = Math.max(0, n - 1); show(); return; }
    if (k === 'next' && n < pages.length - 1) { n++; show(); return; }
    stopSpeech(); m.remove();
  });
  show();
}

/* ---------- 設定 ---------- */
// 6 歲以下、還不太識字的孩子：選小小思考家，請大人陪著玩（陪玩方法在大人專區）
const LITTLE_NOTE = '<p class="little-note">👪 6 歲以下、還不太識字：選「小小思考家」，請大人坐在旁邊一起玩。<a href="#adults/little" data-close>陪玩方法</a></p>';
let resetArmed = false;
function settings() {
  const tog = (k, label, ic, note = '') => `<label class="tg"><input type="checkbox" data-opt="${k}" ${S[k] ? 'checked' : ''}><span class="sw" aria-hidden="true"></span><span class="tg-ic">${ic}</span><span>${label}${note ? `<small>${note}</small>` : ''}</span></label>`;
  const m = modal(`<h3>設定</h3>
    <div class="seg" role="group" aria-label="年齡">
      <button type="button" aria-pressed="${young()}" data-age="young">小小思考家<small>7–9 歲</small></button>
      <button type="button" aria-pressed="${!young()}" data-age="old">思考探險家<small>10–13 歲</small></button>
    </div>
    ${LITTLE_NOTE}
    ${tog('music', '背景音樂', ICON.music)}${tog('sfx', '音效', ICON.bell)}${tog('voice', '朗讀台詞', ICON.voice)}
    <div class="row"><button type="button" class="btn ghost" id="seeintro">看開場故事</button><a class="btn ghost" href="#adults" data-close>大人專區</a>
    <button type="button" class="btn ghost" id="reset">${resetArmed ? '再按一次，確定清除' : `清除${esc(kidName(curKid()))}的進度`}</button></div>
    <div class="acct-row">${acctLine()}</div>
    <div class="row center"><button type="button" class="btn coral big" data-close>好了</button></div>`, 'set-m');
  m.querySelector('#seeintro').addEventListener('click', () => { fx('tap'); storyIntro(); });
  m.addEventListener('change', e => {
    const k = e.target.dataset.opt; if (!k) return;
    S[k] = e.target.checked; save(); fx('tap');
    if (k === 'music') SND.music(S.music);
    if (k === 'voice' && !S.voice) stopSpeech();
  });
  m.addEventListener('click', e => {
    const a = e.target.closest('[data-age]');
    if (a) { S.age = a.dataset.age; save(); fx('tap'); m.querySelectorAll('[data-age]').forEach(b => b.setAttribute('aria-pressed', b === a)); return; }
    // 彈窗掛在 body 上，不在 #app 裡，全域的 data-act 接不到，這裡自己接
    if (e.target.closest('[data-act="account"]')) { fx('tap'); accountModal(); return; }
    if (e.target.closest('#reset')) {
      if (!resetArmed) { resetArmed = true; e.target.closest('#reset').textContent = '再按一次，確定清除'; return; }
      resetArmed = false; const keep = { age: S.age, music: S.music, sfx: S.sfx, voice: S.voice };
      S = Object.assign(blank(), keep); save(); m.remove(); toast('進度清除了。'); route();
    }
  });
  m.addEventListener('click', e => { if (e.target.closest('[data-close]')) setTimeout(route, 0); });
}

/* ---------- 帳號：大人用 Google 登入，進度存到雲端 ---------- */
const CLOUD_ICON = '<svg viewBox="0 0 28 20" aria-hidden="true"><path d="M8 18 H21 a5 5 0 0 0 0-10 a7 7 0 0 0-13.4-1 A5.5 5.5 0 0 0 8 18 Z" fill="#FBF7EE" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const G_ICON = '<svg viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.7H9v3.3h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5z"/><path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8z"/><path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6z"/></svg>';
function cloudBtn() {
  if (!CLOUD.configured) return '';
  const u = CLOUD.user, av = u && CLOUD.avatar();
  const st = !u ? 'out' : CLOUD.state === 'ok' ? 'ok' : CLOUD.state === 'syncing' ? 'busy' : CLOUD.state === 'error' || CLOUD.state === 'notable' ? 'bad' : 'busy';
  const label = !u ? '雲端存檔，還沒登入' : `雲端存檔，${CLOUD.name()}${st === 'ok' ? '，已同步' : st === 'bad' ? '，同步出問題' : '，同步中'}`;
  return `<button type="button" class="hb cloud ${st}" data-act="account" aria-label="${esc(label)}">${av ? `<img src="${esc(av)}" alt="" referrerpolicy="no-referrer">` : CLOUD_ICON}<i class="cdot" aria-hidden="true"></i></button>`;
}
// 標題列右邊：現在在玩的孩子的頭像，點一下換人（像兒童 app 的「誰在看？」）；小圓點是雲端同步狀態
function kidBtn() {
  const k = curKid(), u = CLOUD.configured && CLOUD.user;
  const st = !u ? 'out' : CLOUD.state === 'ok' ? 'ok' : CLOUD.state === 'error' || CLOUD.state === 'notable' ? 'bad' : 'busy';
  return `<button type="button" class="hb cloud kid ${st}" data-act="kids" aria-label="現在是${esc(kidName(k))}${k.tester ? '（大人試玩用）' : ''}在玩，點一下換人">${avatar(k.av)}${k.tester ? '<i class="ttag" aria-hidden="true">試玩</i>' : ''}<span class="kn">${esc(kidName(k))}</span><i class="cdot" aria-hidden="true"></i></button>`;
}
function acctLine() {
  if (!CLOUD.configured) return '<p class="small">進度只存在這個瀏覽器。</p>';
  if (!CLOUD.user) return `<p class="small">進度目前只存在這個瀏覽器。請大人用 Google 登入，換裝置也能接著玩。</p><button type="button" class="btn ghost" data-act="account">${G_ICON} 大人登入</button>`;
  return `<p class="small">已登入：${esc(CLOUD.name())}。進度會自動存到雲端。</p><button type="button" class="btn ghost" data-act="account">帳號</button>`;
}
function syncText() {
  if (CLOUD.state === 'syncing' || CLOUD.state === 'loading') return '同步中……';
  if (CLOUD.state === 'error' || CLOUD.state === 'notable') return CLOUD.error;
  if (CLOUD.lastSync) { const d = CLOUD.lastSync; return `已同步 · ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; }
  return '已登入';
}
function accountModal() {
  closeModals();
  if (!CLOUD.configured) { toast('這個版本沒有雲端存檔，進度存在這個瀏覽器。'); return; }
  const u = CLOUD.user;
  const body = u ? `<div class="who">${CLOUD.avatar() ? `<img src="${esc(CLOUD.avatar())}" alt="" referrerpolicy="no-referrer">` : CLOUD_ICON}<div><b>${esc(CLOUD.name())}</b><span class="small" id="syncst">${esc(syncText())}</span></div></div>
      <p>家裡每個孩子的貼紙、過關進度、思考日記都會存到這個帳號。換手機、平板，用同一個 Google 帳號登入就能接著玩；孩子之間點右上角的頭像就能切換，不用換帳號。</p>
      <div class="row center"><a class="btn ghost" href="#adults" data-close>看遊玩紀錄</a><button type="button" class="btn ghost" id="signout">登出</button></div>`
    : CLOUD.framed ? `<p>這裡是試玩預覽，不能登入。請用正式網址開啟遊戲，就可以用 Google 登入、把進度存到雲端。</p>${CLOUD_SITE ? `<p class="small">${esc(CLOUD_SITE)}</p>` : ''}`
    : `<p>請大人用 Google 帳號登入。一個帳號就夠全家用：每個孩子的貼紙、過關進度和思考日記都會分開存到雲端，換裝置也能接著玩，大人專區也看得到每一次的遊玩紀錄。</p>
      <p class="small">只會存遊戲裡的進度和孩子寫下的想法，不會公開，只有登入的這個帳號看得到。</p>
      ${CLOUD.state === 'error' ? `<p class="small warn">${esc(CLOUD.error)}</p>` : ''}
      <div class="row center"><button type="button" class="btn coral big gbtn" id="signin">${G_ICON} 用 Google 登入</button></div>`;
  const m = modal(`<h3>雲端存檔</h3>${body}<div class="row center"><button type="button" class="btn ghost" data-close>${u ? '好了' : '先不要'}</button></div>`, 'acct-m');
  m.addEventListener('click', async e => {
    if (e.target.closest('#signin')) { fx('tap'); e.target.closest('#signin').disabled = true; CLOUD.signIn(); }
    if (e.target.closest('#signout')) { fx('tap'); await CLOUD.signOut(); m.remove(); toast('登出了。進度還留在這個瀏覽器。'); refreshChrome(); }
  });
}
const CLOUD_SITE = (window.WENHAO_CLOUD || {}).site || '';

// 登入後：把這台裝置的進度和雲端合在一起，再存回雲端
async function syncAfterSignin() {
  const u = CLOUD.user; if (!u) return;
  try {
    CLOUD.state = 'syncing'; refreshChrome();
    const remote = await CLOUD.pull();
    const rf = asFam(remote && remote.data);
    const keep = { music: S.music, sfx: S.sfx, voice: S.voice };
    // 換了另一個帳號：不帶上一個帳號的孩子和進度
    if (FAM.uid && FAM.uid !== u.id) FAM = tidyFam(rf ? JSON.parse(JSON.stringify(rf)) : { cur: 'k0', kids: [{ id: 'k0', name: '', av: 'fox', data: Object.assign(blank(), keep) }] });
    else FAM = mergeFam(FAM, rf);
    FAM.uid = u.id; S = curKid().data;
    persist();
    await CLOUD.push(famOut());
    await CLOUD.flush();
    toast(remote ? `歡迎回來！進度已經跟雲端同步。` : '登入了！以後的進度都會存到雲端。');
  } catch (e) { /* 狀態已經顯示在雲朵按鈕上 */ }
  refreshChrome(true);
}
// 雲端狀態改變時，更新畫面上的雲朵按鈕；不在關卡裡時，順便重畫畫面（讓合併後的進度出現）
// 標題列擠不下時一步一步縮：先縮小字和按鈕，再拿掉貼紙按鈕上的小圖，最後只留 logo。
// 用量的，不靠螢幕寬度猜：手機開了「放大文字」、字型還沒載入完，都量得到。
function fitHud() {
  const h = document.querySelector('.lobby .hud'); if (!h) return;
  const t = h.querySelector('.brand h1'); if (!t) return;
  h.classList.remove('t1', 't2', 't3');
  const over = () => t.scrollWidth > t.clientWidth + 1 || t.clientWidth < 4;
  for (const c of ['t1', 't2', 't3']) { if (!over()) break; h.classList.add(c); }
}
addEventListener('resize', () => fitHud());
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitHud());
function refreshChrome(rerender) {
  const scr = document.body.dataset.screen;
  if (rerender && scr !== 'play' && !document.querySelector('.modal')) { route(); return; }
  document.querySelectorAll('.hb.cloud').forEach(b => { b.outerHTML = b.classList.contains('kid') ? kidBtn() : cloudBtn(); });
  fitHud();
  const st = $('syncst'); if (st) st.textContent = syncText();
  const ar = document.querySelector('.acct-row'); if (ar) ar.innerHTML = acctLine();
  if (scr === 'adults') { const c = $('cloudrec'); if (c && !c.dataset.loaded) loadPlays(); }
}
CLOUD.onChange(ev => {
  if (ev === 'signin') syncAfterSignin();
  else refreshChrome(ev === 'signout');
});
window.addEventListener('pagehide', () => { if (pushTimer && CLOUD.user) { clearTimeout(pushTimer); CLOUD.push(famOut()).catch(() => {}); } });

/* ---------- 誰要玩？選孩子、新增、編輯 ---------- */
let kidsManage = false;
function kidsModal(atStart) {
  const ageTxt = k => k.data.age === 'old' ? '10–13 歲' : '7–9 歲';
  const m = modal(`<h3>${kidsManage ? '要改哪一位？' : '誰要玩？'}</h3>
    <div class="kids">${FAM.kids.map(k => `<button type="button" class="kid-t${k.id === FAM.cur && !kidsManage ? ' on' : ''}" data-kid="${k.id}">
      <span class="ava">${avatar(k.av)}${k.tester ? '<i class="ttag">試玩</i>' : ''}${kidsManage ? '<i class="pen" aria-hidden="true">✎</i>' : ''}</span><b>${esc(kidName(k))}</b><small>${k.tester ? '大人試玩用' : ageTxt(k)}</small></button>`).join('')}
      ${kidsManage ? '' : `<button type="button" class="kid-t add" data-kid="+"><span class="ava">＋</span><b>新增孩子</b><small>兄弟姊妹各玩各的</small></button>`}</div>
    <div class="row center"><button type="button" class="btn ghost" id="kmanage">${kidsManage ? '改好了' : '大人：編輯孩子'}</button>${atStart ? '' : '<button type="button" class="btn ghost" data-close>不換</button>'}</div>`, 'kids-m');
  m.addEventListener('click', e => {
    if (e.target.closest('#kmanage')) { fx('tap'); kidsManage = !kidsManage; kidsModal(atStart); return; }
    const t = e.target.closest('[data-kid]'); if (!t) return;
    fx('tap');
    const id = t.dataset.kid;
    if (id === '+') { kidForm(null); return; }
    if (kidsManage) { kidForm(id); return; }
    const was = FAM.cur;
    useKid(id); m.remove();
    if (id !== was) { route(); toast(tester() ? `${kidName(curKid())}是大人試玩用的玩家：所有島和關卡都打開了。` : `嗨，${kidName(curKid())}！換你玩囉。`); }
  });
}
function kidForm(id) {
  const k = id ? kidOf(id) : null;
  const used = FAM.kids.map(x => x.av);
  let av = k ? k.av : (AV_IDS.find(a => !used.includes(a)) || AV_IDS[0]);
  let age = k ? k.data.age : 'young', delArmed = false;
  const m = modal(`<h3>${k ? '編輯' : '新增孩子'}</h3>
    <p class="small">選一個動物頭像</p>
    <div class="avs" role="group" aria-label="頭像">${AV_IDS.map(a => `<button type="button" class="av" data-av="${a}" aria-label="${AVS[a][0]}" aria-pressed="${a === av}">${avatar(a)}</button>`).join('')}</div>
    <label class="fld"><span class="small">名字（可以不填，就用動物的名字）</span><input id="kname" maxlength="8" autocomplete="off" placeholder="${AVS[av][0]}" value="${esc(k ? k.name : '')}"></label>
    <div class="seg" role="group" aria-label="年齡">
      <button type="button" aria-pressed="${age === 'young'}" data-kage="young">小小思考家<small>7–9 歲</small></button>
      <button type="button" aria-pressed="${age === 'old'}" data-kage="old">思考探險家<small>10–13 歲</small></button>
    </div>
    ${LITTLE_NOTE}
    <label class="tchk"><input type="checkbox" id="ktester"${k && k.tester ? ' checked' : ''}><span><b>大人試玩用</b><small>所有島和關卡都打開；遊玩紀錄跟孩子的分開放。</small></span></label>
    <div class="row center">${k && FAM.kids.length > 1 ? '<button type="button" class="btn ghost" id="kdel">刪除這位孩子</button>' : ''}
      <button type="button" class="btn ghost" id="kback">取消</button><button type="button" class="btn coral big" id="kok">${k ? '好了' : '加好了'}</button></div>`, 'kidf-m');
  m.addEventListener('click', e => {
    const a = e.target.closest('[data-av]');
    if (a) { fx('tap'); av = a.dataset.av; m.querySelectorAll('[data-av]').forEach(b => b.setAttribute('aria-pressed', b === a)); $('kname').placeholder = AVS[av][0]; return; }
    const g = e.target.closest('[data-kage]');
    if (g) { fx('tap'); age = g.dataset.kage; m.querySelectorAll('[data-kage]').forEach(b => b.setAttribute('aria-pressed', b === g)); return; }
    if (e.target.closest('#kback')) { fx('tap'); kidsModal(); return; }
    if (e.target.closest('#kdel')) {
      fx('tap');
      if (!delArmed) { delArmed = true; e.target.closest('#kdel').textContent = `再按一次：${kidName(k)}的貼紙和進度都會刪掉`; return; }
      save();
      FAM.gone.push(k.id); FAM.kids = FAM.kids.filter(x => x.id !== k.id);
      if (FAM.cur === k.id) FAM.cur = FAM.kids[0].id;
      S = curKid().data; save(); kidsManage = false; route(); toast('刪掉了。');
      return;
    }
    if (e.target.closest('#kok')) {
      fx('tap');
      const name = $('kname').value.trim().slice(0, 8), tst = $('ktester').checked;
      if (k) {
        const flip = !!k.tester !== tst; if (flip) { k.tester = tst; k.testerAt = Date.now(); }
        k.name = name; k.av = av; k.data.age = age; if (k.id === FAM.cur) S.age = age; save(); kidsManage = false;
        if (flip && k.id === FAM.cur) route();   // 現在玩的人改了：地圖重畫（島開或鎖）
        kidsModal(); return;
      }
      const nk = { id: 'k' + Math.random().toString(36).slice(2, 8), name, av, tester: tst, testerAt: tst ? Date.now() : 0, data: Object.assign(blank(), { age, music: S.music, sfx: S.sfx, voice: S.voice, unlockAll: S.unlockAll }) };
      FAM.kids.push(nk); useKid(nk.id); m.remove(); route(); toast(`歡迎${kidName(nk)}上船！`);
    }
  });
  m.querySelector('#kname').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); m.querySelector('#kok').click(); } });
}

/* ---------- 島內地圖：關卡路線 ---------- */
const curve = (a, b) => { const my = (a[1] + b[1]) / 2; return `C${a[0]} ${my} ${b[0]} ${my} ${b[0]} ${b[1]}`; };
const DOCK = [200, 488];
function visibleLevels(x) { return x.levels; }
function unlocked(x, l) { return S.unlockAll || tester() || !(l.needs || []).some(n => !prog(x.id).done.includes(n)); }
function nextMain(x) { return x.levels.find(l => l.main && !prog(x.id).done.includes(l.id) && unlocked(x, l)); }

function isleMap(id) {
  const x = I[id], p = prog(id);
  const main = x.levels.filter(l => l.main);
  const path = 'M' + DOCK.join(' ') + ' ' + main.map((l, n) => curve(n ? main[n - 1].pos : DOCK, l.pos)).join(' ');
  const branches = x.levels.filter(l => l.bonus).map(l => { const from = x.levels.find(z => z.id === (l.needs || [])[0]); return `M${from.pos.join(' ')} ${curve(from.pos, l.pos)}`; });
  const nx = nextMain(x);
  const at = nx ? nx.pos : p.done.length ? main[main.length - 1].pos : DOCK;
  const nodes = visibleLevels(x).map(l => {
    const done = p.done.includes(l.id), open = unlocked(x, l), ageLock = l.old && young();
    const st = done ? 'done' : !open ? 'locked' : ageLock ? 'aged' : nx && nx.id === l.id ? 'next' : 'open';
    const label = `${l.main ? '第' + l.no + '關' : '小遊戲'}：${l.name}${done ? '，完成了' : st === 'locked' ? '，還沒打開' : ''}`;
    return `<button type="button" class="node ${l.main ? 'main' : 'bonus'} ${st}" style="left:${l.pos[0] / 4}%;top:${l.pos[1] / 5.2}%" data-act="node" data-val="${l.id}" aria-label="${label}">
      <span class="disc">${done ? '✓' : st === 'locked' ? ICON.lock : l.main ? l.no : '★'}</span><span class="nm">${l.name}</span></button>`;
  }).join('');
  const lit = islandDone(id);
  app.innerHTML = `<main class="isle-screen${lit ? ' lit' : ''}">
    <header class="hud">
      <a class="hb" href="#map" aria-label="回群島地圖">${ICON.back}</a>
      <div class="title"><small>${x.no} · ${x.sea}</small><b>${x.name}</b></div>
      <div class="hud-r">${stickerChip()}<button type="button" class="hb" data-act="settings" aria-label="設定">${ICON.gear}</button></div>
    </header>
    <div class="isle-body">
      <aside class="bigq" data-act="intro" role="button" tabindex="0"><small>這座島的大問題</small><b>${esc(x.bigQuestion)}</b><span class="small">${lit ? '燈塔亮了！可以再玩一次，試試別的選擇。' : '走完四關，點亮燈塔。'}</span></aside>
      <div class="imap">${A.islandMap(path, branches, x.isle.map)}${nodes}
        <span class="me" style="left:${at[0] / 4}%;top:${at[1] / 5.2}%" aria-hidden="true">${lookArt('kid')()}</span></div>
    </div>
  </main>`;
  if (!p.seen) { p.seen = true; save(); setTimeout(() => missionCard(x), 350); }
}

function missionCard(x) {
  fx('flip');
  const m = modal(`<div class="mcard" id="mc"><div class="in">
      <div class="side front"><span class="seal">問</span><b>任務卡</b><small>點一下翻開</small></div>
      <div class="side back"><small>${x.name}的大問題</small><b>${esc(x.bigQuestion)}</b></div></div></div>
    <div class="talkline" id="mcl" hidden><span class="pt-wrap">${portrait('kuai')}</span><p>${esc(x.land.kuai)}</p></div>
    <div class="row center"><button type="button" class="btn coral big" id="mcb">翻開</button></div>`, 'mission-m');
  const flip = () => {
    const c = m.querySelector('#mc'); if (c.classList.contains('on')) { m.remove(); return; }
    c.classList.add('on'); fx('sparkle'); speak(x.bigQuestion, 'narr', false, true);   // 大問題唸完，快快才接著講
    setTimeout(() => { m.querySelector('#mcl').hidden = false; speak(x.land.kuai, 'kuai'); }, 900);
    m.querySelector('#mcb').textContent = '出發！';
  };
  m.querySelector('#mc').addEventListener('click', flip);
  m.querySelector('#mcb').addEventListener('click', flip);
}

function nodeSheet(id, lid) {
  const x = I[id], l = x.levels.find(z => z.id === lid), p = prog(id);
  const done = p.done.includes(l.id), open = unlocked(x, l);
  if (!open) {
    const need = (l.needs || []).map(n => x.levels.find(z => z.id === n).name).join('、');
    fx('wrong'); toast(`先玩「${need}」，這一關才會打開。`); return;
  }
  fx('pop');
  // 不太識字的孩子也聽得懂：打開就由旁白念關卡名字和簡介，喇叭可以再聽一次
  const hard = l.old && young();
  const said = `${l.main ? `第 ${l.no} 關` : '小遊戲'}，${l.name}。${l.desc}${hard ? '這關比較難，可以找大人一起玩。' : ''}`;
  const m = modal(`<span class="kicker">${l.main ? `第 ${l.no} 關` : '小遊戲'}${done ? ' · 玩過了' : ''}</span>
    <div class="node-head"><h3>${esc(l.name)}</h3>${sayBtn(said)}</div><p>${esc(l.desc)}</p>
    ${hard ? '<p class="hard-hint">⭐ 這關比較難，本來是給 10–13 歲的挑戰。可以找大人一起玩！</p>' : ''}
    <div class="row"><span class="pill">大約 ${l.mins} 分鐘</span><span class="pill">${l.main ? '主線' : '不玩也能點亮燈塔'}</span></div>
    <div class="stk-row" aria-label="這一關可以拿到的貼紙">${l.stickers.map(s => `<span class="${S.stickers[s] ? '' : 'dim'}">${A.sticker(s)}</span>`).join('')}</div>
    <div class="row center"><button type="button" class="btn ghost" data-close>再看看</button><a class="btn coral big" href="#play/${id}/${l.id}">${ICON.play}${done ? '再玩一次' : '開始'}</a></div>`, 'node-m');
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) stopSpeech(); });
  speak(said, 'narr');
}

/* ---------- 關卡引擎 ---------- */
const ABORT = Symbol('abort');
let G = null;   // 正在進行的一關
function pend(R, setup) {
  return new Promise((res, rej) => {
    if (R.dead) return rej(ABORT);
    R.rej = rej;
    // 只收第一次：孩子連點兩下時，第二下不能把下一句台詞的點擊清掉
    let settled = false;
    R.busyAt = Date.now();
    setup(v => { if (settled) return; settled = true; R.busyAt = Date.now(); R.rej = null; R.tap = null; R.cleanup = null; res(v); });
  });
}
function abortRun() {
  if (!G) return;
  const R = G; G = null; R.dead = true; R.tap = null;
  try { R.cleanup && R.cleanup(); } catch (e) {}
  R.rej && R.rej(ABORT);
  stopSpeech();
}

/* 問題紀錄：卡住或出錯時記在這台裝置上（最近 30 筆），大人專區看得到，方便回報 */
const ELOG = 'wenhao-errors';
function errLog() { try { return JSON.parse(localStorage.getItem(ELOG) || '[]'); } catch (e) { return []; } }
function logErr(msg, where = '') {
  const R = G;
  const e = { t: new Date().toLocaleString('zh-TW', { hour12: false }), at: R ? `${R.id}/${R.l.id}` : location.hash, step: R ? R.step || '' : '', m: String(msg).slice(0, 160), w: String(where).slice(0, 160), v: (document.querySelector('script[src*="app.js"]') || {}).src?.split('v=')[1] || '' };
  try { localStorage.setItem(ELOG, JSON.stringify([e].concat(errLog()).slice(0, 30))); } catch (x) { /* */ }
}
window.__run = () => G && { at: G.id + '/' + G.l.id, step: G.step || '', tap: !!G.tap, dead: G.dead };   // 除錯用
function stuckModal(R) {
  if (document.querySelector('.stuck-m')) return;
  stopSpeech();
  const m = modal(`<h3>好像卡住了</h3><p>對不起，這裡出了一點問題。我們從這一關的開頭再玩一次，好嗎？</p>
    <div class="row center"><a class="btn ghost" href="#isle/${R.id}" data-close>回島上地圖</a><button type="button" class="btn coral big" data-restart>從頭玩這一關</button></div>`, 'stuck-m', { sticky: true });
  m.querySelector('[data-restart]').addEventListener('click', () => { fx('tap'); closeModals(); route(); });
}
addEventListener('error', e => { logErr(e.message, `${(e.filename || '').split('/').pop()}:${e.lineno}`); if (G && !G.dead) stuckModal(G); });
addEventListener('unhandledrejection', e => { if (e.reason === ABORT) return; const r = e.reason || {}; logErr(r.message || r, (r.stack || '').split('\n')[1] || ''); if (G && !G.dead) stuckModal(G); });

function playScreen(id, lid) {
  abortRun(); closeModals();
  const x = I[id], l = x && x.levels.find(z => z.id === lid);
  if (!l) { location.hash = 'isle/' + id; return; }
  app.innerHTML = `<main class="game">
    <header class="hud">
      <button type="button" class="hb" data-act="pause" aria-label="暫停">${ICON.pause}</button>
      <div class="title"><small>${x.name} · ${l.main ? `第 ${l.no} 關` : '小遊戲'}</small><b>${esc(l.name)}</b></div>
      <div class="hud-r">${stickerChip(true)}</div>
    </header>
    <div class="frame" id="frame">
      <div class="stage" id="stage"><div class="cam" id="cam"><div class="bgl" id="bgl"></div><div class="props" id="props"></div><div class="actors" id="actors"></div><div class="spots" id="spots"></div><div class="fxl" id="fxl"></div></div></div>
      <div class="panel" id="panel" aria-live="polite"></div>
      <div class="board" id="board" hidden></div>
    </div>
  </main>`;
  const R = { id, l, d: {}, got: [], log: [], actors: {}, dead: false };
  G = R;
  const frame = $('frame');
  let idle = [];
  frame.addEventListener('click', e => {
    if (e.target.closest('button,a,input,textarea,label,.board')) return;
    if (R.tap) { idle = []; R.tap(); return; }
    // 點了好幾下都沒有東西可以點：多半是卡住了。記下來，讓孩子可以從頭玩這一關
    // 只有「對話框還在、點它卻沒反應」才算：找東西、小遊戲、選項的時候點別的地方沒反應是正常的
    // 貼紙、彈窗打開時點背景沒反應也是正常的；而且只在「講話」這一步才判斷
    if (!/^say:/.test(R.step || '') || document.querySelector('.reward,.modal,.diary-over')) return;
    const p = $('panel'), sp = $('spots'), bd = $('board');
    if (!p || !p.querySelector('.dlg:not(.hint)') || p.querySelector('.opt,textarea,button')) return;
    if ((sp && sp.children.length) || (bd && !bd.hidden)) return;
    // 動畫或走路時也會暫時沒東西可點，所以要「一段時間都沒動靜」又連點很多下，才算卡住
    const now = Date.now(); idle = idle.filter(t => now - t < 5000).concat(now);
    if (idle.length >= 5 && now - (R.busyAt || 0) > 8000 && !R.dead) {
      idle = [];
      const top = document.elementFromPoint(e.clientX, e.clientY);
      logErr('stuck', `${R.step || ''} | top=${top ? top.className || top.tagName : '-'} | board=${$('board') && !$('board').hidden}`);
      stuckModal(R);
    }
  });
  run(R, x, l);
}
document.addEventListener('keydown', e => {
  if (!G || !G.tap) return;
  if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('input,textarea,button,a')) { e.preventDefault(); G.tap(); }
});

async function run(R, x, l) {
  const g = api(R, x);
  try {
    await l.run(g, x);
    const p = prog(R.id);
    if (!p.done.includes(l.id)) p.done.push(l.id);
    p.plays++;
    if (R.log.length) S.records.unshift({ island: R.id, level: l.name, date: today(), age: S.age, lines: R.log, t: Date.now() });
    save();
    CLOUD.logPlay({ kid: FAM.cur, island: R.id, level_id: l.id, level_name: l.name, age: S.age, lines: R.log, stickers: R.got || [] });
    complete(R, x, l);
  } catch (e) {
    if (e !== ABORT) { console.error(e); toast('出了一點問題，回到島上地圖。'); location.hash = 'isle/' + R.id; }
  }
}

function complete(R, x, l, again) {
  if (R.dead) return;
  if (!again) { fx('fanfare'); confetti(80); }
  const nx = nextMain(x);
  const final = l.final;
  const bonus = x.levels.filter(z => z.bonus && !prog(x.id).done.includes(z.id) && unlocked(x, z));
  // 小遊戲是選玩的：主線還沒走完時，只在「下一關」下面放一行小小的連結（7–9 歲不推挑戰關）
  const side = nx && !final ? bonus.filter(z => !(z.old && young())).slice(0, 2) : [];
  const m = modal(`<div class="done-head"><span class="kicker">${l.main ? `第 ${l.no} 關` : '小遊戲'}</span><h3>${final ? `${x.name}的燈塔亮了！` : '過關！'}</h3></div>
    <p class="center">${final ? `你拿到了徽章：${esc(x.badge.name)}。` : `「${esc(l.name)}」完成了。`}這一關拿到：</p>
    <div class="stk-row big">${R.got.map(s => `<span class="pop">${A.sticker(s)}<small>${A.STICKERS[s].n}</small></span>`).join('') || '<span class="small">（這次沒有新貼紙）</span>'}</div>
    ${final ? '<div class="row center"><button type="button" class="btn mustard" id="home-card">帶回家的問題單</button></div>' : ''}
    <div class="row center">
      <a class="btn ghost" href="#isle/${x.id}" data-close>回島上地圖</a>
      ${nx && !final ? `<a class="btn coral big" href="#play/${x.id}/${nx.id}">下一關：${esc(nx.name)} ${ICON.play}</a>` : ''}
      ${!nx && bonus.length && !final ? `<a class="btn coral big" href="#play/${x.id}/${bonus[0].id}">玩小遊戲：${esc(bonus[0].name)}</a>` : ''}
      ${final ? '<a class="btn coral big" href="#map">回群島</a>' : ''}
    </div>
    ${side.length ? `<p class="side-games">想多玩一下？可以先玩小遊戲：${side.map(z => `<a href="#play/${x.id}/${z.id}" data-close>${esc(z.name)}</a>`).join('、')}<br><small>不玩也沒關係，直接下一關就好。</small></p>` : ''}`, 'done-m', { sticky: true });
  m.querySelector('#home-card')?.addEventListener('click', () => takeHome(x, () => complete(R, x, l, true)));
}

// back：從過關視窗打開時，按「好了」回到過關視窗，不會停在沒有按鈕的畫面
function takeHome(x, back) {
  const t = x.takeHome;
  const m = modal(`<div class="home-card"><span class="tape"></span><h3>${esc(t.title)}</h3><ol>${t.qs.map(q => `<li>${esc(q)}</li>`).join('')}</ol>
    <p class="small">找一個大人一起聊，邊吃晚餐邊聊也可以。聊的時候，大人多問「你怎麼知道？」「有沒有例外？」，少給答案。</p></div>
    <div class="row center"><button type="button" class="btn" id="copy">複製文字</button><button type="button" class="btn coral" data-close>好了</button></div>`, 'home-m', back ? { sticky: true } : {});
  if (back) m.querySelector('.btn.coral[data-close]').addEventListener('click', back);
  m.querySelector('#copy').addEventListener('click', () => {
    const text = `${t.title}（問號群島 · ${x.name}）\n` + t.qs.map((q, n) => `${n + 1}. ${q}`).join('\n');
    try { navigator.clipboard.writeText(text).then(() => toast('複製好了。'), () => toast('這裡不能複製，請改用截圖。')); } catch (e) { toast('這裡不能複製，請改用截圖。'); }
  });
}

function pauseMenu() {
  if (!G) return;
  stopSpeech();
  const R = G;
  // 每個開關和按鈕都有圖示：還不太會認字的孩子看圖也知道是什麼
  const tog = (k, label, ic) => `<label class="tg"><input type="checkbox" data-opt="${k}" ${S[k] ? 'checked' : ''}><span class="sw" aria-hidden="true"></span><span class="tg-ic">${ic}</span><span>${label}</span></label>`;
  const m = modal(`<h3>暫停一下</h3>${tog('music', '背景音樂', ICON.music)}${tog('sfx', '音效', ICON.bell)}${tog('voice', '朗讀台詞', ICON.voice)}
    <p class="small">離開的話，這一關下次要從頭玩（一關只有幾分鐘）。</p>
    <div class="row center pause-btns"><a class="btn ghost" href="#isle/${R.id}" data-close>${ICON.map}回島上地圖</a><button type="button" class="btn ghost" data-restart>${ICON.again}從頭玩這一關</button><button type="button" class="btn ghost" data-intro>${ICON.cast}認識角色</button><button type="button" class="btn coral big" data-close>${ICON.play}繼續玩</button></div>`, 'pause-m');
  m.querySelector('[data-restart]').addEventListener('click', () => { fx('tap'); closeModals(); route(); });
  m.querySelector('[data-intro]').addEventListener('click', () => { fx('tap'); storyIntro(); });
  m.addEventListener('change', e => { const k = e.target.dataset.opt; if (!k) return; S[k] = e.target.checked; save(); if (k === 'music') SND.music(S.music); });
}

// 選項太多、對話框放不下時，舞台縮小一點（像鏡頭拉遠）；講話時再放大回來
function fitPanel(on) {
  const f = $('frame'), p = $('panel'); if (!f || !p) return;
  if (!on) { f.classList.remove('roomy', 'roomier'); return; }
  f.classList.remove('roomy', 'roomier');
  if (p.scrollHeight > p.clientHeight + 4) {
    f.classList.add('roomy');
    if (p.scrollHeight > p.clientHeight + 4) { f.classList.remove('roomy'); f.classList.add('roomier'); }
  }
}

/* 舞台座標：600×320（跟場景插畫一樣），角色用「腳底中心」定位 */
function api(R, x) {
  const alive = () => { if (R.dead) throw ABORT; };
  const el = id => $('a-' + id);
  const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
  function placeActor(a) {
    const e = el(a.id); if (!e) return;
    e.style.left = pct(a.x - a.w / 2, 600); e.style.width = pct(a.w, 600); e.style.bottom = pct(320 - a.foot, 320);
  }
  const drawActor = a => { const e = el(a.id); if (e) e.querySelector('.body').innerHTML = CAST[a.id].art(a.pose || {}); };

  /* 鏡頭：整個舞台（背景、道具、角色）一起放大、平移。
     自動鏡頭：角色說話時輕輕拉近說話的人、旁白和出題時拉回全景；島上用 g.cam(...) 指定特寫時，自動鏡頭先停手，g.cam() 再交回來 */
  let camHeld = false, wideNext = false;
  function camSet(cx, cy, z) {
    const c = $('cam'); if (!c) return;
    if (z <= 1.001) { c.style.transform = ''; return; }
    const L = Math.min(Math.max(cx - 300 / z, 0), 600 - 600 / z), T = Math.min(Math.max(cy - 160 / z, 0), 320 - 320 / z);
    c.style.transform = `translate(${(-L * z / 6).toFixed(3)}%, ${(-T * z / 3.2).toFixed(3)}%) scale(${z})`;
  }
  function camOn(id, z) {
    const a = R.actors[id]; if (!a) return false;
    const h = a.w * (CAST[id].ar || 1);
    camSet(a.x, a.foot - h * .55, z); return true;
  }
  const camWide = () => camSet(300, 160, 1);
  // 聽的人身體微微朝向說話的人
  function lean(who) {
    const s = who && R.actors[who];
    Object.values(R.actors).forEach(a => {
      const e = el(a.id); if (!e) return;
      e.classList.remove('lean-l', 'lean-r');
      if (s && a.id !== who && !reduce) e.classList.add(a.x < s.x ? 'lean-r' : 'lean-l');
    });
  }
  function autoCam(who) {
    if (reduce || camHeld) return;
    if (who && R.actors[who] && !wideNext) camOn(who, 1.14); else camWide();
    wideNext = false;
  }

  const g = {
    A, x, young: young(), d: R.d, mem: prog(R.id).mem,
    fx, wait: async ms => { alive(); await sleep(ms); alive(); },

    scene(kind, sky = 0) {
      alive();
      const b = $('bgl'); b.classList.remove('fade'); void b.offsetWidth;
      // 換場：第一個場景用淡入；之後換場像鏡頭圈圈打開，鏡頭也回到全景
      const cam = $('cam');
      if (cam && b.innerHTML && !reduce) { cam.classList.remove('iris'); void cam.offsetWidth; cam.classList.add('iris'); }
      camHeld = false; wideNext = false; camWide();
      b.innerHTML = A.bg(kind, sky); b.classList.add('fade');
      $('props').innerHTML = '';
      $('stage').dataset.sky = sky;
    },
    enter(id, o = {}) {
      alive();
      const c = CAST[id];
      const a = R.actors[id] = { id, x: o.x ?? 300, w: o.w ?? c.w, foot: o.foot ?? 242, pose: o.pose || {}, flip: !!o.flip };
      el(id)?.remove();
      const e = document.createElement('div');
      e.className = 'actor'; e.id = 'a-' + id;
      e.innerHTML = `<div class="flipper${a.flip ? ' flip' : ''}"><div class="body"></div></div>`;
      $('actors').appendChild(e);
      drawActor(a);
      if (o.from && !reduce) {
        const from = o.from === 'left' ? -a.w : 600 + a.w;
        placeActor(Object.assign({}, a, { x: from }));
        e.classList.add('walk');
        void e.offsetWidth;
        setTimeout(() => placeActor(a), 30);
        setTimeout(() => e.classList.remove('walk'), 750);
        fx('whoosh');
      } else { placeActor(a); e.classList.add('appear'); setTimeout(() => e.classList.remove('appear'), 500); }
      e.style.setProperty('--bd', (-Math.random() * 3).toFixed(2) + 's');
    },
    move(id, nx) {
      alive(); const a = R.actors[id]; if (!a) return;
      a.x = nx; const e = el(id); e.classList.add('walk'); placeActor(a);
      setTimeout(() => e && e.classList.remove('walk'), 750);
    },
    pose(id, p) { alive(); const a = R.actors[id]; if (!a) return; a.pose = p; drawActor(a); },
    leave(id) {
      alive(); const a = R.actors[id], e = el(id); if (!a || !e) return;
      a.x = a.x > 300 ? 600 + a.w : -a.w; e.classList.add('walk'); placeActor(a);
      delete R.actors[id]; setTimeout(() => e.remove(), 800);
    },
    clearCast() { $('actors').innerHTML = ''; R.actors = {}; },
    hideCast(on) { $('actors').classList.toggle('gone', on); },
    look(id) { const e = el(id); if (!e) return; e.classList.remove('look'); void e.offsetWidth; e.classList.add('look'); },
    hop(id) { const e = el(id); if (!e) return; e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); fx('pop'); },
    emote(id, sym) {
      const a = R.actors[id]; if (!a) return;
      const h = a.w * CAST[id].ar;
      const n = document.createElement('div');
      n.className = 'emote';
      n.style.left = pct(a.x + a.w * .12, 600); n.style.bottom = pct(320 - a.foot + h * .86, 320);
      const glyph = { '!': '！', '?': '？', note: '♪', dots: '…' }[sym];
      n.innerHTML = glyph ? `<b>${glyph}</b>`
        : sym === 'sweat' ? '<svg viewBox="0 0 20 26"><path d="M10 2 C14 10 18 14 18 18 a8 8 0 0 1 -16 0 C2 14 6 10 10 2 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.6"/></svg>'
        : '<svg viewBox="0 0 24 22"><path d="M12 20 C4 14 2 10 4 6 C6 2 10 3 12 7 C14 3 18 2 20 6 C22 10 20 14 12 20 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.6"/></svg>';
      $('fxl').appendChild(n); fx('pop');
      setTimeout(() => n.remove(), 1800);
    },
    prop(id, svg, o) {
      $('p-' + id)?.remove();
      const n = document.createElement('div'); n.className = 'prop ' + (o.cls || ''); n.id = 'p-' + id;
      n.style.left = pct(o.x, 600); n.style.top = pct(o.y, 320); n.style.width = pct(o.w, 600);
      n.innerHTML = svg; $('props').appendChild(n);
    },
    unprop(id) { $('p-' + id)?.remove(); },
    scribble(id, t, sx, sy, rot = -4) {
      $('p-' + id)?.remove();
      const n = document.createElement('div'); n.className = 'prop scrib'; n.id = 'p-' + id;
      n.style.left = pct(sx, 600); n.style.top = pct(sy, 320); n.style.setProperty('--r', rot + 'deg');
      n.textContent = t; $('props').appendChild(n);
    },
    // 鏡頭：g.cam('kuai') 拉近快快（預設 1.4 倍），g.cam('kuai', 1.8) 特寫，g.cam({ x, y, z }) 拉到舞台上某一點，g.cam() 回到全景、交回自動鏡頭
    // g.cam('wide') 只讓下一句保持全景（例如兩個人一起反應）
    cam(t, z) {
      alive();
      if (t === 'wide') { wideNext = true; camWide(); return; }
      if (t == null) { camHeld = false; camWide(); return; }
      camHeld = true;
      if (typeof t === 'object') camSet(t.x ?? 300, t.y ?? 160, t.z ?? z ?? 1.4); else camOn(t, z || 1.4);
    },
    // 舞台晃一下（嚇一跳、東西掉下來）
    shake() {
      const st = $('stage'); if (!st || reduce) return;
      st.classList.remove('shake'); void st.offsetWidth; st.classList.add('shake'); fx('pop');
    },
    // 等孩子點舞台上的角色（取代「點一下繼續」）：g.touch('kuai', '點一下快快，看他在找什麼') ；hint 只顯示、不念
    async touch(id, hint) {
      alive(); R.step = 'touch:' + id;
      const e = el(id); if (!e) return;
      if (!camHeld) camWide();
      lean(null);
      const c = CAST[id];
      $('panel').onclick = null;
      $('panel').innerHTML = `<div class="dlg hint"><span class="hand-ic" aria-hidden="true">☝</span><div class="txt"><p class="line">${esc(hint || '點一下' + (c ? c.n : ''))}</p></div></div>`;
      fitPanel(false);
      await pend(R, done => {
        e.classList.add('tapme'); e.setAttribute('role', 'button'); e.tabIndex = 0; e.setAttribute('aria-label', hint || ('點一下' + (c ? c.n : '')));
        const go = ev => { if (ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return; ev.preventDefault(); ev.stopPropagation(); off(); fx('tap'); g.hop(id); setTimeout(done, 260); };
        const off = () => { e.classList.remove('tapme'); e.removeAttribute('role'); e.removeAttribute('tabindex'); e.removeAttribute('aria-label'); e.removeEventListener('click', go); e.removeEventListener('keydown', go); };
        e.addEventListener('click', go); e.addEventListener('keydown', go);
        R.cleanup = off;
      });
    },
    gulls() {
      const n = document.createElement('div'); n.className = 'prop flyby';
      n.innerHTML = `<svg viewBox="0 0 80 30">${A.gull(4, 20)}${A.gull(44, 12, .7)}</svg>`;
      $('props').appendChild(n); setTimeout(() => n.remove(), 4200);
    },

    // 一句台詞：打字機效果，點一下顯示全部，再點一下往下
    async say(who, text, o = {}) {
      alive(); R.step = 'say:' + text.slice(0, 24); justAsked = text;
      const c = CAST[who];
      const panel = $('panel');
      panel.onclick = null;
      fitPanel(false);
      panel.innerHTML = `<div class="dlg ${c ? 'w-' + who : 'narr'}">${c ? `<div class="face">${portrait(who)}</div>` : ''}<div class="txt">${c ? `<span class="nm">${c.n}${o.note ? `<i>（${esc(o.note)}）</i>` : ''}</span>` : ''}<p class="line"></p></div><span class="more" aria-hidden="true">▼</span></div>`;
      const dlg = panel.firstElementChild, line = dlg.querySelector('.line');
      const ae = c && el(who); ae && ae.classList.add('talk');
      autoCam(c && R.actors[who] ? who : null); lean(c && R.actors[who] ? who : null);
      speak(text, who || 'narr');
      const chars = [...text];
      await pend(R, done => {
        let i = 0, full = false;
        const finish = () => { clearInterval(t); line.textContent = text; full = true; dlg.classList.add('ready'); ae && ae.classList.remove('talk'); };
        const t = setInterval(() => {
          i += 1; line.textContent = chars.slice(0, i).join('');
          if (i % 3 === 1) fx('type');
          if (i >= chars.length) finish();
        }, reduce ? 1 : 34);
        R.cleanup = () => clearInterval(t);
        R.tap = () => { if (!full) finish(); else { fx('tap'); ae && ae.classList.remove('talk'); done(); } };
      });
    },
    narr(text) { return g.say(null, text); },

    // 選擇：大卡片。other 會變成輸入框；multi 可以選很多個
    async choose(o) {
      const prevStep = R.step || '', asked = clipKey(justAsked); justAsked = '';
      // 哲學家卡片翻到背面已經問過「你同意他嗎？」，接著的選擇題就是在回答它：題目照樣顯示，只念選項
      const heard = prevStep === 'game:philo' ? !!asked : asked.length >= 4 && prevStep.startsWith('say:') && clipKey(String(o.prompt || '')).endsWith(asked);
      alive(); R.step = 'choose:' + String(o.prompt || '').slice(0, 24);
      if (!camHeld) camWide(); lean(null);
      const opts = (o.opts || []).map(z => typeof z === 'string' ? { v: z, l: z } : z);
      const multi = !!o.multi;
      const picked = new Set();
      let otherText = '';
      const optSay = k => k === 'other' ? o.other.l : opts[k].l + (opts[k].sub ? '，' + opts[k].sub : '');
      if (!holdLine) stopSpeech();
      const res = await pend(R, done => {
        const panel = $('panel');
        const draw = writing => {
          const n = opts.length + (o.other ? 1 : 0);
          panel.innerHTML = `<div class="ask${o.big ? ' big' : ''}">
            <p class="pq">${o.who ? portrait(o.who) : '<span class="qmark">？</span>'}<span>${esc(o.prompt)}</span></p>
            ${writing ? `<div class="write"><textarea id="wr" rows="2" placeholder="${esc(o.other.ph || '寫下來……')}">${esc(otherText)}</textarea>
                <div class="row"><button type="button" class="btn ghost" data-w="back">← 回去選</button><button type="button" class="btn coral" data-w="ok" ${otherText.trim().length >= 2 ? '' : 'disabled'}>好了</button></div></div>`
              : `<div class="opts n${n}${multi ? ' multi' : ''}">${opts.map((z, k) => `<div class="ocell"><button type="button" class="opt" data-k="${k}" aria-pressed="${picked.has(k)}">${z.icon || ''}<span><b>${esc(z.l)}</b>${z.sub ? `<small>${esc(z.sub)}</small>` : ''}</span>${multi ? '<i class="ck" aria-hidden="true">✓</i>' : ''}</button>${sayBtn(optSay(k))}</div>`).join('')}${o.other ? `<div class="ocell"><button type="button" class="opt other" data-k="other" aria-pressed="${!!otherText && multi}"><span><b>${esc(o.other.l)}</b></span></button>${sayBtn(optSay('other'))}</div>` : ''}</div>
                ${multi ? `<div class="row center"><button type="button" class="btn coral" data-w="multi" ${picked.size || otherText ? '' : 'disabled'}>就是這些 ✓</button></div>` : ''}`}
          </div>`;
          fitPanel(true);
          if (writing) { const t = $('wr'); t.focus(); t.oninput = () => { otherText = t.value; panel.querySelector('[data-w=ok]').disabled = otherText.trim().length < 2; }; }
          else if (!reduce) panel.querySelectorAll('.opt').forEach((b, k) => { b.style.animationDelay = (k * 60) + 'ms'; });
        };
        const result = () => {
          const ks = [...picked].sort();
          const vs = ks.map(k => opts[k].v), ls = ks.map(k => opts[k].l);
          if (otherText.trim()) { vs.push('__other'); ls.push(otherText.trim()); }
          return { v: vs, l: ls.join('、') };
        };
        panel.onclick = e => {
          const w = e.target.closest('[data-w]'), b = e.target.closest('.opt');
          if (w) {
            const k = w.dataset.w;
            if (k === 'back') { fx('tap'); if (!multi) otherText = ''; draw(false); }
            if (k === 'ok') {
              fx('ok');
              if (multi) draw(false); else done({ v: '__other', l: otherText.trim() });
            }
            if (k === 'multi') { fx('ok'); done(result()); }
            return;
          }
          if (!b) return;
          const k = b.dataset.k;
          if (k === 'other') { stopSpeech(); fx('tap'); draw(true); return; }
          const n = Number(k);
          if (multi) {
            fx('tap'); stopSpeech();
            if (picked.has(n)) picked.delete(n);
            else { if (opts[n].only) { picked.clear(); otherText = ''; } else [...picked].forEach(q => opts[q].only && picked.delete(q)); picked.add(n); }
            // 只更新打勾和「就是這些」按鈕，不重畫整題（重畫會讓所有選項再跳一次，看起來像換了新題目）
            panel.querySelectorAll('.opt').forEach(z => {
              z.style.animation = 'none';
              z.setAttribute('aria-pressed', z.dataset.k === 'other' ? String(!!otherText) : String(picked.has(Number(z.dataset.k))));
            });
            const ok = panel.querySelector('[data-w=multi]'); if (ok) ok.disabled = !(picked.size || otherText);
            b.classList.remove('tick'); void b.offsetWidth; b.classList.add('tick');
            return;
          }
          stopSpeech();
          fx('ok'); b.setAttribute('aria-pressed', 'true'); b.classList.add('chosen');
          panel.querySelectorAll('.opt').forEach(z => { if (z !== b) z.classList.add('fade'); });
          panel.onclick = null;
          setTimeout(() => done({ v: opts[n].v, l: opts[n].l }), reduce ? 0 : 420);
        };
        draw(false);
        // 題目出現：先念題目，再一個一個念選項（念到的那個會亮）
        const els = [...panel.querySelectorAll('.opt')];
        speakSeq((heard ? [] : [{ text: o.prompt, who: o.who || 'narr' }]).concat(els.map(el => ({ text: optSay(el.dataset.k), el }))));
      });
      if (o.key) R.d[o.key] = res;
      return res;
    },

    // 寫一句話；sayOut 讓不想打字的孩子可以「用說的」
    async write(o) {
      alive();
      speak(o.prompt, 'narr');
      return pend(R, done => {
        const panel = $('panel');
        panel.innerHTML = `<div class="ask"><p class="pq"><span class="qmark">✎</span><span>${esc(o.prompt)}</span></p>
          <div class="write"><textarea id="wr" rows="2" placeholder="${esc(o.ph || '')}"></textarea>
          <div class="row">${o.sayOut ? '<button type="button" class="btn ghost" data-w="say">我用說的（說給旁邊的人聽）</button>' : ''}<button type="button" class="btn coral" data-w="ok" disabled>好了</button></div></div></div>`;
        const t = $('wr'), ok = panel.querySelector('[data-w=ok]');
        t.focus(); t.oninput = () => { ok.disabled = t.value.trim().length < (o.min || 2); };
        panel.onclick = e => {
          const w = e.target.closest('[data-w]'); if (!w) return;
          fx('ok'); panel.onclick = null;
          done(w.dataset.w === 'ok' ? t.value.trim() : '');
        };
      });
    },

    // 在畫面上找東西點
    async find(o) {
      alive(); camHeld = false; camWide(); lean(null);
      const left = o.spots.slice();
      let first = true;
      while (left.length) {
        const sid = await pend(R, done => {
          $('panel').onclick = null;
          $('panel').innerHTML = `<div class="dlg hint"><span class="hand-ic" aria-hidden="true">☝</span><div class="txt"><p class="line">${esc(o.prompt)}</p></div></div>`;
          if (first) speak(o.prompt, 'narr');
          first = false;
          const box = $('spots');
          box.innerHTML = left.map(s => `<button type="button" class="spot" data-id="${s.id}" aria-label="${esc(s.label)}" style="left:${pct(s.x, 600)};top:${pct(s.y, 320)};width:${pct(s.w, 600)};height:${pct(s.h, 320)}"><i></i></button>`).join('');
          box.onclick = e => { const b = e.target.closest('.spot'); if (!b) return; box.onclick = null; box.innerHTML = ''; fx('sparkle'); done(b.dataset.id); };
          R.cleanup = () => { box.innerHTML = ''; box.onclick = null; };
        });
        const s = left.splice(left.findIndex(z => z.id === sid), 1)[0];
        if (s.on) await s.on();
      }
    },

    // 把一張圖放大給孩子看（例如小卡片）
    async show(svg, caption) {
      alive();
      fx('flip');
      if (caption) speak(caption, 'narr');
      const b = $('board');
      b.hidden = false; b.className = 'board show';
      b.innerHTML = `<div class="showcard pop">${svg}</div><p class="tapnote">點一下繼續</p>`;
      await pend(R, done => { b.onclick = () => { fx('tap'); b.onclick = null; done(); }; });
      b.hidden = true; b.innerHTML = '';
    },

    async game(name, data) { alive(); if (!camHeld) camWide(); lean(null); R.step = 'game:' + name; const r = await GAMES[name](R, data, g, K); alive(); return r; },

    async sticker(id) {
      alive(); R.step = 'sticker:' + id;
      const s = A.STICKERS[id];
      S.stickers[id] = (S.stickers[id] || 0) + 1; save(); R.got.push(id);
      document.querySelectorAll('.hud .wide b').forEach(b => { b.textContent = stickerCount(); });
      fx('fanfare'); confetti();
      speak(`得到貼紙：${s.n}。${s.why}`, 'narr');
      await pend(R, done => {
        const n = document.createElement('div'); n.className = 'reward';
        n.innerHTML = `<div class="rays" aria-hidden="true"></div><div class="rbox" role="dialog" aria-label="得到貼紙"><div class="stk">${A.sticker(id)}</div>
          <p class="r1">得到貼紙！</p><p class="r2">${s.n}</p><p class="r3">${s.why}</p>
          <button type="button" class="btn coral big">收進貼紙簿</button></div>`;
        document.querySelector('.game').appendChild(n);
        const btn = n.querySelector('button'); setTimeout(() => btn.focus(), 50);
        btn.addEventListener('click', () => { fx('tap'); n.classList.add('out'); setTimeout(() => n.remove(), 250); done(); });
        R.cleanup = () => n.remove();
      });
    },
    note(t) { R.log.push(t); },
    question(t) { S.questions.unshift({ island: R.id, date: today(), text: t, due: true }); save(); },
    async badge() {
      const b = x.badge;
      if (!S.badges.includes(b.id)) S.badges.push(b.id);
      save();
      await g.sticker(b.id);
    }
  };
  return g;
}

/* ---------- 小遊戲 ---------- */
function board(R, html, cls) {
  const b = $('board'); b.hidden = false; b.className = 'board ' + cls; b.innerHTML = html; b.onclick = null;
  return b;
}
function unboard() { const b = $('board'); if (b) { b.hidden = true; b.innerHTML = ''; b.onclick = null; } }
// 主持角色：不是角色表裡的名字（例如舊資料把說明文字放在 host）就退回鵝阿姨
const hostOf = who => (CAST[who] ? who : 'goose');
const host = (who, t) => `<div class="bhost">${portrait(hostOf(who))}<p id="bh">${esc(t)}</p></div>`;
const hostSay = (t, who = 'goose') => { who = hostOf(who); const p = $('bh'); if (p) { p.textContent = t; p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); } speak(t, who, false, true); };

const GAMES = {
  // 好人登記處：一張一張蓋章
  stamp(R, { cases, host: hw = 'goose', labels = ['算', '不算', '看情況'], intro = '算不算好人？選一個章，蓋下去！', fin = '交給鵝阿姨 →', quips = ['嗯哼。', '記下了。', '有意思……', '好，下一張。', '喔？', '最後一張！'] }) {
    const colors = ['#4F7F5C', '#B8533D', '#B8892A'];
    const marks = [];
    const b = board(R, `${host(hw, intro)}
      <div class="clip"><span class="clip-top" aria-hidden="true"></span><div class="sheet" id="sheet"></div></div>
      <div class="rubbers" role="group" aria-label="印章">${labels.map((v, k) => `<div class="gcell"><button type="button" class="rb" data-k="${k}"><span class="rbi">${A.rubber(colors[k])}</span><b>${v}</b></button>${sayBtn(v)}</div>`).join('')}</div>`, 'g-stamp');
    hostSay(intro, hw);
    let n = 0, busy = false;
    const show = () => {
      $('sheet').innerHTML = `<div class="case-card in"><span class="cnt">${n + 1} / ${cases.length}</span><p>${esc(cases[n])}</p>${sayBtn(cases[n], true)}<div class="ink" id="ink"></div></div>`;
      setTimeout(() => speak(cases[n], 'narr'), 300);
    };
    return pend(R, done => {
      show();
      b.onclick = e => {
        const btn = e.target.closest('.rb');
        if (btn && !busy) {
          busy = true;
          const k = Number(btn.dataset.k);
          btn.classList.add('press'); fx('stamp');
          marks.push(labels[k]);
          $('ink').innerHTML = `<span class="mark" style="--c:${colors[k]};--r:${(Math.random() * 24 - 12).toFixed(0)}deg">${labels[k]}</span>`;
          setTimeout(() => { btn.classList.remove('press'); hostSay(quips[Math.min(n, quips.length - 1)], hw); }, 260);
          setTimeout(() => { $('sheet').firstElementChild.classList.add('out'); fx('whoosh'); }, 700);
          setTimeout(() => {
            n++;
            if (n < cases.length) { show(); busy = false; return; }
            // 章放在字的下面、寫「你蓋了」，看得出是孩子自己的選擇，不像標準答案
            $('sheet').innerHTML = `<p class="sum-h">你蓋的章</p><div class="summary">${cases.map((c, i) => `<div class="mini"><p>${esc(c)}</p><div class="you"><small>你蓋了</small><span class="mark sm" style="--c:${colors[labels.indexOf(marks[i])]};--r:${(i % 2 ? 4 : -4)}deg">${marks[i]}</span></div></div>`).join('')}</div>`;
            b.querySelector('.rubbers').innerHTML = `<button type="button" class="btn coral big" id="fin">${esc(fin)}</button>`;
            hostSay('蓋完了！這是你的登記表。', hw);
            fx('ok');
          }, 1000);
          return;
        }
        if (e.target.closest('#fin')) { fx('tap'); unboard(); done(marks); }
      };
    });
  },

  // 三個抽屜：把紙條拖進去（也可以點紙條、再點抽屜）
  drawers(R, x) {
    const hw = x.host || 'goose', intro = x.intro || '把紙條拖進對的抽屜。也可以先點紙條，再點抽屜。';
    const left = new Set(x.slips.map(s => s.id));
    const counts = { fact: 0, feel: 0, view: 0 };
    let sel = null, drag = null;
    const b = board(R, `${host(hw, intro)}
      <div class="slips" id="slips">${x.slips.map((s, k) => `<button type="button" class="slip" data-id="${s.id}" style="--r:${[-3, 2, -1, 3, -2, 1][k % 6]}deg">${esc(s.t)}</button>`).join('')}</div>
      <div class="cab" id="cab">${Object.entries(x.names).map(([k, n]) => `<button type="button" class="drawer" data-k="${k}"><span class="lbl">${esc(n)}</span><span class="knob"></span><span class="cnt" id="c-${k}">0</span>${sayBtn(n, true)}</button>`).join('')}</div>`, 'g-drawers' + (x.cls ? ' ' + x.cls : ''));
    hostSay(intro, hw);
    return pend(R, done => {
      const drop = (id, k) => {
        const s = x.slips.find(z => z.id === id), dr = b.querySelector(`.drawer[data-k=${k}]`), sl = b.querySelector(`.slip[data-id="${id}"]`);
        // 紙條已經歸檔（孩子在它消失前又點了一下）：當作沒選，不要再放一次
        if (!s || !sl || !left.has(id)) { sel = null; b.querySelectorAll('.drawer').forEach(z => z.classList.remove('armed')); return; }
        if ([].concat(s.d).includes(k)) {
          left.delete(id); counts[k]++; fx('ok');
          sl.classList.add('gone'); setTimeout(() => sl.remove(), 300);
          dr.classList.remove('open'); void dr.offsetWidth; dr.classList.add('open');
          $('c-' + k).textContent = counts[k];
          sel = null; b.querySelectorAll('.drawer').forEach(z => z.classList.remove('armed'));
          if (!left.size) {
            hostSay(x.allDone || '全部歸檔！謝謝你。', hw);
            setTimeout(() => { $('slips').innerHTML = '<button type="button" class="btn coral big" id="fin">完成 →</button>'; }, 400);
          } else hostSay((Array.isArray(s.d) && x.bothHint) || (x.oks || ['放好了！', '對，就是這個抽屜。', '叮！', '好眼力。'])[left.size % 4], hw);
        } else {
          fx('wrong'); dr.classList.remove('shake'); void dr.offsetWidth; dr.classList.add('shake');
          sl.classList.remove('shake'); void sl.offsetWidth; sl.classList.add('shake');
          hostSay(x.wrong ? `${x.wrong}${x.hints[[].concat(s.d)[0]]}` : x.hints[[].concat(s.d)[0]], hw);
        }
      };
      const select = sl => {
        fx('tap'); if (sel !== sl.dataset.id) speak(sl.textContent);
        b.querySelectorAll('.slip').forEach(z => z.setAttribute('aria-pressed', 'false'));
        if (sel === sl.dataset.id) { sel = null; b.querySelectorAll('.drawer').forEach(z => z.classList.remove('armed')); return; }
        sel = sl.dataset.id; sl.setAttribute('aria-pressed', 'true');
        b.querySelectorAll('.drawer').forEach(z => z.classList.add('armed'));
      };
      b.addEventListener('pointerdown', e => {
        const sl = e.target.closest('.slip'); if (!sl || sl.classList.contains('gone')) return;
        drag = { sl, x0: e.clientX, y0: e.clientY, moved: false, ghost: null, pid: e.pointerId };
        try { sl.setPointerCapture(e.pointerId); } catch (err) {}
      });
      b.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.pid) return;
        if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 8) {
          drag.moved = true;
          const r = drag.sl.getBoundingClientRect();
          drag.ghost = drag.sl.cloneNode(true); drag.ghost.className = 'slip ghost'; drag.ghost.style.width = r.width + 'px';
          document.body.appendChild(drag.ghost); drag.sl.classList.add('lift'); fx('tap'); speak(drag.sl.textContent);
        }
        if (drag.moved) {
          drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
          const over = document.elementFromPoint(e.clientX, e.clientY)?.closest('.drawer');
          b.querySelectorAll('.drawer').forEach(z => z.classList.toggle('over', z === over));
        }
      });
      const end = e => {
        if (!drag || e.pointerId !== drag.pid) return;
        const d = drag; drag = null;
        d.ghost && d.ghost.remove(); d.sl.classList.remove('lift');
        b.querySelectorAll('.drawer').forEach(z => z.classList.remove('over'));
        if (d.moved) {
          const dr = document.elementFromPoint(e.clientX, e.clientY)?.closest('.drawer');
          if (dr) drop(d.sl.dataset.id, dr.dataset.k);
          d.sl.dataset.dragged = '1'; setTimeout(() => { delete d.sl.dataset.dragged; }, 50);
        }
      };
      b.addEventListener('pointerup', end);
      b.addEventListener('pointercancel', end);
      b.onclick = e => {
        if (e.target.closest('#fin')) { fx('tap'); unboard(); done(); return; }
        const sl = e.target.closest('.slip');
        if (sl) { if (!sl.dataset.dragged && !sl.classList.contains('gone')) select(sl); return; }
        const dr = e.target.closest('.drawer');
        if (dr) { if (sel) drop(sel, dr.dataset.k); else { fx('tap'); hostSay(x.pickFirst || '先選一張紙條喔。', hw); } }
      };
      R.cleanup = () => { document.querySelectorAll('.slip.ghost').forEach(z => z.remove()); };
    });
  },

  // 情境拉霸機
  slot(R, { wheels }) {
    const spins = [];
    const REP = 8;
    const b = board(R, `${host('kuai', '拉下拉桿！')}
      <div class="machine"><div class="reels">${wheels.map((w, k) => `<div class="reel"><span class="k">${esc(w.k)}</span><div class="win"><div class="strip" id="st${k}">${Array.from({ length: REP }, () => w.opts.map(o => `<span>${esc(o)}</span>`).join('')).join('')}</div></div></div>`).join('')}</div>
        <button type="button" class="lever" id="lever" aria-label="拉下拉桿"><span class="ball"></span><span class="stick"></span><b>拉！</b></button></div>
      <div class="sit" id="sit" aria-live="polite"></div>
      <div class="pick" id="pick"></div>
      <div class="log" id="log">${[0, 1, 2].map(i => `<span class="lg" id="lg${i}">${i + 1}</span>`).join('')}</div>`, 'g-slot');
    hostSay('拉下拉桿！', 'kuai');
    const pos = wheels.map(() => 0);
    let busy = false, cur = null;
    return pend(R, done => {
      const spin = () => {
        if (busy || cur || spins.length >= 3) return;
        busy = true; fx('whoosh');
        $('lever').classList.add('pull'); setTimeout(() => $('lever')?.classList.remove('pull'), 500);
        $('sit').textContent = ''; $('pick').innerHTML = '';
        let c, tries = 0;
        do { c = wheels.map(w => Math.floor(Math.random() * w.opts.length)); tries++; }
        while (spins.some(p => p.c.join() === c.join()) && tries < 40);
        const tick = setInterval(() => fx('tick'), 70);
        let maxT = 0;
        wheels.forEach((w, k) => {
          const st = $('st' + k), h = st.firstElementChild.offsetHeight, L = w.opts.length;
          st.style.transition = 'none'; st.style.transform = `translateY(${-pos[k] % L * h}px)`; void st.offsetWidth;
          const target = L * (REP - 2) + c[k];
          const dur = reduce ? 0 : 1.1 + k * .45; maxT = Math.max(maxT, dur);
          st.style.transition = `transform ${dur}s cubic-bezier(.12,.7,.18,1)`;
          st.style.transform = `translateY(${-target * h}px)`;
          pos[k] = target;
        });
        setTimeout(() => {
          clearInterval(tick); fx('stamp'); busy = false; cur = c;
          const sit = wheels.map((w, k) => w.k + w.opts[c[k]]).join('，') + '。';
          $('sit').textContent = sit;
          $('pick').innerHTML = `<div class="gcell row"><button type="button" class="btn coral big" data-p="return">還回去</button>${sayBtn('還回去')}</div><div class="gcell row"><button type="button" class="btn sea big" data-p="keep">留下來</button>${sayBtn('留下來')}</div>`;
          hostSay(sit + '你會？', 'kuai'); if ($('bh')) $('bh').textContent = '你會怎麼做？'; // 情境已經寫在下面，泡泡只問問題
        }, maxT * 1000 + 80);
      };
      b.onclick = e => {
        if (e.target.closest('#lever')) { spin(); return; }
        const p = e.target.closest('[data-p]');
        if (p && cur) {
          fx('ok');
          spins.push({ c: cur, pick: p.dataset.p });
          const lg = $('lg' + (spins.length - 1)); lg.classList.add('on', p.dataset.p); lg.textContent = p.dataset.p === 'return' ? '還' : '留';
          cur = null; $('pick').innerHTML = '';
          if (spins.length < 3) hostSay(['再拉一次！', '最後一次！'][spins.length - 1], 'kuai');
          else { hostSay('三次都轉完了！', 'kuai'); $('pick').innerHTML = '<button type="button" class="btn coral big" id="fin">看結果 →</button>'; $('lever').disabled = true; }
          return;
        }
        if (e.target.closest('#fin')) { fx('tap'); unboard(); done(spins); }
      };
    });
  },

  // 哲學家卡片：點一下翻面
  philo(R, x) {
    const b = board(R, `<div class="pcard" id="pc"><div class="in">
        <div class="side front"><span class="kicker">哲學家卡片</span><h3>${esc(x.name)}</h3><p>${esc(x.front)}</p>${!young() ? `<p class="older">${esc(x.older)}</p>` : ''}</div>
        <div class="side back"><h3>${esc(x.back)}</h3><p>沒有標準答案。你怎麼想，就怎麼選。</p></div></div></div>
      <div class="row center"><button type="button" class="btn coral big" id="pf">翻到背面</button></div>`, 'g-philo');
    fx('flip'); speak(x.front + (!young() ? x.older : ''), x.host || 'goose');
    return pend(R, done => {
      b.onclick = e => {
        const pc = $('pc');
        if (e.target.closest('#pf') || e.target.closest('#pc')) {
          if (!pc.classList.contains('on')) { pc.classList.add('on'); fx('flip'); speak(x.back, 'narr'); justAsked = x.back; $('pf').textContent = '我來選 →'; }
          else if (e.target.closest('#pf')) { fx('tap'); unboard(); done(); }
        }
      };
    });
  },

  // 問句積木：開頭 + 想問的事 = 一個問題
  blocks(R, x) {
    let s = null, t = null, own = false;
    const b = board(R, `${host(x.host || 'goose', '選一塊開頭積木，再選一塊你想問的事。')}
      <div class="qpaper"><span class="slotb" id="sb1">開頭</span><span class="plus">＋</span><span class="slotb" id="sb2">想問的事</span><p class="qtext hand" id="qt"></p></div>
      <div class="tiles" id="tiles1">${x.starters.map(v => `<button type="button" class="tile a" data-s="${esc(v)}">${esc(v)}</button>`).join('')}</div>
      <div class="tiles" id="tiles2">${Object.keys(x.topics).map(v => `<button type="button" class="tile b" data-t="${esc(v)}">${esc(v)}</button>`).join('')}</div>
      <div class="row center" id="qrow"><button type="button" class="btn ghost" id="own">我想自己寫</button><button type="button" class="btn coral big" id="qok" disabled>就是這個問題 ✓</button></div>`, 'g-blocks');
    hostSay('選一塊開頭積木，再選一塊你想問的事。', x.host || 'goose');
    const compose = () => {
      $('sb1').textContent = s || '開頭'; $('sb1').classList.toggle('on', !!s);
      $('sb2').textContent = t || '想問的事'; $('sb2').classList.toggle('on', !!t);
      b.querySelectorAll('[data-s]').forEach(z => z.setAttribute('aria-pressed', z.dataset.s === s));
      b.querySelectorAll('[data-t]').forEach(z => z.setAttribute('aria-pressed', z.dataset.t === t));
      if (s && t) {
        const q = x.topics[t][x.starters.indexOf(s)];
        $('qt').textContent = q; $('qt').classList.remove('pop'); void $('qt').offsetWidth; $('qt').classList.add('pop');
        $('qok').disabled = false; fx('sparkle'); speak(q, 'kid');
      }
    };
    return pend(R, done => {
      b.onclick = e => {
        const a = e.target.closest('[data-s]'), c = e.target.closest('[data-t]');
        if (a) { s = a.dataset.s; fx('pop'); if (!t) speak(s); compose(); return; }
        if (c) { t = c.dataset.t; fx('pop'); if (!s) speak(t); compose(); return; }
        if (e.target.closest('#own')) {
          own = true; fx('tap');
          b.querySelector('.qpaper').innerHTML = `<textarea id="qw" class="hand" rows="3" placeholder="我想問……">${esc($('qt').textContent)}</textarea>`;
          $('tiles2').innerHTML = ''; $('tiles1').innerHTML = x.starters.map(v => `<button type="button" class="tile a" data-add="${esc(v)}">${esc(v)}……</button>`).join('');
          $('own').remove();
          const w = $('qw'); w.focus(); w.oninput = () => { $('qok').disabled = w.value.trim().length < 4; };
          $('qok').disabled = w.value.trim().length < 4;
          return;
        }
        const add = e.target.closest('[data-add]');
        if (add) { const w = $('qw'); w.value += add.dataset.add; w.focus(); w.oninput(); fx('pop'); return; }
        if (e.target.closest('#qok')) {
          const q = own ? $('qw').value.trim() : $('qt').textContent;
          if (q.length < 4) return;
          fx('ok'); unboard(); done(q);
        }
      };
    });
  },

  // 提問工廠：普通的問題放上輸送帶，選一台機器（為什麼／如果／怎麼知道）加工
  factory(R, x) {
    const hw = x.host || 'aka', made = [];
    let n = 0, cur = null, busy = false;
    const b = board(R, `${host(hw, x.intro)}
      <div class="factory"><div class="belt"><span class="gear g1" aria-hidden="true"></span><div class="raw" id="raw"></div><span class="gear g2" aria-hidden="true"></span></div>
        <div class="machs" role="group" aria-label="加工機器">${x.tools.map(t => `<div class="gcell"><button type="button" class="mach" data-k="${t.k}"><span class="lamp" aria-hidden="true"></span><b>${esc(t.l)}</b><small>${esc(t.sub)}</small></button>${sayBtn(t.l + (t.sub ? '，' + t.sub : ''))}</div>`).join('')}</div>
        <div class="fout" id="fout" aria-live="polite"></div>
        <div class="row center" id="frow"></div>
        <div class="bin"><span class="small">成品箱</span>${x.raws.map((_, i) => `<span class="lg" id="fb${i}">${i + 1}</span>`).join('')}</div></div>`, 'g-factory');
    hostSay(x.intro, hw);
    const show = () => {
      cur = null; $('fout').innerHTML = ''; $('frow').innerHTML = '';
      const r = $('raw'), q = x.raws[n].q, i = n; r.textContent = q; r.classList.remove('in'); void r.offsetWidth; r.classList.add('in');
      setTimeout(() => { if (i === n) speak(q, 'kid'); }, 300);
    };
    return pend(R, done => {
      show();
      b.onclick = e => {
        const m = e.target.closest('.mach');
        if (m && !busy && n < x.raws.length) {
          busy = true; fx('stamp'); const i = n;
          b.querySelectorAll('.mach').forEach(z => z.classList.toggle('on', z === m));
          m.classList.remove('press'); void m.offsetWidth; m.classList.add('press');
          setTimeout(() => {
            busy = false;
            if (i !== n || !x.raws[i]) return;
            const t = x.tools.find(z => z.k === m.dataset.k), q = x.raws[i].out[t.k];
            cur = { raw: x.raws[i].q, tool: t.l, q };
            $('fout').innerHTML = `<div class="qcard pop"><small>加上「${esc(t.l)}」</small><b class="hand">${esc(q)}</b></div>`;
            $('frow').innerHTML = '<button type="button" class="btn coral big" id="keep">收進成品箱 ✓</button>';
            fx('sparkle'); speak(q, 'kid');
            hostSay(x.quips[t.k] + (x.tools.length > 1 ? x.tryMore : ''), hw);
          }, reduce ? 0 : 520);
          return;
        }
        if (e.target.closest('#keep') && cur && !busy) {
          fx('ok'); made.push(cur);
          const lg = $('fb' + n); lg.classList.add('on'); lg.textContent = '?';
          b.querySelectorAll('.mach').forEach(z => z.classList.remove('on'));
          n++;
          if (n < x.raws.length) { hostSay(n === x.raws.length - 1 ? x.last : x.next, hw); show(); }
          else {
            cur = null; $('raw').textContent = '（輸送帶空了）'; $('fout').innerHTML = '';
            $('frow').innerHTML = '<button type="button" class="btn coral big" id="fin">打開成品箱 →</button>';
            hostSay(x.full, hw);
          }
          return;
        }
        if (e.target.closest('#fin')) { fx('tap'); unboard(); done(made); }
      };
    });
  },

  // 點亮燈塔
  lighthouse(R) {
    const b = board(R, `<div class="lh-scene"><div class="lh" id="lh">${A.lighthouse()}</div><div class="lh-kid" id="lk">${lookArt('kid')({ mark: '?' })}</div></div>
      <p class="lh-t" id="lt">燈塔還暗暗的。按下去，點亮它！</p>
      <div class="row center"><button type="button" class="btn mustard big glowb" id="lb">點亮燈塔！</button></div>`, 'g-light');
    speak('燈塔還暗暗的。按下去，點亮它！', 'narr');
    return pend(R, done => {
      let lit = false;
      b.onclick = e => {
        if (!e.target.closest('#lb')) return;
        if (!lit) {
          lit = true; fx('light'); confetti(100);
          $('lh').classList.add('on'); b.classList.add('on');
          $('lb').disabled = true;
          setTimeout(() => { $('lk').innerHTML = lookArt('kid')({ mark: '!' }); fx('pop'); }, 900);
          setTimeout(() => { $('lk').innerHTML = lookArt('kid')({ mark: '?' }); fx('pop'); }, 2000);
          setTimeout(() => {
            const t = '燈塔亮了！小問的問號梗，捲成了「！」，又捲回「？」。';
            $('lt').textContent = t; speak(t, 'narr');
            $('lb').disabled = false; $('lb').textContent = '太好了 →';
          }, 2300);
          return;
        }
        fx('tap'); unboard(); done();
      };
    });
  }
};

// 新島的小遊戲：window.GAME_EXT.名字 = (R, data, g, K) => Promise，K 是引擎給的工具
// 給不識字的孩子「先聽再選」：每個要孩子選的按鈕旁邊放一顆喇叭 K.sayBtn('要念的字')（放在大按鈕裡面就用 K.sayBtn(字, true)）。
// 喇叭會自己念、不會觸發選擇，不用另外寫點擊處理。舊的 K.armTap / K.listenFirst 還在，但已經不會擋住點擊。
const K = { board, unboard, host, hostSay, pend, fx, speak, speakSeq, sayBtn, armTap, listenFirst, stopSpeech, portrait, name: who => (CAST[who] || {}).n || who, esc, $, young, reduce };
Object.keys(window.GAME_EXT || {}).forEach(k => { if (!GAMES[k]) GAMES[k] = window.GAME_EXT[k]; });

/* ---------- 思考日記（貼紙簿 + 信 + 想過的事） ---------- */
// 思考日記分三頁：貼紙簿、徽章、日記（問題和回信＋想過的事），上面的分頁一點就到，不用一直往下滑
const DIARY_TABS = [['stickers', '貼紙簿'], ['badges', '徽章'], ['notes', '思考日記']];
function diary(tab, over = false) {
  if (!DIARY_TABS.some(t => t[0] === tab)) tab = sessionStorage.getItem('wenhao-diary-tab') || 'stickers';
  try { sessionStorage.setItem('wenhao-diary-tab', tab); } catch (e) { /* */ }
  const name = id => (I[id] || {}).name || id;
  const ids = Object.keys(A.STICKERS).filter(k => !A.STICKERS[k].badge).sort((a, b) => !S.stickers[a] - !S.stickers[b]);   // 拿到的排前面
  const got = ids.filter(k => S.stickers[k]).length;
  const badges = S.badges.map(id => Object.values(I).find(x => x.badge.id === id)).filter(Boolean);
  const notes = S.questions.length + S.records.length;
  const cnt = { stickers: `${got}/${ids.length}`, badges: badges.length, notes };
  const back = over ? `<button type="button" class="hb" data-dclose aria-label="回到遊戲">${ICON.back}</button>` : `<a class="hb" href="#map" aria-label="回群島地圖">${ICON.back}</a>`;
  const tabA = (k, t) => over ? `<button type="button" class="dtab" data-dtab="${k}"${k === tab ? ' aria-current="page"' : ''}>${t}<small>${cnt[k]}</small></button>` : `<a href="#diary/${k}" class="dtab"${k === tab ? ' aria-current="page"' : ''}>${t}<small>${cnt[k]}</small></a>`;
  const html = `<main class="page">
    <header class="hud">${back}<div class="title"><b>我的思考日記</b></div><div class="hud-r">${over ? '' : stickerChip()}</div></header>
    <nav class="dtabs" aria-label="思考日記分頁">${DIARY_TABS.map(([k, t]) => tabA(k, t)).join('')}</nav>
    <div class="notebook">
      ${tab === 'stickers' ? `<section><h2>想法貼紙簿</h2><p class="small">貼紙不是因為「選對」，是因為你用了一種想事情的方法。</p>
        <div class="album">${ids.map(k => { const n = S.stickers[k] || 0, s = A.STICKERS[k]; return `<div class="slot${n ? '' : ' dim'}"><span>${A.sticker(k)}</span><b>${n ? s.n : '？？？'}</b>${n > 1 ? `<i>×${n}</i>` : ''}<small>${n ? s.why : '還沒拿到'}</small></div>`; }).join('')}</div></section>` : ''}
      ${tab === 'badges' ? `<section><h2>徽章</h2><div class="row">${badges.length ? badges.map(x => `<div class="badge"><span>${A.sticker(x.badge.id)}</span><div><b>${esc(x.badge.name)}</b><br><span class="small">${esc(x.name)}</span></div><button type="button" class="btn" data-act="homecard" data-val="${x.id}">帶回家的問題單</button></div>`).join('') : '<p class="empty">還沒有徽章。走完一座島的四關，點亮第一座燈塔吧。</p>'}</div></section>` : ''}
      ${tab === 'notes' ? `<section><h2>我的問題和回信</h2>${S.questions.length ? S.questions.map(q => `<div class="entry"><span class="when">${esc(q.date)} · ${esc(name(q.island))}</span><span class="hand big">「${esc(q.text)}」</span>${q.letter ? `<span class="small">阿卡的回信：${esc(q.letter)}</span>` : '<span class="small">回信還在路上。下次打開群島地圖就會收到。</span>'}</div>`).join('') : '<p class="empty">還沒有問題。每座島的最後一關，都可以留下一個今天還沒想完的問題。</p>'}</section>
      <section><h2>我想過的事</h2>${S.records.length ? S.records.map(r => `<div class="entry"><span class="when">${esc(r.date)} · ${esc(name(r.island))} · ${esc(r.level || '')}</span>${(r.lines || []).map(t => `<span class="hand">${esc(t)}</span>`).join('')}</div>`).join('') : '<p class="empty">這裡會記下你選了什麼、為什麼，還有想法怎麼變。</p>'}</section>` : ''}
    </div></main>`;
  if (!over) { app.innerHTML = html; return; }
  let o = document.querySelector('.diary-over');
  if (!o) {
    o = document.createElement('div'); o.className = 'diary-over'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', '我的思考日記');
    o.addEventListener('click', e => {
      const b = e.target.closest('[data-dclose],[data-dtab],[data-act]'); if (!b) return;
      fx('tap');
      if (b.hasAttribute('data-dclose')) { o.remove(); return; }
      if (b.dataset.dtab) { diary(b.dataset.dtab, true); o.scrollTop = 0; return; }
      const f = ACT[b.dataset.act]; if (f) f(b.dataset.val, b);
    });
    document.body.appendChild(o);
  }
  o.innerHTML = html;
}

/* ---------- 大人專區 ---------- */
// 上面有目錄（按了直接跳過去）；各島陪聊指南照海域分組、預設收起來，點島名才展開。
// 網址 #adults/<段落 id> 會直接跳到那一段，例如 #adults/little、#adults/a-set、#adults/g-why（島的指南會順便展開）
function adults(sec) {
  const seas = SEAS.map(s => ({ name: s.name, isles: s.isles.filter(z => z.st === 'open' && I[z.id]) })).filter(s => s.isles.length);
  const building = SEAS.some(s => s.isles.some(z => z.st === 'build'));
  const errs = errLog();
  const guide = z => { const x = I[z.id]; return `<details class="guide" id="g-${z.id}"><summary><span class="gno">${esc(z.no)}</span><span class="gnm"><b>${esc(x.name)}</b><small>「${esc(x.bigQuestion)}」</small></span></summary>
    <div class="gbody">
    <p>這座島的問題是「${esc(x.bigQuestion)}」。${esc(x.guide.story)}</p>
    <h4>可以接著問的問題</h4>
    <ol>${x.takeHome.qs.concat(x.guide.moreQs || []).map(q => `<li>${esc(q)}</li>`).join('')}</ol>
    <h4>概念小抄</h4>
    ${x.guide.concepts.map(([k, t]) => `<p><b>${esc(k)}</b>：${esc(t)}</p>`).join('')}</div></details>`; };
  const toc = [['a-how', '怎麼陪孩子玩'], errs.length && ['a-err', '問題紀錄'], ['little', '6 歲以下：大人陪玩'], ['a-set', '給大人的設定・試玩模式'], ['a-guides', '各島陪聊指南'], CLOUD.configured && ['a-rec', '孩子的遊玩紀錄']].filter(Boolean);
  const jumpA = (id, html, cls = '') => `<a href="#adults/${id}" data-jump="${id}"${cls ? ` class="${cls}"` : ''}>${html}</a>`;
  app.innerHTML = `<main class="page adult">
    <header class="hud"><a class="hb" href="#map" aria-label="回群島地圖">${ICON.back}</a><div class="title"><b>大人專區</b></div><div class="hud-r"></div></header>
    <div class="notebook">
    <nav class="atoc" id="atoc" aria-label="大人專區目錄">
      <h2>目錄</h2>
      <ol class="atoc-main">${toc.map(([id, t]) => `<li>${jumpA(id, t)}</li>`).join('')}</ol>
      <p class="atoc-sub">各島陪聊指南：點島名直接看</p>
      ${seas.map(s => `<div class="atoc-sea"><small>${esc(s.name)}</small><div class="atoc-isles">${s.isles.map(z => jumpA('g-' + z.id, esc(I[z.id].name), 'chip')).join('')}</div></div>`).join('')}
    </nav>
    <section class="asec" id="a-how">
    <h2>怎麼陪孩子玩</h2>
    <p>每座島分成四關主線（每關 3–5 分鐘）和幾個小遊戲。貼紙獎勵的是思考的方法（說出理由、守住或改變想法、換位子想、先聽懂別人），不是「選對答案」。</p>
    <h3>陪聊的三個原則</h3>
    <ul><li>多問「你怎麼知道？」「有沒有例外？」「如果換成……呢？」，少給答案。</li><li>不評對錯，只在意孩子有沒有說出理由。孩子改變想法時，問「是什麼讓你改的？」。</li><li>可以分享自己沒做到的經驗。大人說「我也不知道」，孩子會更敢想。</li></ul>
    </section>
    ${errs.length ? `<section class="asec" id="a-err"><h2>問題紀錄</h2><p class="small">遊戲卡住或出錯時，會記在這台裝置上。遇到問題時，可以把這一段截圖傳給開發的人。</p>
      <div class="errlog">${errs.slice(0, 8).map(e => `<p><b>${esc(e.t)}</b> · ${esc(e.at)} · v${esc(e.v)}<br>${esc(e.m)}${e.w ? ' · ' + esc(e.w) : ''}${e.step ? `<br>停在：${esc(e.step)}` : ''}</p>`).join('')}</div>
      <button type="button" class="btn ghost" id="errclr">清除紀錄</button></section>` : ''}
    <section class="asec" id="little">
    <h2>6 歲以下：大人陪玩</h2>
    <p>遊戲是為 7–13 歲設計的。6 歲以下、還不太識字的孩子也可以玩，但請大人坐在旁邊一起玩，選「小小思考家」。</p>
    <ul>
      <li><b>一次一關就好。</b>一關大約 3–5 分鐘，玩完就停，進度會自動存起來。不用一次玩完整座島。</li>
      <li><b>一起聽，再用自己的話講一次。</b>角色說完話，可以問孩子：「他剛剛說什麼？」聽不懂的地方，用家裡的例子講給他聽。</li>
      <li><b>選項唸給他聽。</b>每個選項旁邊都有喇叭可以再聽一次。讓孩子用說的，大人幫他點。</li>
      <li><b>要打字的地方，大人幫忙打。</b>把孩子說的話照原樣打進去，不用修飾；不想說也可以略過。</li>
      <li><b>停下來聊比玩完重要。</b>孩子對哪一題有反應，就停在那裡多聊一下，例如問「為什麼？」「如果是你呢？」。</li>
      <li><b>挑戰關和小遊戲可以先跳過。</b>主線走完就能點亮燈塔。</li>
    </ul>
    </section>
    <section class="asec" id="a-set">
    <h2>給大人的設定</h2>
    <h3>全部關卡打開</h3>
    <div class="unlock-box" id="unlockbox">${unlockHTML()}</div>
    <h3>試玩模式</h3>
    <div class="unlock-box" id="previewbox">${previewHTML()}</div>
    </section>
    <section class="asec" id="a-guides">
    <h2>各島陪聊指南</h2>
    <p class="small">點島名展開，再點一次收起來。${building && !PREVIEW ? `還在建造中的島，打開${jumpA('a-set', '試玩模式')}就看得到它們的指南。` : ''}</p>
    ${seas.map(s => `<div class="gsea"><h3>${esc(s.name)}</h3>${s.isles.map(guide).join('')}</div>`).join('')}
    <p class="small">之後每座島都會有可以下載的討論卡和更完整的概念說明。</p>
    <p class="small">關於聲音：故事角色的聲音由 AI 語音（VoAI 絕好聲創）生成；還沒有錄好的句子，會用你的裝置內建的語音朗讀。</p>
    </section>
    ${CLOUD.configured ? `<section class="asec" id="a-rec"><h2>孩子的遊玩紀錄</h2><div id="cloudrec">${cloudRecHTML()}</div></section>` : ''}
    ${jumpA('atoc', '↑ 目錄', 'totop')}
    </div></main>`;
  bindUnlock(); bindPreview();
  const nb = app.querySelector('.adult .notebook');
  nb.addEventListener('click', e => {
    const a = e.target.closest('[data-jump]'); if (!a) return;
    e.preventDefault(); fx('tap'); adultJump(a.dataset.jump, !reduce);
    try { history.replaceState(null, '', a.dataset.jump === 'atoc' ? '#adults' : '#adults/' + a.dataset.jump); } catch (er) { /* */ }
  });
  const ec = $('errclr'); if (ec) ec.addEventListener('click', () => { localStorage.removeItem(ELOG); fx('tap'); adults(); });
  if (CLOUD.user) loadPlays();
  // 目錄還看得到的時候，右下角的「↑ 目錄」先藏起來
  const tt = app.querySelector('.totop');
  if (tt && window.IntersectionObserver) { tt.classList.add('hide'); new IntersectionObserver(([en]) => tt.classList.toggle('hide', en.isIntersecting)).observe($('atoc')); }
  if (sec) setTimeout(() => adultJump(sec, false), 0);   // route() 之後會捲回最上面，所以等一下再跳
}
function adultJump(id, smooth) {
  const el = $(id); if (!el) return;
  if (el.tagName === 'DETAILS') el.open = true;
  el.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' });
}
// 按住 2 秒才生效（兒童 app 常見的家長確認），避免孩子誤觸
function holdBind(box, id, done) {
  let timer = null;
  const stop = () => { clearTimeout(timer); timer = null; const b = $(id); if (b) b.classList.remove('holding'); };
  box.addEventListener('pointerdown', e => {
    const b = e.target.closest('#' + id); if (!b) return;
    e.preventDefault(); b.classList.add('holding');
    timer = setTimeout(() => { stop(); fx('tap'); done(); }, 2000);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => box.addEventListener(ev, stop));
  box.addEventListener('contextmenu', e => { if (e.target.closest('#' + id)) e.preventDefault(); });
}
// 「全部關卡打開」只給大人：要按住 2 秒才會打開，關回去點一下就好
function unlockHTML() {
  const n = esc(kidName(curKid()));
  if (tester()) return `<p><b>${n}</b>是大人試玩用的玩家，每座島的關卡本來就都打開了。</p>`;
  return S.unlockAll
    ? `<p><b>${n}</b>現在可以不照順序玩，每座島的關卡都打開了。</p><button type="button" class="btn ghost" id="unlockoff">改回照順序玩</button>`
    : `<p>每座島的關卡要照順序玩，前一關過了才會打開下一關。想讓<b>${n}</b>直接玩後面的關卡（例如帶孩子挑某個主題聊），可以全部打開。這個設定只影響${n}。</p>
      <button type="button" class="btn hold" id="unlockon"><span class="fill" aria-hidden="true"></span><span class="lbl">按住 2 秒：全部關卡打開</span></button>`;
}
function bindUnlock() {
  const box = $('unlockbox'); if (!box) return;
  box.onclick = e => { if (e.target.closest('#unlockoff')) { fx('tap'); S.unlockAll = false; save(); box.innerHTML = unlockHTML(); toast('改回照順序玩了。'); } };
  holdBind(box, 'unlockon', () => { S.unlockAll = true; save(); box.innerHTML = unlockHTML(); toast('全部關卡打開了。'); });
}
// 試玩模式＝網址加 ?preview=all：還在建造中（還沒錄好聲音）的島也打開，給大人先玩。進去要按住 2 秒，回孩子模式點一下就好
function previewHTML() {
  const n = SEAS.reduce((c, s) => c + s.isles.filter(z => z.st === 'build').length, 0);
  if (tester()) return `<p>現在是大人試玩用的玩家（<b>${esc(kidName(curKid()))}</b>），所有島都打開了。換回孩子玩，建造中的島就會再鎖起來。</p><p class="small">想建一個試玩玩家：點右上角的頭像 → 大人：編輯孩子（或新增孩子）→ 勾「大人試玩用」。</p>`;
  if (PREVIEW) return `<p>現在是<b>試玩模式</b>：${PREVIEW === 'all' ? '還在建造中的島也都打開了' : `${esc((I[PREVIEW] || {}).name || PREVIEW)}也打開了`}，還沒錄好的句子會用裝置內建的語音唸。玩完記得回到孩子模式。</p>
      <button type="button" class="btn ghost" id="previewoff">回到孩子模式</button>`;
  if (DEV) return '<p class="small">這裡是本機或嵌入的試玩預覽，所有島本來就都打開了，不用另外開試玩模式。</p>';
  if (!n) return '<p class="small">所有島都已經開放，不需要試玩模式。</p>';
  return `<p>還沒錄好聲音的島（現在有 ${n} 座），孩子看到的是「建造中」；試玩模式會把它們打開讓大人先玩，關掉重開或從原本的網址打開，就回到孩子模式。</p>
      <button type="button" class="btn hold" id="previewon"><span class="fill" aria-hidden="true"></span><span class="lbl">按住 2 秒：試玩還在建造中的島</span></button>`;
}
function bindPreview() {
  const box = $('previewbox'); if (!box) return;
  const reopen = on => { const u = new URL(location.href); if (on) u.searchParams.set('preview', 'all'); else u.searchParams.delete('preview'); u.hash = 'map'; location.href = u.href; };
  box.onclick = e => { if (e.target.closest('#previewoff')) { fx('tap'); reopen(false); } };
  holdBind(box, 'previewon', () => { toast('打開試玩模式……'); reopen(true); });
}
function cloudRecHTML() {
  if (CLOUD.user) return '<p class="small">讀取中……</p>';
  if (CLOUD.framed) return '<p>這裡是試玩預覽，不能登入。用正式網址開啟、登入 Google 後，這裡會列出孩子每一次玩了哪一關、選了什麼、寫了什麼。</p>';
  return `<p>登入 Google 後，這裡會列出孩子每一次玩了哪一關、選了什麼、寫了什麼，換裝置也看得到。</p><div class="row"><button type="button" class="btn coral gbtn" data-act="account">${G_ICON} 用 Google 登入</button></div>`;
}
async function loadPlays() {
  const box = $('cloudrec'); if (!box || !CLOUD.user) return;
  box.dataset.loaded = '1';
  let rows = [];
  try { rows = await CLOUD.plays(80); } catch (e) { box.innerHTML = `<p class="small warn">${esc(CLOUD.error || '讀不到雲端紀錄。')}</p>`; return; }
  const when = t => { const d = new Date(t); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const who = r => { const k = r.kid && kidOf(r.kid); return k ? kidName(k) : FAM.kids.length > 1 ? '' : kidName(FAM.kids[0]); };
  const many = FAM.kids.length > 1;
  // 大人試玩用的玩家，紀錄不混在孩子的「全部」裡，點它的頭像才看得到
  const tst = r => { const k = r.kid && kidOf(r.kid); return !!(k && k.tester); };
  const tag = '<i class="ttag in">試玩</i>';
  const draw = pick => {
    const list = pick ? rows.filter(r => r.kid === pick) : rows.filter(r => !tst(r));
    const hid = pick ? 0 : rows.length - list.length;
    const n = list.length, days = new Set(list.map(r => new Date(r.played_at).toDateString())).size;
    box.innerHTML = `<p class="small">登入帳號：${esc(CLOUD.name())} · 最近 ${n} 次遊玩、${days} 天。清除遊戲進度不會刪掉這裡的紀錄。${hid ? `大人試玩的 ${hid} 次沒有算在裡面，點有「試玩」章的頭像看。` : ''}</p>` +
    (many ? `<div class="kfilter" role="group" aria-label="看哪個孩子的紀錄"><button type="button" data-pick="" aria-pressed="${!pick}">全部孩子</button>${FAM.kids.map(k => `<button type="button" data-pick="${k.id}" aria-pressed="${pick === k.id}">${avatar(k.av)}${esc(kidName(k))}${k.tester ? tag : ''}</button>`).join('')}</div>` : '') +
    (n ? list.map(r => `<div class="entry"><span class="when">${tst(r) ? tag + ' ' : ''}${esc(when(r.played_at))}${many && who(r) ? ` · <b>${esc(who(r))}</b>` : ''} · ${esc((I[r.island] || {}).name || r.island)} · ${esc(r.level_name || r.level_id)}${r.age ? ` · ${r.age === 'old' ? '10–13 歲版' : '7–9 歲版'}` : ''}</span>
      ${(r.lines || []).map(t => `<span class="hand">${esc(t)}</span>`).join('')}
      ${(r.stickers || []).length ? `<span class="small">拿到：${r.stickers.map(k => esc((A.STICKERS[k] || {}).n || k)).join('、')}</span>` : ''}</div>`).join('')
    : '<p class="empty">還沒有紀錄。玩完一關就會出現在這裡。</p>');
  };
  draw('');
  box.onclick = e => { const b = e.target.closest('[data-pick]'); if (b) { fx('tap'); draw(b.dataset.pick); } };
}

/* ---------- 點擊 ---------- */
const ACT = {
  settings, letter: letterModal, pause: pauseMenu,
  building(v) { fx('wrong'); toast(`${v}還在建造中。先去已經蓋好的島看看吧！`); },
  sail(id) {
    const isle = document.querySelector(`.isle[data-val="${id}"]`), boat = isle && isle.querySelector('.boat');
    fx('whoosh');
    if (boat && !reduce) { boat.classList.add('sail'); isle && isle.classList.add('going'); setTimeout(() => { location.hash = 'isle/' + id; }, 650); }
    else location.hash = 'isle/' + id;
  },
  node(lid) { const id = (location.hash.match(/isle\/(\w+)/) || [])[1]; if (id) nodeSheet(id, lid); },
  crewIntro() { storyIntro(); },
  intro() { const id = (location.hash.match(/isle\/(\w+)/) || [])[1]; if (id) missionCard(I[id]); },
  homecard(id) { if (I[id]) takeHome(I[id]); },
  diaryOver() { stopSpeech(); diary(null, true); },
  account: accountModal,
  kids: () => { kidsManage = false; kidsModal(); }
};
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act],[data-go]');
  if (!b || b.disabled) return;
  if (b.dataset.go) { fx('tap'); location.hash = b.dataset.go; return; }
  const f = ACT[b.dataset.act]; if (f) { if (b.dataset.act !== 'sail' && b.dataset.act !== 'building') fx('tap'); f(b.dataset.val, b); }
});
app.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button][data-act]')) { e.preventDefault(); e.target.click(); }
});

/* ---------- 路由 ---------- */
function route() {
  abortRun(); closeModals(); stopSpeech(); applyTester();
  document.querySelectorAll('.reward,.confetti,.slip.ghost,.diary-over').forEach(n => n.remove());
  const h = location.hash.slice(1) || 'map';
  const parts = h.split('/');
  document.body.dataset.screen = parts[0];
  const rid = parts[0] === 'play' || parts[0] === 'isle' ? parts[1] : parts[0];
  if (I[rid] && !isleOpen(rid)) { location.replace('#map'); toast('這座島還在建造中。先去已經蓋好的島看看吧！'); return; }
  if (parts[0] === 'play' && I[parts[1]]) playScreen(parts[1], parts[2]);
  else if (parts[0] === 'isle' && I[parts[1]]) isleMap(parts[1]);
  else if (I[parts[0]]) { location.replace('#isle/' + parts[0]); return; }
  else if (parts[0] === 'diary') diary(parts[1]);
  else if (parts[0] === 'adults' || h === 'little') adults(h === 'little' ? 'little' : parts[1]);
  else lobby();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
const start = () => { route(); if (FAM.kids.length > 1 && document.body.dataset.screen === 'map') kidsModal(true); CLOUD.start(); };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start();
}
