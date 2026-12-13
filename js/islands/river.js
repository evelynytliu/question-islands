/* 河流島：逆流的河狸，和一片順流漂的葉子
   大問題「什麼事都要拚命嗎？」。概念：道家的自然、順勢（老子「上善若水」）。
   重點不是「不努力也沒關係」，而是讓孩子自己想：什麼時候該用力、什麼時候該順著，兩個怎麼一起用。
   規矩：沒有人是錯的那一個。阿槳很用力、小點很放鬆、快快很急、慢慢很慢，每個人都有道理，也都有卡住的時候。
   故事和例子都是原創；老子的話引用原典。 */
window.ISLANDS = window.ISLANDS || {};
window.ISLANDS.river = {
  id: 'river',
  no: 'No.07',
  sea: '第二片海域',
  name: '河流島',
  bigQuestion: '什麼事都要拚命嗎？',
  // tone / landmark 是 art-river.js 加的：藍綠色的島，島上有一條小河、一片載著瓢蟲的葉子
  isle: { shape: 'a', tone: 'river-teal', landmark: 'river-leaf', map: 'river' },
  host: 'river-heron',
  hostName: '白鷺伯',
  badge: { id: 'river-badge', name: '圓圓河石', note: '一顆被河水磨得圓圓的小石頭' },
  // 選項前面的小圖（emoji），不念出來；樣式在 river.css 的 .rv-em
  em: e => e ? `<span class="rv-em" aria-hidden="true">${e}</span>` : '',
  // 把 { v, l, e } 的選項變成 choose 要的樣子（有 e 就加小圖；y 是 7–9 歲的短句）
  opt(o, young) { return { v: o.v, l: (young && o.y) || o.l, icon: this.em(o.e) }; },

  land: {
    narr: '歡迎來到河流島。一條河從山上一路流下來，流進大海。',
    kuai: '我知道！什麼事都要拚命！不拚命，就是偷懶！對吧，小橡？'
  },

  // 第一關：阿槳該怎麼辦？（選項都寫成「立場，因為理由」）
  think: {
    prompt: '你覺得，阿槳該怎麼辦？',
    choices: [
      { id: 'push', label: '繼續用力划', sub: '一直划，不要停', reasons: [
        { id: 'promise', label: '因為他答應奶奶了', e: '🎂' },
        { id: 'nogive', label: '因為一停下來，就到不了了', e: '⛔' },
        { id: 'strong', label: '因為越划，手會越有力氣', old: true }
      ] },
      { id: 'look', label: '先停一下，換個方法', sub: '看清楚河，再出發', reasons: [
        { id: 'stuck', label: '因為一直划，船都沒有前進', e: '🛶' },
        { id: 'tired', label: '因為太累了，會划不動', e: '😓' },
        { id: 'slow', label: '因為岸邊的水比較慢', old: true }
      ] },
      { id: 'float', label: '跟小點一起順著漂', sub: '讓水帶著船走', reasons: [
        { id: 'toostrong', label: '因為河水太強了，划不贏', e: '🌊' },
        { id: 'easy', label: '因為輕輕鬆鬆也很好', e: '😌' }
      ] }
    ]
  },
  // 白鷺伯追問理由（只問、不給答案；10–13 歲多問一句 more）
  // fit 跟 ans 一個對一個：keep＝撐住原本的想法和理由（不再問要不要改）、shake＝跟原本的想法衝突（先說出矛盾再問）、open＝看不出來（照舊）
  // clash 是 shake 那一格白鷺伯要說的整句（一個答案一句，不拼接）
  // other 會接在任何選擇後面（自己寫的理由），所以 fit / clash 照原本的選擇分開寫
  followups: {
    promise: { ask: '答應奶奶的事，可以換個方法做到嗎？', more: '奶奶要的是「莓果送到」，還是「阿槳一直划」？', ans: ['可以，莓果送到就好', '不行，說好的就不能換', '要先問問奶奶'],
      fit: ['shake', 'keep', 'open'], clash: ['你剛剛說，莓果送到就好。可是你原本覺得，答應了奶奶，就要一直划。'] },
    nogive: { ask: '停下來想一想，算不算放棄？', more: '有沒有一種停下來，是為了走得更遠？', ans: ['算，停下來就是放棄', '不算，想好了再出發', '要看停多久'],
      fit: ['keep', 'shake', 'open'], clash: [null, '你剛剛說，停下來想好再出發，不算放棄。可是你原本覺得，一停下來，就到不了了。'] },
    strong: { ask: '手越來越痠的時候，還會越划越有力氣嗎？', more: '練習的累，和白費力氣的累，一樣嗎？', ans: ['會，撐過去就有力氣了', '不會，太痠就划不動了', '要先休息一下才會'],
      fit: ['keep', 'shake', 'open'], clash: [null, '你剛剛說，太痠就划不動了。可是你原本覺得，越划，手會越有力氣。'] },
    stuck: { ask: '如果換了方法，船還是不動呢？', more: '那時候，要再換一個方法，還是要更用力？', ans: ['再換一個方法', '那就更用力划', '請別人來幫忙'],
      fit: ['keep', 'shake', 'keep'], clash: [null, '你剛剛說，那就更用力划。可是你原本選的是「先停一下，換個方法」。'] },
    tired: { ask: '累了就休息。那什麼時候再出發？', more: '如果每次一累就停，會不會永遠到不了？', ans: ['休息夠了就出發', '想好辦法再出發', '等水流慢一點再出發'],
      fit: ['keep', 'keep', 'keep'] },
    slow: { ask: '岸邊的水比較慢，可是要繞遠一點。繞遠路，划得來嗎？', more: '最快的路，一定是最直的路嗎？', ans: ['划得來，比較不累', '划不來，太遠了', '要看時間夠不夠'],
      fit: ['keep', 'shake', 'open'], clash: [null, '你剛剛說，繞遠路划不來。可是你原本的理由，就是岸邊的水比較慢。'] },
    toostrong: { ask: '順著漂，會漂到哪裡去呢？', more: '划不贏河，就只能讓河決定要去哪裡嗎？', ans: ['漂到大海', '漂到不認識的地方', '不知道，要漂了才知道'],
      fit: ['open', 'open', 'open'] },
    easy: { ask: '輕鬆很好。那阿槳答應奶奶的事呢？', more: '「輕鬆」和「不管了」，一樣嗎？', ans: ['可以跟奶奶說會晚一點到', '還是要想辦法做到', '奶奶會懂的'],
      fit: ['keep', 'shake', 'keep'], clash: [null, '你剛剛說，還是要想辦法做到。可是你原本選的是「跟小點一起順著漂」。'] },
    other: { ask: '如果換成你坐在船上，你會怎麼做？', more: '你的理由，有沒有不管用的時候？', ans: ['我會一直划', '我會先停下來看看', '我會找人幫忙'],
      fit: { push: ['keep', 'shake', 'open'], look: ['shake', 'keep', 'open'], float: ['shake', 'shake', 'open'] },
      clash: {
        push: [null, '你說你會先停下來看看。可是你原本選的是「繼續用力划」。'],
        look: ['你說你會一直划。可是你原本選的是「先停一下，換個方法」。'],
        float: ['你說你會一直划。可是你原本選的是「跟小點一起順著漂」。', '你說你會先停下來看看。可是你原本選的是「跟小點一起順著漂」。']
      } }
  },
  // 追問的回答撐住了原本的想法：白鷺伯肯定孩子，這一段就結束，不問要不要改
  keepLine: {
    young: '嗯，你想得很清楚。這樣看來，你原本的想法還站得住。',
    old: '嗯。這樣說，你原本的想法和理由，反而更站得住了。'
  },
  // 追問的回答跟原本的想法衝突：說完矛盾以後，用這一題問要不要改
  shakeAsk: '想到這裡，你要改一改嗎？',
  shakeOk: { young: '你可以改，也可以不改。兩個都很好。', old: '守住或改，都可以，只要說得出為什麼。' },
  // 回答完追問、接回原本的選擇以後才問：立場＋因為，7–9 歲只有前兩個（y 是 7–9 歲聽的短句）
  stances: [
    { v: 'stay', l: '我還是這樣想，因為我的理由還在', y: '不改，我還是這樣想', e: '👍' },
    { v: 'change', l: '我想改一下，因為剛剛的問題讓我想到新的情況', y: '我想改，剛剛的問題讓我想到別的', e: '🔄' },
    { v: 'stay', l: '我還是這樣想，因為剛剛的問題是另一種情況', old: true },
    { v: 'change', l: '我想改一下，因為我本來就沒有很確定', old: true }
  ],
  decide: {
    push: '好！我再用力划一次！',
    look: '好。我先休息一下，看清楚再走。',
    float: '……好吧，我跟小點漂一段看看。'
  },

  // 第二關：白鷺伯站著不動，算不算偷懶？
  heronAsk: {
    prompt: '你覺得，白鷺伯站著不動，算不算偷懶？',
    young: [
      { v: 'no', l: '不算，因為他在等最好的時候', e: '⏳' },
      { v: 'yes', l: '算一點點，因為他什麼都沒做', e: '😴' },
      { v: 'idk', l: '我還不知道，因為我沒試過', e: '🤔' }
    ],
    old: [
      { v: 'no', l: '不算，因為他在等最好的時候' },
      { v: 'yes', l: '算一點點，因為他什麼都沒做' },
      { v: 'eye', l: '不算，因為他的眼睛一直在工作' },
      { v: 'dep', l: '要看情況，因為等太久也可能抓不到' }
    ],
    // 一句一個泡泡，7–9 歲聽得完
    reply: ['你說出了為什麼。', '我站著不動的時候，眼睛一直在看水。', '一直看，算不算在做事呢？我也還在想。']
  },
  // 第二關：要用力，還是不要硬來？（蓋章）
  when: {
    demo: { t: '想讓下雨天，馬上變成晴天', mark: '不要硬來', why: '因為再怎麼用力，雨也不會停。' },
    cases: [
      '學騎腳踏車，一直摔倒',
      '豆芽長得好慢，想讓它快點長高',
      '拼圖一直拼不進去',
      '明天要跑步比賽，今天練習',
      '晚上睡不著，很想快點睡著',
      '朋友在生氣，想讓他馬上不生氣'
    ],
    youngCases: [0, 1, 2, 3],
    labels: ['要用力', '不要硬來', '看情況'],
    // y：7–9 歲聽的短句；e：選項旁的小圖
    rules: [
      { id: 'always', label: '什麼事都要用力，因為不用力就做不好', y: '每件事都要用力，不然做不好', e: '💪', counter: '晚上睡不著的時候，越用力想睡著……會越睡得著嗎？' },
      { id: 'never', label: '難的事不要硬來，因為硬來會更糟', y: '難的事不要硬來，硬來會更糟', e: '🍃', counter: '學騎腳踏車摔倒了。不硬來……那還要不要學？' },
      { id: 'depend', label: '要看是什麼事，因為有的事越練越好，有的事越急越糟', y: '要看是什麼事', e: '🤔', counter: '那你怎麼知道，哪一件要用力、哪一件不要？' }
    ],
    otherCounter: '可以舉一個例子嗎？再舉一個剛好相反的？',
    ruleStances: [
      { v: 'keep', l: '我守住這條規則，因為例子沒有推倒它', y: '不改，我還是這樣想', e: '👍' },
      { v: 'edit', l: '我想改一改規則，因為有例子不合', y: '我想改一改', e: '🔄' },
      { v: 'many', l: '要好幾條規則一起看，因為一條不夠用', old: true }
    ]
  },

  // 小遊戲：逆流而上（7–9 歲四段，10–13 歲六段）
  paddle: {
    host: 'river-beaver',
    // 問題只放在對話框，每一段都用同一句（開場白最後一句就是它）
    intro: '每一段河，水都不一樣。這一段，要怎麼過去？',
    ask: '這一段，要怎麼過去？',
    labels: { push: '用力划', flow: '順著水漂' },
    icons: { push: '💪', flow: '🍃' },
    restLine: '力氣用完了。阿槳坐下來，吃一顆莓果。力氣回來一些了。',
    hintLine: '要不要試試別的方法？',
    // 不在這裡說答案：接下來要問孩子「哪一段最需要用力」
    doneLine: '到上游了！謝謝你幫我選。',
    segs: {
      calm: { name: '平平的河', desc: '這一段的水平平的，流得很慢。',
        push: { pass: true, cost: 1, say: '嘿咻嘿咻！水很平，一用力，船就往前走了。' },
        flow: { pass: false, gain: 1, say: '船往回漂了一點。水平平的，不划就不會往前。' },
        other: { l: '下船，推著船走', e: '🚶', pass: true, cost: 2, say: '也走過去了。不過，推船比划船還累。' } },
      rapid: { name: '急流', desc: '前面是急流！水衝得好快。岸上有一條小路。',
        push: { pass: false, cost: 2, say: '划到手好痠，船還在原地。水太急了，划不過去。' },
        flow: { pass: false, gain: 1, say: '船被沖回來一點。順著急流，只會往回漂。' },
        other: { l: '把船拉上岸，從小路走過去', e: '🚶', pass: true, cost: 1, say: '把船拉上岸，從旁邊的小路走過去了！' } },
      eddy: { name: '岸邊的回水', desc: '靠近岸邊的地方，水在慢慢轉圈圈，有一點點往上游流。',
        push: { pass: true, cost: 1, say: '過去了，不過用了一點力氣。' },
        flow: { pass: true, gain: 1, say: '咦？順著轉圈圈的水，船自己往前走了！' },
        other: { l: '下船，推著船走', e: '🚶', pass: true, cost: 2, say: '也走過去了。推船好累喔。' } },
      rock: { name: '大石頭', desc: '一顆大石頭擋在前面。水從石頭兩邊流過去。',
        push: { pass: false, cost: 1, say: '碰！船撞到石頭了。石頭一動也不動。' },
        flow: { pass: true, say: '水從石頭旁邊繞過去，船也跟著繞過去了。' },
        other: { l: '用槳把石頭推開', e: '✋', pass: false, cost: 2, say: '石頭太重了，推不動。' } },
      wind: { name: '起風了', desc: '起風了！風往上游吹。船上有一面小帆。',
        push: { pass: true, cost: 1, say: '划過去了。' },
        flow: { pass: false, say: '水還是往下流。光是漂，風幫不上忙。' },
        other: { l: '拉起小帆，讓風推船', e: '⛵', pass: true, gain: 1, say: '風鼓起小帆，船咻地往前跑！' } },
      falls: { name: '小瀑布', desc: '最後是一個小瀑布。旁邊沒有路，也繞不過去。',
        push: { pass: true, cost: 2, say: '只剩這一條路了。阿槳深吸一口氣，用盡全身的力氣……划上去了！' },
        flow: { pass: false, say: '一順著水，就被沖下來了。' },
        other: { l: '找找看有沒有別的路', e: '🔍', pass: false, say: '找了一圈，真的沒有別的路。這裡只能用力。' } }
    },
    young: ['calm', 'rapid', 'rock', 'falls'],
    old: ['calm', 'rapid', 'eddy', 'rock', 'wind', 'falls']
  },

  // 小遊戲：快快的豆芽（拔苗助長的故事出自《孟子》，這裡用快快重新說一次）
  sprout: {
    host: 'kuai',
    intro: '每天幫我的豆芽選一件事。按喇叭，可以先聽。',
    acts: [
      { k: 'care', l: '澆水，曬太陽', e: '💧' },
      { k: 'pull', l: '把它拉高一點', e: '⬆️' },
      { k: 'skip', l: '今天先不管它', e: '💤' }
    ],
    lines: {
      care: '豆芽喝了水，曬了太陽，長高了一點點。',
      careUp: '豆芽喝了水，慢慢站起來了。',
      pull: '我輕輕一拉……哇！一下子變好高！',
      skip: '今天不管它。種子在土裡，自己慢慢長。',
      skipDroop: '豆芽還是軟軟的，今天沒有人幫它。',
      dry: '連兩天沒澆水，土好乾，豆芽垂下頭了。',
      droopPull: '咦？昨天拉高的豆芽，今天垂下來了。它的根被拉鬆了。',
      // 每天早上，對話框都問同一句
      ask: '今天要選哪一件事？',
      morning: ['新的一天！', '太陽出來了！', '早安，豆芽！'],
      endCare: '比賽那天，豆芽站得直直的！雖然沒有一下子變很高，可是它是自己長的。',
      endPull: '比賽那天，豆芽站得直直的。中間被拉過，還好後來有好好照顧它。',
      endPullDroop: '比賽那天……豆芽垂著頭。拉它的時候，它看起來好高。原來那不是真的長高。',
      endDry: '比賽那天，豆芽垂著頭。它好像太渴了。'
    },
    youngDays: 3,
    oldDays: 5,
    ask: '你覺得，「照顧豆芽」和「把豆芽拉高」，哪裡不一樣？',
    youngAsk: '幫豆芽澆水，和把豆芽拉高，哪裡不一樣？',
    young: [
      { v: '照顧是幫它自己長，拉高是逼它快一點', l: '澆水是幫它長，拉高是逼它長', e: '💧' },
      { v: '拉高看起來比較快，可是它會不舒服', l: '拉高的豆芽，後來會垂下來', e: '🥀' }
    ],
    old: [
      '照顧是幫它自己長，拉高是逼它快一點',
      '拉高看起來比較快，可是它會不舒服',
      '兩個都很用力，可是用力的地方不一樣',
      '我覺得有時候拉一下也可以，因為……'
    ]
  },

  // 第三關：結局
  endings: {
    push: { scene: 'river-rapid', lines: [
      ['narr', '阿槳用盡力氣划。划呀划，划到了急流前面。'],
      ['river-beaver', '嘿——咻！', 'row'],
      ['narr', '喀啦！船槳斷掉了。船被水推回來好大一段。', 'broken'],
      ['river-beaver', '我已經好用力了……為什麼還是到不了？', 'sad']
    ] },
    look: { scene: 'river-bank', lines: [
      ['narr', '阿槳把船靠到岸邊。在慢慢的水裡，一點一點往上划。'],
      ['narr', '遇到急流，他就把船拉上岸，用走的。'],
      ['narr', '走了好久好久。太陽快下山了，瀑布還在好遠的地方。', 'late'],
      ['river-beaver', '這樣慢慢走，奶奶的生日會不會過完了？', 'tired']
    ] },
    float: { scene: 'river-delta', lines: [
      ['narr', '阿槳和小點一起順著河漂。好輕鬆，好舒服。'],
      ['narr', '漂呀漂，漂到了河口的蘆葦灣。'],
      ['river-beaver', '糟糕！奶奶家在反方向，好遠好遠……莓果還在船上。', 'sad']
    ] }
  },
  // 換位子：如果你是阿槳、如果你是小點
  beaverShoes: {
    prompt: '你是阿槳。你心裡在想什麼？',
    opts: [
      { v: 'try', l: '我好累，可是我還想再試試看', e: '💪' },
      { v: 'fear', l: '我好怕奶奶會失望', e: '😟' },
      { v: 'rest', l: '我想先休息一下，再想辦法', e: '🪑' }
    ],
    say: '……嗯。我就是這樣想的。'
  },
  bugShoes: {
    prompt: '你是小點。你會怎麼做？',
    young: [
      { v: 'ask', l: '請阿槳幫忙，因為他很會划船', e: '🙋' },
      { v: 'try', l: '自己學著划划看，因為想回家就要用點力', e: '🚣' }
    ],
    old: [
      { v: 'ask', l: '請阿槳幫忙，因為他很會划船' },
      { v: 'try', l: '自己學著划划看，因為想回家就要用點力' },
      { v: 'wait', l: '再漂一下看看，因為說不定會漂到家' }
    ],
    reply: {
      ask: '請別人幫忙……我從來沒想過耶。',
      try: '我？划船？……我的腳好短喔。可是，我可以試試看！',
      wait: '我漂了好多天了……河只會往下流，好像漂不回家。',
      __other: '這個辦法，我要好好想一想。'
    }
  },
  together: {
    prompt: '他們兩個，可以怎麼一起回到上游？',
    youngPrompt: '他們兩個，要怎麼一起回家？',
    young: [
      { v: 'guide', l: '阿槳划船，小點告訴他哪裡的水比較慢', e: '🧭' },
      { v: 'carry', l: '兩個一起，遇到急流就把船拉上岸走', e: '🚶' }
    ],
    old: [
      { v: 'guide', l: '阿槳划船，小點告訴他哪裡的水比較慢' },
      { v: 'carry', l: '兩個一起，遇到急流就把船拉上岸走' },
      { v: 'sail', l: '用小點的葉子當帆，讓風幫忙推' }
    ]
  },
  // 第三關：被水磨圓的石頭
  stone: {
    ask: '你覺得，是什麼把它變圓的？',
    opts: [
      { v: 'water', l: '是河水，一點一點把它磨圓的', e: '🌊' },
      { v: 'hit', l: '是有人把它敲圓的', e: '🔨' },
      { v: 'idk', l: '我不知道，我想聽白鷺伯說', e: '👂' }
    ],
    reply: { water: '對，就是河水。', hit: '我在這裡五十年，沒看過有人敲它喔。', idk: '我告訴你。' },
    oldAsk: '水軟軟的，卻把硬硬的石頭磨圓了。你覺得，水是在用力，還是在順著？',
    oldOpts: [
      '在用力，因為它一直流、一直沒停',
      '在順著，因為它從來不硬撞',
      '兩個都有，因為它不硬撞，可是一直沒停'
    ]
  },

  // 小遊戲：用力量尺（挑戰關）
  scale: {
    host: 'river-heron',
    intro: '我說一件事，你點一格站上去。沒有對錯喔。這件事，你站哪一格？',
    notches: ['拚命用力', '用力', '一半一半', '放輕鬆', '順著它'],
    next: '下一件事。你站哪一格？',
    last: '最後一件事。你站哪一格？',
    alone: '這一格只有你。說不定，你想到了別人沒想到的事。',
    items: [
      { t: '明天要考試，今天晚上', others: [
        ['kuai', 0, '我要讀到半夜！'],
        ['man', 3, '……早點睡……腦袋……才會清楚。'],
        ['river-beaver', 1, '讀一個小時，再去睡覺。'],
        ['river-bug', 4, '考什麼，就寫什麼啦～']
      ] },
      { t: '學一首很難的歌', others: [
        ['kuai', 0, '唱一百遍！'],
        ['man', 2, '……每天……唱一點點。'],
        ['river-beaver', 1, '難的那一句，多練幾次。'],
        ['river-bug', 3, '唱開心最重要。']
      ] },
      { t: '等公車，公車一直沒來', others: [
        ['kuai', 0, '我用跑的去！'],
        ['man', 4, '……公車……會來的。'],
        ['river-beaver', 2, '先等五分鐘，不來就走路。'],
        ['river-bug', 4, '那就看看天上的雲。']
      ] },
      { t: '跟好朋友吵架以後', old: true, others: [
        ['kuai', 0, '馬上去找他，吵到他懂為止！'],
        ['man', 3, '……等大家……都冷靜一點。'],
        ['river-beaver', 1, '我會先去說對不起。'],
        ['river-bug', 3, '給彼此一點時間。']
      ] },
      { t: '比賽輸了，好難過', old: true, others: [
        ['kuai', 0, '明天開始，每天練習三個小時！'],
        ['man', 3, '……先難過一下……也可以。'],
        ['river-beaver', 2, '休息一天，再想想哪裡要練。'],
        ['river-bug', 4, '哭一哭，再去吃好吃的。']
      ] }
    ],
    ask: '放完了。你發現自己常常站在哪裡？',
    opts: [
      '常常站在拚命那一邊，因為我想把事情做好',
      '常常站在放輕鬆那一邊，因為急也沒有用',
      '每一件都不一樣，因為要看是什麼事'
    ]
  },

  // 第四關：四拍討論
  fourbeat: {
    kuai1: '我還是覺得，什麼事都要拚命！不拚命，就是偷懶！',
    guessAsk: '猜猜看，快快為什麼這樣想？',
    guesses: [{ v: 'lazy', l: '他怕別人說他懶惰', e: '😟' }, { v: 'cool', l: '他拚命的時候，覺得自己很厲害', e: '😎' }],
    kuai2: '……都有啦。上次我沒有拚命，跑步比賽輸了，好難過。',
    man1: '……我……從來不拚命。……可是我每天……走一點點。……也走到了……好多地方。',
    youngAgreeAsk: '你比較同意誰？',
    youngAgrees: [
      { v: 'kuai', l: '同意快快：想做好的事，就要拚命', e: '🏃' },
      { v: 'man', l: '同意慢慢：每天走一點點，也會走到', e: '🐢' },
      { v: 'both', l: '兩個都同意一點', e: '🤝' }
    ],
    agreeAsk: '你同意誰的哪一部分？可以兩邊都點。',
    agrees: [
      { who: '快快', t: '想做好的事，就要用力' },
      { who: '快快', t: '沒有用力就輸了，會很難過' },
      { who: '慢慢', t: '不拚命，每天一點點，也會走到' }
    ],
    disagreeKuai: '你不同意我，可是你有聽懂我在說什麼。',
    disagreeMan: '你……不同意我……可是……你有聽懂我。'
  },
  philo: {
    name: '老子',
    host: 'river-heron',
    front: '兩千多年前，中國有一位哲學家，叫老子。他說：「上善若水。」意思是：最好的樣子，就像水一樣。水軟軟的，遇到石頭就繞過去。可是水一直流、一直流，連石頭都能磨圓。',
    older: '老子還說：「天下莫柔弱於水，而攻堅強者莫之能勝。」天下沒有比水更軟的東西，可是要對付硬硬的東西，什麼都比不上水。他也說「道法自然」：讓事情照它本來的樣子長，不要硬拗。順著，不是什麼都不做，而是不跟事情打架。',
    back: '你同意他嗎？',
    opts: [
      '同意，因為硬撞石頭，船會壞掉',
      '不同意，因為有些事，沒有用力就做不到',
      '同意一部分，因為要看是什麼事'
    ]
  },

  // 帶回家的問題
  takeHome: {
    title: '河流的問題單',
    qs: [
      '最近有沒有一件事，你很用力，卻一直做不好？後來怎麼了？',
      '有沒有一件事，你不急了，反而變順了？',
      '大人分享：你什麼時候會拚命？什麼時候會選擇放輕鬆？',
      '休息、等一等，和放棄，差在哪裡？',
      '水很軟，卻能把石頭磨圓。你身上有沒有像水一樣的地方？'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '河狸阿槳答應奶奶，要把一籃莓果逆流送到瀑布上的家，拚命划卻一直原地打轉；瓢蟲小點坐在葉子上，從來不划，水帶到哪裡就到哪裡，可是她也回不了上游的家。孩子先看清楚這條河（哪裡急、哪裡慢、岸上有路），再幫阿槳決定。三個結局都不懲罰也不獎勵：拚命划會槳斷，換方法會很晚，順著漂會漂錯方向。最後兩個人合作，一個用力划、一個看水流，才回到上游。整座島不教「不努力也沒關係」，而是一起想：什麼時候要用力，什麼時候要順著，什麼時候只能拚命。',
    moreQs: ['「休息」和「放棄」，差在哪裡？', '有沒有一件事，越用力反而越糟？（例如越想睡越睡不著）', '你覺得「努力」一定要很辛苦嗎？'],
    concepts: [
      ['上善若水', '《老子》第八章：「上善若水。水善利萬物而不爭。」最好的樣子像水：滋養萬物、不爭、往低處去。島上的石頭被水磨圓，取的是第七十八章「天下莫柔弱於水，而攻堅強者莫之能勝」：柔軟而持續，勝過硬碰硬。'],
      ['自然與無為', '老子說「道法自然」，「自然」是「自己本來的樣子」。「無為」不是什麼都不做，而是不硬拗、不逆著事情的本性去做。所以河流島的答案不是「不要努力」，而是先看清楚水怎麼流，該用力的地方用力，不該硬撞的地方繞過去。小瀑布那一段只能用力，也是順著情況做判斷。'],
      ['拔苗助長', '《孟子・公孫丑上》有個宋國人嫌禾苗長得慢，一棵一棵往上拔，回家還說「今天好累，我幫苗長高了」，結果苗全枯了。孟子是儒家，但這個故事和道家的「自然」可以一起談：用心照顧是用力，硬拉是逼它照我的速度。快快的豆芽小遊戲就是這個故事的重說。'],
      ['庖丁解牛（給大人）', '《莊子・養生主》裡的廚師順著牛的骨節下刀，一把刀用了十九年還像新的。順勢不是偷懶，而是看得懂結構、練得很熟以後的輕鬆。可以跟孩子聊：你有沒有一件事，練熟了以後變得不費力？']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: 'river-bug',
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '用力': ['為什麼有的事越用力，反而越糟？', '如果一件事怎麼用力都做不到，要怎麼辦？', '我怎麼知道自己是在努力，還是在硬撐？', '很用力卻失敗了，算不算白費力氣？'],
      '放輕鬆': ['為什麼放輕鬆的時候，有時候反而做得更好？', '如果大家都放輕鬆，事情還會完成嗎？', '我怎麼知道自己是在休息，還是在逃避？', '等一等，算不算一種做事？'],
      '水': ['為什麼軟軟的水，能把石頭磨圓？', '如果河水往上流，世界會變成什麼樣子？', '我怎麼知道一條河的水，要流到哪裡去？', '繞過石頭，算不算輸給石頭？'],
      '答應的事': ['為什麼答應的事，做不到會那麼難過？', '如果用別的方法做到，還算遵守約定嗎？', '我怎麼知道自己答應的事，做不做得到？', '找人幫忙一起做到，算不算自己做到？']
    },
    letters: [
      '我把你的問題送到河流島。白鷺伯在河邊站了三天，請我回你一個問題：你有沒有一次，不急了，事情反而變順了？那時候發生了什麼事？',
      '阿槳看了你的問題，說要先去划一圈船再想。划回來以後，他想問你：有沒有一件事，你練習了好久，後來變得一點都不費力？',
      '小點順著河，把你的問題漂到了海邊。她想問你：如果你是一片葉子，你想漂到哪裡去？還是你想自己划？'
    ]
  },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。
     old 的挑戰關 7–9 歲也能玩（地圖會標「挑戰」）。 */
  levels: [
    {
      id: 'river-row', main: true, no: 1, name: '逆流的阿槳', mins: 5, pos: [150, 420], stickers: ['river-watch', 'reason', 'hold', 'change'],
      desc: '河狸阿槳拚命划船，船卻一直不動。旁邊的小瓢蟲坐在葉子上，輕輕鬆鬆地漂。阿槳該怎麼辦？',
      async run(g, x) {
        const before = g.mem.choice && x.think.choices.find(o => o.id === g.mem.choice);
        g.scene('river-bank', 0);
        g.enter('kid', { x: 80, from: 'left' });
        g.enter('kuai', { x: 190, from: 'left' });
        await g.narr('歡迎來到河流島。這條河，從山上流到大海。');
        await g.narr('河水一直往左邊流，流到大海。');
        await g.narr('往右邊走，很遠的山上有瀑布。往那邊，叫做「上游」。');
        if (before) await g.say('kid', `上次來，我說阿槳應該「${before.label}」。這次，會不會不一樣？`, { note: '想起上次' });
        g.enter('river-beaver', { x: 330, foot: 230, pose: { boat: true, row: true, tired: true } });
        await g.narr('河中間，有一隻河狸在划船。他划得好用力，汗一直滴。');
        g.scribble('heave', '嘿咻！嘿咻！', 330, 60, -5);
        await g.say('river-beaver', '嘿咻！嘿咻！我要划到上游去！', { note: '好用力' });
        g.unprop('heave');
        await g.narr('可是水一直把船推回來。他划了好久，船都沒有前進。');
        g.enter('river-bug', { x: 520, foot: 222, from: 'right' });
        await g.say('river-bug', '啦啦啦～我是瓢蟲小點。我從來不划船。');
        await g.say('river-bug', '水帶我去哪裡，我就去哪裡。');
        g.emote('kuai', '!'); g.hop('kuai');
        await g.say('kuai', '我知道！河狸最厲害！最用力的，一定會贏！');
        await g.say('kid', '河狸，你為什麼一定要划到上游？');
        g.pose('river-beaver', { boat: true, tired: true });
        await g.say('river-beaver', '我叫阿槳。今天是奶奶的生日。');
        await g.say('river-beaver', '我答應奶奶，要把這籃莓果送去給她。她家在瀑布上面。');
        await g.say('river-beaver', '可是我的手……好痠喔。', { note: '喘氣' });
        g.emote('river-bug', 'note');
        await g.say('river-bug', '阿槳，不要划了啦，跟我一起漂嘛！好輕鬆喔。');
        await g.say('river-beaver', '可是往下漂，會離奶奶家越來越遠啊！');

        // 先看清楚這條河
        await g.say('kid', '等一下。我先看清楚這條河。');
        await g.find({
          prompt: '河裡和岸邊，有三個地方。點點看！',
          spots: [
            { id: 'rapid', x: 400, y: 172, w: 130, h: 34, label: '河中間白白的浪', on: async () => {
              g.emote('kid', '!');
              await g.narr('河中間的水好急，浪白白的。阿槳就在這裡划。');
            } },
            { id: 'eddy', x: 488, y: 208, w: 100, h: 26, label: '岸邊轉圈圈的水', on: async () => {
              await g.narr('岸邊的水比較慢，還會輕輕地轉圈圈。');
            } },
            { id: 'path', x: 390, y: 126, w: 200, h: 28, label: '對岸的小路', on: async () => {
              await g.narr('對岸有一條小路，可以走到瀑布。');
            } }
          ]
        });
        g.emote('kid', '?');
        await g.say('kid', '同一條河，每個地方都不一樣耶！');
        g.note('我先看清楚這條河：河中間很急，岸邊的水比較慢，對岸還有一條小路。');
        await g.sticker('river-watch');

        await g.say('river-beaver', '小問，你覺得我該怎麼辦？', { note: '很認真' });
        await g.narr('這一題沒有標準答案，沒有對或錯。你怎麼想，就選哪一個。');
        const c = await g.choose({
          key: 'choice', who: 'river-beaver', prompt: x.think.prompt, big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons['river-' + o.id] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);
        const reasonsOf = cc => cc.reasons.filter(o => !o.old || !g.young);
        // 題目已經說了選哪一個，選項只寫「因為……」，不再重複一次
        const reasonOpts = cc => reasonsOf(cc).map(o => g.young ? { v: o.id, l: o.label, icon: x.em(o.e) } : { v: o.id, l: o.label });
        if (g.young) await g.say('river-beaver', '為什麼要這樣做呢？你想的原因，就是你的「理由」。');
        const r = await g.choose({
          key: 'reason', prompt: g.young ? `「${ch.label}」，因為什麼呢？` : `你覺得阿槳應該「${ch.label}」。為什麼呢？`,
          opts: reasonOpts(ch),
          other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
        });
        const why = r.v === '__other' ? r.l : ch.reasons.find(o => o.id === r.v).label;
        g.mem.reason = why;
        g.note(`阿槳該怎麼辦？我選「${ch.label}」，${why}。`);
        await g.sticker('reason');

        g.leave('river-bug');
        await g.narr('小點跟著河水，慢慢漂走了。');
        g.enter('river-heron', { x: 520, foot: 252, from: 'right', flip: true, pose: { fish: true } });
        await g.narr('岸邊的蘆葦裡，站著一隻老白鷺。');
        await g.say('river-heron', g.young ? '我是白鷺伯。你們說的話，我都聽到了。' : '我是白鷺伯，在這裡站了一早上。你們說的話，我都聽到了。');
        await g.say('river-heron', g.young ? '我想問你一個問題。' : `你說「${ch.label}」，${why}。我想問你一個問題。`);
        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        // 7–9 歲：題目卡會把問題念一次，不用先說一遍
        if (!g.young) await g.say('river-heron', f.ask);
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const fa = await g.choose({ who: 'river-heron', prompt: f.ask, opts: f.ans, other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`白鷺伯問我：「${f.ask}」我說：${fa.l}。`);
        // 照回答走：keep 不再問改不改；shake 先說出矛盾再問；open 或自己寫的回答，照原本的流程
        const ai = f.ans.indexOf(fa.v);
        const pick = t => (Array.isArray(t) ? t : (t && t[ch.id])) || [];
        const fit = ai < 0 ? 'open' : (pick(f.fit)[ai] || 'open');
        const clash = ai < 0 ? null : pick(f.clash)[ai];
        let st;
        if (fit === 'keep') {
          await g.say('river-heron', `「${fa.l}」。嗯，我懂了。`);
          await g.say('river-heron', g.young ? x.keepLine.young : x.keepLine.old);
          g.note(`被白鷺伯追問之後，我守住原本的想法：「${ch.label}」，${why}。`);
          await g.sticker('hold');
        } else {
          const sts = x.stances.filter(o => !o.old || !g.young);
          const stOpts = sts.map((o, i) => g.young ? { v: o.v + i, l: o.y, icon: x.em(o.e) } : { v: o.v + i, l: o.l });
          if (fit === 'shake' && clash) {
            await g.say('river-heron', clash);
            await g.say('river-heron', g.young ? x.shakeOk.young : x.shakeOk.old);
            st = await g.choose({ key: 'stance', who: 'river-heron', prompt: x.shakeAsk, opts: stOpts });
          } else {
            await g.say('river-heron', `「${fa.l}」。嗯，我懂了。`);
            if (!g.young && f.more) await g.say('river-heron', `再多想一步：${f.more}這個不用回答我，放在心裡想就好。`);
            // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
            if (g.young) {
              await g.say('river-heron', '我們回到阿槳的船。');
              await g.say('river-heron', `你選了「${ch.label}」，${why}。`);
              await g.say('river-heron', '你可以改，也可以不改。兩個都很好。');
            } else {
              await g.say('river-heron', `我們回到剛剛阿槳的船。你剛剛選了「${ch.label}」，理由是「${why}」。`);
              await g.say('river-heron', '想了剛剛的問題以後，你還是這樣覺得嗎？守住或改，都可以，只要說得出為什麼。');
            }
            st = await g.choose({ key: 'stance', who: 'river-heron', prompt: `你還是覺得「${ch.label}」嗎？`, opts: stOpts });
          }
        }
        if (!st) {
          // keep：上面已經記下、給了貼紙
        } else if (/^stay/.test(st.v)) {
          await g.say('river-heron', g.young ? '你想過了，決定不改。很好！' : '你守住了，也說出了為什麼。');
          g.note(`被白鷺伯追問之後，${st.l}。`);
          await g.sticker('hold');
        } else {
          const rest = x.think.choices.filter(o => o.id !== ch.id);
          const nc = await g.choose({ prompt: '你想改成哪一個？', opts: rest.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons['river-' + o.id] })) });
          g.mem.choice = nc.v;
          const nch = x.think.choices.find(o => o.id === nc.v);
          const nr = await g.choose({
            prompt: g.young ? `「${nch.label}」，因為什麼呢？` : `你覺得阿槳應該「${nch.label}」。為什麼呢？`,
            opts: reasonOpts(nch),
            other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
          });
          const nwhy = nr.v === '__other' ? nr.l : nch.reasons.find(o => o.id === nr.v).label;
          g.mem.reason = nwhy;
          await g.say('river-heron', g.young ? '你想過了，決定改一改。也很好！' : '你改了，也說得出為什麼改。');
          g.note(`被白鷺伯追問之後，我改成「${nch.label}」，${nwhy}。`);
          await g.sticker('change');
        }
        g.pose('river-beaver', { boat: true, row: g.mem.choice === 'push' });
        await g.say('river-beaver', x.decide[g.mem.choice] || x.decide.look);
        await g.narr('阿槳會怎麼樣呢？過兩關就知道了。');
      }
    },
    {
      id: 'river-paddle', bonus: true, name: '逆流而上', mins: 3, pos: [318, 404], needs: ['river-row'], stickers: ['river-paddle'],
      desc: '小遊戲：幫阿槳一段一段划到上游。每一段水都不一樣：哪裡要用力、哪裡要順著水？',
      async run(g, x) {
        const P = x.paddle;
        g.scene('river-rapid', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('river-beaver', { x: 400, foot: 230, pose: { boat: true } });
        await g.say('river-beaver', '小問，我想再划一次給你看。這次，你來幫我決定。');
        await g.say('river-beaver', '沒前進也沒關係，再選一次就好。');
        const segs = (g.young ? P.young : P.old).map(k => Object.assign({ k }, P.segs[k]));
        const res = await g.game('river-paddle', Object.assign({}, P, { segs }));
        const tried = [...new Set(res.log.filter(l => l.pass).map(l => `${l.seg}：${l.pick}`))];
        const pk = await g.choose({
          who: 'river-beaver', prompt: '你覺得，哪一段最需要用力？',
          opts: g.young ? segs.filter(s => s.k !== 'rock').map(s => ({ v: s.k, l: s.name }))
            : segs.map(s => ({ v: s.k, l: s.name })).concat([{ v: 'none', l: '每一段都不用拚命' }])
        });
        if (pk.v === 'falls') await g.say('river-beaver', '我也覺得。那裡沒有別的路，只能拚命。');
        else if (pk.v === 'none') await g.say('river-beaver', '嗯……那小瀑布那一段呢？我們再想想看。');
        else await g.say('river-beaver', g.young ? `「${pk.l}」那一段？好，我記住了。` : `「${pk.l}」那一段？你這樣想，一定有你的道理。`);
        await g.say('river-beaver', '原來不是一直用力，也不是一直不用力。要先看水。');
        g.note(`逆流而上：我幫阿槳划過 ${segs.length} 段河（${tried.join('；')}）${res.rests ? `，中間休息了 ${res.rests} 次` : ''}。我覺得最需要用力的是：${pk.l}。`);
        await g.sticker('river-paddle');
      }
    },
    {
      id: 'river-when', main: true, no: 2, name: '什麼時候要用力？', mins: 5, pos: [262, 322], needs: ['river-row'], stickers: ['river-wait', 'stamp'],
      desc: '快快的小橡掉進河裡了！快快拚命拍水，白鷺伯卻站著不動。到底什麼時候要用力？',
      async run(g, x) {
        g.scene('river-bank', 1);
        g.enter('kid', { x: 80, from: 'left' });
        g.enter('kuai', { x: 190, from: 'left' });
        g.enter('river-heron', { x: 520, foot: 252, flip: true, pose: { fish: true } });
        await g.narr('第二天早上，大家又來到河邊。');
        g.prop('acorn', g.A.riverAcorn(), { x: 300, y: 196, w: 24, cls: 'pop' });
        g.fx('gulp');
        await g.narr('撲通！快快一不小心，把小橡掉進河裡了！');
        g.emote('kuai', '!'); g.hop('kuai');
        await g.say('kuai', '小橡！我來救你！', { note: '好急' });
        g.fx('whoosh'); g.scribble('sp1', '嘩啦嘩啦！', 220, 150, -6);
        g.prop('acorn', g.A.riverAcorn(), { x: 360, y: 192, w: 24 });
        await g.narr('快快用力拍水。嘩啦嘩啦！小橡被水推得更遠了。');
        await g.say('kuai', '再用力一點！');
        g.fx('whoosh'); g.scribble('sp1', '嘩啦嘩啦嘩啦！', 260, 140, 5);
        g.prop('acorn', g.A.riverAcorn(), { x: 420, y: 190, w: 24 });
        await g.narr('小橡又漂遠了一點。');
        g.unprop('sp1');
        await g.say('river-heron', '快快，先停一下。看著水就好。');
        g.emote('kuai', 'sweat');
        await g.narr('快快停下來。岸邊的水慢慢地轉了一圈。');
        g.prop('acorn', g.A.riverAcorn(), { x: 330, y: 206, w: 24 });
        await g.narr('小橡跟著水，轉呀轉，轉回到快快的腳邊。');
        g.unprop('acorn');
        g.emote('kuai', '?');
        await g.say('kuai', '……它自己回來了？', { note: '抱緊小橡' });
        await g.say('river-heron', '我抓魚也是這樣。站著不動，等水把魚帶過來。');
        const ha = x.heronAsk;
        const h = await g.choose({ who: 'river-heron', prompt: ha.prompt, opts: g.young ? ha.young.map(o => x.opt(o)) : ha.old });
        for (const t of ha.reply) await g.say('river-heron', t);
        g.note(`白鷺伯站著不動，算不算偷懶？我覺得：${h.l}。`);
        await g.sticker('river-wait');

        g.clearCast();
        g.scene('river-bank', 1);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('river-heron', { x: 520, foot: 252, flip: true });
        const W = x.when;
        await g.say('river-heron', '大家常常吵：這件事，要不要用力？我們來分一分。');
        await g.say('river-heron', `我有三個章：「${W.labels.join('」「')}」。我先蓋一張給你看。`);
        await g.show(g.A.paper([...W.demo.t.split('，'), `→ ${W.demo.mark}`], { kind: 'notice', rot: -2 }), `${W.demo.t}。蓋「${W.demo.mark}」。`);
        await g.say('river-heron', `「${W.demo.t}」，我蓋「${W.demo.mark}」。`);
        await g.say('river-heron', W.demo.why);
        // 7–9 歲：把另外兩個章也用一句話說清楚
        if (g.young) await g.say('river-heron', '越練越好的事，蓋「要用力」。有時候要、有時候不要，蓋「看情況」。');
        await g.say('river-heron', '換你了。沒有對或錯，你怎麼想，就蓋哪一個。');
        const cases = g.young ? W.youngCases.map(i => W.cases[i]) : W.cases;
        const marks = await g.game('stamp', {
          cases, host: 'river-heron', labels: W.labels,
          // 問題每一張都用同一句，蓋完一張，對話框就再問下一張
          intro: '這件事，你蓋哪一個章？', fin: '交給白鷺伯 →',
          quips: ['嗯。這件事，你蓋哪一個章？', '記下了。這件事，你蓋哪一個章？', '喔？這件事，你蓋哪一個章？', '好。這件事，你蓋哪一個章？', '有意思。最後一件，你蓋哪一個章？', '蓋好了。']
        });
        const maybe = marks.filter(m => m === '看情況').length;
        await g.say('river-heron', maybe >= 2 ? `你蓋了 ${maybe} 個「看情況」。嗯……` : '蓋好了。我看看……嗯。');
        const rule = await g.choose({
          key: 'rule', who: 'river-heron', prompt: '你覺得，什麼時候該用力？',
          opts: W.rules.map(o => g.young ? x.opt({ v: o.id, l: o.label, y: o.y, e: o.e }, true) : { v: o.id, l: o.label }),
          other: g.young ? null : { l: '我自己訂一條規則……', ph: '要用力的時候是……' }
        });
        g.emote('river-heron', 'dots');
        await g.say('river-heron', rule.v === '__other' ? W.otherCounter : W.rules.find(o => o.id === rule.v).counter);
        g.emote('kid', '?');
        const rs = await g.choose({
          key: 'ruleStance', prompt: g.young ? '聽完白鷺伯的問題，你的想法要改嗎？' : '聽完白鷺伯的問題，你的規則要怎麼辦？',
          opts: W.ruleStances.filter(o => !o.old || !g.young).map(o => g.young ? x.opt(o, true) : { v: o.v, l: o.l })
        });
        let ruleText = rule.l;
        if (rs.v === 'edit' && g.young) {
          // 7–9 歲不用打字：從另外兩條點一個，想說自己的話再按「我自己說」
          const nr = await g.choose({
            who: 'river-heron', prompt: '你想改成哪一個？',
            opts: W.rules.filter(o => o.id !== rule.v).map(o => x.opt({ v: o.id, l: o.label, y: o.y, e: o.e }, true)),
            other: { l: '我自己說……', ph: '要用力的時候是……' }
          });
          ruleText += ` → 改成：${nr.l}`;
        } else if (rs.v === 'edit') {
          const t = await g.write({ prompt: '把規則改一改：要用力的時候是……', ph: g.young ? '要用力的時候是……' : '要用力的時候是……，可是……', sayOut: true });
          ruleText += t ? ` → 改成：${t}` : '（我用說的改了規則）';
        }
        if (rs.v === 'many') ruleText += '（要好幾條規則一起看）';
        await g.say('river-heron', '什麼時候該用力……我在河裡站了五十年，還在學。', { note: '笑笑地收起章' });
        g.note(`要用力，還是不要硬來？我蓋了 ${marks.length} 個章（${cases.map((cc, i) => `${cc}：${marks[i]}`).join('；')}）。我的規則：${ruleText}`);
        await g.sticker('stamp');
      }
    },
    {
      id: 'river-sprout', bonus: true, name: '快快的豆芽', mins: 3, pos: [76, 322], needs: ['river-when'], stickers: ['river-sprout'],
      desc: '小遊戲：快快要參加「最高豆芽比賽」。每天幫豆芽選一件事：照顧它、把它拉高，還是先不管它？',
      async run(g, x) {
        const S = x.sprout;
        g.scene('river-bank', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 220, from: 'right' });
        g.prop('pot', '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 30 H46 L42 56 H18 Z" fill="#D9826A" stroke="#2F2E38" stroke-width="1.4"/><path d="M30 30 V16 M30 22 q-8 0 -8 -6 M30 20 q8 0 8 -6" fill="none" stroke="#5F8E6B" stroke-width="2.4" stroke-linecap="round"/></svg>', { x: 300, y: 196, w: 50, cls: 'pop' });
        g.emote('kuai', '!');
        await g.say('kuai', `過 ${g.young ? S.youngDays : S.oldDays} 天，河邊要舉辦「最高豆芽比賽」！我一定要贏！`);
        await g.say('kuai', '可是我的豆芽，長得好慢喔……你幫我想辦法！');
        const res = await g.game('river-sprout', Object.assign({}, S, { days: g.young ? S.youngDays : S.oldDays }));
        g.unprop('pot');
        if (res.pull) await g.say('kuai', '我以為用力，就是一直拉。原來澆水、等它，也是一種用力。', { note: '小聲' });
        else await g.say('kuai', '原來我們沒有拉它，它也會自己長。只是慢一點。');
        const a = await g.choose({
          who: 'kuai', prompt: g.young ? S.youngAsk : S.ask,
          opts: g.young ? S.young.map(o => x.opt(o)) : S.old
        });
        let ans = a.l;
        if (/因為……$/.test(a.l)) {
          const t = await g.write({ prompt: '有時候拉一下也可以，因為……', ph: '因為……', sayOut: true });
          ans = t ? `有時候拉一下也可以，因為${t.replace(/^因為/, '')}` : a.l.replace(/因為……$/, '（我用說的說了理由）');
        }
        await g.say('kuai', '嗯……這個我要記下來，寫在小橡的帽子上。');
        g.note(`快快的豆芽：我照顧了 ${res.care} 次，拉高了 ${res.pull} 次，休息了 ${res.skip} 次。比賽那天，豆芽${res.droop ? '垂著頭' : '站得直直的'}。照顧和拉高的不一樣：${ans}。`);
        await g.sticker('river-sprout');
      }
    },
    {
      id: 'river-home', main: true, no: 3, name: '回到瀑布上面', mins: 6, pos: [132, 218], needs: ['river-when'], stickers: ['shoes', 'river-water'],
      desc: '阿槳照著你的建議出發了。他到得了奶奶家嗎？還有，小點好像也回不了家。',
      async run(g, x) {
        const which = x.endings[g.mem.choice] ? g.mem.choice : 'look';
        const e = x.endings[which];
        g.scene(e.scene, which === 'look' ? 2 : 0);
        g.enter('kid', { x: 80, from: 'left' });
        const boatPose = { boat: true, row: which === 'push', tired: which !== 'float' };
        g.enter('river-beaver', { x: 340, foot: 230, pose: boatPose });
        if (which === 'float') g.enter('river-bug', { x: 470, foot: 222 });
        await g.narr(`還記得嗎？在第一關，你建議阿槳「${x.think.choices.find(o => o.id === which).label}」。`);
        for (const [who, t, act] of e.lines) {
          if (act === 'row') { g.pose('river-beaver', { boat: true, row: true, tired: true }); g.fx('whoosh'); }
          if (act === 'broken') { g.fx('stamp'); g.pose('river-beaver', { boat: true, broken: true, tired: true }); g.move('river-beaver', 300); g.prop('br', g.A.riverBroken(), { x: 150, y: 196, w: 80, cls: 'pop' }); }
          if (act === 'late') g.scene(e.scene, 2);
          if (act === 'sad') g.pose('river-beaver', Object.assign({}, boatPose, { sad: true, row: false, broken: which === 'push' }));
          if (act === 'tired') g.pose('river-beaver', { boat: true, tired: true });
          if (who === 'narr') await g.narr(t); else await g.say(who, t);
        }
        g.unprop('br');
        g.emote('river-beaver', 'sweat');
        if (which !== 'float') g.enter('river-bug', { x: 500, foot: 222, from: 'right' });
        g.pose('river-bug', { sad: true });
        await g.say('river-bug', '其實……我也想回家。我家在瀑布旁邊的大葉子上。', { note: '小小聲' });
        await g.say('river-bug', '我一直順著水漂，漂了好多天，已經回不去了。');

        // 換位子：如果你是阿槳
        await g.narr('我們來假裝一下：你就是阿槳。');
        g.hideCast(true);
        await g.narr(which === 'float' ? '你漂了好遠好遠。太陽快下山了。奶奶家還好遠。' : '你的手好痠。太陽快下山了。奶奶家還好遠。');
        const bs = await g.choose({ prompt: x.beaverShoes.prompt, opts: x.beaverShoes.opts.map(o => x.opt(o)) });
        g.hideCast(false);
        await g.say('river-beaver', x.beaverShoes.say);
        // 換位子：如果你是小點
        await g.narr('現在，換你假裝是小點。');
        g.hideCast(true);
        await g.narr('你一直順著水漂。現在你想回家，可是家在瀑布上面。');
        const B = x.bugShoes;
        const ps = await g.choose({ prompt: B.prompt, opts: g.young ? B.young.map(o => x.opt(o)) : B.old, other: g.young ? null : { l: '我自己說……' } });
        g.hideCast(false);
        await g.say('river-bug', B.reply[ps.v] || B.reply.__other);
        g.note(`如果我是阿槳，我心裡在想：${bs.l}。如果我是小點，我會：${ps.l}。`);
        await g.sticker('shoes');

        // 兩個人一起回上游
        await g.say('kid', '一個很會用力，一個很會順著水……');
        const T = x.together;
        const tg = await g.choose({ prompt: g.young ? T.youngPrompt : T.prompt, opts: g.young ? T.young.map(o => x.opt(o)) : T.old, other: g.young ? null : { l: '我有別的辦法……', ph: '他們可以……' } });
        g.pose('river-bug', { wave: true });
        await g.say('river-bug', '我漂了好多天。哪裡水急、哪裡有石頭，我全都知道！');
        if (which === 'push') await g.narr('白鷺伯從岸邊找來一根樹枝，綁成一支新的槳。');
        g.clearCast();
        g.scene('river-falls', 2);
        g.enter('river-beaver', { x: 250, foot: 230, pose: { boat: true, row: true } });
        g.enter('river-bug', { x: 310, foot: 214 });
        await g.narr(tg.v === 'sail' ? '小點把葉子立起來當小帆。風一吹，船就往上游跑。' : tg.v === 'carry' ? '遇到急流，兩個人一起把船拉上岸，從小路走過去。' : tg.v === '__other' ? `他們照你說的試試看：${tg.l}。` : '小點坐在船頭指路：「往左邊一點！那裡的水比較慢！」');
        await g.narr('在平平的水上，阿槳用力划。遇到石頭，就順著水繞過去。');
        await g.narr('最後那個小瀑布，沒有別的路了。阿槳深吸一口氣，用盡全身的力氣——');
        g.fx('fanfare'); g.hop('river-beaver');
        await g.narr('划上去了！太陽下山以前，他們到了瀑布上面。');
        g.clearCast();
        g.scene('river-top', 2);
        g.enter('river-beaver', { x: 300, foot: 282, pose: { happy: true } });
        g.enter('river-bug', { x: 410, foot: 278, pose: { wave: true } });
        g.prop('berries', g.A.riverBerries(), { x: 470, y: 216, w: 60, cls: 'pop' });
        await g.narr('奶奶站在家門口，笑著接過那籃莓果。小點也找到了她的大葉子，回到家了。');
        g.emote('river-beaver', 'heart');
        await g.say('river-beaver', '原來不是只能一直划，也不是只能一直漂。');
        g.unprop('berries');

        // 被水磨圓的石頭
        g.clearCast();
        g.scene('river-bank', 2);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('river-heron', { x: 520, foot: 252, flip: true });
        await g.narr('回家的路上，小問在河邊撿到一顆圓圓的石頭。');
        // 石頭放在一張紙卡上，後面上一句話才不會透出來
        const stoneIn = g.A.riverStone().replace(/<\/?svg[^>]*>/g, '');
        await g.show(`<svg viewBox="0 0 160 112" aria-hidden="true"><rect x="3" y="3" width="154" height="106" rx="16" fill="#FBF7EE" stroke="#2F2E38" stroke-width="2.5"/><g transform="translate(20 18)">${stoneIn}</g></svg>`, '一顆圓圓的石頭。');
        // 問「它」的時候，石頭留在小問旁邊
        g.prop('stone', g.A.riverStone(), { x: 150, y: 232, w: 56, cls: 'pop' });
        await g.say('river-heron', '這顆石頭，很久很久以前，是尖尖的。');
        const S = x.stone;
        const sa = await g.choose({ who: 'river-heron', prompt: S.ask, opts: S.opts.map(o => x.opt(o)) });
        await g.say('river-heron', S.reply[sa.v] || S.reply.idk);
        await g.say('river-heron', '水軟軟的。遇到石頭，它不硬撞，就繞過去。');
        await g.say('river-heron', '可是水一直流、一直流。很多很多年以後，石頭就變圓了。');
        let more = '';
        if (!g.young) {
          const oa = await g.choose({ who: 'river-heron', prompt: S.oldAsk, opts: S.oldOpts });
          more = `水是：${oa.l}。`;
          await g.say('river-heron', '這一題，我想了一輩子，也還在想。');
        }
        g.unprop('stone');
        g.note(`結局（${{ push: '繼續用力划', look: '換個方法', float: '順著漂' }[which]}）：阿槳和小點一起回到上游，${tg.l}。石頭是怎麼變圓的？我覺得：${sa.l}。${more}`);
        await g.sticker('river-water');
      }
    },
    {
      id: 'river-scale', bonus: true, old: true, name: '用力量尺', mins: 4, pos: [78, 140], needs: ['river-home'], stickers: ['river-scale'],
      desc: '挑戰小遊戲：考試前一晚、等公車、學一首難的歌……你會很拚命，還是放輕鬆？看看大家站在哪裡。',
      async run(g, x) {
        const Q = x.scale;
        g.scene('river-bank', 1);
        g.enter('kid', { x: 70, from: 'left' });
        g.enter('kuai', { x: 180, from: 'left' });
        g.enter('man', { x: 310, from: 'right' });
        g.enter('river-heron', { x: 520, foot: 252, flip: true });
        await g.say('kuai', '我覺得，我永遠都站在「拚命」那一邊！');
        await g.say('man', '……我……可能……站在另一邊。');
        await g.say('river-heron', '地上有一把尺。這一頭是「拚命用力」，那一頭是「順著它」。');
        await g.say('river-heron', '中間還有三格。你想站哪一格，就點哪一格。');
        const items = Q.items.filter(it => !it.old || !g.young);
        const log = await g.game('river-scale', Object.assign({}, Q, { items }));
        const a = await g.choose({ who: 'river-heron', prompt: Q.ask, opts: Q.opts });
        await g.say('river-heron', '有時候在這一邊，有時候在那一邊。看清楚是什麼事，再決定站哪裡。');
        g.emote('kuai', 'sweat');
        await g.say('kuai', '……我好像，也不是每一件都站在拚命那一邊耶。');
        g.note(`用力量尺：${log.map(l => `${l.t}，我站在「${l.l}」`).join('；')}。我發現：${a.l}。`);
        await g.sticker('river-scale');
      }
    },
    {
      id: 'river-light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [212, 112], needs: ['river-home'], stickers: ['listen', 'question', 'river-badge'], final: true,
      desc: '聽快快和慢慢說說話，看一張哲學家卡片，再留下一個你自己的問題。',
      async run(g, x) {
        const b = x.fourbeat;
        g.scene('river-bank', 3);
        g.enter('kid', { x: 80, from: 'left' });
        g.enter('kuai', { x: 250, from: 'right' });
        await g.narr('天黑了，河水還在慢慢地流。快快還有話想說。');
        g.emote('kuai', '!');
        await g.say('kuai', b.kuai1);
        await g.choose({ prompt: b.guessAsk, opts: b.guesses.map(o => x.opt(o)), other: g.young ? null : { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '抱緊小橡、小聲' });
        g.enter('man', { x: 450, from: 'right', flip: true });
        await g.say('man', b.man1);
        let agreeNote = '';
        if (g.young) {
          const ag = await g.choose({ prompt: b.youngAgreeAsk, opts: b.youngAgrees.map(o => x.opt(o)) });
          if (ag.v === 'kuai') await g.say('man', b.disagreeMan);
          else if (ag.v === 'man') { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
          else await g.say('man', '……謝謝你……兩邊……都認真聽完。');
          agreeNote = ag.l;
        } else {
          const ag = await g.choose({
            multi: true, prompt: b.agreeAsk,
            opts: b.agrees.map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}：「${o.t}」` })).concat([{ v: 'none', l: '兩個我都不同意', only: true }]),
            other: { l: '我同意的是別的……' }
          });
          if (ag.v.includes('none')) {
            g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai);
            await g.say('man', b.disagreeMan);
          } else if (!ag.v.some(v => /^慢慢/.test(v))) await g.say('man', b.disagreeMan);
          else if (!ag.v.some(v => /^快快/.test(v))) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
          else await g.say('man', '……謝謝你……兩邊……都認真聽完。');
          agreeNote = ag.l;
        }
        g.note(`快快說「什麼事都要拚命」，慢慢說「每天走一點點，也會走到」。我：${agreeNote}。`);
        await g.sticker('listen');

        g.clearCast();
        g.scene('river-bank', 3);
        g.enter('river-heron', { x: 520, foot: 252, flip: true });
        await g.say('river-heron', '我年輕的時候，有人送我一張卡片。給你看。');
        await g.game('philo', x.philo);
        const p = await g.choose({ who: 'river-heron', prompt: `老子說「上善若水」：最好的樣子，像水一樣。你同意他嗎？`, opts: x.philo.opts });
        const chg = await g.choose({ prompt: '從看到阿槳划船到現在，你的想法有沒有改變？', opts: ['沒有變，我還是原來那樣想', '變了一點', '變很多'] });
        let where = '';
        if (!g.young && !/^沒有變/.test(chg.l)) where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say('river-heron', g.young ? '想法沒變，或變了，都很好。' : '守住，或改一下，兩個都算完成。');
        g.note(`哲學家卡片「${x.philo.name}」：我選「${p.l}」。我的想法：${chg.l}${where ? `，${where}` : ''}。`);

        g.enter('river-bug', { x: 300, foot: 222, from: 'right' });
        await g.say('river-bug', '我明天要順著河漂到海邊。你有問題的話，我幫你帶給郵差阿卡！');
        await g.narr('順著水漂，也能幫上忙喔。');
        await g.narr('你有沒有想問的問題？留一個，讓小點帶走。');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.emote('river-bug', 'note');
        await g.say('river-bug', '收到！我會把它漂到海邊，交給阿卡。回信會送到你的信箱。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
