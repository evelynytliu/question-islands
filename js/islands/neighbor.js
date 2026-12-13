/* 鄰居島：呼嚕村和悄悄村
   大問題「和我不一樣的人，就是錯的嗎？」。概念：文化差異（習慣背後的心意）、尊重、尊重不等於什麼都可以。
   哲學家卡片：孔子「君子和而不同」；10–13 歲加上蒙田談「野蠻」。
   故事、村子、習慣全部是虛構、原創的（河馬波波、白鶴細細、河狸阿橋），不對應任何真實的國家、民族或宗教。
   不說教、不打分數：說錯話、做錯事的角色不被嘲笑，可以笑這件事，不笑這個人。
   題目寫法：直接問「你覺得」，選項寫成「立場＋因為＋理由」，開放題由角色明說沒有標準答案，新玩法先示範。
   old: true 的選項只給 10–13 歲；7–9 歲每題 2 到 3 個選項。所有 id 都加 neighbor- 前綴。 */
window.ISLANDS = window.ISLANDS || {};
(() => {
const BV = 'neighbor-beaver', HP = 'neighbor-hippo', CR = 'neighbor-crane';
const ag = (g, a) => a.filter(o => !(o && o.old) || !g.young);
// e：選項旁邊的小圖示（emoji），7–9 歲只聽也能認得
const ic = e => e ? `<span class="ic neighbor-emo" aria-hidden="true">${e}</span>` : undefined;
const opt = a => a.map(o => typeof o === 'string' ? o : { v: o.v || o.id || o.l, l: o.l || o.label, sub: o.sub, icon: ic(o.e) });
const num = n => '零一二三四五六七八九十'[n] || String(n);
// 追問完、問「還是這樣覺得嗎」之前的那句話：只說「改不改都可以」，不自己再問一次
const STAY_OR_CHANGE = g => g.young ? '想了剛剛的問題，你可以不改，也可以改。兩個都可以喔。'
  : '想了剛剛的問題，你可以守住，也可以改。只要說得出為什麼。';
// 追問的答案和原本的選擇＋理由合不合（followups 的 fit，跟 ans 一個對一個）：
// keep 撐住了原本的想法 → 阿橋肯定，不再問要不要改；shake 跟原本的想法衝突 → 先把矛盾說出來，再問；open 看不出來、自己打字 → 照原本的流程
// fit / shake 也可以照「原本的選擇」分開寫（other 這題會接在任何選擇後面）
const fitOf = (f, fa, cid) => {
  const i = (f.ans || []).indexOf(fa.v);
  if (i < 0 || !f.fit) return { fit: 'open' };
  const pick = o => Array.isArray(o) ? o : (o || {})[cid] || [];
  return { fit: pick(f.fit)[i] || 'open', line: pick(f.shake)[i] };
};
// 追問完、想法還站得住：固定的句子，每個年齡一句
const KEEP_SAY = g => g.young ? '你想得很清楚。這樣看來，你原本的想法還站得住。'
  : '你回答了這個「如果」，原本的想法也更清楚了。這樣看來，它還站得住。';

window.ISLANDS.neighbor = {
  id: 'neighbor',
  no: 'No.12',
  sea: '第三片海域',
  name: '鄰居島',
  bigQuestion: '和我不一樣的人，就是錯的嗎？',
  // tone / landmark 是 art-neighbor.js 加的：杏桃色的島、山頂兩個不一樣的碗
  isle: { shape: 'b', tone: 'neighbor-apricot', landmark: 'neighbor-bowls', map: 'neighbor' },
  host: BV,
  hostName: '阿橋',
  badge: { id: 'neighbor-badge', name: '同桌徽章', note: '兩個不一樣的碗，放在同一張桌子上' },

  land: {
    narr: '歡迎來到鄰居島。一條小河，把島分成兩半。這邊是呼嚕村，那邊是悄悄村。',
    kuai: '我知道！悄悄村的人吃飯不說話，一定是在生氣！小橡，我們站呼嚕村這邊！'
  },

  // 第一關：誰的吃法是錯的？
  think: {
    prompt: '你覺得，誰的吃法錯了？',
    choices: [
      { id: 'hulu', label: '波波錯了', sub: '吃好大聲、舔盤子', icon: 'neighbor-hulu', reasons: [
        { id: 'loud', label: '因為太大聲，會吵到別人', e: '🔊' },
        { id: 'lick', label: '因為舔盤子，不好看', e: '👅' },
        { id: 'guest', label: '因為到別人家，就要照別人家的規矩', old: true }
      ] },
      { id: 'qiao', label: '細細錯了', sub: '不說話、留一口', icon: 'neighbor-qiao', reasons: [
        { id: 'waste', label: '因為剩下來，很浪費', e: '🍜' },
        { id: 'sad', label: '因為留一口，波波的媽媽會難過', e: '😢' },
        { id: 'quiet', label: '因為一句話都不說，好像不開心', old: true }
      ] },
      { id: 'none', label: '兩個都沒錯', sub: '只是不一樣', icon: 'neighbor-none', reasons: [
        { id: 'diff', label: '因為每個村子的吃法，本來就不一樣', e: '🏘️' },
        { id: 'mean', label: '因為他們都不是故意的', e: '🙂' },
        { id: 'nohurt', label: '因為他們的吃法，沒有傷害到誰', old: true }
      ] },
      { id: 'both', label: '兩個都有一點不對', sub: '應該先問一問', icon: 'neighbor-both', old: true, reasons: [
        { id: 'ask', label: '因為他們應該先問：你們家怎麼吃？' },
        { id: 'follow', label: '因為到別人家，就要照別人家的方法' }
      ] }
    ]
  },
  // 阿橋追問理由：阿橋先說情境 ctx → 題目只問一句 q，孩子先回答 ans → 10–13 歲再聽一句 more（不用回答）→ 阿橋把話接回剛剛的選擇 → 才問要不要改
  // 一個畫面只問一個問題：問句只放在 q（題目框），ctx 裡不放問句
  // fit 跟 ans 一個對一個（keep / shake / open，見 fitOf）；shake 的答案在 shake 裡寫一整句固定的話，說出它跟原本的想法哪裡衝突
  followups: {
    loud: { ctx: '在運動場，大家大聲加油。在圖書館，大家小小聲。', q: '大聲，一定是錯的嗎？', more: '大聲對不對，是不是要看在哪裡？', ans: ['不一定，要看在哪裡', '大聲就是不好', '吃飯的時候，大聲不好'], fit: ['shake', 'keep', 'keep'], shake: ['你說，大聲不一定錯，要看在哪裡。可是你原本說，波波錯了，因為他太大聲。'] },
    lick: { ctx: '小貓吃完飯，把碗舔得乾乾淨淨。', q: '你會覺得小貓沒禮貌嗎？', more: '「好不好看」，是誰決定的？', ans: ['不會，小貓本來就這樣', '會，舔碗就是不好看', '小貓跟人不一樣'], fit: ['open', 'keep', 'keep'] },
    guest: { ctx: '可是，波波不知道悄悄村的規矩呀。沒有人跟他說過。', q: '不知道規矩，也算做錯嗎？', more: '規矩，應該由主人先說，還是客人先問？', ans: ['不知道，就不算錯', '還是算錯，可是可以原諒', '主人應該先跟他說'], fit: ['shake', 'keep', 'open'], shake: ['你說，不知道規矩，就不算錯。可是你原本說，波波錯了。'] },
    waste: { ctx: '如果細細已經吃飽了，還硬吃最後一口。結果，肚子痛了。', q: '吃飽了還硬吃，比較好嗎？', more: '吃不下還硬吃，和剩下一口，哪一個比較好？', ans: ['不好，肚子痛更糟', '還是要吃完，不要浪費', '下次少盛一點，就不會剩'], fit: ['shake', 'keep', 'keep'], shake: ['你說，硬吃到肚子痛，更糟。可是你原本說，細細錯了，因為她剩下一口。'] },
    sad: { ctx: '',q: '你怎麼知道，波波的媽媽難過了？', more: '我們常常幫別人猜心情。猜的，一定對嗎？', ans: ['是我猜的', '還沒有人問過她', '去問她，就知道了'], fit: ['shake', 'shake', 'open'], shake: ['你說，媽媽難過是你猜的。可是你原本說，細細錯了，因為波波的媽媽會難過。', '你說，還沒有人問過波波的媽媽。可是你原本說，細細錯了，因為媽媽會難過。'] },
    quiet: { man: '……我……吃飯……也不說話。……因為……我在吃。', ctx: '慢慢吃飯，也不說話。', q: '慢慢不說話，是不開心嗎？', more: '不說話，一定代表不開心嗎？', ans: ['不是，他只是在專心吃', '可能有一點不開心', '要問他才知道'], fit: ['shake', 'keep', 'open'], shake: ['你說，慢慢不說話，是在專心吃。可是你原本說，細細錯了，因為她不說話，好像不開心。'] },
    diff: { ctx: '如果有一個村子，把剩菜倒進河裡。大家都喝那條河的水。', q: '這也只是「不一樣」嗎？', more: '是不是每一種不一樣，都沒關係？', ans: ['不只是不一樣，小河會被弄髒', '這也只是不一樣', '要先問他們為什麼這樣做'], fit: ['open', 'keep', 'open'] },
    mean: { ctx: '如果你不小心，踩到別人的腳。', q: '不是故意的，要不要說對不起？', more: '「不是故意的」和「要說對不起」，可以同時都對嗎？', ans: ['要說對不起', '不是故意的，就不用說', '說一聲，對方會比較舒服'], fit: ['open', 'keep', 'open'] },
    nohurt: { ctx: '細細覺得波波好吵，耳朵有一點不舒服。', q: '這算不算傷害到她？', more: '「不舒服」和「被傷害」，一樣嗎？', ans: ['算一點點', '不算，只是不習慣', '要問細細才知道'], fit: ['shake', 'keep', 'open'], shake: ['你說，細細有一點被傷害到。可是你原本說，兩個都沒錯，因為沒有傷害到誰。'] },
    ask: { ctx: '如果問了以後，還是覺得別人的方法好奇怪。', q: '還是覺得奇怪，怎麼辦？', more: '覺得奇怪，就代表它錯了嗎？', ans: ['奇怪也沒關係，那是他家的方法', '那就是他們錯了', '再多問一點，看懂為什麼'], fit: ['keep', 'open', 'keep'] },
    follow: { ctx: '如果別人家的規矩，你真的做不到。例如你吃蝦子會過敏，規矩卻說一定要吃完。', q: '這樣，還要照規矩嗎？', more: '照別人的規矩，有沒有不能照的時候？', ans: ['不用照，身體比較重要', '還是要照，那是規矩', '先跟主人說，請他幫忙'], fit: ['shake', 'keep', 'keep'], shake: ['你說，身體比較重要，不用照規矩。可是你原本說，到別人家，就要照別人家的方法。'] },
    other: { ctx: '有一位客人來你家。他吃飯的方法，你從來沒看過。', q: '你會覺得他錯了嗎？', more: '「沒看過」和「錯」，是一樣的嗎？', ans: ['不會，只是不一樣', '會，那樣好奇怪', '我會先問他為什麼'], fit: { hulu: ['shake', 'keep', 'open'], qiao: ['shake', 'keep', 'open'], none: ['keep', 'shake', 'open'], both: ['open', 'open', 'keep'] },
      shake: { hulu: ['你說，那位客人沒有錯，只是不一樣。可是你原本說，波波錯了。'], qiao: ['你說，那位客人沒有錯，只是不一樣。可是你原本說，細細錯了。'], none: [, '你說，你會覺得那位客人錯了。可是你原本說，波波和細細都沒錯，只是不一樣。'] } }
  },
  stayWhy: [{ l: '因為阿橋說的，跟我想的不一樣', e: '🔀' }, { l: '因為我的理由，還是有道理', e: '👍' }, { l: '說不出來，可是我還是這樣想', e: '🤔' }],

  // 小遊戲：換雙眼睛（誰會這樣想？）
  eyes: {
    host: BV,
    intro: '我有兩副眼鏡。戴上誰的眼鏡，就用誰的眼睛看。',
    // demoSay 是對話框裡的字；發生的事、心裡的話已經在卡片上，遊戲念出來的時候會自己補上（畫面上不重複）
    demoSay: ['我先示範一次。', '是細細！她的村子，吃飯都安安靜靜。', '換你。聽完心裡的話，點一下想這句話的人。'],
    go: '換我試試 →',
    events: [
      { t: '波波吃麵，呼嚕呼嚕好大聲。', thoughts: [
        { who: CR, t: '好吵喔，我的耳朵嚇了一跳。', demo: true },
        { who: HP, t: '這碗麵好好吃，我好開心！', hint: '這句話，是吃麵的人心裡想的。是誰在吃麵？' }
      ] },
      { t: '細細在波波家，盤子裡留了一口麵。', old: true, thoughts: [
        { who: HP, t: '是不是我媽媽煮得不好吃？', hint: '這是哪一個人的媽媽煮的麵？' },
        { who: CR, t: '我吃得好飽，好幸福。', hint: '留下一口的是誰？她肚子飽飽的。' }
      ] },
      { t: '快快大聲說：「悄悄村錯了！」', thoughts: [
        { who: CR, t: '他都還沒來過我家，就說我錯了。', hint: '快快說的是哪一村錯了？那一村住著誰？' },
        { who: 'kuai', t: '我只是想幫波波嘛！', hint: '是誰說了這句話？他說完，心裡在想什麼？' }
      ] },
      { t: '慢慢吃一碗飯，吃了一個小時。', old: true, thoughts: [
        { who: 'kuai', t: '慢慢太慢了吧！菜都涼了！', hint: '是誰最急、最快？' },
        { who: 'man', t: '……每一口……都好好吃。……為什麼……要快？', hint: '是誰說話慢慢的、吃飯也慢慢的？' }
      ] },
      { t: '橋的兩頭，各掛了一塊「不准過來」的牌子。', same: true, thoughts: [
        { who: HP, t: '我好想去找細細玩……可是她一定還在生氣。' },
        { who: CR, t: '我好想去找波波玩……可是他一定還在生氣。' }
      ], sameSay: '咦？兩副眼鏡看到的，一模一樣！兩個人都想念對方。也都以為，對方還在生氣。' }
    ],
    allDone: '同一件事，換一副眼鏡，看起來就不一樣了。',
    after: [
      { v: 'know', l: '有用，可以知道別人在想什麼', e: '👀' },
      { v: 'fight', l: '有用，比較不會吵架', e: '🤝' },
      { v: 'me', l: '沒什麼用，我還是我', e: '🙋' },
      { v: 'ask', l: '有用，可是猜的不一定對，所以還是要問他', old: true }
    ]
  },

  // 第二關：習慣翻譯機
  translate: {
    host: BV,
    intro: '這是我做的「習慣翻譯機」。放進一個習慣，它會說出：這個習慣想說什麼。',
    demo: { t: '阿橋每天早上，敲三下橋', means: '早安！橋很穩，可以走了。', say: '我先示範。我每天早上，都在橋上敲三下：叩、叩、叩。放進翻譯機……翻譯出來了！' },
    go: '換我試試 →',
    guessAsk: '你猜，翻譯出來會是什麼？',
    habits: [
      { t: '把麵吸得呼嚕呼嚕響', who: HP, village: '呼嚕村', opts: ['我在趕時間', '好好吃！謝謝你煮的麵', '我在跟大家比賽'], a: 1,
        means: '好好吃！謝謝你煮的麵！', say: '在我們村，吸得越大聲，就是越好吃。煮麵的人聽到，就會笑。' },
      { t: '把盤子吃得亮晶晶', who: HP, village: '呼嚕村', opts: ['全部都好吃，謝謝你', '我還好餓', '我怕被罵'], a: 0,
        means: '每一口都好吃，謝謝你！', say: '吃得乾乾淨淨，是在說：每一口，我都喜歡。' },
      { t: '吃飯的時候，安安靜靜', who: CR, village: '悄悄村', opts: ['我不開心', '我在好好吃，謝謝你煮的飯', '我不喜歡你'], a: 1,
        means: '我在好好吃每一口，謝謝你！', say: '在我們村，安安靜靜，才能好好吃每一口。這是在謝謝煮飯的人。' },
      { t: '在盤子裡留下一口', who: CR, village: '悄悄村', opts: ['我吃飽了，謝謝你', '我不喜歡吃', '我要留給小狗'], a: 0,
        means: '我吃飽了，你給的好多，謝謝你！', say: '留一口，是在說：你給好多，我吃飽了。如果吃光光，主人會怕客人沒吃飽。' },
      { t: '先吃甜點，再吃飯', who: HP, village: '呼嚕村', old: true, opts: ['今天很開心，先甜一下', '我不想吃飯', '甜點會跑掉'], a: 0,
        means: '今天能一起吃飯，好開心！先甜一下！', say: '一坐下來就先吃甜的，是在說：能跟你一起吃飯，好開心。' },
      { t: '甜點留到最後才吃', who: CR, village: '悄悄村', old: true, opts: ['最好的，留到最後', '我忘記了', '甜點不好吃'], a: 0,
        means: '最好的，留到最後，慢慢說再見。', say: '最後吃甜的，是在說：最好的留到最後。吃完甜點，就是快樂地說再見。' }
    ],
    oks: ['你猜中了。', '嗯，你想的跟他一樣。'],
    misses: ['原來是這樣。猜不中也沒關係，所以才要問嘛。', '喔！跟你猜的不一樣。還好我們有問。'],
    allDone: '全部翻譯好了！把翻譯出來的紙條排在一起看看……'
  },
  sameHeart: [
    { v: 'thanks', l: '都在謝謝煮飯的人', e: '🙏' },
    { v: 'diff', l: '都不一樣，吃法剛好相反', e: '↔️' },
    { v: 'both', l: '吃法不一樣，心意卻一樣，因為都是想讓煮飯的人知道「好吃」', old: true }
  ],

  // 第二關：算不算沒禮貌？
  rude: {
    cases: [
      '到別人家吃飯，吃得呼嚕呼嚕響',
      '別人跟你說話，你轉頭就走',
      '在盤子裡留下一口',
      '笑別人吃飯的樣子很奇怪',
      '不知道別人家的規矩，不小心做錯了',
      '吃飯的時候，一句話都不說'
    ],
    youngCases: [0, 2, 3],
    rules: [
      // counter：阿橋的追問。ctx 是情境（先說），q 是題目框裡唯一的問句
      { id: 'hurt', label: '讓別人不舒服，就算沒禮貌', counter: { ctx: '細細覺得波波好吵，不舒服。可是波波其實是在說「好好吃」。', q: '波波算沒禮貌嗎？' }, ans: ['不算，他是在說好好吃', '還是算，因為細細不舒服', '要看他知不知道細細不舒服'] },
      { id: 'rule', label: '不照規矩，就算沒禮貌', sub: '規矩：大家說好要照著做的事', counter: { ctx: '細細第一次去波波家。沒有人告訴她，呼嚕村的規矩。', q: '不知道規矩，也算沒禮貌嗎？' }, ans: ['不知道，就不算', '還是算，可是可以原諒', '應該有人先告訴她'] },
      { id: 'heart', label: '心裡不尊重別人，才算沒禮貌', counter: { ctx: '可是，心裡想什麼，別人看不到。', q: '那要怎麼知道，一個人有沒有禮貌？' }, ans: ['看他怎麼做', '去問他', '其實很難知道'], old: true }
    ],
    otherCounter: { ctx: '有一件事，呼嚕村說有禮貌，悄悄村說沒禮貌。', q: '那它到底算不算沒禮貌？' },
    otherAns: ['在呼嚕村算，在悄悄村不算', '只能有一個答案', '要看在哪裡'],
    ruleStance: [
      { v: 'keep', l: '對，我還是這樣想', e: '👍' },
      { v: 'edit', l: '我想改一改', e: '✏️' },
      { v: 'many', l: '再加一句，因為禮貌可能要看在哪裡', old: true }
    ],
    // 7–9 歲改規則：點一個現成的改法就好，想自己說再打字
    youngEdits: [
      { l: '故意讓別人不舒服，才算沒禮貌', e: '😤' },
      { l: '要看在哪一個村子', e: '🏘️' },
      { l: '知道規矩還不照，才算沒禮貌', e: '📜' }
    ]
  },

  // 小遊戲：兩張餐桌找不同
  spot: {
    host: BV,
    intro: '這是呼嚕村和悄悄村的晚餐桌。有好多地方不一樣。找到了，就點一下。',
    demoSay: '我先找一個。你看甜點：呼嚕村一坐下，就先吃甜點。悄悄村吃完飯，才吃甜點。找到的地方，會圈起來。',
    go: '換我找找 →',
    diffs: [
      { k: 'sweet', l: '甜點', say: '呼嚕村先吃甜點，悄悄村最後才吃。', demo: true },
      { k: 'pot', l: '鍋子和碗', say: '呼嚕村一大鍋，大家一起舀。悄悄村一個人一個小碗。' },
      { k: 'sing', l: '唱歌還是安靜', say: '呼嚕村吃飯時唱歌。悄悄村桌上，有一個「噓」的小牌子。' },
      { k: 'seat', l: '坐的地方', say: '呼嚕村大家擠一張長椅子。悄悄村一個人一個小墊子。' },
      { k: 'tool', l: '吃飯的工具', say: '呼嚕村用長長的木叉子；悄悄村用小小的湯匙。', old: true }
    ],
    found: ['找到了！', '又一個！', '好眼力。', '這個也不一樣！'],
    allDone: '全部找到了！兩張桌子，有這麼多不一樣。'
  },
  spotAfter: [
    { v: 'none', l: '沒有錯的，只是不一樣', e: '🙆' },
    { v: 'odd', l: '有一個怪怪的，我從沒看過', e: '🤨' },
    { v: 'ask', l: '我還不知道，因為我要先問問看他們為什麼這樣', old: true }
  ],
  tryOne: [
    { v: 'pot', l: '一起吃一大鍋，好熱鬧', e: '🍲' },
    { v: 'quiet', l: '安安靜靜地吃', e: '🤫' },
    { v: 'sweet', l: '先吃甜點', e: '🍰' }
  ],

  // 第三關：橋上的晚餐
  feast: [
    { v: 'own', l: '各吃各的，用自己的方法', e: '🍽️', say: '好主意。呼嚕村的人呼嚕呼嚕，悄悄村的人安安靜靜。誰都不用改。' },
    { v: 'turn', l: '今天照呼嚕村，明天照悄悄村', e: '🔁', say: '好主意。今天先試呼嚕村的吃法，明天換悄悄村。大家都去對方家裡當一次客人。' },
    { v: 'new', l: '一起想一個新吃法', e: '✨', say: '好主意！喝湯可以呼嚕，吃飯安安靜靜。甜點放中間，想先吃就先吃！' },
    { v: 'ask', l: '先問大家最在意什麼，因為知道了才好決定', say: '好主意。波波最在意「讓煮飯的人知道好吃」，細細最在意「好好吃每一口」。原來兩個人在意的，差不多嘛。', old: true }
  ],
  river: {
    opts: [
      { v: 'stop', l: '請他們別再倒，小河和魚都髒了', e: '🐟', say: '你分出來了。吃得大聲，只是不一樣。把小河弄髒，會傷害別人。' },
      { v: 'keep', l: '要尊重，那是他們的老習慣', e: '🙇', say: '老習慣，真的很重要。可是……想一想河裡的小魚。', ask: '如果你是小魚，每天喝這樣的水，你會怎麼想？', ans: ['好臭，我不想喝', '沒關係，我習慣了', '我想請他們別再倒了'], counter: true },
      { v: 'help', l: '一起想別的辦法餵魚', e: '💡', say: '請魚吃飯，是好心。好心可以留下來。倒進河裡的方法，可以換一換。' },
      { v: 'some', l: '要看情況，因為倒一點點，可能沒關係', say: '倒一點點……我在想……一百家、一千家……每一家……都倒一點點……', ask: '如果一百家、一千家，每一家都倒一點點，小河會怎麼樣？', ans: ['會變得好髒', '還是沒關係', '要看小河有多大'], counter: true, old: true }
    ],
    again: [
      { v: 'stay', l: '對，老習慣也要尊重', e: '🙇' },
      { v: 'change', l: '我想改，小魚也很重要', e: '🐟' }
    ],
    againSome: [
      { v: 'stay', l: '對，我還是這樣想，因為一點點真的不多' },
      { v: 'change', l: '我想改一下，因為大家都倒一點點，就會變很多' }
    ],
    tell: [
      { v: 'kind', l: '說：「小河變臭了。我們一起想辦法，好嗎？」', e: '😊', say: '這樣說，他們知道小河怎麼了。也知道，你想幫忙。' },
      { v: 'wrong', l: '說：「你們錯了，快改掉！」', e: '😠', say: '你說得很直接。可是先說「錯」，他們可能只聽到「錯」。先說小河怎麼了，他們比較聽得進去。' },
      { v: 'why', l: '先問：「為什麼要倒進河裡？」', e: '❓', say: '先問為什麼，就像翻譯機一樣。聽懂了，再一起想辦法。' }
    ],
    ideas: [
      { v: 'basin', l: '用大盆子餵魚，不倒進河裡', e: '🪣' },
      { v: 'less', l: '下次少煮一點', e: '🥄' },
      { v: 'share', l: '吃不完的，分給鄰居', e: '🎁' }
    ]
  },
  // 10–13 歲：悄悄村的規矩，只管自己村的人
  hush: [
    { v: 'say', l: '可以說，因為細細肚子痛，她也被這個規矩傷害了', say: '你看到了：這個規矩，讓細細痛了也不敢說。' },
    { v: 'theirs', l: '不可以說，因為那是悄悄村自己的事', say: '你很小心，不想隨便管別人的村子。這也是一種尊重。' },
    { v: 'askher', l: '先問細細怎麼想，因為她自己最知道', say: '先問細細。最知道痛不痛的，是她自己。' }
  ],

  // 挑戰：可以，還是不行？
  fence: {
    host: BV,
    intro: '我寫了好多張習慣卡。每一張，你覺得是「只是不一樣」，還是「會傷害人」？',
    demo: { at: 0, say: '我先示範一張。「吃麵吃得呼嚕呼嚕響」——有人受傷嗎？沒有。所以我放在「只是不一樣」。' },
    go: '換我放放看 →',
    turn: '換你。每一張都先想一想：有沒有人會受傷、生病，或是被笑。',
    bins: {
      ok: { l: '只是不一樣', sub: '沒有人受傷，可以尊重' },
      stop: { l: '會傷害人', sub: '要好好說出來' },
      ask: { l: '還不確定', sub: '先問問看' }
    },
    cards: [
      { t: '吃麵吃得呼嚕呼嚕響', ok: ['ok'], demo: true },
      { t: '吃不完的菜，倒進大家喝水的小河', ok: ['stop'], hint: '如果你是小魚，每天喝這樣的水呢？' },
      { t: '盤子裡，故意留下一口', ok: ['ok', 'ask'], hint: '留一口，有讓誰受傷、生病、被笑嗎？如果沒有，它可能只是跟你不一樣。' },
      { t: '吃最慢的人，大家一起笑他', ok: ['stop'], hint: '如果被笑的是慢慢，他心裡會怎麼樣？' },
      { t: '先吃甜點，再吃飯', ok: ['ok', 'ask'], hint: '先吃甜的，有讓誰受傷嗎？' },
      { t: '吃飯前，要先唱一首長長的歌', ok: ['ok', 'ask'], old: true, hint: '唱歌，有讓誰受傷嗎？等一下下，菜還是熱的。' },
      { t: '小孩肚子痛，吃飯的時候也不准說', ok: ['stop'], old: true, hint: '如果你是那個肚子痛的小孩呢？' },
      { t: '客人一定要把主人夾的菜全部吃完', ok: ['ask', 'stop'], old: true, hint: '如果那位客人，吃這道菜會過敏呢？' },
      { t: '一家人吃飯的時候，都不說話', ok: ['ok', 'ask'], old: true, hint: '不說話，有讓誰受傷嗎？還是你想先問問他們？' }
    ],
    oks: ['放好了。', '嗯，有想過。', '好。', '叮！'],
    allDone: '全部放好了！'
  },
  respect: [
    { v: 'nolaugh', l: '尊重是：不笑別人不一樣', e: '🙂' },
    { v: 'yes', l: '尊重是：什麼都說好', e: '👌', say: '什麼都說好……那「倒進小河」也說好嗎？尊重，好像不是什麼都說好。' },
    { v: 'listen', l: '尊重是先聽懂，也可以有理由地說「不行」，因為我把對方當朋友', old: true }
  ],

  // 第四關：四拍討論
  fourbeat: {
    kuai1: '我想到了！以後全島的人，都用一樣的方法吃飯！這樣就不會吵架了！',
    guessAsk: '猜猜看，快快為什麼這樣想？',
    guesses: ['因為他怕大家又吵架', '因為他覺得一樣比較簡單'],
    kuai2: '……兩個都是啦。吵架好可怕，我不喜歡。',
    man1: '……都一樣……就不會吵。……可是……我就吃不到……呼嚕村的麵……也聽不到……悄悄村的安靜了。',
    agreeAsk: '你同意哪幾句？可以點好幾個。',
    agrees: [
      { who: '快快', t: '吵架很可怕' },
      { who: '快快', t: '大家都一樣，比較簡單' },
      { who: '慢慢', t: '不一樣，才有好多好東西' }
    ],
    disagreeKuai: '你不同意我，可是你有聽懂我在說什麼。',
    disagreeMan: '你……不同意我……可是……你有聽懂我。'
  },
  philo: {
    name: '孔子',
    host: BV,
    front: '兩千五百多年前，中國有一位老師，叫孔子。他說：「君子和而不同。」意思是：跟大家和和氣氣，不用每件事都一樣。',
    older: '四百多年前，法國有一位哲學家叫蒙田。他發現：大家常常把「跟自己的習慣不一樣」的，叫做「野蠻」。其實，那可能只是我們沒看過，還不懂。',
    back: '你同意孔子說的嗎？',
    opts: [
      { v: 'yes', l: '同意，不一樣也能當好朋友', e: '🤝' },
      { v: 'no', l: '不同意，太不一樣會一直吵架', e: '💢' },
      { v: 'part', l: '同意一部分，有些不一樣要說出來', e: '🤏' }
    ]
  },

  // 6. 帶回家的問題
  takeHome: {
    title: '鄰居島的問題單',
    qs: [
      '你家吃飯有什麼習慣，是別人家可能沒有的？',
      '有沒有一次，你覺得別人很奇怪，後來才知道他為什麼這樣做？',
      '和我不一樣的人，就是錯的嗎？什麼時候，不一樣也要說「不行」？',
      '大人分享：你去別人家、或是去別的地方，有沒有遇過不一樣的規矩？那時候怎麼辦？',
      '尊重一個人，是不是什麼都要跟他說好？'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '鄰居島被一條小河分成兩個村子。呼嚕村吃麵要吸得呼嚕響、把盤子吃得亮晶晶；悄悄村吃飯安安靜靜、在盤子裡留一口。小河馬波波和小白鶴細細到對方家吃飯，都覺得對方沒禮貌，橋的兩頭掛上了「不准過來」的牌子。孩子先說誰錯了，再用「習慣翻譯機」發現：兩村的吃法剛好相反，想說的卻都是「謝謝煮飯的人」。最後在橋上的晚餐，孩子碰到一個會傷害別人的老習慣（把吃不完的菜倒進大家喝水的小河），要想想：尊重，是不是什麼都說好？兩個村子、所有習慣都是虛構的，不對應任何真實的國家或民族。',
    moreQs: ['孩子說別人「好奇怪」「好噁心」的時候，可以先問：你覺得他為什麼這樣做？我們可以怎麼問他？', '「只是不一樣」和「會傷害人」，要怎麼分？可以一起想一個家裡或學校的例子。'],
    concepts: [
      ['文化差異', '不同的家庭、地方，會用不同的方法做同一件事。習慣常常有理由，也常常藏著心意：呼嚕村大聲吸麵、悄悄村安靜吃飯，都是在謝謝煮飯的人。先問「為什麼」，比先說「錯」更容易聽懂別人。'],
      ['和而不同', '《論語》：「君子和而不同，小人同而不和。」可以和睦相處，不必事事相同；反過來，表面上都一樣，卻不一定真的和氣。快快想讓全島「都用同一種方法吃飯」，就是可以拿來討論的例子。'],
      ['蒙田談「野蠻」', '法國哲學家蒙田（Michel de Montaigne）在〈論食人族〉裡說：每個人都把不合自己習慣的事，叫做野蠻。提醒我們：覺得別人奇怪之前，先想想是不是自己還沒看懂。'],
      ['尊重不等於什麼都可以', '尊重是把對方當一回事：認真聽、先懂他的理由，也可以有理由地說「不行」。分界的線索是：有沒有人因此受傷、生病或被笑？傷害別人的（倒髒小河）、傷害自己人的（不舒服也不准說）、沒得選的人（客人過敏也要吃完），都值得好好說出來。說的時候，說發生了什麼事，不罵人；心意可以留下，方法可以換。'],
      ['換位思考', '小遊戲「換雙眼睛」讓孩子猜：同一件事，在不同的人眼裡是什麼樣子。最後一題兩個人想的一模一樣，提醒孩子：吵架的兩個人，常常都在想念對方。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: BV,
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '習慣': ['為什麼每一家的習慣都不一樣？', '如果全世界的人，習慣都一模一樣，會怎麼樣？', '我怎麼知道一個習慣背後，藏著什麼心意？', '我家的習慣，算不算一種「文化」？'],
      '禮貌': ['為什麼有禮貌的方法，每個地方都不一樣？', '如果我不知道別人的規矩，做錯了怎麼辦？', '我怎麼知道別人覺得我沒禮貌？', '吃飯很大聲，算不算沒禮貌？'],
      '尊重': ['為什麼要尊重跟我不一樣的人？', '如果別人的習慣會傷害人，還要尊重嗎？', '我怎麼知道自己是在尊重別人？', '不同意別人，算不算不尊重？'],
      '朋友': ['為什麼跟我不一樣的人，也可以當好朋友？', '如果好朋友跟我想的完全相反，怎麼辦？', '我怎麼知道朋友在生我的氣？', '吵架以後和好，算不算更好的朋友？']
    },
    letters: [
      '我把你的問題送到鄰居島。阿橋在橋上想了三天，請我回你一個問題：你家有沒有一個習慣，你從來沒想過為什麼？去問問看吧。',
      '波波和細細一起讀了你的問題。波波讀得好大聲，細細讀得好小聲。他們想問你：你有沒有一個朋友，跟你很不一樣，卻跟你很要好？',
      '慢慢看了你的問題，想到湯都涼了。醒來他說，他想問你：如果有人覺得你的習慣很奇怪，你希望他怎麼問你？'
    ]
  },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。 */
  levels: [
    {
      id: 'dinner', main: true, no: 1, name: '不准過橋！', mins: 5, pos: [160, 420], stickers: ['neighbor-both', 'reason', 'hold', 'change'],
      desc: '波波和細細，去對方家吃飯。吃完，都覺得對方沒禮貌。橋上掛起了「不准過來」的牌子。',
      async run(g, x) {
        g.scene('neighbor-bridge', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 190, from: 'left' });
        await g.narr('歡迎來到鄰居島。一條小河，把島分成兩半。');
        await g.narr('這邊是呼嚕村，那邊是悄悄村。');
        g.enter(BV, { x: 300, foot: 236, from: 'right' });
        await g.say(BV, '我是阿橋，這座橋是我蓋的。兩個村子的人，每天都走我的橋。');
        await g.narr('今天晚上，呼嚕村的小河馬波波，去朋友家吃飯。');
        await g.narr('朋友是悄悄村的小白鶴，細細。');

        g.clearCast();
        g.scene('neighbor-qiao', 2);
        g.enter(HP, { x: 200, from: 'left' });
        g.enter(CR, { x: 420, from: 'right', flip: true });
        await g.narr('細細家吃飯，安安靜靜的。只聽到湯匙「叮」一聲。');
        g.pose(HP, { slurp: true }); g.fx('gulp');
        g.scribble('slurp', '呼嚕——呼嚕嚕——！', 110, 64, -6);
        await g.say(HP, '呼嚕——呼嚕嚕——！', { note: '吸麵' });
        g.unprop('slurp');
        g.pose(HP, {});
        g.prop('plate1', g.A.neighborPlate('clean'), { x: 248, y: 198, w: 70, cls: 'pop' });
        await g.narr('波波吸麵，吸得好大聲。吃完，還把盤子舔得亮晶晶。');
        g.emote(CR, 'sweat');
        await g.say(CR, '波波……你怎麼這樣吃？好沒禮貌。', { note: '小小聲' });
        g.emote(HP, '?');
        await g.say(HP, '沒禮貌？我是在說「好好吃」耶！');

        g.clearCast();
        g.scene('neighbor-hulu', 2);
        g.enter(HP, { x: 170, from: 'left' });
        g.enter(CR, { x: 420, from: 'right', flip: true });
        await g.narr('第二天，換細細去波波家。波波的媽媽，煮了一大鍋麵。');
        g.prop('plate2', g.A.neighborPlate('bite'), { x: 300, y: 178, w: 70, cls: 'pop' });
        await g.narr('細細安安靜靜地吃。最後，盤子裡留下一口。');
        g.emote(HP, '!'); g.hop(HP);
        await g.say(HP, '細細！你怎麼不吃完？我媽媽會以為，你不喜歡！', { note: '好著急' });
        g.pose(CR, { sad: true });
        await g.say(CR, '我……我是在說「我吃飽了」……', { note: '低下頭' });
        await g.narr('兩個人都覺得：「是你錯了！」');

        g.clearCast();
        g.scene('neighbor-bridge', 1);
        g.prop('signL', g.A.neighborSign('悄悄村的人，不准過來！', '#D9826A'), { x: 172, y: 150, w: 100, cls: 'pop' });
        g.prop('signR', g.A.neighborSign('呼嚕村的人，不准過來！', '#7FA6B8'), { x: 340, y: 150, w: 100, cls: 'pop' });
        g.enter('kid', { x: 70, from: 'left' });
        await g.narr('隔天早上，橋的兩頭，各多了一塊牌子。');
        let found = 0;
        await g.find({
          prompt: '橋上有東西。點點看！',
          spots: [
            { id: 'l', x: 166, y: 146, w: 112, h: 92, label: '左邊的牌子', on: async () => {
              found++; g.move('kid', 120);
              await g.narr('左邊是呼嚕村的牌子。上面寫：「悄悄村的人，不准過來！」');
            } },
            { id: 'r', x: 334, y: 146, w: 112, h: 92, label: '右邊的牌子', on: async () => {
              found++;
              await g.narr('右邊是悄悄村的牌子。上面寫：「呼嚕村的人，不准過來！」');
            } },
            { id: 'b', x: 250, y: 232, w: 100, h: 50, label: '橋的中間', on: async () => {
              found++;
              g.enter(BV, { x: 300, foot: 236, from: 'right' });
              g.emote(BV, 'sweat');
              await g.say(BV, '哎呀，兩頭都不能走了。我的橋，沒有人過了。', { note: '抓抓頭' });
            } }
          ]
        });
        g.note(`我去了波波家和細細家，也在橋上找到 ${found} 個地方：兩塊「不准過來」的牌子，還有發愁的阿橋。`);
        await g.sticker('neighbor-both');

        g.enter('kuai', { x: 200, from: 'left' });
        g.emote('kuai', '!'); g.hop('kuai');
        await g.say('kuai', '我知道！是悄悄村錯了！吃東西，就是要吃乾淨！對吧，小橡？');
        g.enter('man', { x: 470, from: 'right', flip: true });
        await g.say('man', '……你怎麼知道……誰錯了？');
        g.look(BV);
        await g.say(BV, '小問，兩家你都去過了。你來幫我想想。');
        await g.say(BV, '這題沒有標準答案。你怎麼想，就怎麼說。', { note: '很認真' });
        const c = await g.choose({
          key: 'choice', prompt: x.think.prompt, big: true,
          opts: ag(g, x.think.choices).map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.icon] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);
        // 第一次出現「理由」：用孩子的話說清楚
        await g.say(BV, '說出你「為什麼」這樣想，就是你的理由。');
        const r = await g.choose({
          key: 'reason', prompt: `你為什麼覺得「${ch.label}」？`,
          opts: opt(ag(g, ch.reasons)),
          other: { l: '我有別的理由……', ph: '因為……' }
        });
        g.mem.reason = r.l;
        g.note(`誰的吃法錯了？我選「${ch.label}」：${r.l}。`);
        await g.sticker('reason');

        await g.say(BV, '嗯。我想問你一個「如果」。');
        const f = x.followups[r.v] || x.followups.other;
        if (f.man) await g.say('man', f.man);
        if (f.ctx) await g.say(BV, f.ctx);
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const fa = await g.choose({ who: BV, prompt: f.q, opts: f.ans, other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`阿橋問我：「${f.ctx}${f.q}」我說：${fa.l}。`);
        const fit = fitOf(f, fa, ch.id);
        let st;
        if (fit.fit === 'keep') {
          // 回答撐住了原本的想法：肯定孩子，這一段就結束，不再問要不要改
          await g.say(BV, `你說：「${fa.l}」。嗯，我懂了。`);
          await g.say(BV, KEEP_SAY(g));
          g.note(`被阿橋追問之後，我守住原本的想法「${ch.label}」：${fa.l}。`);
          await g.sticker('hold');
        } else if (fit.fit === 'shake' && fit.line) {
          // 回答跟原本的想法衝突：先把矛盾說出來（一整句固定的話），再問要不要改
          await g.say(BV, fit.line);
          await g.say(BV, STAY_OR_CHANGE(g));
          st = await g.choose({
            key: 'stance', prompt: '想到這裡，你要改一改嗎？',
            opts: [{ v: 'stay', l: `不改，我還是覺得「${ch.label}」`, icon: ic('👍') }, { v: 'change', l: '我想改一改', icon: ic('✏️') }]
          });
        } else {
          await g.say(BV, `你說：「${fa.l}」。嗯，我懂了。`);
          if (!g.young && f.more) await g.say(BV, `再多想一步：${f.more}這個不用回答我，放在心裡想就好。`);
          // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
          await g.say(BV, g.young ? `我們回到剛剛。你剛剛說：「${ch.label}」。`
            : `我們回到剛剛的兩張餐桌。你剛剛選了「${ch.label}」，理由是「${r.l}」。`);
          // 這裡不再問一次：問句只放在下一個畫面的題目框
          await g.say(BV, STAY_OR_CHANGE(g));
          st = await g.choose({
            key: 'stance', prompt: `你還是覺得「${ch.label}」嗎？`,
            opts: [{ v: 'stay', l: `對，我還是覺得「${ch.label}」`, icon: ic('👍') }, { v: 'change', l: '我想改一改', icon: ic('✏️') }]
          });
        }
        if (!st) {
          // keep：上面已經收尾了
        } else if (st.v === 'stay') {
          const w = await g.choose({ prompt: '你為什麼還是這樣想？', opts: opt(x.stayWhy), other: { l: '我自己說……', ph: '因為……' } });
          await g.say(BV, '你想了一下，守住了，也說出了理由。');
          g.note(`被阿橋追問之後，我守住原本的想法「${ch.label}」：${w.l}。`);
          await g.sticker('hold');
        } else {
          // 「改成」不列出剛剛選的那一個
          const nc = await g.choose({ prompt: '你想改成哪一個？', opts: ag(g, x.think.choices).filter(o => o.id !== ch.id).map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.icon] })) });
          g.mem.choice = nc.v;
          const nr = await g.choose({
            prompt: `你為什麼覺得「${nc.l}」？`,
            opts: opt(ag(g, x.think.choices.find(o => o.id === nc.v).reasons)),
            other: { l: '我有別的理由……', ph: '因為……' }
          });
          g.mem.reason = nr.l;
          await g.say(BV, '你想了一下，改了，也說得出為什麼改。');
          g.note(`被阿橋追問之後，我改成「${nc.l}」：${nr.l}。`);
          await g.sticker('change');
        }
        await g.say('kuai', '……那我先站在橋這邊。等你們想清楚，再告訴我。', { note: '抱著小橡' });
      }
    },
    {
      id: 'eyes', bonus: true, name: '換雙眼睛', mins: 3, pos: [316, 404], needs: ['dinner'], stickers: ['neighbor-eyes'],
      desc: '小遊戲：戴上別人的眼鏡。猜猜看，這句心裡的話是誰想的？',
      async run(g, x) {
        g.scene('neighbor-bridge', 1);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(BV, { x: 300, foot: 236, from: 'right', pose: { glasses: true } });
        await g.say(BV, '小問，你看，我做了兩副眼鏡！');
        await g.say(BV, '戴上誰的眼鏡，就能用誰的眼睛看。我們來玩「這是誰想的？」');
        const e = x.eyes;
        const log = await g.game('neighbor-eyes', Object.assign({}, e, { events: ag(g, e.events) }));
        const a = await g.choose({ who: BV, key: 'eyesAfter', prompt: '你覺得，借別人的眼睛看看，有用嗎？', opts: opt(ag(g, e.after)) });
        if (a.v === 'me') await g.say(BV, '你說得對，我們都還是自己。眼鏡只能借一下下。借一下下，也很好。');
        else await g.say(BV, '我也這樣想。不過，眼鏡只能幫我們猜。最準的，是去問他本人。');
        const tries = log.filter(l => l.tries > 1).length;
        g.note(`換雙眼睛：我猜了 ${log.length} 句心裡的話是誰想的${tries ? `（有 ${tries} 句想了第二次）` : ''}。戴上別人的眼鏡：${a.l}。`);
        await g.sticker('neighbor-eyes');
      }
    },
    {
      id: 'why', main: true, no: 2, name: '習慣翻譯機', mins: 5, pos: [252, 322], needs: ['dinner'], stickers: ['neighbor-heart', 'stamp'],
      desc: '吵架以前，要先問：「你為什麼這樣吃？」阿橋的翻譯機，會說出習慣想說的話。',
      async run(g, x) {
        g.scene('neighbor-bridge', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('man', { x: 190, from: 'left' });
        g.enter(BV, { x: 300, foot: 236, from: 'right' });
        await g.say(BV, '吵架之前，有一件事，還沒有人做。');
        await g.say('man', '……問。……問他們……為什麼……這樣吃。');
        await g.say(BV, '對。我們去兩個村子問一問。我還帶了一台機器！');
        // 第一次出現「習慣」：用孩子的話說清楚
        await g.say(BV, '每個村子，都有自己的習慣。習慣，就是大家每天都這樣做的事。');
        const first = await g.choose({ prompt: '你想先去哪一村問？', opts: [{ v: 'hulu', l: '先去呼嚕村，問波波', icon: g.A.icons['neighbor-hulu'] }, { v: 'qiao', l: '先去悄悄村，問細細', icon: g.A.icons['neighbor-qiao'] }] });
        const T = x.translate;
        let habits = ag(g, T.habits);
        if (first.v === 'qiao') habits = habits.filter(h => h.who === CR).concat(habits.filter(h => h.who !== CR));
        const log = await g.game('neighbor-translate', Object.assign({}, T, { habits }));
        // 紙條這時已經收起來了；題目要讓兩個選項（「都在謝謝」、「都不一樣」）都答得上
        const same = await g.choose({ who: BV, key: 'sameHeart', prompt: `剛剛那${num(log.length)}張紙條，你發現了什麼？`, opts: opt(ag(g, x.sameHeart)) });
        if (same.v === 'diff') await g.say(BV, '吃法，真的剛好相反。可是你再看一次紙條……每一張，都在說「謝謝」呢。');
        else await g.say(BV, '你看出來了。吃法剛好相反，可是都在說：「謝謝煮飯的人」。');
        g.clearCast();
        g.scene('neighbor-bridge', 1);
        g.enter(HP, { x: 150, from: 'left' });
        g.enter(CR, { x: 460, from: 'right', flip: true });
        await g.say(HP, '原來……你留一口，是在說謝謝。', { note: '小聲' });
        await g.say(CR, '原來……你呼嚕呼嚕，也是在說謝謝。', { note: '小聲' });
        g.emote(HP, 'heart'); g.emote(CR, 'heart');
        const guessed = log.filter(l => l.hit).length;
        g.note(`習慣翻譯機：我翻譯了 ${log.length} 個習慣，猜中 ${guessed} 個。我發現：${same.l}。`);
        await g.sticker('neighbor-heart');

        g.clearCast();
        g.scene('neighbor-bridge', 2);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(BV, { x: 300, foot: 236, from: 'right' });
        await g.say(BV, '那「沒禮貌」，到底是什麼？我寫了幾張卡片。');
        const E = x.rude;
        const cases = g.young ? E.youngCases.map(i => E.cases[i]) : E.cases;
        await g.say(BV, `這${num(cases.length)}張卡片，算不算沒禮貌？選一個章，蓋下去。沒有標準答案喔。`);
        const marks = await g.game('stamp', {
          cases, host: BV, labels: ['不算', '算', '看情況'],
          intro: '算不算沒禮貌？選一個章，蓋下去！', fin: '交給阿橋 →',
          quips: ['嗯哼。', '記下了。', '有意思……', '好，下一張。', '喔？', '最後一張！']
        });
        const maybe = marks.filter(m => m === '看情況').length;
        await g.say(BV, maybe >= 2 ? `你蓋了 ${maybe} 個「看情況」。原來，要看是什麼情況。` : '蓋好了！我看看……嗯哼。');
        const rule = await g.choose({
          key: 'rule', who: BV, prompt: '那你覺得，怎樣才算沒禮貌？',
          opts: opt(ag(g, E.rules)),
          other: { l: '我自己訂一條規則……', ph: '沒禮貌是……' }
        });
        g.emote(BV, '!');
        const ru = E.rules.find(o => o.id === rule.v);
        const ctr = ru ? ru.counter : E.otherCounter;
        // 情境先說，題目框只放一句問句
        await g.say(BV, ctr.ctx);
        g.emote('kid', '?');
        const ra = await g.choose({ who: BV, prompt: ctr.q, opts: ru ? ru.ans : E.otherAns, other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`阿橋問我：「${ctr.ctx}${ctr.q}」我說：${ra.l}。`);
        await g.say(BV, `你說：「${ra.l}」。嗯，我懂了。`);
        await g.say(BV, `我們回到你的規則。你剛剛說：「${rule.l}」。`);
        await g.say(BV, STAY_OR_CHANGE(g));
        const rs = await g.choose({ key: 'ruleStance', prompt: `你還是覺得「${rule.l}」嗎？`, opts: opt(ag(g, E.ruleStance)) });
        let ruleText = rule.l;
        if (rs.v === 'edit' && g.young) {
          // 7–9 歲不用打字：點一個改法；想自己說，再選「我自己說」
          const ye = await g.choose({ who: BV, prompt: '你想怎麼改？', opts: opt(E.youngEdits), other: { l: '我自己說……', ph: '沒禮貌是……' } });
          ruleText += ` → 改成：${ye.l}`;
        } else if (rs.v === 'edit') {
          const t = await g.write({ prompt: '把規則改一改：沒禮貌是……', ph: g.young ? '沒禮貌是……' : '沒禮貌是……，可是……', sayOut: true });
          ruleText += t ? ` → 改成：${t}` : '（我用說的改了規則）';
        }
        if (rs.v === 'many') ruleText += '（禮貌可能要看在哪裡）';
        await g.say(BV, '什麼叫禮貌……我蓋了一輩子的橋，還在想。', { note: '笑笑地把卡片收好' });
        g.note(`算不算沒禮貌：我蓋了 ${marks.length} 個章。我覺得沒禮貌是：${ruleText}`);
        await g.sticker('stamp');
      }
    },
    {
      id: 'spot', bonus: true, name: '兩張餐桌找不同', mins: 3, pos: [334, 232], needs: ['why'], stickers: ['neighbor-spot'],
      desc: '小遊戲：兩個村子的晚餐桌，有好多不一樣。你找得到幾個？',
      async run(g, x) {
        g.scene('neighbor-bridge', 1);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(BV, { x: 300, foot: 236, from: 'right' });
        await g.say(BV, '我把兩個村子的晚餐桌，畫成了兩張圖。');
        const S = x.spot;
        const log = await g.game('neighbor-spot', Object.assign({}, S, { diffs: ag(g, S.diffs) }));
        const a = await g.choose({ who: BV, key: 'spotAfter', prompt: `找到${num(log.length)}個不一樣！你覺得，有哪一個是錯的嗎？`, opts: opt(ag(g, x.spotAfter)) });
        if (a.v === 'odd') await g.say(BV, '沒看過的東西，常常會覺得怪怪的。怪怪的，不一定就是錯的。我們可以先好奇。');
        else if (a.v === 'ask') await g.say(BV, '先問為什麼，再決定。這樣想事情，很穩。');
        else await g.say(BV, '只是習慣不一樣。不一樣的地方，也可以很好玩。');
        const t = await g.choose({ prompt: '你最想試試哪一個吃法？', opts: opt(x.tryOne) });
        await g.say(BV, '下次來鄰居島，就試試看吧！');
        g.note(`兩張餐桌找不同：我找到 ${log.length} 個不一樣（${log.join('、')}）。${a.l}。我最想試試：${t.l}。`);
        await g.sticker('neighbor-spot');
      }
    },
    {
      id: 'feast', main: true, no: 3, name: '橋上的晚餐', mins: 5, pos: [118, 214], needs: ['why'], stickers: ['neighbor-keep', 'neighbor-speak'],
      desc: '兩個村子在橋上，一起吃晚餐。吃完，一個老習慣讓小河變臭了。',
      async run(g, x) {
        g.scene('neighbor-bridge', 1);
        g.enter('kid', { x: 70, from: 'left' });
        g.enter(HP, { x: 175, from: 'left' });
        g.enter(BV, { x: 300, foot: 236, from: 'right' });
        g.enter(CR, { x: 450, from: 'right', flip: true });
        await g.narr('波波和細細，一起把橋上的牌子拿下來了。');
        await g.say(BV, '兩個村子要和好了！大家要在我的橋上，一起吃晚餐！');
        g.emote(BV, 'sweat');
        await g.say(BV, '可是……兩個村子的吃法，剛好相反。');
        await g.say(BV, '這題沒有標準答案。');
        const f = await g.choose({ who: BV, key: 'feast', prompt: '你覺得，橋上的晚餐要怎麼吃？', opts: opt(ag(g, x.feast)), other: { l: '我有別的辦法……', ph: '我覺得……' } });
        g.mem.feast = f.l;
        await g.say(BV, (x.feast.find(o => o.v === f.v) || {}).say || '好主意。我們就這樣試試看！');

        g.clearCast();
        g.scene('neighbor-feast', 3);
        g.enter('kid', { x: 80, from: 'left' });
        g.enter('kuai', { x: 180, from: 'left' });
        g.enter(HP, { x: 330, foot: 236, from: 'right', pose: { happy: true } });
        g.enter(CR, { x: 470, from: 'right', flip: true });
        await g.narr('晚上，橋上掛滿了燈。兩個村子的人，坐在同一張長桌子旁。');
        g.fx('gulp'); g.scribble('try', '呼……嚕？', 400, 70, 5);
        await g.narr('細細試著吸了一口麵：「呼……嚕？」大家都笑了，她也笑了。');
        g.unprop('try');
        g.hop('kuai');
        await g.say('kuai', '我也試試安安靜靜地吃！……………………', { note: '憋氣' });
        await g.say('kuai', '噗哈！我做不到啦！小橡，你幫我安靜！');

        await g.narr('吃完了。呼嚕村的人，把剩菜嘩啦嘩啦倒進小河。');
        g.fx('whoosh');
        g.pose(HP, {});
        await g.say(HP, '這是我們村的老習慣，叫「請魚吃飯」。吃不完的，就倒給小河。');

        g.clearCast();
        g.scene('neighbor-river', 1);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter(CR, { x: 440, from: 'right', flip: true, pose: { sad: true } });
        g.prop('fish', g.A.neighborFish(true), { x: 260, y: 236, w: 80, cls: 'pop' });
        await g.narr('小河往下流，流到了悄悄村。');
        await g.say(CR, '我們村的人，每天都喝小河的水。最近，水好臭。小魚也肚子痛。');
        g.enter('kuai', { x: 190, from: 'left' });
        g.emote('kuai', '?');
        await g.say('kuai', '可是……不一樣的習慣，要尊重啊？');
        // 第一次出現「尊重」：快快用孩子的話說
        await g.say('kuai', '尊重，就是不笑它，也不叫它改！');
        g.enter('man', { x: 330, foot: 250, from: 'right' });
        await g.say('man', '……我在想……尊重……是不是……什麼都要……說好。');
        const R = x.river;
        const rv = await g.choose({ key: 'river', prompt: '把剩菜倒進小河，你覺得也要尊重嗎？', opts: opt(ag(g, R.opts)), other: { l: '我自己說……', ph: '我覺得……' } });
        const ro = R.opts.find(o => o.v === rv.v);
        await g.say('man', ro ? ro.say : '……嗯。……我在想……如果我是……河裡的小魚。');
        let riverText = rv.l;
        if (ro && ro.counter) {
          // 先讓孩子回答慢慢的問題，再接回剛剛的選擇，最後才問要不要改
          const ra = await g.choose({ who: 'man', prompt: ro.ask, opts: ro.ans, other: { l: '我有別的想法……', ph: '我覺得……' } });
          g.note(`慢慢問我：「${ro.ask}」我說：${ra.l}。`);
          await g.say('man', `……你說：「${ra.l}」。……嗯，我懂了。`);
          await g.say('man', `……我們……回到剛剛的小河。……你剛剛說：「${rv.l}」。`);
          // 這裡不再問一次：問句只放在下一個畫面的題目框，而且跟上一句用同樣的說法
          await g.say('man', g.young ? '……想了……剛剛的問題……可以不改……也可以改。……兩個……都可以。'
            : '……想了……剛剛的問題……可以守住……也可以改。……只要……說得出為什麼。');
          const ag2 = await g.choose({ prompt: `你還是覺得「${rv.l}」嗎？`, opts: opt(ro.v === 'some' ? R.againSome : R.again) });
          riverText += ag2.v === 'stay' ? '。被追問之後，我還是這樣想' : '。被追問之後，我改成：要請他們別再倒，因為小魚和下游的人也很重要';
          if (ag2.v === 'stay') await g.say('man', '……你守住了。……那……我們一起……幫小魚……想個辦法？');
          else await g.say('man', '……嗯。……不一樣……可以尊重。……傷害人……要說出來。');
        }
        g.note(`倒進小河的老習慣：${riverText}。`);
        await g.sticker('neighbor-keep');

        g.clearCast();
        g.scene('neighbor-feast', 3);
        g.enter('kid', { x: 80, from: 'left' });
        g.enter(HP, { x: 330, foot: 236, from: 'right', pose: { sad: true } });
        g.enter(BV, { x: 470, from: 'right', flip: true });
        await g.narr('小問回到橋上。波波聽說了小河的事，低著頭。');
        await g.say(HP, '我們……我們不知道，會這樣。', { note: '好小聲' });
        const tl = await g.choose({ key: 'tell', prompt: '你想怎麼跟呼嚕村的人說？', opts: opt(R.tell), other: { l: '我自己說……', ph: '我想說……' } });
        await g.say(BV, (R.tell.find(o => o.v === tl.v) || {}).say || '嗯，你想好了要怎麼說。說事情，不罵人，他們就聽得進去。');
        await g.say(HP, '可是……我們還是想請魚吃飯。');
        const id = await g.choose({ key: 'idea', who: HP, prompt: '吃不完的菜，可以怎麼辦？', opts: opt(R.ideas), other: { l: '我想到別的辦法……', ph: '可以……' } });
        g.pose(HP, { happy: true }); g.emote(HP, 'heart');
        if (id.v === 'basin') g.prop('basin', g.A.neighborBasin(), { x: 190, y: 200, w: 96, cls: 'pop' });
        await g.say(HP, '好！我們還是請魚吃飯，可是不倒進河裡了！');
        await g.say(BV, tl.v === 'wrong' ? '你一開始說得很急。後來，你陪波波一起想辦法了。' : '你沒有笑波波，也沒有罵他。你還幫他想辦法。');

        let hush = null;
        if (!g.young) {
          g.enter(CR, { x: 200, from: 'left' });
          await g.narr('晚餐的時候，細細一直摸著肚子，可是一句話都沒說。');
          await g.say(CR, '其實，我剛剛肚子好痛。可是我們村的規矩是：吃飯的時候，小孩不可以開口。', { note: '小小聲' });
          await g.say(BV, '這個規矩，沒有弄髒誰的水。它只管悄悄村自己的人。');
          await g.say(BV, '這題很難，大人也常常想不清楚，沒有標準答案。');
          hush = await g.choose({ key: 'hush', prompt: '你覺得，別的村子的人，可以對這個規矩說些什麼嗎？', opts: opt(x.hush), other: { l: '我自己說……', ph: '我覺得……' } });
          const hs = x.hush.find(o => o.v === hush.v);
          await g.say(BV, hs ? hs.say : '嗯，你有自己的想法。');
          g.enter('man', { x: 400, foot: 250, from: 'right' });
          await g.say('man', '……安靜……很好。……可是……痛的時候……要能說。');
          await g.say(CR, '下次肚子痛，我會小小聲地說。小小聲，也算安靜吧？', { note: '笑了' });
        }
        g.note(`我跟呼嚕村說：${tl.l}。吃不完的菜，我的辦法是：${id.l}。${hush ? `悄悄村「小孩不可以開口」的規矩：${hush.l}。` : ''}`);
        await g.sticker('neighbor-speak');
      }
    },
    {
      id: 'fence', bonus: true, old: true, name: '可以，還是不行？', mins: 3, pos: [56, 306], needs: ['feast'], stickers: ['neighbor-line'],
      desc: '挑戰：哪些習慣「只是不一樣」？哪些「會傷害人」？',
      async run(g, x) {
        g.scene('neighbor-bridge', 2);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(BV, { x: 300, foot: 236, from: 'right' });
        await g.say(BV, '大家都在問我：什麼習慣可以尊重？什麼習慣要說「不行」？');
        await g.say(BV, '我們來分分看。');
        const F = x.fence;
        const data = Object.assign({}, F, { cards: ag(g, F.cards), bins: g.young ? { ok: F.bins.ok, stop: F.bins.stop } : F.bins });
        const log = await g.game('neighbor-fence', data);
        const rp = await g.choose({ who: BV, key: 'respect', prompt: '分完了。你覺得，「尊重」是什麼意思？', opts: opt(ag(g, x.respect)), other: { l: '我自己說……', ph: '尊重是……' } });
        const said = (x.respect.find(o => o.v === rp.v) || {}).say;
        await g.say(BV, said || '嗯。尊重，好像不是什麼都說好，也不是什麼都說不行。');
        const twice = log.filter(l => l.tries > 1).length;
        g.note(`可以，還是不行：我分了 ${log.length} 張習慣卡${twice ? `（有 ${twice} 張想了第二次）` : ''}。我覺得：${rp.l}。`);
        await g.sticker('neighbor-line');
      }
    },
    {
      id: 'light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [212, 112], needs: ['feast'], stickers: ['listen', 'question', 'neighbor-badge'], final: true,
      desc: '聽快快和慢慢說話。看一張哲學家卡片。再問一個你的問題。',
      async run(g, x) {
        const b = x.fourbeat;
        g.scene('neighbor-feast', 3);
        g.enter('kid', { x: 80, from: 'left' });
        g.enter('kuai', { x: 240, from: 'right' });
        await g.narr('晚餐結束了。橋上的燈，一盞一盞亮著。快快還有話想說。');
        g.emote('kuai', '!');
        await g.say('kuai', b.kuai1);
        await g.choose({ prompt: b.guessAsk, opts: b.guesses, other: { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '抱緊小橡、小聲' });
        g.enter('man', { x: 460, foot: 250, from: 'right', flip: true });
        await g.say('man', b.man1);
        const agr = await g.choose({
          multi: true, prompt: b.agreeAsk,
          opts: b.agrees.map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}：「${o.t}」` })).concat([{ v: 'none', l: '我都不同意', only: true }]),
          other: { l: '我同意的是別的……' }
        });
        if (agr.v.includes('none')) {
          g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai);
          await g.say('man', b.disagreeMan);
        } else if (!agr.v.some(v => /^慢慢/.test(v))) await g.say('man', b.disagreeMan);
        else if (!agr.v.some(v => /^快快/.test(v))) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
        else await g.say('man', '……謝謝你……兩邊……都認真聽完。');
        g.note(`快快說「全島都用同一種方法吃飯，就不會吵架」，慢慢說「不一樣，才有好多好東西」。我同意：${agr.l}。`);
        await g.sticker('listen');

        g.clearCast();
        g.scene('neighbor-bridge', 3);
        g.enter(BV, { x: 440, foot: 236, from: 'right', flip: true });
        await g.say(BV, '教我蓋橋的老師傅，送過我一張卡片。給你看。');
        await g.game('philo', x.philo);
        // 卡片背面和這一題，用同一句問句
        const p = await g.choose({ who: BV, prompt: x.philo.back, opts: opt(x.philo.opts) });
        await g.say(BV, '你剛來的時候，橋上還掛著「不准過來」的牌子。');
        const chg = await g.choose({ prompt: '從那時候到現在，你的想法有變嗎？', opts: ['沒有變', '變了一點', '變很多'] });
        let where = '';
        if (!g.young && chg.v !== '沒有變') where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say(BV, '沒變，或變了，都很好。');
        g.note(`哲學家卡片「${x.philo.name}」：${p.l}。我的想法${chg.l}${where ? `：${where}` : ''}。`);

        g.enter(HP, { x: 150, from: 'left', pose: { happy: true } });
        g.enter(CR, { x: 280, from: 'left' });
        await g.narr('阿橋在橋的正中間，放了一個「問題信箱」。兩個村子的人，都可以來投。');
        await g.say(HP, '我投的問題，會寫得很大聲！', { note: '笑' });
        await g.say(CR, '我的，會寫得很小聲。', { note: '也笑了' });
        await g.narr('留下一個你自己想問的問題。');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.emote(BV, 'note');
        await g.say(BV, '收到！我會把它掛在橋上，讓兩邊的人都看得到。阿卡會把回信送給你。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
})();
