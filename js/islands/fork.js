/* 岔路島：每個岔路口，都要自己選
   大問題「我可以選擇自己要變成什麼樣的人嗎？」。概念：自由、選擇與責任；習慣慢慢變成一個人；能選與不能選。
   哲學家卡片：沙特（人先出生，再一次一次選，慢慢變成自己）；10–13 歲加上《論語》「性相近，習相遠」。
   故事和例子都是原創。題目寫法：直接問「你覺得」，選項寫成「立場＋因為＋理由」，新玩法先示範。 */
window.ISLANDS = window.ISLANDS || {};
window.ISLANDS.fork = {
  id: 'fork',
  no: 'No.04',
  sea: '第一片海域',
  name: '岔路島',
  bigQuestion: '我可以選擇自己要變成什麼樣的人嗎？',
  // tone / landmark 是 art-fork.js 加的：沙色的島、山頂一塊小路牌
  isle: { shape: 'a', tone: 'fork-sand', landmark: 'fork-sign', map: 'fork' },
  host: 'fork-sign',
  hostName: '路牌爺爺',
  badge: { id: 'fork-badge', name: '我的路牌', note: '一塊小木頭路牌，上面寫著「我選的路」' },

  land: {
    narr: '歡迎來到岔路島。這座島上的每一條路，走著走著，都會分成兩條。',
    kuai: '我知道！走到岔路，閉上眼睛隨便選就好了！……咦，那如果選錯了，要怪誰？'
  },

  // 第一關：快快想自己先跑上山頂，走到岔路口不會選，回頭要小問幫他選（小問和慢慢在後面慢慢走）
  think: {
    prompt: '你覺得，要幫快快選路嗎？',
    choices: [
      { id: 'help', label: '幫他選', sub: '我替快快決定跑哪邊', icon: 'fork-help', reasons: [
        { id: 'friend', label: '幫他選，因為朋友不會選，就要幫忙' },
        { id: 'fast', label: '幫他選，因為這樣比較快' },
        { id: 'better', label: '幫他選，因為我比較會選路', old: true }
      ] },
      { id: 'self', label: '讓他自己選', sub: '路是他要跑的', icon: 'fork-self', reasons: [
        { id: 'walker', label: '讓他自己選，因為要跑這條路的是他' },
        { id: 'practice', label: '讓他自己選，因為他要練習自己選' },
        { id: 'blame', label: '讓他自己選，因為這樣走錯了，就不會怪我', old: true }
      ] },
      { id: 'together', label: '一起想', sub: '我說我的想法，他自己決定', icon: 'fork-together', reasons: [
        { id: 'clear', label: '一起想，因為兩個人想得比較清楚' },
        { id: 'willing', label: '一起想，因為要他自己想跑才好' }
      ] }
    ]
  },
  // 路牌爺爺追問理由
  // 順序：爺爺問 ask → 孩子先回答 ans → 照 fit 走：
  //   keep  回答撐住原本的想法 → 爺爺肯定，不問要不要改（記「守住」，給 hold 貼紙）
  //   shake 回答和原本的想法衝突 → 爺爺說出 shake 那一句（整句錄音），再問要不要改
  //   open  看不出來，或孩子自己打字 → 原本的流程：（10–13 歲）more 放在心裡想 → 接回剛剛的選擇 → 問要不要改
  // fit / shake 和 ans 一個對一個；other 會接在任何一個選擇後面，所以照選擇（help / self / together）分開寫
  followups: {
    friend: { ask: '如果每個岔路口，快快都要你幫他選呢？', more: '幫他選，和幫他學會自己選，哪一個比較像在幫忙？',
      ans: ['那我就每次都幫他選', '我會教他自己選', '每次都幫，我會有點累'],
      fit: ['keep', 'shake', 'shake'],
      shake: [null, '你說要教他自己選。可是你原本選的是「幫他選」。', '你說每次都幫，會有點累。可是你原本說，朋友不會選，就要幫忙。'] },
    fast: { ask: '如果你選的路，快快跑得不開心呢？', more: '那時候，他會怪誰？',
      ans: ['那我會跟他說對不起', '那就換另一條路走', '那是路不好，不是我不好'],
      fit: ['open', 'open', 'open'] },
    better: { ask: '你比較會選路。可是，你知道快快今天最想看到什麼嗎？', more: '選路，只要看哪條路比較好嗎？還是也要看走路的人想要什麼？',
      ans: ['我不知道耶', '我可以先問問他', '他一定想快一點到'],
      fit: ['shake', 'keep', 'open'],
      shake: ['你說不知道快快想看什麼。可是你原本說，你比較會選路。', null, null] },
    walker: { ask: '可是快快真的不會選。他要怎麼開始？', more: '如果他第一次自己選，就選錯了呢？',
      ans: ['先選一條試試看', '先聽聽別人的想法', '先想想自己最想看到什麼'],
      fit: ['keep', 'keep', 'keep'] },
    practice: { ask: '練習會選錯喔。選錯了，還要再練嗎？', more: '你第一次自己做決定，是什麼時候？',
      ans: ['要，選錯了也是在練習', '不要了，選錯會很難過', '要，可是可以找人陪他'],
      fit: ['keep', 'shake', 'keep'],
      shake: [null, '你說選錯會難過，就不要再練了。可是你原本說，他要練習自己選。', null] },
    blame: { ask: '那如果是你自己選的路走錯了，你會怪誰？', more: '一件事是誰選的，就要由誰負責嗎？',
      ans: ['怪我自己', '怪那條路', '不怪誰，下次換一條走'],
      fit: ['keep', 'open', 'open'] },
    clear: { ask: '如果你們兩個想得不一樣呢？', more: '最後要聽誰的？為什麼？',
      ans: ['聽快快的，因為是他要跑', '聽我的', '再想一想，找兩個人都喜歡的路'],
      fit: ['keep', 'shake', 'keep'],
      shake: [null, '你說最後要聽你的。可是你原本選的是「一起想」，讓快快自己決定。', null] },
    willing: { ask: '為什麼要他自己想跑才好？', more: '同一條路，自己選的，和別人叫你走的，走起來會不一樣嗎？',
      ans: ['自己想走，走起來比較開心', '不願意的話，他會一直抱怨', '因為那條路是他要跑的'],
      fit: ['keep', 'keep', 'keep'] },
    other: { ask: '如果快快很小很小，還不會說話呢？', more: '你的理由，還一樣嗎？',
      ans: ['那就要有人幫他選', '還是要等他長大自己選', '先抱著他，兩條路都看看'],
      fit: {
        help: ['keep', 'shake', 'open'],
        self: ['shake', 'keep', 'open'],
        together: ['shake', 'open', 'open']
      },
      shake: {
        help: [null, '你說要等他長大自己選。可是你原本選的是「幫他選」。', null],
        self: ['你說要有人幫他選。可是你原本選的是「讓他自己選」。', null, null],
        together: ['你說要有人幫他選。可是你原本選的是「一起想」，讓快快自己決定。', null, null]
      } }
  },
  // 被追問後，回答讓原本的想法更站得住（keep）：爺爺固定說這一句，兩個年齡都一樣
  keepLine: '你這樣回答，讓你原本的想法更站得住了。走得好！',
  // 聽完追問：立場＋因為，7–9 歲只有前兩個
  stances: [
    { v: 'stay', l: '還是這樣想，因為我的「因為」還說得通' },
    { v: 'change', l: '我想改，因為我想到新的事了' },
    { v: 'stay', l: '還是這樣想，因為爺爺說的是別的情況', old: true },
    { v: 'change', l: '我想改，因為我本來就沒有很確定', old: true }
  ],

  // 第二關：石頭塔倒了，是誰的責任？
  duty: {
    first: [
      { v: 'kuai', l: '是，因為是他的尾巴掃倒的' },
      { v: 'no', l: '不是，因為他不是故意的' },
      { v: 'idk', l: '我還說不出來，因為好像有很多原因' },
      { v: 'many', l: '大家都有一點，因為很多事加在一起', old: true }
    ],
    demo: '豆豆自己推倒了塔。她要負責嗎？',
    cases: [
      '快快跑太快，尾巴掃倒了塔。快快要負責嗎？',
      '一陣大風，把石頭塔吹倒了。風要負責嗎？',
      '快快走得很小心，可是地震了。快快要負責嗎？',
      '小問幫快快選路，快快撞倒了塔。小問要負責嗎？',
      '快快看到小螃蟹撞倒了石頭塔，什麼都沒說就走了。快快要負責嗎？',
      '快快答應幫豆豆顧著石頭塔，結果跑去玩，塔被海鳥撞倒了。快快要負責嗎？'
    ],
    youngCases: [0, 1, 2, 3],
    rules: [
      { id: 'did', label: '是誰做的，誰就要負責', counter: '可是風也把塔吹倒了。風要說對不起嗎？' },
      { id: 'chose', label: '是故意的，才要負責', counter: '快快不是故意的，他只是跑太快。那他就不用負責嗎？' },
      { id: 'could', label: '本來可以做得不一樣，就要負責', counter: '快快本來可以走慢一點。可是小問本來也可以不要幫他選路……那小問也要負責嗎？', old: true }
    ],
    otherCounter: '如果是你和朋友一起弄倒的呢？要算誰的？',
    kinds: [
      { l: '謝謝你說出來', say: '……嗯。說出來以後，好像沒有那麼可怕了。' },
      { l: '我也跑太快過', say: '真的嗎？原來不是只有我……' },
      { l: '願意說是自己弄的，很不容易', say: '……你這樣說，我的耳朵好熱。', old: true }
    ],
    fix: [
      { v: 'build', l: '幫豆豆把塔疊回去，因為是他弄倒的' },
      { v: 'sorry', l: '先跟豆豆說對不起，因為豆豆很難過' },
      { v: 'ask', l: '先問豆豆想要他怎麼做，因為塔是豆豆的', old: true }
    ]
  },

  // 第三關：如果你是豆豆
  frog: {
    ifyou: [
      { v: 'good', l: '很好，因為不用煩惱要變成什麼', say: '對呀！我從來不用煩惱這個。' },
      { v: 'pity', l: '有點可惜，因為不能自己選', say: '……我以前都沒想過耶。' },
      { v: 'both', l: '我說不出來，因為好像兩邊都有一點', say: '我也是，兩邊都有一點。' },
      { v: 'part', l: '要看情況，因為身體不能選，要當哪種青蛙還能選', say: '哇……那我想當一隻會說故事的青蛙！', old: true }
    ]
  },
  fourbeat: {
    kuai1: '我長大一定是最快的松鼠！我生下來就跑很快！',
    guessAsk: '猜猜看，快快為什麼這樣想？',
    guesses: ['因為他真的跑很快', '因為他想讓大家覺得他很厲害'],
    kuai2: '……兩個都有啦。其實我怕，不是最快的，就沒人喜歡我了。',
    kindAsk: '快快說出心裡的害怕。你想跟他說什麼？',
    kinds: ['就算你不是最快的，你還是快快', '我也有這種害怕', '你還有很多別的樣子'],
    kuai3: '……真的嗎？那我當「快快」就好。',
    man1: '跑得快……是生下來……就有的。……可是……要不要……等朋友……是你……選的。',
    manOld: '……今天……在池塘邊……你就選了……把塔疊回去。',
    agreeAsk: '你同意誰說的？可以兩個都點。',
    agrees: [
      { who: '快快', t: '有些事是生下來就有的' },
      { who: '慢慢', t: '要變成怎樣，有一些是自己選的' },
      { who: '快快', t: '想變成很厲害的人，不是壞事', old: true }
    ],
    disagreeKuai: '你不同意我，可是你有聽懂我在說什麼。',
    disagreeMan: '你……不同意我……可是……你有聽懂我。'
  },

  // 第四關：最後的岔路（看第一關選了什麼）
  endings: {
    help: {
      kuai: '小問，這次也你幫我選！你選得很好！',
      q: '如果朋友每次都要你幫他選，你覺得會怎麼樣？',
      opts: ['他會一直學不會自己選', '我會覺得有點累', '沒關係，因為我喜歡幫他', { l: '我還在想', old: true }],
      after: '……好啦。這次，我自己選。'
    },
    self: {
      kuai: '讓我想想……左邊……右邊……左邊……',
      q: '你覺得，自己選路，比較累，還是比較開心？',
      opts: ['比較累，因為要想很久', '比較開心，因為是自己決定的', '又累又開心', { l: '我還在想', old: true }],
      after: '我選好了！我自己選的！'
    },
    together: {
      kuai: '小問，你說說看，我再自己決定。',
      q: '你覺得，自己決定和別人幫你決定，哪個比較好？',
      opts: ['自己決定，因為那是我想要的', '一起想，因為比較不會想漏', '我還在想'],
      after: '謝謝你。這次，我自己決定！'
    }
  },
  philo: {
    name: '沙特',
    host: 'fork-sign',
    front: '法國有一位哲學家叫沙特。他說：剪刀一做出來，就是要剪東西。人不一樣。人要自己一次一次選，慢慢變成自己。',
    older: '中國的《論語》也說「性相近，習相遠」：大家生下來差不多，後來常常做的事不一樣，就變得很不一樣。',
    back: '你同意他嗎？',
    opts: ['同意，因為人可以一直選、一直變', '不同意，因為有些事一出生就決定了', '同意一部分，因為有的能選、有的不能選']
  },

  // 小遊戲：腳印花園
  garden: {
    host: 'fork-sign',
    intro: '每天有一件小事。選你會做的，就開一朵花。沒有對錯喔。',
    kinds: {
      brave: { n: '勇敢花', c: '#D9826A' },
      careful: { n: '細心花', c: '#A9D8D3' },
      kind: { n: '溫暖花', c: '#E9C15F' },
      curious: { n: '好奇花', c: '#B9A6D6' }
    },
    days: [
      { t: '公園有一座好高的溜滑梯。', a: { l: '爬上去試試看', k: 'brave' }, b: { l: '先看看別人怎麼溜', k: 'careful' } },
      { t: '朋友的冰淇淋掉到地上了。', a: { l: '分他一口我的', k: 'kind' }, b: { l: '想想冰淇淋為什麼化得那麼快', k: 'curious' } },
      { t: '路邊有一隻沒看過的蟲。', a: { l: '蹲下來仔細看', k: 'curious' }, b: { l: '把牠放到草地上', k: 'kind' } },
      { t: '老師說：誰要上台說故事？', a: { l: '第一個舉手', k: 'brave' }, b: { l: '先在心裡練習三遍', k: 'careful' } },
      { t: '媽媽的生日快到了。', a: { l: '自己做一張卡片', k: 'kind' }, b: { l: '偷偷查她最喜歡什麼花', k: 'curious' }, old: true },
      { t: '放學下大雨，沒有帶傘。', a: { l: '衝回家，順便踩水', k: 'brave' }, b: { l: '在屋簷下等雨變小', k: 'careful' }, old: true }
    ],
    grew: '{k}開了一朵。',
    doneLine: '開得最多的，是{k}。'
  },

  // 小遊戲：能選？不能選？（每一張都沒有放錯，路牌爺爺會回應你放的地方）
  sort: {
    host: 'fork-sign',
    intro: '這件事，你能自己選嗎？選一個籃子。放哪邊都可以喔。',
    sides: { can: '我能選', cant: '我不能選' },
    cards: [
      { t: '明天會不會下雨', can: '我也想選晴天！可是下不下雨，是天空決定的喔。', cant: '對，下不下雨，是天空決定的。' },
      { t: '下雨天，我要做什麼', can: '對！可以在家看書，也可以穿雨鞋去踩水，你選。', cant: '真的嗎？下雨天，可以看書，也可以去踩水呀。' },
      { t: '我是哪一天出生的', can: '嗯……你出生的時候，有選日子嗎？好像沒有吧。', cant: '對，生日在出生那天就決定了。' },
      { t: '生日那天，我想怎麼過', can: '對，這個可以自己想。', cant: '有時候要聽大人的。可是你可以說說你想怎麼過。' },
      { t: '我長多高', can: '多吃多睡會幫一點忙。可是長多高，很難自己選。', cant: '對，身高大部分是長出來的，不是選出來的。' },
      { t: '朋友難過的時候，我要說什麼', can: '對，要說什麼，是你選的。', cant: '可以選喔：抱抱他，或安靜地陪他坐著。' },
      { t: '我突然生氣了', can: '生氣常常是一下子冒出來的，很難選。可是生氣以後要做什麼，就能選了。', cant: '對，生氣常常是一下子冒出來的。', old: true },
      { t: '生氣的時候，我要不要大叫', can: '對，生氣不是壞事，要不要大叫，是可以選的。', cant: '很難忍住，對不對？不過，還是有一點點可以選的地方。', old: true },
      { t: '別人怎麼看我', can: '我們可以做自己。可是別人心裡怎麼想，好像是別人的事喔。', cant: '對，別人的想法，是別人的。', old: true }
    ],
    next: '下一張。',
    allDone: '分完了！你看看兩個籃子。'
  },

  // 小遊戲（挑戰）：交給骰子？
  dice: {
    host: 'kuai',
    intro: '骰子說什麼，我就做什麼！你幫我丟！',
    ask: '你覺得，快快要照骰子做嗎？',
    obeyL: '照骰子做',
    ownL: '不照骰子，快快自己決定',
    rounds: [
      { q: '早餐要吃什麼？', a: '松果', b: '橡實',
        obey: { a: '松果！喀滋喀滋，好吃！', b: '橡實！……小橡，我不是在說你喔。' },
        own: { a: '其實我本來就想吃松果。', b: '我自己決定……吃松果！嘿嘿。' } },
      { q: '豆豆找大家一起疊石頭塔，要不要去？', a: '去', b: '不去',
        obey: { a: '骰子說去！走！', b: '骰子說不去……可是我好想去耶。' },
        own: { a: '我本來就想去！', b: '骰子說不去，可是我自己想去。我去！' } },
      { q: '回家路上，朋友跌倒了，要不要扶他？', a: '扶他起來', b: '假裝沒看到', force: 'b',
        obey: { a: '扶他起來。', b: '……骰子說不要。可是我的腳好想跑過去。' },
        own: { a: '我去扶他！', b: '我去扶他！……咦，那我沒聽骰子的耶？' } }
    ],
    next: '再丟一件！',
    allDone: '三件事都丟完了！'
  },
  diceTruths: [
    { l: '有，因為小事丟骰子，很快又好玩', ok: true },
    { l: '有，因為選不出來的時候很煩', ok: true },
    { l: '沒有，因為骰子什麼都不懂' }
  ],
  diceNudge: '……早餐……丟骰子……是不是……滿好玩的？',
  diceQ: [
    { v: 'yes', l: '算，因為是快快自己要丟的' },
    { v: 'no', l: '不算，因為是骰子決定的' },
    { v: 'depends', l: '要看情況，因為小事可以丟，大事不行' }
  ],
  diceReplies: [
    '你說得對，小事丟骰子很快。可是大事要自己想。',
    '你說得對，選不出來很煩。可是出了事，要自己收拾。',
    '你說得對，丟骰子很好玩。可是聽不聽骰子，還是你決定。'
  ],

  // 6. 帶回家的問題
  takeHome: {
    title: '岔路口的問題單',
    qs: [
      '你今天做了哪一個小選擇？如果選了另一個，會怎麼樣？',
      '有沒有一件事，你很希望別人幫你決定？為什麼？',
      '大人分享：你小時候做過的哪一個選擇，讓你變成現在的你？',
      '不小心把事情弄壞的時候，要怎麼負責？',
      '你想變成什麼樣的人？明天可以做哪一件小事，往那裡走一步？'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '島上每條路都會分岔。快快想自己先跑上山頂，走到岔路口卻不會選，回頭要小問替他選，選錯了就「不是他的錯」。孩子先決定要不要幫他選，接著在池塘邊遇到快快撞倒小青蛙豆豆的石頭塔，想一想「誰要負責」；再換到豆豆的位子：青蛙沒得選，一定會長成青蛙，那人呢？最後的岔路口，會依孩子第一關的決定出現不同的結局。三種選法都不懲罰也不獎勵。',
    moreQs: ['不是故意的事，也要負責嗎？', '如果什麼都可以自己選，會比較快樂嗎？', '把決定交給骰子或別人，還算不算自己選的？'],
    concepts: [
      ['自由與選擇', '法國哲學家沙特（Jean-Paul Sartre）說，人不像剪刀那樣先被決定好用途；人先存在，再透過一次次選擇成為自己。他也說，不做選擇，本身也是一種選擇。島上「交給骰子」那一關就在想這件事。'],
      ['選擇與責任', '我們通常會覺得「自己選的、本來可以做得不一樣的事」才要負責；風把塔吹倒，風不用道歉。孩子可以從石頭塔的例子，練習分出「故意」「不小心」「答應了卻沒做到」的不同。負責不等於被罵，而是願意說出來、想辦法補救。'],
      ['習慣慢慢變成一個人', '《論語》說「性相近，習相遠」：生下來差不多，常常做的事不同，就變得很不一樣。亞里斯多德也有相近的看法：常常做勇敢的事，就慢慢變得勇敢。腳印花園讓孩子看見小選擇累積起來的樣子。'],
      ['能選和不能選', '古羅馬的斯多噶哲學家愛比克泰德（Epictetus）提醒人分清楚：哪些事在自己手上，哪些不在。下不下雨不能選，下雨天要做什麼可以選。孩子不需要背名字，只要練習在「不能選」的旁邊，找到「能選」的事。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: 'fork-sign',
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '選擇': ['為什麼有些選擇那麼難？', '如果每個選擇都能重來，會怎樣？', '我怎麼知道自己選對了？', '讓別人幫我選，算不算我自己選的？'],
      '長大': ['為什麼大家長大以後，會變得不一樣？', '如果我可以變成任何一種人，我想變成什麼？', '我怎麼知道，我現在的樣子是我選的？', '天生的個性，算不算我自己選的？'],
      '負責': ['為什麼做錯事要負責？', '如果是不小心的，還要負責嗎？', '我怎麼知道一件事是不是我的責任？', '說對不起，算不算負責？'],
      '自由': ['為什麼有些事不能自己選？', '如果什麼都可以選，會比較快樂嗎？', '我怎麼知道自己是自由的？', '聽大人的話，算不算自己選的？']
    },
    letters: [
      '我把你的問題送到岔路島。路牌爺爺想了好久，兩隻手一下指左、一下指右，最後請我回你一個問題：你最近做的哪一個決定，是你自己一個人決定的？',
      '豆豆看了你的問題，在荷葉上跳了三圈。她想問你：你覺得，十年以後的你，會記得今天的你嗎？',
      '快快說，這封信他沒有丟骰子，是自己決定要寫的：如果你可以送一個「選擇」給朋友，你會送什麼？'
    ]
  },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔），old 是挑戰關（7–9 歲也能玩，引擎會提醒找大人）。 */
  levels: [
    {
      id: 'cross', main: true, no: 1, name: '誰來選？', mins: 5, pos: [232, 414], stickers: ['reason', 'hold', 'change'],
      desc: '快快想自己先跑上山頂，可是在岔路口不會選路，回頭要你幫他選。你要幫他選嗎？',
      async run(g, x) {
        const T = (y, o) => g.young ? y : o;
        const age = arr => arr.filter(o => !o.old || !g.young);
        g.scene('fork-cross', 0);
        g.enter('kid', { x: 96, from: 'left' });
        g.enter('kuai', { x: 196, from: 'left' });
        g.enter('man', { x: 520, from: 'right', flip: true });
        await g.narr('歡迎來到岔路島。這裡的路，走著走著就會分成兩條。');
        await g.narr('小問、快快和慢慢，要去山頂看島上的燈塔。');
        g.hop('kuai');
        await g.say('kuai', '我跑最快！我先跑上山頂，幫大家佔看燈塔最好的位子！');
        await g.say('man', '……好……我和小問……慢慢走……山頂見。');
        g.leave('kuai');
        await g.narr('快快一下子就跑不見了。小問和慢慢在後面，慢慢地走。');
        g.enter('fork-sign', { x: 330, foot: 256 });
        g.enter('kuai', { x: 196 });
        g.fx('pop');
        await g.narr('到了第一個岔路口，快快站在路中間，動也不動。');
        await g.narr('路口還站著一位路牌爺爺。');
        g.hop('fork-sign');
        await g.say('fork-sign', '歡迎歡迎。我只會做一件事：指路。');
        // 路名寫在天空那一層，比所有角色的頭都高；手機上字會相對變大，放低會被小問擋住
        g.scribble('l', '← 搖搖橋', 20, 14, -4);
        await g.say('fork-sign', '左邊是搖搖橋。走得快，可是橋會晃。');
        g.scribble('r', '花花路 →', 350, 20, 4);
        await g.say('fork-sign', '右邊是花花路。比較遠，可是很平，路邊都是花。');
        g.emote('kuai', 'sweat');
        await g.say('kuai', '我知道！……呃，我不知道。左邊好快，右邊好香……');
        g.hop('kuai');
        await g.say('kuai', '小問，你幫我選！你選哪邊，我就跑哪邊。');
        await g.say('kuai', '這樣，跑錯了就不是我的錯了！', { note: '小聲' });
        g.emote('man', 'dots');
        await g.say('man', '……我們兩個……慢慢走……不急。');
        g.pose('fork-sign', { shrug: true });
        await g.say('fork-sign', '我只會指路，不會替人走路。');
        await g.say('fork-sign', '小問，你覺得呢？這題沒有標準答案。');
        g.pose('fork-sign', {});
        g.unprop('l'); g.unprop('r');

        const c = await g.choose({
          key: 'choice', prompt: x.think.prompt, big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.icon] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);
        const r = await g.choose({
          key: 'reason', prompt: '為什麼這樣選？選一個「因為……」。',
          opts: age(ch.reasons).map(o => ({ v: o.id, l: o.label })),
          other: { l: '我想說別的「因為」……', ph: '因為……' }
        });
        g.note(`快快要自己先跑上山頂，要我幫他選路。我選「${ch.label}」：${r.l}。`);
        await g.sticker('reason');

        await g.say('fork-sign', '好，你說出「因為」了。我再問你一個問題。');
        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        await g.say('fork-sign', f.ask);
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const fa = await g.choose({ prompt: f.ask, opts: f.ans, other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`路牌爺爺問我：「${f.ask}」我說：${fa.l}。`);
        // 照回答和原本想法合不合來走：keep 不再問要不要改；shake 先說出矛盾；open（或自己打字）照原本的流程
        const byChoice = v => (v && !Array.isArray(v)) ? v[ch.id] : v;
        const ai = f.ans.indexOf(fa.v);
        const fit = ai < 0 ? 'open' : ((byChoice(f.fit) || [])[ai] || 'open');
        const shakeLine = fit === 'shake' ? (byChoice(f.shake) || [])[ai] : null;
        let st = null;
        if (fit === 'keep') {
          await g.say('fork-sign', x.keepLine);
          if (!g.young && f.more) await g.say('fork-sign', `再多想一步：${f.more}這個不用回答我，放在心裡想就好。`);
        } else if (shakeLine) {
          await g.say('fork-sign', shakeLine);
          st = await g.choose({ key: 'stance', prompt: `想到這裡，你還是覺得「${ch.label}」嗎？`, opts: age(x.stances) });
        } else {
          await g.say('fork-sign', `「${fa.l}」。嗯，我懂了。`);
          if (!g.young && f.more) await g.say('fork-sign', `再多想一步：${f.more}這個不用回答我，放在心裡想就好。`);
          // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
          await g.say('fork-sign', '我們回到剛剛的岔路口。');
          await g.say('fork-sign', `你剛剛說：「${r.l}」`);
          await g.say('fork-sign', g.young ? '你還是這樣想嗎？還是想改？兩個都可以喔。'
            : '想了剛剛的問題以後，你還是這樣覺得嗎？守住或改，都可以，只要說得出為什麼。');
          st = await g.choose({ key: 'stance', prompt: `你還是覺得「${ch.label}」嗎？`, opts: age(x.stances) });
        }
        let final = ch;
        if (!st) {
          g.note(`被路牌爺爺追問以後，我守住原本的想法：${r.l}。`);
          await g.sticker('hold');
        } else if (st.v === 'stay') {
          await g.say('fork-sign', '沒有改，也說出了為什麼。走得好！');
          g.note(`被路牌爺爺追問以後，我守住原本的想法：${st.l}。`);
          await g.sticker('hold');
        } else {
          const nc = await g.choose({ prompt: '你想改成哪一個？', opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub })) });
          g.mem.choice = nc.v;
          final = x.think.choices.find(o => o.id === nc.v);
          const nr = await g.choose({
            prompt: '新的「因為」是什麼？',
            opts: age(final.reasons).map(o => ({ v: o.id, l: o.label })),
            other: { l: '我想說別的「因為」……', ph: '因為……' }
          });
          await g.say('fork-sign', '改了，也說出了為什麼。換條路走，也是一種選擇。');
          g.note(`被路牌爺爺追問以後，我改成「${final.label}」：${nr.l}。`);
          await g.sticker('change');
        }

        // 走哪一條路
        if (final.id === 'help') {
          const p = await g.choose({ prompt: '你幫快快選哪一條？', opts: [{ v: 'bridge', l: '搖搖橋，因為比較快', icon: g.A.icons['fork-bridge'] }, { v: 'flower', l: '花花路，因為比較平', icon: g.A.icons['fork-flowerpath'] }] });
          g.mem.path = p.v;
          g.hop('kuai');
          await g.say('kuai', p.v === 'bridge' ? '好！搖搖橋！小問說的！' : '好！花花路！小問說的！');
        } else {
          if (final.id === 'together') {
            const s = await g.choose({ prompt: '你想跟快快說什麼？', opts: [{ v: 'bridge', l: '搖搖橋比較快喔', icon: g.A.icons['fork-bridge'] }, { v: 'flower', l: '花花路比較平喔', icon: g.A.icons['fork-flowerpath'] }, { v: 'want', l: '你最想看到什麼？', icon: g.A.icons['fork-look'] }] });
            await g.say('kuai', s.v === 'want' ? '我最想……快一點看到燈塔！' : '嗯……你說得有道理。');
          }
          g.emote('kuai', 'dots');
          await g.narr(T('快快想了好久好久。', '快快左看看、右看看，想了好久好久。慢慢差一點睡著。'));
          g.emote('kuai', '!');
          await g.say('kuai', '我選搖搖橋！這是我自己選的！');
          g.mem.path = 'bridge';
        }
        g.leave('kuai');
        await g.say('man', '……快快……跑走了。……我們……也慢慢走吧。');
      }
    },
    {
      id: 'garden', bonus: true, name: '腳印花園', mins: 3, pos: [336, 380], needs: ['cross'], stickers: ['fork-habit'],
      desc: '小遊戲：每天一件小事，選一個你會做的。你常常選的，會開出最多花。',
      async run(g, x) {
        g.scene('fork-garden', 0);
        // 拱門招牌「腳印花園」畫在舞台左邊（x≈64–122）。小問直接站在右邊出現，不從左邊走進來，才不會經過招牌前面
        g.enter('kid', { x: 250 });
        g.enter('fork-sign', { x: 470, foot: 256 });
        await g.say('fork-sign', '這是腳印花園。在岔路島，你走過的路，會開出花來。');
        await g.say('fork-sign', '你常常走的路，花會開得特別多。我們來玩玩看！');
        const gd = x.garden;
        const res = await g.game('fork-garden', Object.assign({}, gd, { days: gd.days.filter(d => !d.old || !g.young) }));
        const topN = res.top.map(k => gd.kinds[k].n).join('和');
        await g.say('fork-sign', `你看，${topN}開得最多。這是你一天一天選出來的。`);
        const q = await g.choose({
          who: 'fork-sign', prompt: `你覺得，常常做${gd.kinds[res.top[0]].n.replace(/花$/, '')}的事，會變成${gd.kinds[res.top[0]].n.replace(/花$/, '')}的人嗎？`,
          opts: [{ v: 'yes', l: '會，因為做久了就變成習慣' }, { v: 'no', l: '不會，因為我本來就是我' }, { v: 'some', l: '有時候會，要看是什麼事' }]
        });
        // 7–9 歲只給三個選項：開得最少的兩種花，和「現在這樣就很好」
        const kindsFor = g.young
          ? Object.keys(gd.kinds).sort((a, b) => (res.counts[a] || 0) - (res.counts[b] || 0)).slice(0, 2)
          : Object.keys(gd.kinds);
        const more = await g.choose({
          prompt: '你想讓哪一種花，再多開一點？',
          opts: kindsFor.map(k => gd.kinds[k].n).concat(['現在這樣就很好'])
        });
        await g.say('fork-sign', more.l === '現在這樣就很好' ? '好。喜歡現在的花園，也是一種選擇。' : `明天做一件${more.l.replace(/花$/, '')}的事，就會多開一朵${more.l}。`);
        g.note(`腳印花園：${topN}開得最多。常常做的事會不會變成我？我覺得：${q.l}。我想讓「${more.l}」${more.l === '現在這樣就很好' ? '' : '再多開一點'}。`);
        await g.sticker('fork-habit');
      }
    },
    {
      id: 'pebble', main: true, no: 2, name: '石頭塔倒了', mins: 5, pos: [132, 322], needs: ['cross'], stickers: ['stamp', 'fork-duty'],
      desc: '快快撞倒了小青蛙豆豆的石頭塔。可是他說：不是我的錯！到底是誰的責任？',
      async run(g, x) {
        const D = x.duty;
        const age = arr => arr.filter(o => !o.old || !g.young);
        g.scene('fork-pond', 1);
        g.prop('tower', g.A.forkTower(12), { x: 300, y: 150, w: 46, cls: 'pop' });
        g.enter('fork-frog', { x: 410, from: 'right', foot: 262 });
        g.enter('kid', { x: 90, from: 'left' });
        await g.narr('小問慢慢走，走到了池塘邊。兩條路，在這裡又會合了。');
        await g.narr('池塘邊住著小青蛙豆豆。她疊了一座好高的石頭塔。');
        g.hop('fork-frog');
        await g.say('fork-frog', '小問你看！十二顆！再一顆，就是新紀錄了！');
        g.enter('kuai', { x: 330, from: 'left' });
        g.fx('whoosh');
        await g.narr('這時候，快快衝了過來。他跑太快，跑過頭了！');
        g.unprop('tower');
        g.prop('fallen', g.A.forkFallen(), { x: 252, y: 222, w: 140, cls: 'pop' });
        g.fx('stamp');
        g.pose('fork-frog', { sad: true });
        await g.narr('他的大尾巴一甩，石頭塔……嘩啦啦，倒了。');
        await g.say('fork-frog', '……我的塔。', { note: '很小聲' });
        g.emote('kuai', 'sweat');
        const excuse = g.mem.choice === 'help' ? '不是我的錯！是小問幫我選這條路的！'
          : g.mem.path === 'flower' ? '不是我的錯！是花太香了，害我分心！' : '不是我的錯！是那座橋太晃了，害我腳軟！';
        await g.say('kuai', excuse);
        await g.say('kuai', '……而且，是石頭自己倒的。', { note: '越說越小聲' });
        g.enter('man', { x: 520, from: 'right', flip: true });
        await g.say('man', '……先別急著……找誰的錯。……我們……一件一件……想。');
        const first = await g.choose({ prompt: '你覺得，石頭塔倒了，是快快的錯嗎？', opts: age(D.first) });
        g.note(`石頭塔倒了。一開始我覺得：${first.l}。`);

        // 新玩法：蓋章。先示範一張
        g.clearCast();
        g.scene('fork-pond', 1);
        g.prop('fallen', g.A.forkFallen(), { x: 252, y: 222, w: 140 });
        g.enter('kid', { x: 90 });
        g.enter('fork-sign', { x: 470, from: 'right', foot: 256 });
        await g.narr('路牌爺爺一跳一跳地跟過來了。');
        await g.say('fork-sign', '「要負責」，就是說「是我弄的」，還要想辦法補好。');
        await g.say('fork-sign', '我們來蓋章。每一張卡，選一個章蓋下去。');
        await g.say('fork-sign', `我先蓋一張：「${D.demo}」`);
        await g.say('fork-sign', '我蓋「要負責」，因為是她自己推的。');
        await g.say('fork-sign', '換你了！沒有標準答案喔。');
        const cases = g.young ? D.youngCases.map(i => D.cases[i]) : D.cases;
        const marks = await g.game('stamp', {
          cases, host: 'fork-sign', labels: ['要負責', '不用', '看情況'],
          intro: '要不要負責？選一個章，蓋下去！', fin: '交給路牌爺爺 →',
          quips: ['嗯哼。', '記下了。', '有意思……', '好，下一張。', '喔？', '最後一張！']
        });
        const maybe = marks.filter(m => m === '看情況').length;
        await g.say('fork-sign', maybe >= 2 ? `你蓋了 ${maybe} 個「看情況」。那是看什麼情況呢？` : '蓋好了！我看看……嗯哼。');
        const rule = await g.choose({
          key: 'rule', who: 'fork-sign', prompt: '你覺得，怎樣才算「要負責」？',
          opts: age(D.rules).map(o => ({ v: o.id, l: o.label })),
          other: { l: '我自己想一個……', ph: '要負責，是因為……' }
        });
        g.emote('fork-sign', '!');
        await g.say('fork-sign', rule.v === '__other' ? D.otherCounter : D.rules.find(o => o.id === rule.v).counter);
        g.emote('kid', '?');
        const rs = await g.choose({
          prompt: '你的想法要改嗎？',
          opts: age([{ v: 'keep', l: '不改，因為我的想法還說得通' }, { v: 'edit', l: '改一改，因為我想到不一樣的例子' },
            { v: 'add', l: '要多加一句，因為還要看是不是故意的', old: true }])
        });
        let ruleText = rule.l;
        if (rs.v === 'edit') {
          if (g.young) {
            const t = await g.choose({ prompt: '改成什麼呢？要負責，是因為……', opts: ['是故意的', '沒有小心', '答應了卻沒做到'], other: { l: '我自己說……', ph: '要負責，是因為……' } });
            ruleText += ` → 改成：要負責，是因為${t.l}`;
          } else {
            const t = await g.write({ prompt: '把規則改一改：要負責，是因為……', ph: '要負責，是因為……', sayOut: true });
            ruleText += t ? ` → 改成：${t}` : '（我用說的改了規則）';
          }
        }
        if (rs.v === 'add') ruleText += '（還要看是不是故意的）';
        await g.say('fork-sign', '責任要怎麼算，我當了一百年路牌，還在想。', { note: '笑笑地' });
        g.note(`要不要負責：我蓋了 ${marks.length} 個章。我的規則：${ruleText}`);
        await g.sticker('stamp');

        // 快快自己說出來
        g.enter('kuai', { x: 250, from: 'left' });
        g.enter('fork-frog', { x: 380, from: 'right', foot: 262, pose: { sad: true } });
        await g.narr('快快看著一地的石頭，耳朵垂了下來。');
        await g.say('kuai', '……其實，是我跑太快了。我想第一個到。', { note: '很小聲' });
        const k = await g.choose({ prompt: '快快說了實話。你想跟他說什麼？', opts: age(D.kinds).map(o => ({ v: o.l, l: o.l })), other: { l: '我自己說……' } });
        g.emote('kuai', 'heart');
        await g.say('kuai', (D.kinds.find(o => o.l === k.v) || {}).say || '……謝謝你。');
        const fx = await g.choose({ prompt: '你覺得，快快現在可以做什麼？', opts: age(D.fix), other: { l: '我自己說……' } });
        if (fx.v === 'ask') { await g.say('kuai', '豆豆，你想要我怎麼做？'); await g.say('fork-frog', '……你可以陪我一起疊嗎？'); }
        else if (fx.v === 'sorry') { await g.say('kuai', '豆豆，對不起。是我跑太快了。'); await g.say('fork-frog', '……好。那你陪我一起疊回去？'); }
        else await g.say('kuai', '豆豆，我幫你疊回去！是我弄倒的。');
        g.unprop('fallen');
        g.fx('pop');
        await g.narr('快快和豆豆，一顆一顆，把石頭疊回去。');
        g.prop('tower', g.A.forkTower(13), { x: 300, y: 146, w: 46, cls: 'pop' });
        g.pose('fork-frog', { happy: true }); g.hop('fork-frog');
        await g.say('fork-frog', '……十三顆！新紀錄！是我們一起疊的！');
        g.note(`快快說出是自己跑太快，我回他：「${k.l}」。快快可以：${fx.l}。`);
        await g.sticker('fork-duty');
      }
    },
    {
      id: 'sort', bonus: true, name: '能選？不能選？', mins: 3, pos: [62, 232], needs: ['pebble'], stickers: ['fork-can'],
      desc: '小遊戲：明天會不會下雨，你能選嗎？下雨天要做什麼呢？把卡片放進兩個籃子。',
      async run(g, x) {
        g.scene('fork-cross', 1);
        g.enter('kid', { x: 96, from: 'left' });
        g.enter('kuai', { x: 220, from: 'left' });
        g.enter('fork-sign', { x: 420, foot: 256 });
        g.hop('kuai');
        await g.say('kuai', '我知道！我要選明天不要下雨！');
        await g.say('fork-sign', '哈哈。下不下雨，好像不是我們能選的。');
        await g.say('fork-sign', '有些事我們能選，有些事不能。我們來分一分。');
        const s = x.sort;
        const log = await g.game('fork-sort', Object.assign({}, s, { cards: s.cards.filter(c => !c.old || !g.young) }));
        await g.say('fork-sign', '你發現了嗎？不能選的事旁邊，常常藏著能選的事。');
        await g.say('fork-sign', '下雨不能選。可是下雨天做什麼，可以選。');
        await g.say('fork-sign', '「自由」，就是可以自己決定要做什麼。最後一題，沒有標準答案喔。');
        const q = await g.choose({
          who: 'fork-sign', prompt: '很多事不能選。你覺得，我們還是自由的嗎？',
          opts: [{ v: 'yes', l: '是，因為還是可以選自己要怎麼做' }, { v: 'no', l: '不是，因為不能選的事太多了' }, { v: 'some', l: '有一點，因為有的能選、有的不能' }]
        });
        const can = log.filter(l => l.side === s.sides.can).length;
        g.note(`能選？不能選？我把 ${log.length} 張卡片分好，${can} 張放進「我能選」。很多事不能選，我們還是自由的嗎？我覺得：${q.l}。`);
        await g.sticker('fork-can');
      }
    },
    {
      id: 'frog', main: true, no: 3, name: '豆豆沒得選？', mins: 5, pos: [270, 228], needs: ['pebble'], stickers: ['shoes', 'listen'],
      desc: '豆豆一定會長成青蛙，她沒得選。那你呢？你長大會變成什麼樣子，是你選的嗎？',
      async run(g, x) {
        const age = arr => arr.filter(o => !o.old || !g.young);
        g.scene('fork-pond', 2);
        g.prop('tower', g.A.forkTower(13), { x: 300, y: 146, w: 46 });
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('fork-frog', { x: 410, foot: 262 });
        await g.narr('太陽快下山了。豆豆坐在荷葉旁，晃著小尾巴。');
        await g.say('fork-frog', '你們知道嗎？我以前是一隻蝌蚪，在水裡游來游去。');
        await g.say('fork-frog', '後來，我長出了腳，尾巴越變越短，就變成青蛙了。');
        await g.say('fork-frog', '我沒有選要變成青蛙喔。時間到了，我就變了。');
        g.emote('kid', '?');
        await g.say('kid', '那我呢？我長大會變成什麼樣子？', { note: '心裡冒出一個問題' });
        await g.say('kid', '是我自己選的，還是時間到了就變了？');

        // 新玩法：換位子（先說明）
        await g.narr('我們來玩「換位子」：假裝你就是豆豆。');
        g.hideCast(true);
        await g.narr('你是一隻小青蛙。長大一定會變成大青蛙。');
        g.hideCast(false);
        await g.say('fork-frog', '換成你是我，會怎麼樣？沒有標準答案喔。');
        const F = x.frog;
        const a = await g.choose({ prompt: '一定會變成大青蛙。你覺得這樣好不好？', opts: age(F.ifyou).map(o => ({ v: o.v, l: o.l })) });
        g.pose('fork-frog', { happy: true });
        await g.say('fork-frog', (F.ifyou.find(o => o.v === a.v) || {}).say || '嗯，我也這樣想過。');
        await g.say('fork-frog', '不過，要愛唱歌還是愛睡覺，是我自己選的喔。');
        g.note(`如果我是豆豆，一定會長成大青蛙。我覺得：${a.l}。`);
        await g.sticker('shoes');

        const b = x.fourbeat;
        g.clearCast();
        g.scene('fork-pond', 2);
        g.prop('tower', g.A.forkTower(13), { x: 300, y: 146, w: 46 });
        g.enter('kid', { x: 96, from: 'left' });
        g.enter('kuai', { x: 260, from: 'right' });
        g.emote('kuai', '!');
        await g.say('kuai', b.kuai1);
        await g.choose({ prompt: b.guessAsk, opts: b.guesses, other: { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '抱緊小橡、小聲' });
        const k = await g.choose({ prompt: b.kindAsk, opts: g.young ? b.kinds.slice(0, 2) : b.kinds, other: { l: '我自己說……' } });
        g.hop('kuai'); g.emote('kuai', 'heart');
        await g.say('kuai', b.kuai3, { note: '耳朵紅紅的' });
        g.enter('man', { x: 486, from: 'right', flip: true });
        await g.say('man', b.man1);
        if (!g.young) await g.say('man', b.manOld);
        const ag = await g.choose({
          multi: true, prompt: b.agreeAsk,
          opts: age(b.agrees).map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}：「${o.t}」` })).concat([{ v: 'none', l: '兩個我都不同意', only: true }]),
          other: { l: '我同意的是別的……' }
        });
        if (ag.v.includes('none')) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); await g.say('man', b.disagreeMan); }
        else if (!ag.v.some(v => /^慢慢/.test(v))) await g.say('man', b.disagreeMan);
        else if (!ag.v.some(v => /^快快/.test(v))) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
        else await g.say('man', '……謝謝你……兩邊……都認真聽完。');
        g.note(`快快怕自己不是最快的，我回他：「${k.l}」。快快說「我天生就快」，慢慢說「要變成什麼樣的松鼠，有一部分是自己選的」。我同意：${ag.l}。`);
        await g.sticker('listen');
      }
    },
    {
      id: 'dice', bonus: true, old: true, name: '交給骰子？', mins: 4, pos: [338, 150], needs: ['frog'], stickers: ['fork-dice'],
      desc: '挑戰：快快想把每一件事都交給骰子決定。這樣，出了事就不是他的錯了嗎？',
      async run(g, x) {
        const T = (y, o) => g.young ? y : o;
        g.scene('fork-cross', 1);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 260, from: 'right' });
        g.enter('man', { x: 486, from: 'right', flip: true });
        g.prop('die', g.A.forkDie(0), { x: 300, y: 70, w: 64, cls: 'pop' });
        g.emote('kuai', '!');
        await g.say('kuai', '我想到一個好辦法！以後我什麼事都丟骰子決定。');
        await g.say('kuai', '這樣，選錯了，就是骰子的錯，不是我的錯！');
        await g.say('man', '……好啊。……我們……先試試看。');
        g.unprop('die');
        await g.game('fork-dice', x.dice);

        await g.say('man', '……先別急著……說快快錯。……他說的……有沒有……一點點……對？');
        for (;;) {
          const t = await g.choose({ prompt: '你覺得，丟骰子決定，有沒有一點點好處？', opts: x.diceTruths.map((o, n) => ({ v: String(n), l: o.l })) });
          if (x.diceTruths[Number(t.v)].ok) break;
          g.emote('man', 'dots');
          await g.say('man', x.diceNudge);
        }
        await g.say('man', '……找到了。……可是……說「要丟骰子」的……是誰呢？');
        await g.say('man', '……這題……沒有標準答案。');
        const q = await g.choose({ prompt: '丟骰子決定，算不算快快自己選的？', opts: x.diceQ });
        await g.say('man', T('……嗯。……你想得……很認真。', '……有一位哲學家……說過……「不選」……也是一種選擇。'));
        const rp = await g.choose({
          prompt: g.young ? '你想跟快快說什麼？' : '用「你說得對的地方是……，可是……」回應他：',
          opts: g.young ? x.diceReplies.slice(0, 2) : x.diceReplies,
          other: { l: '我自己說……', ph: '你說得對的地方是……，可是……' }
        });
        g.emote('kuai', '?');
        await g.say('kuai', '……你沒有說我錯耶。');
        await g.say('kuai', '好啦，早餐丟骰子，扶朋友我自己來！');
        g.note(`交給骰子算不算自己選的？我覺得：${q.l}。我回應快快：${rp.l}`);
        await g.sticker('fork-dice');
      }
    },
    {
      id: 'top', main: true, no: 4, name: '最後的岔路', mins: 5, pos: [196, 116], needs: ['frog'], stickers: ['fork-self', 'question', 'fork-badge'], final: true,
      desc: '燈塔就在前面，可是又是一個岔路口。這次，快快要怎麼選？還有一張哲學家卡片，和你自己的問題。',
      async run(g, x) {
        const T = (y, o) => g.young ? y : o;
        const age = arr => arr.filter(o => typeof o === 'string' || !o.old || !g.young).map(o => typeof o === 'string' ? o : o.l);
        const which = x.endings[g.mem.choice] ? g.mem.choice : 'together';
        const e = x.endings[which];
        g.scene('fork-top', 2);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 200, from: 'left' });
        g.enter('fork-sign', { x: 330, foot: 258 });
        await g.narr('天快黑了。燈塔就在前面，可是又遇到岔路了。');
        if (which === 'self') {
          g.enter('man', { x: 520, from: 'right', flip: true });
          g.emote('kuai', 'dots');
          await g.say('kuai', e.kuai);
          g.pose('man', { sleepy: true }); g.emote('man', 'dots');
          await g.narr('快快想得太久，慢慢站著睡著了。');
          g.pose('man', {});
        } else {
          g.hop('kuai');
          await g.say('kuai', e.kuai);
        }
        g.emote('kid', '?');
        await g.say('kid', e.q, { note: '心裡冒出一個問題' });
        await g.say('fork-sign', '好問題。這題沒有標準答案，說說你的想法。');
        const a = await g.choose({ prompt: e.q, opts: age(e.opts), other: { l: '我自己說……' } });
        g.emote('kuai', '!');
        await g.say('kuai', e.after);
        await g.say('fork-sign', '偷偷告訴你們：每條路，最後都會走到燈塔。');
        await g.say('fork-sign', '可是走不同的路，會看到不同的東西。');
        await g.say('fork-sign', '你們也會變得，有一點不一樣。');
        g.note(`最後的岔路：${e.q} 我覺得：${a.l}。`);

        g.clearCast();
        g.scene('fork-top', 3);
        g.enter('fork-sign', { x: 450, foot: 258 });
        await g.say('fork-sign', '有人送過我一張卡片。給你看。');
        await g.game('philo', x.philo);
        const p = await g.choose({ who: 'fork-sign', prompt: `${x.philo.name}說：人要自己一次一次選，慢慢變成自己。你同意他嗎？`, opts: x.philo.opts });
        const chg = await g.choose({ prompt: '從第一個岔路口到現在，你的想法有沒有改變？', opts: ['沒有變', '變了一點', '變很多'] });
        let where = '';
        if (!g.young && chg.v !== '沒有變') where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say('fork-sign', '守住，或改一下，兩個都是你自己選的。');
        g.note(`哲學家卡片「${x.philo.name}」：我${p.l}。我的想法${chg.l}${where ? `：${where}` : ''}。`);
        await g.sticker('fork-self');

        g.enter('kid', { x: 120, from: 'left' });
        await g.say('fork-sign', T('最後一件事：留下一個你想問的問題。', '最後一件事：留下一個你今天還沒想完的問題。'));
        const q = await g.game('blocks', x.myq);
        g.question(q);
        await g.say('fork-sign', '收到了。阿卡會把回信送給你。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
