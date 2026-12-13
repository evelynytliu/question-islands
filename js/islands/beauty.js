/* 美麗島：美美大賽，評審吵成一團
   大問題「什麼是美？大家覺得美的都一樣嗎？」。概念：美學、品味；喜歡和美、感覺和理由、不只用眼睛的美。
   哲學家卡片：康德談「美」（不為了有用或想要它，光看著聽著就喜歡；說「好美」時，會希望別人也一起覺得美）。
   故事和例子都是原創（章魚畫家墨墨、鼴鼠花生婆婆、蟋蟀小提、美美大賽、灰灰的雨）。
   這座島比的是東西、聲音、作品和風景，不評比任何孩子或角色的長相。說錯話的快快不被嘲笑。
   題目寫法：直接問「你覺得」，選項寫成「立場＋因為＋理由」，開放題由角色明說沒有標準答案，新玩法先示範。
   old: true 的選項只給 10–13 歲；7–9 歲每題 2 到 3 個選項。 */
window.ISLANDS = window.ISLANDS || {};
(() => {
const OC = 'beauty-octo', MO = 'beauty-mole', CR = 'beauty-cricket';
const ag = (g, a) => a.filter(o => !(o && o.old) || !g.young);
// 選項前面的小圖：還不識字的孩子看圖也知道是哪一個（只是裝飾，朗讀不會念）
const em = e => `<span class="ic" aria-hidden="true" style="display:grid;place-items:center;width:44px;height:44px;font-size:30px;line-height:1">${e}</span>`;

window.ISLANDS.beauty = {
  id: 'beauty',
  no: 'No.09',
  sea: '第三片海域',
  name: '美麗島',
  bigQuestion: '什麼是美？大家覺得美的都一樣嗎？',
  // tone / landmark 是 art-beauty.js 加的：玫瑰色的島、山頂一個小畫架
  isle: { shape: 'b', tone: 'beauty-rose', landmark: 'beauty-easel', map: 'beauty' },
  host: OC,
  hostName: '墨墨',
  badge: { id: 'beauty-badge', name: '萬花筒', note: '一支萬花筒：同樣的碎片，每個人轉出來的花樣都不一樣' },

  land: {
    narr: '歡迎來到美麗島。今天是一年一次的「美美大賽」。',
    kuai: '我知道！最亮的東西，就是最美的！我的藍彈珠，一定贏！'
  },

  // 參賽作品（第一關選「最美的一件」）
  entries: [
    // 理由選項很短：題目已經問「你為什麼覺得它最美？」，選項只說「因為……」
    { id: 'marble', label: '快快的藍彈珠', sub: '亮亮的、藍藍的', icon: 'beauty-marble', reasons: [
      { id: 'shiny', label: '因為它亮亮的、藍藍的' },
      { id: 'like', label: '因為我最喜歡藍色' },
      { id: 'perfect', label: '因為它圓圓的，好完美', old: true }
    ] },
    { id: 'painting', label: '灰灰的雨', sub: '一幅下雨天的畫', icon: 'beauty-painting', reasons: [
      { id: 'calm', label: '因為看了好安靜' },
      { id: 'umbrella', label: '因為那把小黃傘好可愛' },
      { id: 'different', label: '因為它跟別的作品都不一樣', old: true }
    ] },
    { id: 'song', label: '晚上的歌', sub: '小提唱的歌', icon: 'beauty-song', reasons: [
      { id: 'comfy', label: '因為聽了心裡好舒服' },
      { id: 'sleepy', label: '因為它好像在說晚安' },
      { id: 'noteye', label: '因為美不一定要用眼睛看', old: true }
    ] },
    { id: 'leaf', label: '有洞的葉子', sub: '陽光從洞裡穿過去', icon: 'beauty-leaf', old: true, reasons: [
      { id: 'light', label: '因為光從洞裡跑出來，像星星' },
      { id: 'broken', label: '因為被咬壞的東西也可以很美' },
      { id: 'notice', label: '因為平常沒有人會注意它' }
    ] }
  ],
  // 評審追問理由：孩子回答 ask（ans 三個選項）
  // fit 跟 ans 一個對一個，對照「原本的選擇＋理由」：
  //   keep＝這個回答撐住原本的想法 → 評審肯定，不再問要不要改
  //   shake＝這個回答跟原本的想法或理由衝突 → 評審先說出 shk 那一句，再問要不要改
  //   open＝看不出來 → 照原本的流程問
  // 每一個追問只會接在一個理由後面（other 例外，它的 shake 句子不提原本的選擇）
  followups: {
    shiny: { who: MO, ask: '晚上關了燈，彈珠就不亮了。它還美嗎？', ans: ['還是美，只是看不到', '不美了，因為它不亮了', '摸起來圓圓的，還是美'], fit: ['keep', 'shake', 'keep'],
      shk: [null, '你說關了燈就不美了。可是你剛剛選它當最美的。', null] },
    like: { who: OC, ask: '花生婆婆最愛紅色。她會覺得藍彈珠不美嗎？', ans: ['會，她覺得紅色比較美', '不會，她也覺得它美', '美，只是不是她最愛的'], fit: ['open', 'keep', 'keep'] },
    perfect: { who: OC, ask: '那一顆有刮痕的彈珠，就不美了嗎？', ans: ['還是美', '沒那麼美了', '刮痕讓它變得很特別'], fit: ['shake', 'keep', 'shake'],
      shk: ['你說有刮痕還是美。可是你剛剛說，它美是因為好完美。', null, '你說刮痕讓它很特別。可是你剛剛說，它美是因為好完美。'] },
    calm: { who: OC, ask: '很多人下雨天不開心。他們也會覺得這幅畫美嗎？', ans: ['不會，他們會不開心', '會，畫裡的雨不會淋濕人', '有的人會，有的人不會'], fit: ['open', 'keep', 'open'] },
    umbrella: { who: MO, ask: '如果拿掉小黃傘，只剩灰灰的雨。它還美嗎？', ans: ['還是美，灰灰的雨也好看', '沒那麼美了', '會變成另一種美'], fit: ['keep', 'keep', 'open'] },
    different: { who: MO, ask: '如果明天大家都畫灰灰的雨，它還一樣美嗎？', ans: ['還是一樣美', '沒那麼特別了', '每個人畫的雨還是不一樣'], fit: ['shake', 'keep', 'keep'],
      shk: ['你說大家都畫，它還是一樣美。可是你剛剛說，它美是因為跟別人不一樣。', null, null] },
    comfy: { who: OC, ask: '肚子餓時吃到飯，也好舒服。那碗飯也算美嗎？', ans: ['不算，飯是好吃，不是美', '算，舒服就是一種美', '有的飯看起來也很美'], fit: ['shake', 'keep', 'open'],
      shk: ['你說吃飯的舒服不算美。可是你剛剛說，聽了舒服，歌就美。', null, null] },
    sleepy: { who: OC, ask: '如果是早上聽這首歌呢？它還美嗎？', ans: ['還是一樣美', '早上聽，就沒那麼美了', '會變成另一種感覺'], fit: ['keep', 'open', 'open'] },
    noteye: { who: OC, ask: '那摸起來、聞起來呢？香香的麵包，算不算美？', ans: ['算，聞起來好美', '不算，那是好吃', '我還不確定'], fit: ['keep', 'open', 'open'] },
    light: { who: MO, ask: '陰天沒有太陽，光點就不見了。它還美嗎？', ans: ['還是美', '不美了，因為光點不見了', '要等出太陽，才看得到它的美'], fit: ['keep', 'shake', 'keep'],
      shk: [null, '你說光點不見就不美了。可是你剛剛選它當最美的。', null] },
    broken: { who: OC, ask: '破掉的碗、斷掉的鉛筆呢？壞掉的都很美嗎？', ans: ['不是每個都美', '都很美', '要看是怎麼壞掉的'], fit: ['keep', 'keep', 'keep'] },
    notice: { who: MO, ask: '如果大家都開始注意它，它就沒那麼美了嗎？', ans: ['不會，還是一樣美', '會，就沒那麼特別了', '我還不確定'], fit: ['shake', 'keep', 'open'],
      shk: ['你說大家都注意，它還是一樣美。可是你剛剛說，它美是因為沒人注意。', null, null] },
    other: { who: OC, ask: '如果明天心情很不好，你還會這樣選嗎？', ans: ['會，我還是這樣選', '可能會換一個', '要看那天的心情'], fit: ['keep', 'shake', 'open'],
      shk: [null, '你說心情不好，可能會換一個。', null] }
  },
  // 追問的回答撐住了原本的想法（keep）：評審肯定孩子，不再問要不要改。每位評審一句固定的話
  fitKeep: {
    [OC]: '想得好清楚！你原本的想法，還站得住。',
    [MO]: '嗯……想得很清楚。你原本的想法，還站得住。'
  },
  // 回答跟原本的想法衝突（shake）：先說出 shk 那一句，再說這句，接著問 shakeAsk。open 也說這句
  shakeOk: { young: '不改，或換一個，都可以喔。', old: '守住或改，都可以，只要說得出為什麼。' },
  shakeAsk: '想到這裡，你還是選它嗎？',
  stances: [
    // 同一題從頭到尾同一種說法：「還是它」「想換一個」
    { v: 'stay', l: '還是它，因為我的想法沒有變', icon: em('👍') },
    { v: 'stay', l: '還是它，因為那是別的情況', icon: em('👍'), old: true },
    { v: 'change', l: '想換一個，因為我想到新的地方', icon: em('🔄') },
    { v: 'change', l: '想換一個，因為我本來就不確定', icon: em('🔄'), old: true }
  ],

  // 第二關：閉上眼睛的聲音
  sounds: [
    { v: 'chime', l: '風鈴，因為叮叮的好清脆', icon: em('🎐') },
    { v: 'leaves', l: '葉子，因為沙沙的好安靜', icon: em('🍃') },
    { v: 'brook', l: '小溪，因為咕嚕咕嚕好好玩', icon: em('💧') }
  ],
  touch: [
    { v: 'yes', l: '可以，因為摸了心裡會說「哇」', icon: em('✋') },
    { v: 'no', l: '不行，因為美要用眼睛看', icon: em('👀') },
    { v: 'idk', l: '我不知道，因為我沒這樣想過', icon: em('🤔') },
    { v: 'diff', l: '可以，可是它跟「好看」不太一樣', icon: em('💭'), old: true }
  ],
  // 第二關：算不算美？
  beautiful: {
    cases: ['下雨的聲音', '蜘蛛網上的露珠', '一隻穿了三天的臭襪子', '阿媽用了五十年的缺角杯子', '一首讓人聽了想哭的歌', '一題終於算出來的數學'],
    youngCases: [0, 1, 2, 3],
    rules: [
      { id: 'see', label: '看起來漂亮的，才算美', counter: '下雨的聲音看不到，可是好多人覺得好美。看不到，就不美嗎？', who: MO },
      { id: 'all', label: '大家都喜歡的，才算美', counter: '很多人怕蜘蛛。可是掛滿露珠的蜘蛛網，好多人停下來看。不是大家都喜歡，就不美嗎？', who: OC },
      { id: 'new', label: '新新的、沒有壞掉的，才算美', counter: '阿媽的杯子缺了一角。可是她每天用它喝茶，想起好多事。舊了、壞了，就不美嗎？', who: MO, old: true }
    ],
    otherCounter: '如果只有你覺得美，別人都不覺得呢？它算不算美？',
    ruleStance: [
      { v: 'keep', l: '不改，因為我還是這樣想', icon: em('👍') },
      { v: 'edit', l: '改一改，因為我想到不一樣的例子', icon: em('✏️') },
      { v: 'who', l: '加一句：還要看是誰在看', icon: em('👀') }
    ],
    // 7–9 歲改規則：點一個就好，想自己說再打字
    editOpts: ['美是讓我心裡說「哇」的東西', '看的、聽的、摸的，都可以美', '每個人覺得美的，可以不一樣']
  },

  // 小遊戲：尺還是心（事實還是意見；和真假島不同，分完還要幫感覺加上「因為」）
  label: {
    host: OC,
    intro: '左邊放「看了就知道」，右邊放「我的感覺」。我先放一張。',
    sides: {
      fact: { l: '看了就知道', sub: '去看、去數、去問', ic: 'beauty-fact' },
      feel: { l: '我的感覺', sub: '我覺得、我喜歡', ic: 'beauty-feel' }
    },
    demo: { t: '彈珠是藍色的', a: 'marble', k: 'fact', say: '彈珠是藍色的，看一眼就知道。放左邊！' },
    go: '換我試試 →',
    turn: '換你了！按左邊或右邊的罐子。',
    cards: [
      { t: '快快的彈珠好漂亮', a: 'marble', k: 'feel' },
      { t: '這幅畫裡有一把黃色的傘', a: 'painting', k: 'fact' },
      { t: '灰灰的畫看了好安靜', a: 'painting', k: 'feel' },
      { t: '阿媽的杯子缺了一個角', a: 'cup', k: 'fact', old: true },
      { t: '葉子上有五個洞', a: 'leaf', k: 'fact' },
      { t: '有洞的葉子比完整的葉子美', a: 'leaf', k: 'feel', old: true },
      { t: '小提的歌好好聽', a: 'song', k: 'feel' },
      { t: '小提的歌唱了一分鐘', a: 'song', k: 'fact' },
      { t: '大家都覺得彈珠最美', a: 'marble', k: 'fact', old: true,
        hint: '這句去問每個人就知道。……不過問到的，是大家的感覺。',
        after: '對。問得到大家怎麼覺得，問不到它到底美不美。' }
    ],
    hints: {
      fact: '這句看一看、數一數，就知道對不對。',
      feel: '這句是心裡的感覺。換一個人，可能就不一樣。'
    },
    // 放對了不再說「對。」：卡片飛進罐子、數字加一，畫面就看得到
    up: {
      t: '快快的彈珠好漂亮', a: 'marble',
      ask: '幫「好漂亮」加上「因為」，別人就知道快快看到什麼。',
      opts: ['它藍藍的，像一小塊海', '對著太陽，裡面有一條金色的線', { t: '它圓圓的，滾起來好順', old: true }],
      own: '我幫他寫……'
    },
    ask: [
      { v: 'none', l: '不會錯，因為每個人感覺不一樣', icon: em('🙂') },
      { v: 'some', l: '有時候會錯，因為有些東西大家都覺得美', icon: em('🤔') },
      { v: 'reason', l: '不會錯，可是理由可以比一比', icon: em('⚖️'), old: true }
    ]
  },

  // 小遊戲：我的小畫框（畫畫說說）
  paint: {
    host: OC,
    intro: '在畫框裡放你覺得美的東西。沒有標準答案喔。先看我的！',
    demoTip: '墨墨的畫框',
    demo: { bg: '#3E4A6B', items: ['moon', 'rain'], title: '躲貓貓的月亮', say: '我放了月亮和雨雲。月亮躲在雲後面，好美。換你了！' },
    go: '換我畫 →',
    bgAsk: '先選紙的顏色。',
    bgs: [{ k: 'day', l: '早上的米白色', c: '#FBF7EE' }, { k: 'dusk', l: '傍晚的橘色', c: '#EFCFAE' }, { k: 'night', l: '晚上的深藍色', c: '#3E4A6B' }],
    itemAsk: '放進美的東西，最多三樣。再點一下可以拿出來。',
    items: [{ k: 'moon', l: '月亮' }, { k: 'star', l: '星星' }, { k: 'rain', l: '雨雲' }, { k: 'leaf', l: '有洞的葉子' }, { k: 'flower', l: '小花' }, { k: 'snail', l: '蝸牛' },
      { k: 'shell', l: '貝殼', old: true }, { k: 'rainbow', l: '彩虹', old: true }],
    max: 3,
    whyAsk: '你覺得它美，是因為什麼？',
    whys: ['因為顏色放在一起，好舒服', '因為它讓我想到開心的事', '因為它看起來好安靜', { t: '因為平常沒有人注意這些東西', old: true }],
    own: '我自己說……',
    titleAsk: '幫你的畫取個名字。',
    titles: ['我最喜歡的一刻', '安靜的地方', '沒人注意的美'],
    allDone: '畫好了！按「掛到牆上」吧！',
    ask: [
      { v: 'still', l: '不會，因為我還是覺得它很美', icon: em('🖼️') },
      { v: 'sad', l: '會有一點，因為我會難過', icon: em('😢') },
      { v: 'ask', l: '不一定，因為我想先問他為什麼', icon: em('💬'), old: true }
    ]
  },

  // 挑戰：什麼都對？（先找道理，再回應）
  steel: {
    find: [
      { v: 'diff', l: '每個人覺得美的東西，真的不一樣' },
      { v: 'free', l: '喜歡什麼，不用別人同意' },
      { v: 'ruler', l: '沒有一把尺，可以量出美不美', old: true }
    ],
    agree: [
      { v: 'yes', l: '同意，因為感覺沒有對錯' },
      { v: 'no', l: '不太同意，因為說不出為什麼，別人就聽不懂' },
      { v: 'half', l: '同意一半，因為感覺沒有錯，可是理由有好有不好', old: true }
    ]
  },

  // 第三關：冠軍要怎麼選？
  decide: {
    prompt: '你覺得，美美大賽要怎麼選冠軍？',
    choices: [
      { id: 'vote', label: '讓大家投票', sub: '最多人喜歡的當冠軍', icon: 'beauty-vote', reasons: [
        { id: 'fair', label: '因為這樣最公平' },
        { id: 'many', label: '因為很多人喜歡的，應該就是美的' },
        { id: 'end', label: '因為這樣評審就不用再吵了', old: true }
      ] },
      { id: 'each', label: '每位評審選一個', sub: '一個評審，一個冠軍', icon: 'beauty-each', reasons: [
        { id: 'diff', label: '因為每個人覺得美的不一樣' },
        { id: 'happy', label: '因為這樣比較多人開心' }
      ] },
      { id: 'show', label: '不選冠軍，辦展覽', sub: '全部掛起來給大家看', icon: 'beauty-show', reasons: [
        { id: 'nocomp', label: '因為美沒辦法比' },
        { id: 'see', label: '因為大家可以慢慢看、慢慢聽' }
      ] }
    ]
  },
  endings: {
    vote: {
      q: '最多人喜歡的，就是最美的嗎？',
      opts: [
        { v: 'yes', l: '是，因為大家都覺得它美' },
        { v: 'no', l: '不一定，因為少少人喜歡的，也可能很美' },
        { v: 'idk', l: '我還在想，因為兩邊都有道理' }
      ]
    },
    each: {
      q: '大家覺得美的都不一樣。那還可以一起聊美嗎？',
      opts: [
        { v: 'yes', l: '可以，因為可以說說為什麼' },
        { v: 'no', l: '不行，因為說了別人也不會改' },
        { v: 'idk', l: '我還說不出來，因為我沒想過' }
      ]
    },
    show: {
      q: '聽了別人說為什麼，你覺得美的東西會變嗎？',
      opts: [
        { v: 'yes', l: '會，因為我會看到以前沒看到的地方' },
        { v: 'no', l: '不會，因為我喜歡什麼就是什麼' },
        { v: 'some', l: '有時候會，要看是什麼東西' }
      ]
    }
  },
  shoes: [
    { v: 'sad', l: '有一點難過，因為我畫得很用心', icon: em('😢') },
    { v: 'ok', l: '還好，因為每個人喜歡的不一樣', icon: em('🙂') },
    { v: 'tell', l: '想告訴他，我為什麼要畫灰色', icon: em('💬'), old: true }
  ],
  kinds: [
    { v: 'ok', l: '沒關係，你喜歡亮亮的東西也沒有錯', say: '……真的嗎？那我可以繼續喜歡我的彈珠。' },
    { v: 'next', l: '下次可以說「我比較喜歡……」', say: '「我比較喜歡亮亮的。」……嗯，這樣說，好像比較不會刺到人。' },
    { v: 'brave', l: '你肯說對不起，很勇敢', say: '……其實，說出來的時候，我的尾巴一直在抖。', old: true }
  ],

  // 第四關：四拍討論
  fourbeat: {
    kuai1: '美是每個人自己覺得的，所以不用再聊了嘛！',
    guessAsk: '猜猜看，快快為什麼說不用再聊了？',
    guesses: ['因為他不想再吵架了', '因為他怕又說錯話', { t: '因為他發現大家喜歡的真的不一樣', old: true }],
    kuai2: '……都有一點啦。吵架好累。',
    man1: '每個人……覺得的……不一樣。……可是……說出為什麼……別人就……看得到。',
    agreeAsk: '你同意誰？可以點很多個。',
    agrees: [
      { who: '快快', t: '每個人覺得美的不一樣' },
      { who: '慢慢', t: '說出為什麼，別人就能看見你看見的' },
      { who: '快快', t: '一直吵誰最美，很累', old: true }
    ],
    disagreeKuai: '你不同意我，可是你聽懂了。',
    disagreeMan: '你……不同意……可是……聽懂了。'
  },
  philo: {
    name: '康德',
    host: MO,
    front: '很久以前，德國有個很愛想問題的人，叫康德。他說：美，不是因為好吃、有用。是光看著、聽著，心裡就喜歡。',
    older: '他還說：說「好美」時，我們會希望別人也覺得美。可是美沒辦法證明，只能請他自己來看看。',
    back: '你同意他嗎？',
    opts: [
      { v: 'yes', l: '同意，因為美的東西不用有用' },
      { v: 'no', l: '不同意，因為有用的東西也可以很美' },
      { v: 'part', l: '同意一部分，因為要看是什麼東西' }
    ]
  },

  // 6. 帶回家的問題
  takeHome: {
    title: '美美大賽的問題單',
    qs: [
      '你覺得最美的一個東西、聲音或地方是什麼？說說為什麼。',
      '有沒有一樣東西，你以前不覺得美，後來覺得美了？是什麼讓你改變？',
      '大人分享：你小時候覺得美的東西，現在還覺得美嗎？',
      '朋友很喜歡的東西你不喜歡，可以怎麼說？',
      '最多人喜歡的，就是最美的嗎？'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '美麗島一年一次的「美美大賽」，參賽的是東西、聲音和作品：快快的藍彈珠、一幅灰灰的下雨天的畫、一片被蟲咬出洞的葉子、蟋蟀小提唱的「晚上的歌」。章魚畫家墨墨喜歡亮亮的彈珠，眼睛不好的鼴鼠花生婆婆喜歡聽得到的歌，兩位評審吵成一團，孩子被請去當第三位評審。孩子決定冠軍怎麼選（投票、每個評審選一個、不選冠軍改辦展覽），三個結局都不懲罰也不獎勵，各自留下一個問題。最後揭曉：快快說「好無聊」的那幅畫，是慢慢畫的。孩子站到慢慢的位子想一想，也在快快道歉時回他一句話。這座島刻意不比較任何人或角色的長相；孩子若把話題帶到外表，可以把它帶回「你覺得美的東西、聲音、地方」。',
    moreQs: ['一樣東西，要大家都覺得美，才算美嗎？', '不喜歡別人的作品時，可以怎麼說，才不會像在說「你很糟糕」？'],
    concepts: [
      ['康德談美', '德國哲學家康德（Immanuel Kant）在《判斷力批判》裡說，覺得一樣東西美，是一種「不為了什麼」的喜歡：不是因為它有用、好吃，或想擁有它。他也指出，我們說「這很美」時，好像在替每個人說話，希望別人也同意；可是美沒有規則可以證明，只能請別人自己去看。'],
      ['喜歡和美、感覺和理由', '「我喜歡藍色」是個人喜好；「這幅畫好美」也是感覺，但可以加上「因為」，說出自己看到了什麼。感覺本身沒有對錯，理由卻可以分享、比較，讓別人看見原本沒看到的地方。'],
      ['品味可以練習', '品味不是天生固定的。多看、多聽、聽別人說為什麼喜歡，常常會讓人在原本覺得「無聊」的東西裡看見美，就像快快讀了慢慢的小卡以後。'],
      ['不只用眼睛', '聲音、觸感、一題終於解開的數學，都可能讓人覺得美。花生婆婆眼睛不好，她用耳朵和手找美，提醒孩子「美」不等於「好看」。'],
      ['好好說「不喜歡」', '可以不喜歡別人的作品，但「好無聊」和「我比較喜歡……，因為……」聽起來很不一樣。島上快快說錯話以後被好好對待，孩子也練習回他一句好話。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: OC,
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '美': ['為什麼有些東西讓人覺得美？', '如果世界上沒有人，花還是美的嗎？', '我怎麼知道別人看到的美，跟我一樣？', '一個聲音，算不算一種美？'],
      '喜歡': ['為什麼我喜歡的，別人不一定喜歡？', '如果大家都喜歡一樣的東西，會怎麼樣？', '我怎麼知道我是真的喜歡，還是跟著別人喜歡？', '「我喜歡」算不算一種理由？'],
      '比賽': ['為什麼有人想比誰的東西最美？', '如果美不能比，比賽還要辦嗎？', '我怎麼知道評審選得公不公平？', '票數最多，算不算最美？'],
      '作品': ['為什麼有人會畫灰灰的畫？', '如果沒有人喜歡我的作品，它還重要嗎？', '我怎麼知道我的作品好不好？', '被咬壞的葉子，算不算一件作品？']
    },
    letters: [
      '我把你的問題送到美麗島。墨墨把它貼在畫架上看了三天，請我回你一個問題：今天你看到、聽到的東西裡，哪一個最美？為什麼？',
      '花生婆婆請我把你的問題念給她聽，念了兩次。她想問你：閉上眼睛的時候，你想得到什麼美的東西？',
      '快快抱著他的藍彈珠，看了你的問題好久。他想問你：你有沒有一樣東西，以前覺得不好看，現在卻很喜歡？'
    ]
  },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。 */
  levels: [
    {
      id: 'contest', main: true, no: 1, name: '美美大賽', mins: 5, pos: [160, 420], stickers: ['beauty-look', 'reason', 'hold', 'change'],
      desc: '美美大賽開始了！參賽的是東西、聲音和畫。兩位評審吵成一團，你被請去當第三位評審。',
      async run(g, x) {
        // 關卡簡介、任務卡上快快的話，進來前已經念過：這裡不再重複
        g.scene('beauty-fair', 0);
        g.enter(OC, { x: 480, from: 'right', pose: { up: true } });
        await g.say(OC, '大家好！我是墨墨，美美大賽是我辦的。', { note: '揮著畫筆' });
        g.pose(OC, {});
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 196, from: 'left' });
        g.emote('kuai', '!');
        g.enter(MO, { x: 340, from: 'right' });
        g.look(OC);
        await g.say(OC, '這位是花生婆婆，她是評審。小問，你也來當評審好嗎？');
        g.emote('kid', '!');

        g.clearCast();
        g.enter('kid', { x: 120, from: 'left' });
        let found = 0;
        const spots = [
          { id: 'marble', x: 264, y: 98, w: 62, h: 64, label: '藍彈珠', on: async () => {
            found++; g.emote('kid', '!');
            await g.show(g.A.beautyCard('marble', '快快的藍彈珠'), '一顆藍色的玻璃彈珠。');
          } },
          { id: 'painting', x: 324, y: 96, w: 64, h: 66, label: '灰灰的畫', on: async () => {
            found++;
            await g.show(g.A.beautyCard('painting', '灰灰的雨'));
            await g.narr('下雨天的畫。角落有一把小黃傘。');
          } },
          { id: 'song', x: 442, y: 104, w: 58, h: 60, label: '寫著歌的紙', on: async () => {
            found++;
            await g.show(g.A.beautyCard('song', '晚上的歌'), '一張寫著歌的紙。');
          } }
        ];
        if (!g.young) spots.splice(2, 0, { id: 'leaf', x: 388, y: 98, w: 60, h: 64, label: '有洞的葉子', on: async () => {
          found++; g.fx('sparkle');
          await g.show(g.A.beautyCard('leaf', '有洞的葉子'));
          await g.narr('被蟲咬出洞的葉子。陽光穿過洞，地上有好多小光點。');
        } });
        await g.find({ prompt: '點點看桌上的作品。', spots });
        g.enter('kuai', { x: 240, from: 'left' });
        g.enter('man', { x: 470, from: 'right', flip: true });
        await g.say('kuai', '那幅灰灰的畫，好無聊喔。一點都不美。', { note: '經過的時候' });
        g.emote('man', 'dots');
        g.leave('kuai'); g.leave('man');
        g.enter(CR, { x: 470, from: 'right', pose: { play: true }, w: 74 });
        g.fx('sparkle');
        await g.say(CR, '嘰——嘰——我是小提。我的作品是一首「晚上的歌」。', { note: '小小聲' });
        g.emote('kid', 'note');
        g.note(`我當評審，好好看了 ${found} 件作品，也聽了小提唱「晚上的歌」。`);
        await g.sticker('beauty-look');

        g.clearCast();
        g.scene('beauty-fair', 1);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter(MO, { x: 250, from: 'left', pose: { ear: true } });
        g.enter(OC, { x: 480, from: 'right', pose: { up: true } });
        await g.say(OC, '我選彈珠！亮亮的，一看就喜歡！');
        await g.say(MO, '我眼睛不好，可是耳朵好。我選小提的歌。', { note: '慢慢地' });
        g.emote(OC, 'sweat'); g.emote(MO, 'dots');
        g.pose(OC, {}); g.pose(MO, {});
        await g.say(OC, '換你了。這題沒有標準答案，照你的想法選。');
        const ents = ag(g, x.entries);
        const c = await g.choose({
          key: 'choice', prompt: '你覺得，哪一件作品最美？', big: true,
          opts: ents.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.icon] }))
        });
        g.mem.choice = c.v;
        const en = x.entries.find(o => o.id === c.v);
        const r = await g.choose({
          key: 'reason', prompt: `你為什麼覺得「${en.label}」最美？`,
          opts: ag(g, en.reasons).map(o => ({ v: o.id, l: o.label })),
          other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
        });
        g.mem.reason = r.l;
        g.note(`哪一件作品最美？我選「${en.label}」，${r.l.replace(/^(?!因為)/, '因為')}。`);
        await g.sticker('reason');

        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        await g.say(f.who, f.ask);
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const fa = await g.choose({ who: f.who, prompt: f.ask, opts: f.ans, other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`評審問我：「${f.ask}」我說：${fa.l}。`);
        // 照回答和原本想法合不合，走三條路（自己打字的，算 open）
        const ai = fa.v === '__other' ? -1 : (f.ans || []).indexOf(fa.v);
        const fit = ai >= 0 && f.fit ? f.fit[ai] : 'open';
        let st;
        if (fit === 'keep') {
          // 回答撐住了原本的想法：肯定孩子，這一段到這裡結束，不問要不要改
          await g.say(f.who, x.fitKeep[f.who] || x.fitKeep[OC]);
          g.note('被評審追問之後，守住原本的想法。');
          await g.sticker('hold');
        } else if (fit === 'shake' && f.shk && f.shk[ai]) {
          // 回答跟原本的想法衝突：先把矛盾說出來，再問要不要改
          await g.say(f.who, f.shk[ai]);
          await g.say(f.who, g.young ? x.shakeOk.young : x.shakeOk.old);
          st = await g.choose({ key: 'stance', who: f.who, prompt: x.shakeAsk, opts: ag(g, x.stances) });
        } else {
          // open：題目裡就有原本選的作品，孩子知道在問哪一件
          await g.say(f.who, g.young ? x.shakeOk.young : x.shakeOk.old);
          st = await g.choose({ key: 'stance', who: f.who, prompt: `你還是覺得「${en.label}」最美嗎？`, opts: ag(g, x.stances) });
        }
        // 守住或改了以後，貼紙會說明，評審不再多說一句
        if (!st) {
          // keep 路線已經收尾
        } else if (st.v === 'stay') {
          g.note(`被評審追問之後：${st.l}。`);
          await g.sticker('hold');
        } else {
          const nc = await g.choose({ prompt: '你想換成哪一件？', opts: ents.map(o => ({ v: o.id, l: o.label, icon: g.A.icons[o.icon] })) });
          g.mem.choice = nc.v;
          const ne = x.entries.find(o => o.id === nc.v);
          const nr = await g.choose({ prompt: `你為什麼覺得「${ne.label}」最美？`, opts: ag(g, ne.reasons).map(o => ({ v: o.id, l: o.label })), other: g.young ? null : { l: '我有別的理由……', ph: '因為……' } });
          g.mem.reason = nr.l;
          g.note(`被評審追問之後，我改成「${ne.label}」，${nr.l.replace(/^(?!因為)/, '因為')}。`);
          await g.sticker('change');
        }
        const pick = g.mem.choice;
        await g.say(OC, pick === 'marble' ? '兩票彈珠，一票歌……' : pick === 'song' ? '一票彈珠，兩票歌……' : '一票彈珠、一票歌、一票……三個評審，三個答案！', { note: '數了數' });
        await g.say(MO, pick === 'marble' || pick === 'song' ? '票多，就比較美嗎？明天再來想，冠軍要怎麼選。' : '明天再來想，冠軍要怎麼選。');
      }
    },
    {
      id: 'label', bonus: true, name: '尺還是心', mins: 3, pos: [316, 404], needs: ['contest'], stickers: ['beauty-label'],
      desc: '小遊戲：哪些句子，看一看就知道？哪些是寫的人心裡的感覺？',
      async run(g, x) {
        g.scene('beauty-fair', 0);
        g.enter('kid', { x: 110, from: 'left' });
        g.enter(OC, { x: 470, from: 'right' });
        await g.say(OC, '哎呀，作品的小卡全混在一起了！');
        const L = x.label;
        const up = Object.assign({}, L.up, { opts: ag(g, L.up.opts).map(o => typeof o === 'string' ? o : o.t), own: g.young ? null : L.up.own });
        const res = await g.game('beauty-label', Object.assign({}, L, { cards: ag(g, L.cards), up }));
        const ans = await g.choose({ who: OC, prompt: '「彈珠好漂亮」這種感覺，會錯嗎？', opts: ag(g, L.ask) });
        const wrong = res.log.filter(l => l.tries > 1).length;
        g.note(`尺還是心：我把 ${res.log.length} 張卡片分成「看了就知道」和「我的感覺」${wrong ? `（有 ${wrong} 張想了第二次）` : ''}。我幫「快快的彈珠好漂亮」加上：因為${res.up.replace(/^因為/, '')}。感覺會不會錯？${ans.l}。`);
        await g.sticker('beauty-label');
      }
    },
    {
      id: 'paint', bonus: true, name: '我的小畫框', mins: 3, pos: [64, 300], needs: ['contest'], stickers: ['beauty-frame'],
      desc: '小遊戲：選一張紙、放進你覺得美的東西，做一個自己的小畫框，再說說為什麼。',
      async run(g, x) {
        g.scene('beauty-gallery', 0);
        g.enter('kid', { x: 110, from: 'left' });
        g.enter(OC, { x: 470, from: 'right', pose: { up: true } });
        g.pose(OC, {});
        const P = x.paint;
        const res = await g.game('beauty-paint', Object.assign({}, P, {
          items: ag(g, P.items), whys: ag(g, P.whys).map(o => typeof o === 'string' ? o : o.t),
          own: g.young ? null : P.own, titles: g.young ? null : P.titles, autoTitle: '我的畫'
        }));
        const a = await g.choose({ who: OC, prompt: '有人說「你的畫不好看」。它就不美了嗎？', opts: ag(g, P.ask) });
        await g.say(OC, a.v === 'sad' ? '會難過很正常。你看見的美，還是在那裡。' : '別人可以不喜歡，它還是你的畫。');
        g.note(`我的小畫框「${res.title}」：${res.bg}的紙，放了${res.items.join('、')}。我覺得它美：${res.why}。別人說不好看呢？${a.l}。`);
        await g.sticker('beauty-frame');
      }
    },
    {
      id: 'senses', main: true, no: 2, name: '算不算美？', mins: 5, pos: [252, 322], needs: ['contest'], stickers: ['beauty-ears', 'stamp'],
      desc: '到花生婆婆的花園閉上眼睛聽一聽。還有，到底怎樣才算美？',
      async run(g, x) {
        g.scene('beauty-garden', 1);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(MO, { x: 300, from: 'right', pose: { ear: true } });
        await g.say(MO, '我眼睛不好，所以用耳朵和手找美。');
        await g.say(MO, '閉上眼睛，只用耳朵聽聽看。');
        g.hideCast(true);
        g.fx('sparkle'); g.scribble('s1', '叮——叮——', 400, 70, -5);
        await g.narr('叮——叮——風鈴在搖。');
        g.fx('whoosh'); g.scribble('s2', '沙沙——', 150, 110, 4);
        await g.narr('沙沙——沙沙——風吹過葉子。');
        g.fx('pop'); g.scribble('s3', '咕嚕咕嚕——', 260, 196, -3);
        await g.narr('咕嚕咕嚕——小溪在流。');
        g.unprop('s1'); g.unprop('s2'); g.unprop('s3');
        g.hideCast(false);
        const snd = await g.choose({ who: MO, prompt: '張開眼睛。哪一個聲音最美？', opts: x.sounds, other: g.young ? null : { l: '我自己說……' } });
        await g.say(MO, '眼睛閉起來，美還在。');
        await g.narr('花生婆婆放了一顆小石頭在你手上。滑滑的、涼涼的。');
        const t = await g.choose({ prompt: '摸起來舒服的東西，也可以很美嗎？', opts: ag(g, x.touch) });
        g.note(`閉上眼睛聽：${snd.l}。摸起來的東西可以是美的嗎？${t.l}。`);
        await g.sticker('beauty-ears');

        g.enter(OC, { x: 480, from: 'right' });
        const B = x.beautiful;
        const cases = g.young ? B.youngCases.map(i => B.cases[i]) : B.cases;
        const marks = await g.game('stamp', {
          cases, host: OC, labels: ['算美', '不算', '看情況'],
          intro: '每張卡算不算美？蓋一個章。這題沒有標準答案。', fin: '交給墨墨 →',
          quips: ['嗯！', '記下了。', '有意思……', '好，下一張。', '喔？', '最後一張！']
        });
        const rule = await g.choose({
          key: 'rule', who: OC, prompt: '那你覺得，怎樣才算美？',
          opts: ag(g, B.rules).map(o => ({ v: o.id, l: o.label })),
          other: g.young ? null : { l: '我自己訂一條規則……', ph: '美是……' }
        });
        g.emote(OC, '!');
        const ru = B.rules.find(o => o.id === rule.v);
        await g.say(ru ? ru.who : OC, ru ? ru.counter : B.otherCounter);
        g.emote('kid', '?');
        const rs = await g.choose({ key: 'ruleStance', prompt: `你的規則是「${rule.l}」。想改一改嗎？`, opts: B.ruleStance });
        let ruleText = rule.l;
        if (rs.v === 'edit' && g.young) {
          // 7–9 歲不用非打字不可：點一句就好，想自己說再打字
          const w = await g.choose({ prompt: '你想改成什麼？選一句，或自己說。', opts: B.editOpts, other: { l: '我自己說……', ph: '美是……' } });
          ruleText += ` → 改成：${w.l}`;
        } else if (rs.v === 'edit') {
          const w = await g.write({ prompt: '把規則改一改：美是……', ph: '美是……，可是要看……', sayOut: true });
          ruleText += w ? ` → 改成：${w}` : '（我用說的改了規則）';
        }
        if (rs.v === 'who') ruleText += '（還要看是誰在看）';
        g.note(`算不算美：我蓋了 ${marks.length} 個章。我覺得美是：${ruleText}`);
        await g.sticker('stamp');
      }
    },
    {
      id: 'steel', bonus: true, old: true, name: '什麼都對？', mins: 3, pos: [334, 232], needs: ['senses'], stickers: ['steel'],
      desc: '挑戰：快快說「美是每個人自己覺得的，所以我說什麼都對！」先找出他話裡的道理，再說你同不同意。',
      async run(g, x) {
        g.scene('beauty-garden', 2);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 220, from: 'left' });
        g.enter(OC, { x: 480, from: 'right' });
        g.emote('kuai', '!');
        await g.say('kuai', '美是每個人自己覺得的。所以我說臭襪子最美，也對！我說什麼都對！');
        g.emote(OC, 'dots');
        g.enter('man', { x: 350, from: 'right', flip: true });
        await g.say(OC, '我們先找出他的話裡說得通的地方，再說同不同意。');
        const S = x.steel;
        const fd = await g.choose({ prompt: '快快的話裡，哪一部分說得通？', opts: ag(g, S.find) });
        g.hop('kuai');
        const ag2 = await g.choose({ prompt: '那「我說什麼都對」，你同意嗎？', opts: ag(g, S.agree) });
        await g.say('man', '……你可以……覺得臭襪子美。……可是……為什麼？');
        g.emote('kuai', 'sweat');
        await g.say('kuai', '因為……呃……它是我的？穿了三天，有我的味道！');
        g.emote(OC, 'note');
        await g.say(OC, '你看！說出「因為」，我們就懂了。……雖然我還是不想聞。');
        g.note(`快快說「美是每個人自己覺得的，所以我說什麼都對」。我找到他說得通的地方：${fd.l}。我覺得：${ag2.l}。`);
        await g.sticker('steel');
      }
    },
    {
      id: 'winner', main: true, no: 3, name: '冠軍是誰？', mins: 5, pos: [118, 214], needs: ['senses'], stickers: ['shoes', 'beauty-kindsay'],
      desc: '冠軍要怎麼選，由你決定。還有，那幅「好無聊」的畫，原來是……',
      async run(g, x) {
        g.scene('beauty-fair', 1);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter(MO, { x: 300, from: 'right' });
        g.enter(OC, { x: 480, from: 'right' });
        await g.say(MO, '冠軍要怎麼選，你來決定。這題沒有標準答案。');
        const D = x.decide;
        const c = await g.choose({
          key: 'decide', prompt: D.prompt, big: true,
          opts: D.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.icon] }))
        });
        const ch = D.choices.find(o => o.id === c.v);
        const r = await g.choose({
          prompt: `你為什麼想「${ch.label}」？`,
          opts: ag(g, ch.reasons).map(o => ({ v: o.id, l: o.label })),
          other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
        });
        g.note(`冠軍要怎麼選？我選「${ch.label}」，${r.l.replace(/^(?!因為)/, '因為')}。`);
        g.mem.decide = c.v;

        g.clearCast();
        if (c.v === 'vote') {
          g.scene('beauty-fair', 1);
          g.enter('kid', { x: 80, from: 'left' });
          await g.narr('大家投票：喜歡哪一件，就放一個貝殼。');
          [[12, '彈珠'], [5, '歌'], [3, '葉子'], [1, '灰灰的畫']].forEach(([n, l], i) => g.prop('jar' + i, g.A.beautyJar(n, l), { x: 206 + i * 82, y: 112, w: 76, cls: 'pop' }));
          g.enter('kuai', { x: 170, from: 'left' }); g.hop('kuai');
          await g.say('kuai', '我贏了！最多人喜歡的，就是最美的！');
          g.emote('kuai', '?');
        } else if (c.v === 'each') {
          g.scene('beauty-fair', 1);
          g.enter('kid', { x: 80, from: 'left' });
          ['#E9C15F', '#C9D6DA', '#E6A77A'].forEach((col, i) => g.prop('tr' + i, g.A.beautyTrophy(col), { x: 222 + i * 68, y: 168, w: 50, cls: 'pop' }));
          g.enter(OC, { x: 540, from: 'right' });
          await g.say(OC, '我的冠軍：藍彈珠！');
          g.enter(MO, { x: 450, from: 'right' });
          await g.say(MO, '我的冠軍：晚上的歌。');
          g.enter('kuai', { x: 166, from: 'left' });
          await g.say('kuai', '三個冠軍？那比賽還有意思嗎？');
        } else {
          g.scene('beauty-gallery', 1);
          g.enter('kid', { x: 80, from: 'left' });
          await g.narr('帳篷變成展覽。每件作品旁，都有小卡寫著它為什麼美。');
          g.enter('kuai', { x: 250, from: 'left' });
          g.look('kuai');
          await g.narr('快快停在灰灰的畫前。小卡寫著：「我想讓大家看看，下雨天也很美。」');
          await g.say('kuai', '……咦？我好像開始覺得它有點美了。', { note: '歪著頭' });
        }
        const e = x.endings[c.v];
        g.emote('kid', '?');
        await g.say('kid', e.q, { note: '心裡冒出一個問題' });
        const a = await g.choose({ prompt: e.q, opts: e.opts, other: g.young ? null : { l: '我自己說……' } });
        g.note(`結局（${ch.label}）：${e.q} 我覺得：${a.l}。`);

        g.clearCast();
        g.scene('beauty-gallery', 2);
        g.enter('kid', { x: 80, from: 'left' });
        await g.narr('原來，灰灰的畫是慢慢畫的。');
        g.enter('kuai', { x: 210, from: 'left' });
        g.enter('man', { x: 470, from: 'right', flip: true });
        g.emote('kuai', 'sweat');
        await g.say('kuai', '……慢慢，那幅畫是你畫的？我、我昨天說它好無聊……', { note: '尾巴垂下來' });
        g.hideCast(true);
        await g.narr('假裝你是慢慢。你畫了三天，有人說：「好無聊。」');
        g.hideCast(false);
        const sh = await g.choose({ prompt: '你心裡覺得怎麼樣？', opts: ag(g, x.shoes), other: g.young ? null : { l: '我自己說……' } });
        g.note(`如果我是慢慢，聽到「好無聊」：${sh.l}。`);
        await g.sticker('shoes');

        await g.say('man', '……下雨天……我覺得……很舒服。……想畫給……你們看。');
        await g.say('kuai', '對不起。我只是……比較喜歡亮亮的東西。', { note: '小聲' });
        const kinds = ag(g, x.kinds);
        const k = await g.choose({ prompt: '你想跟快快說什麼？', opts: kinds.map(o => ({ v: o.v, l: o.l })), other: g.young ? null : { l: '我自己說……' } });
        g.emote('kuai', 'heart');
        await g.say('kuai', (kinds.find(o => o.v === k.v) || {}).say || '……謝謝你。我會記得的。');
        g.note(`快快跟慢慢說對不起，我跟快快說：「${k.l}」。`);
        await g.sticker('beauty-kindsay');
      }
    },
    {
      id: 'light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [212, 112], needs: ['winner'], stickers: ['listen', 'question', 'beauty-badge'], final: true,
      desc: '快快和慢慢的最後一場討論、一張哲學家卡片，還有你自己的問題。',
      async run(g, x) {
        const b = x.fourbeat;
        g.scene('beauty-hill', 3);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter(CR, { x: 540, from: 'right', pose: { play: true }, foot: 236 });
        g.enter('kuai', { x: 220, from: 'left' });
        g.emote('kuai', '!');
        await g.say('kuai', b.kuai1);
        await g.choose({ prompt: b.guessAsk, opts: ag(g, b.guesses).map(o => typeof o === 'string' ? o : o.t), other: g.young ? null : { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '抱著彈珠，小聲' });
        g.enter('man', { x: 400, from: 'right', flip: true });
        await g.say('man', b.man1);
        const agr = await g.choose({
          multi: true, prompt: b.agreeAsk,
          opts: ag(g, b.agrees).map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}：「${o.t}」` })).concat([{ v: 'none', l: '我都不同意', only: true }]),
          other: g.young ? null : { l: '我同意的是別的……' }
        });
        if (agr.v.includes('none')) {
          g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai);
          await g.say('man', b.disagreeMan);
        } else if (!agr.v.some(v => /^慢慢/.test(v))) await g.say('man', b.disagreeMan);
        else if (!agr.v.some(v => /^快快/.test(v))) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
        else await g.say('man', '……謝謝你……兩邊都聽完。');
        g.note(`快快說「美是每個人自己覺得的，不用再聊了」，慢慢說「說出為什麼，別人就能看見你看見的」。我同意：${agr.l}。`);
        await g.sticker('listen');

        g.clearCast();
        g.scene('beauty-garden', 3);
        g.enter(MO, { x: 450, from: 'right' });
        await g.game('philo', x.philo);
        const p = await g.choose({ who: MO, prompt: `${x.philo.name}說：光看著、聽著就喜歡，就是美。你同意嗎？`, opts: x.philo.opts });
        const chg = await g.choose({ prompt: '玩到現在，你覺得美的東西變了嗎？', opts: [{ v: '沒有變', l: '沒有變', icon: em('👍') }, { v: '變了一點', l: '變了一點', icon: em('🌱') }, { v: '變很多', l: '變很多', icon: em('🌳') }] });
        let where = '';
        if (!g.young && chg.v !== '沒有變') where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        g.note(`哲學家卡片「${x.philo.name}」：${p.l}。我對美的想法${chg.l}${where ? `：${where}` : ''}。`);

        g.enter(OC, { x: 250, from: 'left', pose: { up: true } });
        await g.say(OC, '最後，留下一個你想問的問題吧！');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.pose(OC, {}); g.emote(OC, 'heart');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
})();
