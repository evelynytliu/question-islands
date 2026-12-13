/* 為什麼島：答案郵局的退件室
   內容檔：故事、選項、追問都寫成資料，關卡用 g.say / g.choose / g.game 串起來（格式和好人島一樣）。
   文字來源：故事腳本「為什麼島」一節（voice/錄音腳本.md 的 why-01 到 why-14），全部原創。
   腳本裡「待補」的幾段（快快的三個問題、另外兩封信的想法和理由、先找道理的回應、阿卡的回信），這裡一併補上。 */
window.ISLANDS = window.ISLANDS || {};
window.ISLANDS.why = {
  id: 'why',
  no: 'No.01',
  sea: '第一片海域',
  name: '為什麼島',
  bigQuestion: '一直問為什麼，會惹人討厭嗎？',
  isle: { shape: 'a', tone: 'green', landmark: 'mailbox', map: 'why' },
  host: 'aka',
  hostName: '阿卡',
  badge: { id: 'curious-stamp', name: '好奇心郵票', note: '一張畫著問號的郵票' },
  // 選項旁的小圖（emoji 只畫出來、不會被念）
  em: e => e ? `<span class="ic" aria-hidden="true" style="display:grid;place-items:center;font-size:30px;line-height:1">${e}</span>` : '',

  land: {
    narr: '歡迎來到為什麼島。這座島上，每一天都有人在問問題。',
    kuai: '我知道！我知道！一直問為什麼，一定會惹人討厭。上次我問媽媽松果為什麼是尖的，她就叫我去睡覺。對吧，小橡？'
  },

  // 3. 我先想：阿卡要不要貼公告？
  think: {
    prompt: '你覺得，要在答案郵局門口貼公告嗎？',
    choices: [
      { id: 'post', label: '貼公告', sub: '「請不要再問為什麼」', reasons: [
        { id: 'useless', label: '因為答不出來的問題沒有用', ic: '🗑️' },
        { id: 'tired', label: '因為一直問會讓別人很累', ic: '😩' },
        { id: 'burst', label: '因為郵局真的會爆掉', ic: '💥' }
      ] },
      { id: 'nopost', label: '不要貼', sub: '大家想問就問', reasons: [
        { id: 'learn', label: '因為問問題才會知道新東西', ic: '💡' },
        { id: 'together', label: '因為答不出來也可以一起想', ic: '🤝' },
        { id: 'unfair', label: '因為不讓人問很不公平', ic: '🙅' }
      ] },
      { id: 'table', label: '改成時刻表', sub: '規定什麼時候可以問', reasons: [
        { id: 'time', label: '因為問題沒錯，但要看時間', ic: '⏰' },
        { id: 'rest', label: '因為大人也需要休息', ic: '😴' }
      ] }
    ]
  },

  // 第一關：阿卡考考你的理由（act 是要先演的小段落）
  // 順序：演一小段 → 阿卡說 ask → 孩子先回答 q（沒寫 q 就直接用 ask 當題目，不重複念）→ 阿卡把話接回剛剛的選擇 → 才問要不要改
  // ai 是答案旁的小圖，跟 ans 一個對一個
  // fit 也跟 ans 一個對一個（對照「原本的選擇＋理由」）：
  //   keep＝這個回答撐住了原本的想法 → 阿卡肯定一句就收尾，不問要不要改
  //   shake＝這個回答跟原本的想法或理由衝突 → 阿卡先念 clash（說出矛盾），再問要不要改
  //   open＝看不出來 → 照原本的流程
  // 每個理由只屬於一個選擇，所以 clash 是固定的整句（錄音整句錄）
  followups: {
    useless: { act: 'oldletter', ask: '那時候，這個問題有沒有用？', old: '「有沒有用」，要等多久才知道？', ans: ['那時候沒有用', '那時候還不知道，後來才有用', '有人問，大家才開始去找答案'], ai: ['🙅', '⏳', '🔍'],
      fit: ['open', 'shake', 'shake'], clash: [null, '你說這個問題後來有用了。可是你原本的理由是：答不出來的問題沒有用。', '你說有人問了，大家才開始去找答案。可是你原本的理由是：答不出來的問題沒有用。'] },
    tired: { act: 'baker', ask: '讓舅舅累的，是問題，還是問的時間？', old: '如果換一個時間問，舅舅還會累嗎？', ans: ['是問題太多', '是時間不對，麵包快焦了', '兩個都有一點'], ai: ['❓', '⏰', '🤔'],
      fit: ['keep', 'shake', 'open'], clash: [null, '你說，是時間不對。可是你原本選的公告，是叫大家都不要再問。', null] },
    burst: { act: 'kuaiEat', ask: '如果我有一間很大很大的倉庫呢？還要貼公告嗎？', old: '貼公告，是因為問題太多，還是因為地方太小？', ans: ['那就不用貼了', '還是要貼', '倉庫有一天也會滿'], ai: ['🙆', '📄', '📦'],
      fit: ['shake', 'open', 'keep'], clash: ['你說，有大倉庫就不用貼了。可是你原本選的，是要貼公告。', null, null] },
    learn: { act: 'kuaiTen', ask: '所有的問題，都一樣好嗎？', old: '你挑問題的時候，是看什麼來挑的？' },
    together: { ask: '如果大家一起想了一百年，還是沒有答案呢？', q: '那還要繼續想嗎？', old: '一起想，就算沒有答案，會留下什麼？', ans: ['還要繼續想', '那就不用想了', '要看是什麼問題'], ai: ['🙆', '🙅', '🤔'],
      fit: ['keep', 'shake', 'open'], clash: [null, '你說，那就不用想了。可是你原本的理由是：答不出來，也可以一起想。', null] },
    unfair: { act: 'crab', ask: '會讓別人難過的問題，也可以問嗎？', old: '「可以問」和「怎麼問」，是一樣的事嗎？', ans: ['可以問，可是要好好問', '不要問比較好', '要看是什麼問題'], ai: ['💗', '🙅', '🤔'],
      fit: ['keep', 'shake', 'open'], clash: [null, '你說，不要問比較好。可是你原本的理由是：不讓人問，很不公平。', null] },
    time: { act: 'tummy', ask: '這種問題，也要等時刻表嗎？', old: '哪些問題，不能等？', ans: ['不用等，要馬上問', '還是要等', '有的可以等，有的不行'], ai: ['🏃', '⏰', '🤔'],
      fit: ['shake', 'open', 'open'], clash: ['你說，要馬上問。可是時刻表上寫著，要等到時間才可以問。', null, null] },
    rest: { ask: '那小孩想問問題的時候，可以找誰？', old: '如果每個大人都在休息呢？', ans: ['找別的大人', '找朋友一起想', '先寫下來，等一下再問'], ai: ['🧑', '🧒', '📝'],
      fit: ['keep', 'keep', 'keep'] },
    other: { ask: '如果整座島，只能留下一個問題……', q: '你會留下哪一個？', ans: ['我最想知道的那個', '對大家最有用的那個', '最難回答的那個'], ai: ['💭', '🤝', '🧩'],
      fit: ['open', 'open', 'open'] }
  },
  kuaiQs: ['為什麼松果是尖的？', '為什麼我不能晚一點睡？', '為什麼小橡不會說話？'],
  stayWhy: ['因為阿卡說的情況，跟我想的不一樣', '因為就算這樣，我還是覺得我的理由有道理', '我說不太出來，可是我還是這樣覺得'],
  changeWhy: ['因為阿卡的問題，讓我想到別的情況', '因為我本來就沒有很確定', '因為我想到了別人的心情'],

  // 第二關：算不算好問題？
  goodq: {
    cases: [
      '天空為什麼是藍的？',
      '為什麼為什麼為什麼？（快快寫的，他只是想晚一點睡覺）',
      '你為什麼走路歪歪的？（有人寫給小螃蟹的）',
      '時間是從哪裡開始的？',
      '明天會下雨嗎？'
    ],
    oldCase: '你今天為什麼都沒有笑？（寫信的人很擔心朋友）',
    // counter：來考規則的信，一句一句念
    rules: [
      { id: 'want', label: '真的想知道答案的問題', ic: '🔍', counter: ['考試的時候，有人偷偷問你：「第三題的答案是什麼？」', '他真的很想知道答案。', '照你的規則，這是好問題。'] },
      { id: 'more', label: '問了會讓大家想更多的問題', ic: '💭', counter: ['有人問：「如果明天恐龍回來了，怎麼辦？」', '全島想了一整晚，大家嚇得睡不著。', '照你的規則，這是好問題。'] },
      { id: 'kind', label: '不會讓人難過的問題', ic: '💗', counter: ['守燈人問船長：「你的船是不是漏水了？」', '船長聽了很難過。', '可是這個問題，救了一整艘船。', '照你的規則，這不算好問題。'] }
    ],
    otherCounter: ['有一個人問問題，其實不想知道答案。', '他只是想讓大家覺得，他很聰明。', '用你的規則，想一想這封信。'],
    // 7–9 歲想改規則：用點的，不用打字
    edits: ['還要不會害到別人', '還要看什麼時候問', '還要真的想知道答案']
  },

  // 小遊戲：整理郵筒（用好人島的抽屜遊戲，換成三個郵筒）
  mail: {
    host: 'aka', cls: 'mail',
    intro: '把信拖進對的郵筒。也可以先點信，再點郵筒。',
    pickFirst: '先選一封信喔。',
    // 手機上郵筒一行只放得下四個字
    names: { fact: '查得到', feel: '我喜歡的', view: '要講理由' },
    // 阿卡先示範：用不在遊戲裡的三封信，各說一次（why 一句一句念，最後說放進哪個郵筒）
    demo: [
      { t: '貓咪有幾隻腳？', to: 'fact', why: ['去看、去數，就知道。'] },
      { t: '你最喜歡什麼顏色？', to: 'feel', why: ['每個人喜歡的不一樣。'] },
      { t: '怎樣才算勇敢？', to: 'view', why: ['沒有標準答案。', '要說出你的想法，還有為什麼。'] }
    ],
    slips: [
      { id: 'whale', t: '鯨魚會睡覺嗎？', d: 'fact' },
      { id: 'tasty', t: '哪一種麵包最好吃？', d: 'feel' },
      { id: 'friend', t: '什麼是真正的朋友？', d: 'view' },
      { id: 'blue', t: '天空為什麼是藍的？', d: 'fact' },
      { id: 'rain', t: '下雨天好玩嗎？', d: 'feel' },
      { id: 'lie', t: '可以為了朋友說謊嗎？', d: 'view' },
      { id: 'sleep', t: '為什麼要睡覺？', d: ['fact', 'view'] },
      { id: 'bread', t: '麵包為什麼會膨脹？', d: 'fact', old: true },
      { id: 'season', t: '哪個季節最舒服？', d: 'feel', old: true },
      { id: 'dream', t: '我怎麼知道我不是在做夢？', d: 'view', old: true }
    ],
    hints: {
      fact: '這封，翻翻書、問問大人，就知道答案喔。',
      feel: '這封啊，每個人喜歡的不一樣，不用吵。',
      view: '這封沒有標準答案，要說出你的想法和理由。'
    },
    bothHint: '咦？這封好像兩個郵筒都可以寄耶！',
    oks: ['寄好了！', '對，就是這個郵筒。', '叮！', '好眼力。'],
    allDone: '全部寄出！謝謝你。',
    // 「要講理由」的信：先問你怎麼想，再問為什麼。沒有標準答案。
    views: {
      lie: [
        { v: 'no', l: '不可以', ic: '🙅', why: ['因為說謊會讓朋友不再相信你', '因為謊話被發現，朋友會更難過'] },
        { v: 'yes', l: '可以', ic: '🙆', why: ['因為有時候說實話會讓人很難過', '因為是為了保護朋友'] },
        { v: 'depends', l: '要看情況', ic: '🤔', why: ['因為要看那個謊，會不會害到別人', '因為要看是為了朋友，還是為了自己'] }
      ],
      friend: [
        { v: 'stay', l: '會陪著你的人', why: ['因為難過的時候，最需要有人在旁邊', '因為一起玩、一起吵架，還是會和好'] },
        { v: 'true', l: '會跟你說實話的人', why: ['因為就算不好聽，也是為你好', '因為假的稱讚，幫不了你'] }
      ],
      dream: [
        { v: 'awake', l: '我知道我沒在做夢', why: ['因為做夢的時候，不會覺得痛', '因為夢裡的事情常常亂七八糟'] },
        { v: 'unsure', l: '我沒辦法完全確定', why: ['因為在夢裡，我也以為是真的', '因為我想不到一個百分之百確定的方法'] }
      ]
    }
  },

  // 小遊戲：提問工廠
  factory: {
    host: 'aka',
    intro: '普通的問題來了！選一台機器，把它加工一下。',
    demo: { q: '貓咪喜歡魚嗎？', tool: '為什麼', out: '為什麼貓咪喜歡魚？' },
    tools: [{ k: 'why', l: '為什麼', sub: '問原因' }, { k: 'if', l: '如果', sub: '換個情況' }, { k: 'know', l: '怎麼知道', sub: '要怎麼確定' }],
    raws: [
      { q: '明天會下雨嗎？', out: { why: '為什麼下雨天，大家的心情會不一樣？', if: '如果一整年都不下雨，島上會變成怎樣？', know: '我怎麼知道明天會不會下雨？' } },
      { q: '鯨魚會睡覺嗎？', out: { why: '為什麼每一種動物都要睡覺？', if: '如果人不用睡覺，晚上要做什麼？', know: '我怎麼知道我現在不是在做夢？' } },
      { q: '這個麵包好吃嗎？', old: true, out: { why: '為什麼同一個麵包，有人覺得好吃、有人不覺得？', if: '如果大家的舌頭都一樣，還會有人吵哪個好吃嗎？', know: '我怎麼知道別人吃到的味道，跟我一樣？' } }
    ],
    quips: { why: '叮！加上「為什麼」，就會去找原因。', if: '咻！加上「如果」，就換到另一個世界。', know: '喀啦！加上「怎麼知道」，就要想：我怎麼確定？' },
    tryMore: '也可以換一台機器試試看。',
    next: '下一個問題上輸送帶了！',
    last: '最後一個！',
    full: '成品箱滿了！'
  },

  // 10–13 歲：先找道理，再回應
  steelman: {
    claim: '答不出來的問題，就是沒用的問題。',
    truths: [
      { t: '有些問題，現在真的答不出來', ok: true },
      { t: '有些問題，想了也不能馬上幫上忙', ok: true },
      { t: '這句話一點道理都沒有', ok: false }
    ],
    nudge: '再找找看……一點點……就好……',
    replies: [
      '快快說得對的地方是，有些問題現在答不出來；可是「現在答不出來」，不等於「沒有用」。',
      '快快說得對的地方是，有些問題不能馬上幫上忙；可是想這些問題，會讓我們想得更清楚。',
      '快快說得對的地方是，答案很重要；可是一起想的過程，也很重要。'
    ]
  },

  // 5. 換個角度
  ifyou: {
    opts: ['好煩喔', '麵包要焦了！', '其實我喜歡他問，只是現在不行'],
    ic: ['😤', '🔥', '💛']
  },
  fourbeat: {
    kuai1: '我還是覺得要貼公告。問那麼多，頭會痛。小橡也同意。',
    guessAsk: '猜猜看，快快為什麼這麼想？',
    guesses: ['他上次問松果的事，被叫去睡覺', '他自己問太多，問到頭痛'],
    kuai2: '上次我問媽媽松果為什麼是尖的，她就叫我去睡覺。',
    kindAsk: '快快好像有點難過。你想跟他說什麼？',
    kinds: ['松果為什麼是尖的？我也想知道', '你可以把問題寄給阿卡', '我也被說過「不要再問了」'],
    kuai3: '……那我們一起寄一封。小橡也要寄。',
    man1: '我想……有些問題……不是為了得到答案……是為了……',
    man2: '你怎麼知道，問題一定要有答案？',
    manOld: '……如果每個問題……都馬上有答案……我們還會……一直想嗎？',
    agreeAsk: '你同意誰說的話？可以選很多個。',
    agrees: [
      { who: '快快', t: '一直問，有時候真的會讓人很累' },
      { who: '慢慢', t: '有些問題，不是為了得到答案' },
      { who: '慢慢', t: '問題不一定要有答案' }
    ],
    disagreeNice: '……你不同意我……可是……你有聽懂我在說什麼。'
  },
  philo: {
    host: 'aka',
    name: '蘇格拉底',
    front: '兩千多年前，希臘有一個大叔，很愛問問題，問到有些人很生氣。他說：知道自己不知道，才是聰明的開始。',
    older: '亞里斯多德說，人開始想哲學，是因為覺得這個世界很奇妙。',
    back: '你同意嗎？',
    claim: '知道自己不知道，才是聰明的開始。',
    // 7–9 歲：先用孩子的話說一次這句話是什麼意思，題目也短一點
    say: '「知道自己不知道」，就是發現：「這個，我還不懂。」',
    ask: '你同意他說的嗎？',
    opts: ['同意，因為知道自己不知道，才會想去學', '不同意，因為知道很多事情，才叫聰明', '同意一部分，因為我還在想']
  },

  // 6. 帶回家的問題
  takeHome: {
    title: '答案郵局的問題單',
    qs: [
      '你最近一次問「為什麼」，是問什麼？有人回答你嗎？',
      '有沒有一個問題，你想了很久，到現在還沒有答案？',
      '大人分享：你小時候有沒有被說過「不要再問了」？那時候心情怎樣？',
      '答不出來的問題，還值得想嗎？為什麼？'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '小問被大餅舅舅說「不要再問了」，把問題投進答案郵局，才發現郵局後面有一間退件室，堆滿大人也答不出來的問題。郵差阿卡想在門口貼一張「請不要再問為什麼」，孩子要決定貼不貼。三個結局都不獎勵也不懲罰，每個結局最後都留下一個新的問題。',
    moreQs: ['如果有一間「最好的問題收藏室」，你想放進哪一個問題？', '一個問題要怎樣，才算是「好問題」？'],
    concepts: [
      ['哲學（愛智）', '「哲學」這個詞，希臘文原本的意思是「愛智慧」。重點不在已經知道答案，而是喜歡追問、願意一直想。'],
      ['蘇格拉底', '古希臘哲學家，常在市場上找人聊天，用一連串的問題幫對方檢查自己的想法。他認為，知道自己不知道，是智慧的開始。'],
      ['驚奇', '亞里斯多德說，人開始想哲學，是因為對世界感到驚奇。孩子問「為什麼」的那份好奇，就是哲學的起點。'],
      ['查得到的問題、要講理由的問題', '「天空為什麼是藍的」可以查；「什麼是真正的朋友」要講理由，而且可以一直想下去。島上的郵筒遊戲，就是在練習分辨這兩種問題。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: 'aka',
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    demo: ['例如：「如果」加上「做夢」……', '就變成：「如果夢裡的事是真的，會怎樣？」'],
    topics: {
      '問問題': ['為什麼人會想問問題？', '如果大家都不問問題，會怎樣？', '我怎麼知道一個問題問得好不好？', '一直問為什麼，算不算沒禮貌？'],
      '答不出來': ['為什麼有些問題，大人也答不出來？', '如果一個問題永遠沒有答案，還要想嗎？', '我怎麼知道一個問題有沒有答案？', '答不出來的問題，算不算好問題？'],
      '時間': ['為什麼時間只會往前走？', '如果時間可以倒轉，我想回到哪一天？', '我怎麼知道昨天真的發生過？', '睡覺的時間，算不算有過完？'],
      '做夢': ['為什麼人會做夢？', '如果夢裡的事是真的，會怎樣？', '我怎麼知道我現在不是在做夢？', '夢裡做的事，算不算我做的？']
    },
    letters: [
      '我把你的問題，放進「最好的問題收藏室」了。守燈人看了，說他想問你：有沒有一個問題，是永遠問不完的？',
      '大餅舅舅看了你的問題，揉麵揉到忘記時間。他想問你：如果你只能再問一個問題，你會問什麼？',
      '快快看了你的問題，說「我知道！」，然後想了一整天。他想問你：一個問題要怎樣，才算「問完了」？',
      '慢慢看了你的問題，睡著三次。醒來他問：你怎麼知道，你是真的想知道答案？',
      '小螃蟹請我轉告：謝謝你的問題，它沒有讓人難過。她想問你：怎麼問問題，才不會讓別人難過？'
    ]
  },

  /* ---------- 關卡：每一關 3–5 分鐘，玩完拿貼紙 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。
     舞台座標 600×320；室內場景的窗戶、湯碗、郵筒位置寫在 art.js 的 bg()。 */
  levels: [
    {
      id: 'dinner', main: true, no: 1, name: '第三十七個為什麼', mins: 4, pos: [252, 412], stickers: ['reason', 'hold', 'change'],
      desc: '晚餐桌上，小問問了好多為什麼。舅舅說：「不要再問了！」',
      // 試玩版（快節奏）：孩子每次動手之前，最多聽兩句話；選了什麼，畫面馬上跟著變，再接著問。
      // 分鏡：重要的反應用特寫（g.cam），嚇一跳用 g.shake，有些「點一下繼續」改成點角色（g.touch，提示只顯示不念）。
      // 用 g.cam 拉近之後，出題、找東西之前一定 g.cam() 拉回全景。
      async run(g, x) {
        const T = (y, o) => g.young ? y : o;
        const notice = () => g.A.paper(['請不要再問', '為什麼'], { kind: 'notice', title: '公告' });
        const table = () => g.A.paper(['麵包出爐後', '晚餐後', '睡覺前'], { kind: 'notice', title: '問問題時刻表', size: 18 });
        const DOOR = { x: 404, y: 140, w: 100, h: 100 };
        const doorCam = { x: 455, y: 185, z: 1.9 };
        const BOX = { x: 222, y: 116, w: 62, h: 62 };
        // 門口現在貼的東西，跟著孩子的選擇換
        const putUp = id => {
          g.unprop('notice'); g.unprop('tt');
          if (id === 'post') g.prop('notice', notice(), { x: 420, y: 146, w: 70, cls: 'pop' });
          if (id === 'table') g.prop('tt', table(), { x: 414, y: 138, w: 82, cls: 'pop' });
          g.pose('kid', id === 'post' ? { mark: 'droop' } : {});
          g.fx('flip');
        };

        // 1. 晚餐桌：一句話，就換孩子動手
        g.scene('dinner', 3);
        g.enter('kid', { x: 128, from: 'left' });
        g.enter('baker', { x: 500, from: 'right' });
        let k = 34;
        const count = () => { k++; g.fx('pop'); g.scribble('cnt', `第 ${k} 個為什麼`, 380, 8, -3); };
        g.scribble('cnt', '第 34 個為什麼', 380, 8, -3);
        await g.narr('今天晚餐，小問已經問了三十四個為什麼。');
        g.emote('kid', '?');
        await g.find({
          prompt: '小問還想問！點點桌上和窗外的東西，幫他問。',
          spots: [
            { id: 'soup', x: 212, y: 146, w: 70, h: 54, label: '桌上的湯', on: async () => { count(); await g.say('kid', '為什麼湯是熱的？'); } },
            { id: 'bread', x: 362, y: 150, w: 74, h: 50, label: '麵包籃', on: async () => { count(); await g.say('kid', '為什麼麵包會膨脹？'); } },
            { id: 'moon', x: 72, y: 38, w: 142, h: 60, label: '窗外的月亮', on: async () => { count(); await g.say('kid', '為什麼要睡覺？為什麼睡覺要閉眼睛？'); } }
          ]
        });
        // 舅舅大聲一喊：舞台一震，特寫舅舅；再特寫小問垂下來的問號
        g.cam('baker', 1.4);
        g.shake();
        g.emote('baker', '!');
        g.pose('baker', { mouth: 'o' });
        await g.say('baker', '小問，不要再問了！', { note: '放下湯匙' });
        g.pose('baker', {});
        g.unprop('cnt');
        g.cam({ x: 128, y: 150, z: 1.6 });
        await g.wait(500);
        g.pose('kid', { mark: 'droop' });
        await g.narr('小問帽子上的問號，慢慢垂下來了。');
        g.cam();

        // 2. 答案郵局：孩子自己投信，阿卡收了信就飛出去問
        g.clearCast();
        g.scene('post', 1);
        g.enter('kid', { x: 110, from: 'left', pose: { mark: 'droop' } });
        await g.find({
          prompt: '小問寫了一張紙條。點郵筒，把它投進去！',
          spots: [{ id: 'box', ...BOX, label: '紅色郵筒', on: async () => {
            await g.show(g.A.paper(['一直問為什麼，', '會惹人討厭嗎？'], { kind: 'letter' }), '一直問為什麼，會惹人討厭嗎？');
          } }]
        });
        // 阿卡飛來收信：孩子點阿卡，阿卡就帶著信飛去問全島（用演的，不另外說）
        g.enter('aka', { x: 470, from: 'right' });
        await g.touch('aka', '點一下郵差阿卡，請他幫你送信');
        g.leave('aka');
        g.gulls();
        await g.wait(1600);
        g.enter('aka', { x: 470, from: 'right', pose: { full: true } });
        // 回來時嘴巴袋子塞得鼓鼓的，可是皺著眉頭：特寫
        g.cam('aka', 1.7);
        g.emote('aka', 'sweat');
        await g.say('aka', '你的信有答案了，可是……你跟我來。', { note: '郵差阿卡' });
        g.cam();

        // 3. 退件室：看到寄不出去的信，阿卡想貼公告
        g.clearCast();
        g.scene('dead', 1);
        g.scribble('room', '退件室', 250, 8, -3);
        g.enter('kid', { x: 170, from: 'left', pose: { mark: 'droop' } });
        g.enter('aka', { x: 500, from: 'right' });
        // 先拉近架子上的信堆，再拉回全景讓孩子找
        g.cam({ x: 140, y: 90, z: 1.7 });
        await g.narr('這裡的信都找不到答案，送不出去。');
        g.cam();
        await g.find({
          prompt: '點點信堆，看看是什麼信寄不出去。',
          spots: [
            { id: 'l1', x: 44, y: 48, w: 150, h: 54, label: '左邊架子上的信', on: () => g.show(g.A.paper(['時間是從哪裡', '開始的？'], { kind: 'old' }), '時間是從哪裡開始的？') },
            { id: 'l2', x: 250, y: 184, w: 110, h: 66, label: '地上的信', on: () => g.show(g.A.paper(['我怎麼知道我現在', '不是在做夢？'], { kind: 'old', rot: 2 }), '我怎麼知道我現在不是在做夢？') },
            { id: 'l3', x: 408, y: 80, w: 110, h: 56, label: '右邊架子上的信', on: () => g.young
              ? g.show(g.A.paper(['天空的最外面，', '是什麼？'], { kind: 'old' }), '天空的最外面，是什麼？')
              : g.show(g.A.paper(['為什麼會有東西，', '而不是', '什麼都沒有？'], { kind: 'old' }), '為什麼會有東西，而不是什麼都沒有？') }
          ]
        });
        // 信堆一晃，阿卡特寫
        g.shake();
        g.cam('aka', 1.6);
        g.emote('aka', 'sweat');
        await g.say('aka', '這些信越堆越高，我的郵局快爆了。', { note: '嘆一口氣' });
        await g.say('aka', '我在想……要不要在門口貼一張公告？');
        g.cam();
        await g.show(notice(), '請不要再問為什麼。');
        // 7–9 歲：先說清楚「公告」是什麼
        if (g.young) await g.say('aka', '公告，就是貼在門口、給大家看的一張紙。');
        const c = await g.choose({
          key: 'choice', prompt: x.think.prompt, big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.id] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);

        // 4. 選了就看到結果：回到郵局門口，孩子自己貼（或打開郵筒）
        g.clearCast();
        g.scene('post', 1);
        g.enter('kid', { x: 110, pose: { mark: 'droop' } });
        g.enter('aka', { x: 540, from: 'right' });
        if (ch.id === 'post') {
          await g.find({ prompt: '點門口，把公告貼上去。', spots: [{ id: 'door', ...DOOR, label: '郵局門口' }] });
          putUp('post');
          // 先看門上的公告，再看安靜下來的小問
          g.cam(doorCam);
          await g.wait(900);
          g.cam('kid', 1.7);
          g.emote('aka', 'dots');
          await g.narr('郵筒前面，一下子安靜下來。');
          g.cam();
        } else if (ch.id === 'table') {
          await g.find({ prompt: '點門口，把時刻表貼上去。', spots: [{ id: 'door', ...DOOR, label: '郵局門口' }] });
          putUp('table');
          // 念時刻表的時候，鏡頭停在門上的時刻表
          g.cam(doorCam);
          await g.narr('現在，要等到時刻表上的時間，才可以問。');
          g.cam();
          g.emote('kid', '?');
        } else {
          await g.find({ prompt: '點郵筒，看看今天的信。', spots: [{ id: 'box', ...BOX, label: '紅色郵筒' }] });
          putUp('nopost');
          // 信一封一封冒出來
          for (let n = 0; n < 6; n++) {
            g.prop('m' + n, g.A.icons.envelope, { x: 186 + (n % 3) * 64, y: 40 + Math.floor(n / 3) * 58 + (n % 2) * 14, w: 50, cls: 'pop' });
            g.fx('pop');
            await g.wait(160);
          }
          // 信爆出來：舞台一震，特寫阿卡
          g.shake();
          g.cam('aka', 1.6);
          g.emote('aka', 'sweat');
          await g.say('aka', '糟糕，又來了一大袋信！');
          g.cam();
        }

        // 5. 說出理由
        if (g.young) await g.say('aka', '「因為」後面的那句話，就叫做理由。');
        const r = await g.choose({
          key: 'reason', prompt: `你覺得「${ch.label}」。為什麼？選一個最像你的理由。`,
          opts: ch.reasons.map(o => ({ v: o.id, l: o.label, icon: x.em(o.ic) })),
          other: { l: '我有別的理由……', ph: '因為……' }
        });
        g.mem.reason = r.l;
        for (let n = 0; n < 6; n++) g.unprop('m' + n);
        g.note(`阿卡想貼「請不要再問為什麼」。我選了「${ch.label}」，${r.l}。`);
        await g.sticker('reason');

        // 6. 理由馬上被考：故事先演這個理由會碰到的情況，再換孩子回答
        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        if (!f.act) await g.say('aka', `你說「${r.l}」。嗯……我想到一件事，想問問你。`);
        if (f.act === 'oldletter') {
          await g.narr('阿卡翻出一封一百年前的信：');
          await g.show(g.A.paper(['星星為什麼會亮？'], { kind: 'old', size: 22 }), '星星為什麼會亮？');
          await g.narr('當時沒有人答得出來，現在有了。');
        }
        if (f.act === 'baker') {
          g.enter('baker', { x: 330, from: 'right' });
          g.emote('baker', 'sweat');
          await g.touch('baker', '大餅舅舅跑來了。點一下他，聽他說');
          g.cam('baker', 1.6);
          await g.say('baker', '其實我不是討厭你問，是麵包快烤焦了。', { note: '跑進來，有點喘' });
          g.cam();
        }
        if (f.act === 'kuaiEat') {
          g.enter('kuai', { x: 340, from: 'right' });
          g.emote('kuai', '!');
          await g.touch('kuai', '快快有話要說。點一下快快');
          g.cam('kuai', 1.7);
          await g.say('kuai', '把問題吃掉就好啦！', { note: '得意' });
          g.cam();
        }
        if (f.act === 'kuaiTen') {
          g.enter('kuai', { x: 340, from: 'right' });
          await g.touch('kuai', '點一下快快，看他要問什麼');
          g.cam('kuai', 1.7);
          await g.say('kuai', '為什麼為什麼為什麼為什麼為什麼為什麼為什麼為什麼為什麼為什麼……', { note: '一口氣問十次' });
          // 問到頭暈：一震，拉回全景看阿卡
          g.shake();
          g.cam();
          g.emote('kuai', 'sweat');
          await g.say('aka', f.ask);
          const q3 = await g.choose({ who: 'aka', prompt: '快快的三個問題，你最想知道哪一個？', opts: x.kuaiQs });
          g.hop('kuai');
          await g.say('kuai', `「${q3.l.replace(/？$/, '')}」！我也超想知道這個！小橡也是！`);
          await g.say('aka', '原來有些問題，你比較想知道。');
        }
        if (f.act === 'crab') {
          g.prop('crab', g.A.crab(), { x: 300, y: 204, w: 56, cls: 'pop' });
          // 特寫難過的小螃蟹
          g.cam({ x: 328, y: 222, z: 2 });
          await g.narr('一隻小螃蟹好難過。');
          await g.narr('因為有人問她：「你為什麼走路歪歪的？」');
          g.cam();
        }
        if (f.act === 'tummy') {
          g.shake();
          g.cam('kid', 1.7);
          await g.narr('小問的肚子，突然好痛。');
          g.emote('kid', 'sweat');
          await g.say('kid', '為什麼會痛？', { note: '皺著眉頭' });
          g.cam();
        }
        // 有 q：阿卡先說 ask，再問 q；沒有 q：ask 直接當題目（用阿卡的聲音），不先說一次再念一次
        // fit：孩子的回答撐住（keep）、動搖（shake）原本的想法，或看不出來（open，自己打字的也算）
        let fit = 'open', an = -1;
        if (f.ans) {
          if (f.q) await g.say('aka', f.ask);
          const q = f.q || f.ask;
          const a = await g.choose({ who: 'aka', prompt: q, opts: f.ans.map((l, n) => ({ v: l, l, icon: x.em((f.ai || [])[n]) })), other: { l: '我有別的想法……', ph: '我覺得……' } });
          g.note(`阿卡問我：「${q}」我說：${a.l}。`);
          an = f.ans.indexOf(a.v);
          if (an >= 0 && f.fit) fit = f.fit[an] || 'open';
          if (fit === 'shake' && !(f.clash || [])[an]) fit = 'open';
          if (fit !== 'shake') await g.say('aka', `「${a.l}」。嗯，我懂了。`);
        } else if (f.act !== 'kuaiTen') await g.say('aka', f.ask);
        g.unprop('crab');

        // keep：回答讓原本的想法更站得住 → 肯定一句就收尾，不再問要不要改
        if (fit === 'keep') {
          g.pose('kid', {});
          g.hop('kid');
          g.emote('aka', 'heart');
          await g.say('aka', '這樣一想，你原本的想法更站得住了。我記下來了。');
          g.note(`被阿卡追問之後，我守住原本的想法：「${ch.label}」。`);
          await g.sticker('hold');
          await kuaiEnd();
          return;
        }

        // 7. 回到門口那張紙：守住，或改（shake：先說出矛盾，再問）
        if (fit === 'shake') {
          g.emote('kid', '?');
          await g.say('aka', f.clash[an]);
        } else if (f.act !== 'kuaiTen') await g.say('aka', `我們回到剛剛的公告。你剛剛選了「${ch.label}」，理由是「${r.l}」。`);
        const st = await g.choose({
          key: 'stance', prompt: fit === 'shake' ? '想到這裡，你要改一改嗎？' : `你還是覺得「${ch.label}」嗎？`,
          opts: [{ v: 'stay', l: `對，我還是覺得「${ch.label}」`, icon: x.em('👍') }, { v: 'change', l: '我想改一下我的想法', icon: x.em('🔄') }]
        });
        if (st.v === 'stay') {
          g.pose('kid', {});
          const w = await g.choose({ prompt: '你為什麼還是這樣想？', opts: x.stayWhy, other: { l: '我自己說……' } });
          await g.say('aka', '守住了，而且說出了理由。我記下來了。');
          g.note(`被阿卡追問之後，我守住原本的想法：${w.l}。`);
          await g.sticker('hold');
        } else {
          // 先選想法，再選理由；選項不超過三個
          const nc = await g.choose({
            prompt: '你想怎麼改？',
            opts: x.think.choices.map(o => ({ v: o.id, l: o.id === ch.id ? `還是「${o.label}」，換一個理由` : `改成「${o.label.replace(/^改成/, '')}」` }))
          });
          const ch2 = x.think.choices.find(o => o.id === nc.v);
          // 改了想法，門口那張紙馬上跟著換
          if (ch2.id !== ch.id) { putUp(ch2.id); g.cam(doorCam); await g.wait(800); g.cam(); }
          const nr = await g.choose({
            prompt: `你覺得「${ch2.label}」。為什麼？`,
            opts: ch2.reasons.filter(o => o.id !== r.v).map(o => ({ v: o.id, l: o.label, icon: x.em(o.ic) })),
            other: { l: '我有別的理由……', ph: '因為……' }
          });
          g.mem.choice = ch2.id;
          const w = await g.choose({ prompt: '是什麼讓你想改？', opts: x.changeWhy, other: { l: '我自己說……' } });
          g.pose('kid', {});
          await g.say('aka', '改了，也說出為什麼改。這也很不簡單。我記下來了。');
          g.note(`被阿卡追問之後，我改成「${ch2.label}」，${nr.l.startsWith('因為') ? nr.l : '因為' + nr.l}。會改是${w.l}。`);
          await g.sticker('change');
        }
        await kuaiEnd();

        // 結尾：快快跑來，預告下一關
        async function kuaiEnd() {
          g.enter('kuai', { x: 340, from: 'right' });
          g.emote('kuai', 'note');
          await g.touch('kuai', '快快跑來了。點一下快快');
          g.cam('kuai', 1.7);
          await g.say('kuai', T('我早就選好了，是「貼公告」！為什麼？等一下再告訴你！', '我選「貼公告」。理由嘛……等一下你就知道了。'));
          g.cam();
        }
      }
    },
    {
      id: 'mailsort', bonus: true, name: '整理郵筒', mins: 3, pos: [84, 404], needs: ['dinner'], stickers: ['sort'],
      desc: '小遊戲：一袋新來的信，拖進三個郵筒。',
      async run(g, x) {
        const m = x.mail;
        g.scene('post', 1);
        g.enter('kid', { x: 110, from: 'left' });
        g.enter('aka', { x: 470, from: 'right', pose: { full: true } });
        await g.say('aka', '糟糕，又來了一大袋信！');
        await g.say('aka', '門口有三個郵筒。我先示範給你看。');
        g.pose('aka', {});
        for (const d of m.demo) {
          await g.say('aka', `「${d.t}」${d.why[0]}`);
          for (const w of d.why.slice(1)) await g.say('aka', w);
          await g.say('aka', `所以放進「${m.names[d.to]}」。`);
        }
        await g.say('aka', g.young ? '換你了！幫我把信，拖進你覺得對的郵筒。' : '換你了！十封信，拖進你覺得對的郵筒。有一封有點奇怪，你注意看。');
        await g.game('drawers', Object.assign({}, m, { slips: m.slips.filter(s => !s.old || !g.young) }));
        if (!g.young) await g.say('aka', `「${m.names.feel}」的信，每個人喜歡的不一樣，不用吵。`);
        await g.say('aka', `「${m.names.view}」的信，沒有標準答案。`);
        await g.say('aka', g.young ? '我想聽聽你怎麼想，還有為什麼。' : '我想聽聽你怎麼想，還有為什麼。想法加上理由，才算回答完。');
        const which = g.young ? ['lie'] : ['lie', 'friend', 'dream'];
        const got = [];
        for (const id of which) {
          const s = m.slips.find(z => z.id === id), vs = m.views[id];
          const a = await g.choose({ prompt: `「${s.t}」你怎麼想？`, opts: vs.map(z => ({ v: z.v, l: z.l, icon: x.em(z.ic) })), other: { l: '我有別的想法……', ph: '我覺得……' } });
          const pick = vs.find(z => z.v === a.v);
          let why;
          if (pick) why = (await g.choose({ prompt: `你覺得「${a.l}」。為什麼？`, opts: pick.why, other: { l: '我自己說……', ph: '因為……' } })).l;
          else why = await g.write({ prompt: `你覺得「${a.l}」。為什麼？`, ph: '因為……', sayOut: true });
          got.push(`「${s.t}」${a.l}${why ? `，${why.startsWith('因為') ? why : '因為' + why}` : ''}`);
        }
        await g.say('aka', '說出想法，也說出為什麼。');
        await g.say('aka', '這樣，別人就可以跟你比一比理由。');
        if (!g.young) await g.say('aka', '還有「為什麼要睡覺？」那封，查得到身體的原因，也可以講理由，想想人為什麼需要休息。');
        g.note(`我把信分進三個郵筒。要講理由的信，我這樣回答：${got.join('；')}。`);
        await g.sticker('sort');
      }
    },
    {
      id: 'factory', bonus: true, name: '提問工廠', mins: 3, pos: [326, 330], needs: ['dinner'], stickers: ['factory'],
      desc: '小遊戲：把普通的問題，加工成讓人想更多的問題。',
      async run(g, x) {
        const fz = x.factory;
        g.scene('post', 1);
        g.enter('kid', { x: 110, from: 'left' });
        g.enter('aka', { x: 470, from: 'right' });
        await g.say('aka', '郵局後面，有一間「提問工廠」。');
        await g.say('aka', '普通的問題放進機器，會變成新的問題。');
        await g.say('aka', '我先做一次給你看。');
        await g.say('aka', `「${fz.demo.q}」放進「${fz.demo.tool}」機器……`);
        await g.say('aka', `就變成：「${fz.demo.out}」`);
        await g.say('aka', g.young ? '換你了！選一台機器，按下去。' : '換你了！每個問題，三台機器都可以試。試完再挑一個收進成品箱。');
        const made = await g.game('factory', Object.assign({}, fz, { raws: fz.raws.filter(r => !r.old || !g.young) }));
        const fav = await g.choose({ prompt: '成品箱裡，你最喜歡哪一個問題？', opts: made.map(z => z.q) });
        await g.say('aka', '這一個，我幫你貼上「好奇心」標籤。');
        if (!g.young) await g.say('aka', '你發現了嗎？同一個普通問題，加上不同的開頭，會走到完全不同的地方。');
        g.note(`我在提問工廠加工了 ${made.length} 個問題。最喜歡的是：「${fav.l}」`);
        await g.sticker('factory');
      }
    },
    {
      id: 'goodq', main: true, no: 2, name: '算不算好問題？', mins: 4, pos: [138, 322], needs: ['dinner'], stickers: ['stamp'],
      desc: '退件室的信要蓋章：這算不算好問題？',
      async run(g, x) {
        const q = x.goodq;
        g.scene('post', 1);
        g.enter('kid', { x: 110, from: 'left' });
        g.enter('aka', { x: 470, from: 'right', pose: { full: true } });
        await g.say('aka', '我決定，先從退件室拿幾封信出來整理。');
        await g.say('aka', '每一封信，你幫我蓋一個章。');
        await g.say('aka', '你覺得，這算不算好問題？');
        await g.say('aka', '這也沒有標準答案。');
        await g.say('aka', '覺得是，就蓋「好問題」；不是，就蓋「不算」。');
        await g.say('aka', '不確定，就蓋「看情況」。');
        g.pose('aka', {});
        const cases = g.young ? q.cases : q.cases.concat([q.oldCase]);
        const marks = await g.game('stamp', {
          cases, host: 'aka', labels: ['好問題', '不算', '看情況'],
          intro: '你覺得，這算不算好問題？選一個章，蓋下去！', fin: '交給阿卡 →',
          quips: ['收到。', '嗯……記下了。', '這封有意思。', '好，下一封。', '喔？', '最後一封！']
        });
        const maybe = marks.filter(m => m === '看情況').length;
        await g.say('aka', maybe >= 2 ? `你蓋了 ${maybe} 個「看情況」。我們來想一條規則。` : '蓋好了！我看看……嗯。');
        const rule = await g.choose({
          key: 'rule', who: 'aka', prompt: '那你覺得，好問題長什麼樣子？',
          opts: q.rules.map(o => ({ v: o.id, l: o.label, icon: x.em(o.ic) })),
          other: { l: '我自己訂一條規則……', ph: '好問題是……' }
        });
        const counter = rule.v === '__other' ? q.otherCounter : q.rules.find(o => o.id === rule.v).counter;
        g.emote('aka', '!');
        await g.say('aka', '你選的，就是你的「好問題規則」。');
        await g.say('aka', '我這裡剛好有一封信，專門來考你的規則。');
        await g.say('aka', '聽完以後，想改或不改都可以。');
        for (let n = 0; n < counter.length; n++) await g.say('aka', counter[n], n ? {} : { note: '念信' });
        g.emote('kid', '?');
        const rs = await g.choose({
          key: 'ruleStance', prompt: '你覺得，你的規則要改嗎？',
          opts: [{ v: 'keep', l: '不用改，我的規則還是可以', icon: x.em('👍') }, { v: 'edit', l: '要改，我想改一改', icon: x.em('✏️') }, { v: 'many', l: '我覺得好問題不只看一件事', icon: x.em('🧩') }]
        });
        let ruleText = rule.l;
        if (rs.v === 'edit' && g.young) {
          // 7–9 歲：用點的加一句，不用打字（想自己說也可以）
          const t = await g.choose({ prompt: '你想幫規則，加上哪一句？', opts: q.edits, other: { l: '我自己說……', ph: '還要……' } });
          ruleText += `，${t.l}`;
        } else if (rs.v === 'edit') {
          const t = await g.write({ prompt: '把規則改一改：好問題是……', ph: '好問題是……', sayOut: true });
          ruleText += t ? ` → 改成：${t}` : '（我用說的改了規則）';
        }
        if (rs.v === 'many') ruleText += '（好問題可能不只看一件事）';
        if (g.young) {
          await g.say('aka', '這種專門來考規則的信，叫做「反例」。');
        } else {
          await g.say('aka', '這種專門來考規則的信，叫做「反例」。換你想一個反例。');
          const ce = await g.write({ prompt: '想一個例子，讓你的規則卡住：', ph: '例如：有一個問題……', sayOut: true });
          if (ce) ruleText += `。我想到的反例：${ce}`;
        }
        await g.say('aka', '規則被考過，才會越來越清楚。');
        g.note(`我覺得好問題是：${ruleText}`);
        await g.sticker('stamp');
      }
    },
    {
      id: 'steel', bonus: true, old: true, name: '答不出來就沒用？', mins: 3, pos: [96, 232], needs: ['goodq'], stickers: ['steel'],
      desc: '快快說「答不出來的問題，就是沒用的問題」。先找出它的道理，再回應。',
      async run(g, x) {
        const s = x.steelman;
        g.scene('post', 1);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 300, from: 'right' });
        g.enter('man', { x: 486, from: 'right', flip: true });
        g.emote('kuai', '!');
        await g.say('kuai', `我想通了！${s.claim}`);
        await g.say('man', '……先別急著說他錯……先找找看……他的話裡的道理……');
        for (;;) {
          const t = await g.choose({ prompt: '你覺得，快快這句話裡，哪裡有一點點道理？', opts: s.truths.map((o, n) => ({ v: String(n), l: o.t })) });
          if (s.truths[Number(t.v)].ok) break;
          g.emote('man', 'dots');
          await g.say('man', s.nudge);
        }
        await g.say('man', '找到了……現在……再回應他。');
        const rp = await g.choose({ prompt: '用「快快說得對的地方是……，可是……」回應他：', opts: s.replies, other: { l: '我自己寫……', ph: '快快說得對的地方是……，可是……' } });
        g.emote('kuai', '?');
        await g.say('kuai', '……你沒有直接說我錯耶。好啦，我再想想。');
        g.note(`我回應快快：${rp.l}`);
        await g.sticker('steel');
      }
    },
    {
      id: 'baker', main: true, no: 3, name: '如果你是舅舅', mins: 4, pos: [262, 214], needs: ['goodq'], stickers: ['shoes', 'listen'],
      desc: '換到舅舅的位子想想看。還有，快快為什麼想貼公告？',
      async run(g, x) {
        const T = (y, o) => g.young ? y : o;
        g.scene('bakery', 1);
        await g.narr('想像一下：你是大餅舅舅。');
        g.scribble('smoke', '焦味……', 420, 40, 6);
        await g.narr('烤箱裡的麵包，快焦了。');
        await g.narr('小問問到了第三十七個為什麼。');
        const i = await g.choose({
          multi: true, prompt: T('你心裡會想什麼？可以選很多個。', '如果你是舅舅，你覺得你心裡會想什麼？說「不要再問了」的時候，心裡只有一種感覺嗎？（可以選很多個）'),
          opts: x.ifyou.opts.map((l, n) => ({ v: l, l, icon: x.em(x.ifyou.ic[n]) })), other: { l: '我自己說……' }
        });
        g.unprop('smoke');
        g.enter('baker', { x: 300, from: 'right' });
        g.emote('baker', 'heart');
        await g.say('baker', '三個都有一點啦。', { note: '紅著臉，不好意思地笑' });
        g.pose('baker', { tray: true });
        await g.narr('他端出一盤有點焦的麵包。');
        await g.say('baker', '這盤就叫「第三十七個為什麼」。');
        if (!g.young) await g.say('baker', '其實，我小時候也問過我的舅舅三十七個為什麼。');
        g.note(`如果我是大餅舅舅，我心裡會想：${i.l}。`);
        await g.sticker('shoes');

        const b = x.fourbeat;
        g.clearCast();
        g.scene('post', 1);
        g.enter('kid', { x: 96, from: 'left' });
        g.enter('kuai', { x: 300, from: 'right' });
        await g.say('kuai', b.kuai1, { note: '嘟嘴' });
        await g.narr('小橡沒有說話。');
        await g.choose({ prompt: b.guessAsk, opts: b.guesses, other: { l: '我自己猜……' } });
        g.emote('kuai', '?');
        await g.say('kuai', '……你怎麼知道？', { note: '愣住，小聲' });
        await g.say('kuai', b.kuai2);
        const k = await g.choose({ prompt: b.kindAsk, opts: b.kinds, other: { l: '我自己說……' } });
        g.hop('kuai'); g.emote('kuai', 'heart');
        await g.say('kuai', b.kuai3, { note: '耳朵紅紅的' });
        g.enter('man', { x: 488, from: 'right', flip: true });
        await g.say('man', b.man1);
        g.pose('man', { sleepy: true });
        g.emote('man', 'dots');
        await g.wait(1300);
        g.pose('man', {});
        g.emote('man', '!');
        await g.say('man', '……噢。', { note: '驚醒' });
        await g.say('man', b.man2);
        if (!g.young) await g.say('man', b.manOld);
        await g.say('man', '……一個人說的話……你可以只同意一部分……');
        const agrees = g.young ? b.agrees.slice(0, 2) : b.agrees;
        const ag = await g.choose({
          multi: true, prompt: b.agreeAsk,
          opts: agrees.map(a => ({ v: a.who + '：' + a.t, l: `同意${a.who}：「${a.t}」` })).concat([{ v: 'none', l: '我都不同意', only: true }]),
          other: { l: '我同意的是別的……' }
        });
        if (ag.v.includes('none')) await g.say('man', b.disagreeNice);
        else await g.say('man', '……謝謝你……認真聽完。');
        g.note(`快快說了松果的事，我回他：「${k.l}」。我同意：${ag.l}。`);
        await g.sticker('listen');
      }
    },
    {
      id: 'light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [200, 112], needs: ['baker'], stickers: ['unknown', 'question', 'curious-stamp'], final: true,
      desc: '公告貼了沒有？一張很舊的卡片，還有你自己的問題。',
      async run(g, x) {
        const which = g.mem.choice || 'nopost';
        if (which === 'post') {
          g.scene('post', 2);
          g.enter('kid', { x: 110, from: 'left' });
          g.prop('notice', g.A.paper(['請不要再問', '為什麼'], { kind: 'notice', title: '公告' }), { x: 388, y: 100, w: 92 });
          await g.narr('公告貼上了，島上安靜了三天。');
          await g.narr('第四天，大餅舅舅自己跑來郵局：');
          g.enter('baker', { x: 330, from: 'right' });
          await g.say('baker', '為什麼大家都不來問我問題了？', { note: '有點寂寞' });
          g.emote('kid', '?');
          const qn = '一座沒有人問問題的島，會變成什麼樣子？';
          // 題目會念一樣的話，不先讓小問說一次
          const w = await g.choose({ prompt: `你覺得，${qn}`, opts: ['會變得很無聊，因為沒有人在想新的事', '大家會少知道很多事，因為不問，就不會去找答案', '我還在想'] });
          g.note(`結局：公告貼上了。一座沒有人問問題的島，我覺得：${w.l}。`);
        } else if (which === 'table') {
          g.scene('post', 1);
          g.enter('kid', { x: 110, from: 'left' });
          g.prop('tt', g.A.paper(['麵包出爐後', '晚餐後', '睡覺前'], { kind: 'notice', title: '問問題時刻表', size: 18 }), { x: 384, y: 72, w: 104 });
          await g.narr('阿卡做了一張時刻表：麵包出爐後、晚餐後、睡覺前。');
          g.enter('kuai', { x: 300, from: 'right' });
          g.scribble('k1', '為什麼為什麼為什麼——', 170, 60, -5);
          await g.narr('快快把他所有的問題，都排在同一分鐘。');
          g.unprop('k1');
          g.emote('kid', '?');
          const qn = '問問題的時間，該由誰決定？';
          // 題目會念一樣的話，不先讓小問說一次
          const w = await g.choose({ prompt: `你覺得，${qn}`, opts: ['被問的人，因為他知道自己忙不忙', '大家一起決定，因為問的人和被問的人都重要', '我還在想'] });
          g.note(`結局：郵局有了問問題時刻表。問問題的時間該由誰決定，我覺得：${w.l}。`);
        } else {
          g.scene('dead', 1);
          g.enter('kid', { x: 170, from: 'left' });
          g.prop('sign', g.A.paper(['最好的問題', '收藏室'], { kind: 'notice', size: 22 }), { x: 230, y: 20, w: 120 });
          await g.narr('阿卡把退件室，改名叫「最好的問題收藏室」。');
          await g.narr('大家都可以來參觀。');
          g.enter('aka', { x: 560, from: 'right' });
          g.emote('aka', 'sweat');
          await g.narr('結果參觀的人太多，阿卡被卡在門口。');
          g.emote('kid', '?');
          const qn = '問題這麼多，要先想哪一個？';
          // 題目會念一樣的話，不先讓小問說一次
          const w = await g.choose({ prompt: `你覺得，${qn}`, opts: ['先想我最想知道的，因為想知道，才會一直想', '先想大家都想知道的，因為一起想比較好玩', '我還在想'] });
          g.note(`結局：退件室變成「最好的問題收藏室」。問題這麼多，我會：${w.l}。`);
        }
        g.unprop('notice'); g.unprop('tt'); g.unprop('sign');
        g.pose('kid', { mark: '!' });
        await g.narr('小問帽子上的問號，先捲成驚嘆號……');
        g.pose('kid', {});
        await g.narr('過了一下，又捲回問號。');

        g.clearCast();
        g.scene('dead', 1);
        g.enter('aka', { x: 470, from: 'right' });
        await g.say('aka', '退件室最裡面，有一張很舊很舊的卡片。給你看。');
        await g.game('philo', x.philo);
        if (g.young) await g.say('aka', x.philo.say);
        const p = await g.choose({ prompt: g.young ? x.philo.ask : `${x.philo.name}覺得：「${x.philo.claim}」你同意嗎？`, opts: x.philo.opts.map((l, n) => ({ v: l, l, icon: x.em(['🙆', '🙅', '🤔'][n]) })) });
        const u = await g.choose({ prompt: '你有沒有一個問題，不知道答案，可是很想一直想下去？', opts: ['有！', '還在找', '我想到好幾個'] });
        await g.say('aka', '說「我不知道」，然後繼續想。退件室的信，就是這樣來的。');
        await g.sticker('unknown');
        const chg = await g.choose({ prompt: '從晚餐桌到現在，你覺得你的想法有沒有改變？', opts: ['沒有變', '改了一點點', '改了很多'] });
        await g.say('aka', '守住，或改一下，兩個都算完成。');
        g.note(`哲學家卡片「${x.philo.name}」：「${x.philo.claim}」我${p.l}。不知道答案、可是想一直想的問題：${u.l}。我的想法${chg.l}。`);

        g.enter('kid', { x: 150, from: 'left' });
        await g.say('aka', '換你寄一封。', { note: '遞出一個空白信封' });
        await g.narr('想一個你真的想問的問題。');
        for (const d of x.myq.demo) await g.say('aka', d);
        const q = await g.game('blocks', x.myq);
        if (!g.young) {
          const box = await g.choose({ prompt: '你覺得，你的問題比較像哪一種？', opts: ['查得到答案的', '要講理由、可以一直想的', '兩種都有一點'] });
          g.note(`我的問題「${q}」，我投進：${box.l}。`);
        }
        g.question(q);
        await g.say('aka', '收到！有問題，投郵筒；有答案……這封，我們一起想。');
        await g.say('aka', '下次打開群島地圖，記得收信。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
