/* 學校島：考卷飛走的那一年
   大問題「為什麼要學習？」。概念：學習的目的、想學和要考、學習的樂趣、每個人學的速度不一樣。
   哲學家卡片：孔子「學而時習之，不亦說乎」（學了、常常練、真的會了，心裡很高興）；10–13 歲加上亞里斯多德「人天生就想要知道」。
   故事和例子都是原創（貓頭鷹咕咕老師、鼴鼠嘟嘟、兔子阿滿、考卷變成紙船）。
   不說教：不說「學習是為了考好成績」或「學習才有好工作」，讓孩子自己找理由。
   題目寫法：直接問「你覺得」，選項寫成「立場＋因為＋理由」，開放題由角色明說沒有標準答案，新玩法先示範。
   old: true 的選項只給 10–13 歲；7–9 歲每題 2 到 3 個選項。 */
window.ISLANDS = window.ISLANDS || {};
(() => {
const OW = 'school-owl', MO = 'school-mole', RB = 'school-rabbit';
const ag = (g, a) => a.filter(o => !(o && o.old) || !g.young);

window.ISLANDS.school = {
  id: 'school',
  no: 'No.11',
  sea: '第三片海域',
  name: '學校島',
  bigQuestion: '為什麼要學習？',
  // tone / landmark 是 art-school.js 加的：玫瑰色的島、山頂一個鈴鐺
  isle: { shape: 'c', tone: 'school-rose', landmark: 'school-bell', map: 'school' },
  host: OW,
  hostName: '咕咕老師',
  badge: { id: 'school-badge', name: '好奇鈴鐺', note: '一個不是叫你去上課、是叫你好奇的鈴鐺' },

  land: {
    narr: '歡迎來到學校島。島上只有一間學校，屋頂上有一個大鈴鐺。',
    kuai: '我知道！考卷飛走了，就不用學了！小橡，放假囉！'
  },

  // 第一關：不考試了，明天還要來學校嗎？
  think: {
    prompt: '不考試了。你覺得，明天還要來學校學東西嗎？',
    choices: [
      { id: 'learn', label: '要來學', sub: '不考試也想學', icon: 'school-learn', reasons: [
        { id: 'fun', label: '要來學，因為學會新東西很好玩' },
        { id: 'can', label: '要來學，因為學會了，就可以自己做到' },
        { id: 'friends', label: '要來學，因為可以跟朋友一起學' },
        { id: 'know', label: '要來學，因為我想知道的事情還有好多', old: true }
      ] },
      { id: 'play', label: '不來了，去玩', sub: '不考試就不用學', icon: 'school-play', reasons: [
        { id: 'noexam', label: '不來了，因為沒有考試，學了也沒人知道' },
        { id: 'tired', label: '不來了，因為每天上課好累，想休息' },
        { id: 'playlearn', label: '不來了，因為去玩，也可以學到東西', old: true }
      ] },
      { id: 'like', label: '只學我喜歡的', sub: '喜歡的才來學', icon: 'school-like', reasons: [
        { id: 'likefun', label: '只學喜歡的，因為喜歡的東西學起來才開心' },
        { id: 'choose', label: '只學喜歡的，因為我想自己決定要學什麼' }
      ] }
    ]
  },
  // 咕咕老師追問理由（10–13 歲多問一句 more）
  // 咕咕老師的追問：ask 先讓孩子回答（ans 三個短選項），10–13 歲再加一句 more（放在心裡想，不用回答）
  followups: {
    fun: { ask: '如果有一天，要學的東西一點都不好玩呢？像寫字，一直寫同一個字。你還會想學嗎？', more: '不好玩的東西，還值得學嗎？',
      ans: ['還是會學，因為我想會寫字', '不好玩，就不想學了', '我會想辦法讓它變好玩'] },
    can: { ask: '那如果有人幫你做好了呢？像綁鞋帶，媽媽每天都幫你綁。你還要自己學嗎？', more: '別人可以幫你做，你還需要自己學會嗎？',
      ans: ['還是要自己學會', '有人幫忙，就不用學了', '媽媽不在的時候，我就要自己綁'] },
    friends: { ask: '如果明天，你的朋友都不來了呢？你還會來學嗎？', more: '一個人的時候，你還會想學嗎？',
      ans: ['我還是會來學', '那我也不想來了', '我會去找新朋友一起學'] },
    know: { ask: '想知道的事，問我就好了呀。為什麼要自己學？', more: '「知道答案」和「自己學會」，一樣嗎？',
      ans: ['老師不在的時候，我就不知道了', '問老師比較快，不用自己學', '自己學會的，比較記得住'] },
    noexam: { ask: '快快上個月學會爬樹，沒有人考他。你覺得，他算學會了嗎？', more: '一定要有人知道，學會才算數嗎？', kuai: '我學會了！我現在可以爬到第三根樹枝！',
      ans: ['算學會了，他真的爬上去了', '不知道，沒有人考他', '他自己知道會了，就算學會'] },
    tired: { ask: '休息很重要。可是，如果休息了一整個月，每天都沒事做呢？你覺得會怎樣？', more: '累，是因為「學」，還是因為別的事情？',
      ans: ['好棒，可以一直玩', '會覺得好無聊', '玩久了，會想學新東西'] },
    playlearn: { ask: '玩的時候，你學到了什麼？說一個給我聽。', more: '那學校還需要存在嗎？',
      ans: ['玩積木，學會怎麼疊高', '玩捉迷藏，學會怎麼躲', '玩球，學會怎麼丟得準'] },
    likefun: { ask: '嘟嘟喜歡畫地圖。可是畫地圖，要先會量長短。量長短，他不喜歡。你覺得，他要學量長短嗎？', more: '喜歡的東西，會不會需要先學不喜歡的東西？',
      ans: ['要學，不然地圖畫不準', '不用學，請別人幫他量', '先畫畫看，需要的時候再學'] },
    choose: { ask: '如果你從來沒學過，你怎麼知道自己喜不喜歡？', more: '小時候不喜歡的東西，長大會不會變喜歡？',
      ans: ['要先試試看才知道', '看一眼就知道了', '看別人做，就知道了'] },
    other: { ask: '我來想一個例外……如果明天，學校的鈴鐺不響了，也沒有人叫你起床呢？你會怎麼做？', more: '你的想法，還一樣嗎？',
      ans: ['我還是會自己起床去學', '那我就繼續睡覺', '要看那天想學什麼'] }
  },
  // 回答「你還是覺得……嗎？」之後，再說為什麼守住、為什麼改
  stayWhy: ['因為咕咕老師說的情況，跟我想的不一樣', '因為就算這樣，我還是覺得我的理由有道理', '我說不太出來，可是我還是這樣覺得'],
  changeWhy: ['因為咕咕老師的問題，讓我想到別的情況', '因為我本來就沒有很確定', '因為我想到了別人的心情'],

  // 小遊戲：站一站（立場光譜）
  line: {
    host: OW,
    intro: '我念一句話。你覺得同不同意，就站到線上的一個地方。中間也可以站。',
    demo: { t: '下雨天，要帶傘。', at: 0, say: '我先示範一次。「下雨天，要帶傘」，我很同意，所以我站在這一邊。因為淋濕了，羽毛會好重。' },
    go: '換我試試 →',
    turn: '換你。這題沒有標準答案，你覺得站哪裡，就站哪裡。第一句：',
    items: [
      { t: '不考試，就不用學了。', kuai: [0, '沒有考試，學了要給誰看？'], man: [-1, '……我學會游泳……沒有考試……可是……我好開心。'] },
      { t: '玩的時候，也在學東西。', kuai: [0, '我玩捉迷藏，學會了躲在最安靜的地方！'], man: [0, '……玩積木……就學會……怎麼不讓它倒。'] },
      { t: '學東西，一定很辛苦。', kuai: [-1, '學爬樹一點都不辛苦！……摔下來比較辛苦。'], man: ['mid', '……有時候辛苦……有時候……一下就會了。'] },
      { t: '大人就不用再學了。', kuai: [0, '大人什麼都會啦！'], man: [-1, '……我阿嬤……八十歲了……還在學打毛線。'], old: true },
      { t: '學校以外的地方，也能學東西。', kuai: [0, '我在海邊學會游泳，又不是在教室！'], man: [0, '……我爸爸……在廚房……教我煮湯。'], old: true }
    ],
    allDone: '每一句都站好了。站的地方不一樣，沒有誰站錯。',
    allDoneCard: '每一句都站好了！',
    after: [
      { v: 'ask', l: '問他為什麼站那裡，因為他可能想到我沒想到的' },
      { v: 'stay', l: '站在我自己的位子，因為我有我的理由' },
      { v: 'move', l: '聽完再決定要不要移，因為他說的也可能有道理' }
    ]
  },

  // 第二關：學這個做什麼？
  forwhat: {
    cases: ['學騎腳踏車', '學寫字', '學九九乘法', '學一首歌', '學怎麼交朋友', '學做飯'],
    youngCases: [0, 1, 2, 3],
    rules: [
      { id: 'fun', label: '還想學，因為學東西本身就好玩', counter: '九九乘法要背好久好久，一點都不好玩。可是很多人還是想學會。為什麼？' },
      { id: 'help', label: '還想學，因為學會了可以幫自己、幫別人', counter: '一首歌，學會了，也幫不了誰。可是快快唱了一整天。學歌，沒有用嗎？' },
      { id: 'self', label: '還想學，因為學會的那一刻，會很開心', counter: '可是嘟嘟挖隧道，挖了三個月，還沒有挖到海邊。他還沒有「學會」，為什麼還一直挖？', old: true }
    ],
    otherCounter: '如果有一件事，你學了，卻一直學不會呢？那還要學嗎？',
    moleAsk: [
      { v: 'goal', l: '因為他想挖到海邊，看大海' },
      { v: 'better', l: '因為他每天都比昨天挖得直一點點' },
      { v: 'love', l: '因為他就是喜歡挖', old: true }
    ],
    ruleStance: [
      { v: 'keep', l: '守住我的理由，因為它還是說得通' },
      { v: 'edit', l: '改一改，因為我想到例外了' },
      { v: 'many', l: '再加一個理由，因為想學的原因不只一個' }
    ]
  },

  // 小遊戲：練習場
  practice: {
    host: 'kuai',
    intro: '這裡是練習場！黑色的指針會左右跑。等它跑進中間寫著「這裡」的格子，就按「試一次」。',
    demoSay: ['我先試一次給你看。我要打水漂……嘿！', '看，沒中也沒關係！每練一次，中間的格子就變大一點。換你！'],
    go: '換我試試 →',
    turn: '換你。第一個：',
    tryL: '試一次！',
    grow: '沒關係，中間的格子變大了一點。',
    skills: [
      { k: 'stone', name: '打水漂', miss: ['噗通！石頭直接沉下去了。', '咚！石頭跳了一下就沉了。'],
        steps: ['跳了一下！', '跳了兩下！', '跳了三下！學會打水漂了！'] },
      { k: 'whistle', name: '吹口哨', miss: ['呼——只有風的聲音。', '噗——口水噴出來了。'],
        steps: ['咻……有一點點聲音了！', '咻——聲音變長了！', '咻咻咻——！學會吹口哨了！'] },
      { k: 'lace', name: '綁鞋帶', miss: ['鞋帶打成一個大死結。', '蝴蝶結一下就散掉了。'], old: true,
        steps: ['繞了一圈！', '拉出一個耳朵！', '一個蝴蝶結！學會綁鞋帶了！'] }
    ],
    allDone: '全部練會了！你剛剛沒中的那幾次，也都是在練習喔。',
    allDoneCard: '全部練會了！',
    after: [
      { v: 'first', l: '第一次成功的時候，因為終於做到了' },
      { v: 'try', l: '一直試的時候，因為越來越接近了' },
      { v: 'show', l: '學會以後做給別人看的時候，因為別人也會開心' }
    ]
  },

  // 挑戰：阿滿的道理（先找出別人話裡的道理，再說同不同意）
  steel: {
    find: [
      { v: 'know', l: '考試可以讓她知道，自己學會了沒有' },
      { v: 'goal', l: '有考試，她比較知道要往哪裡努力' },
      { v: 'see', l: '考試可以讓老師知道，誰需要幫忙', old: true }
    ],
    agree: [
      { v: 'yes', l: '同意，因為考試可以讓人知道自己會不會' },
      { v: 'no', l: '不同意，因為不考試也知道自己學會了沒' },
      { v: 'half', l: '同意一半，因為考試有用，可是不是唯一的方法' }
    ]
  },

  // 第三關：沒有考試的一個月（看第一關選了什麼）
  endings: {
    learn: {
      q: '沒有考試，你覺得，要怎麼知道自己學會了？',
      opts: [{ v: 'do', l: '自己做做看，因為做得到就是學會了' }, { v: 'teach', l: '教別人，因為教得會別人，自己一定會' }, { v: 'feel', l: '心裡會知道，因為學會的時候感覺不一樣' }]
    },
    play: {
      q: '快快每天都在玩，可是他學會了打繩結。你覺得，玩的時候，算不算在學？',
      opts: [{ v: 'yes', l: '算，因為他真的學會了新東西' }, { v: 'no', l: '不算，因為沒有人在教他' }, { v: 'some', l: '有時候算，因為要看玩什麼' }]
    },
    like: {
      q: '你喜歡畫地圖，可是要先會數步數。你覺得，做喜歡的事，會不會也要學不喜歡的事？',
      opts: [{ v: 'yes', l: '會，因為不會數數，地圖就畫不準' }, { v: 'no', l: '不會，因為可以請別人幫忙數' }, { v: 'turn', l: '會，可是學著學著，因為用得到，就變喜歡了' }]
    }
  },
  ifyou: [
    { v: 'ask', l: '請他們做給我看，因為做得到就是學會了' },
    { v: 'talk', l: '跟他們聊天，因為聊一聊就知道懂不懂' },
    { v: 'self', l: '讓他們自己說，因為自己最知道自己會不會', old: true }
  ],
  kinds: [
    { v: 'slow', l: '學得慢，也是在學', say: '……學得慢……也是在學。……我第一次聽到有人這樣說。' },
    { v: 'straight', l: '你挖的隧道，是全島最直的', say: '……真的嗎？……因為我每一鏟，都挖得很慢、很小心。' },
    { v: 'me', l: '我也有學很慢的東西', say: '……你也是？……那我們，可以一起慢慢學。', old: true }
  ],

  // 第四關：四拍討論
  fourbeat: {
    kuai1: '我知道！不考試，就不用學了嘛！',
    guessAsk: '猜猜看，快快為什麼這麼不想考試？',
    guesses: ['因為考試很緊張', '因為他比較想玩'],
    kuai2: '……兩個都有啦。我一考試，肚子就咕嚕咕嚕叫。',
    man1: '……我……不考試……也想學。……因為……學會一件事……心裡……會亮一下。',
    agreeAsk: '你同意誰的哪一部分？可以兩邊都點。',
    agrees: [
      { who: '快快', t: '考試會讓人很緊張' },
      { who: '慢慢', t: '學會一件事，心裡會亮一下' },
      { who: '快快', t: '不考試，就可以多玩一點', old: true }
    ],
    disagreeKuai: '你不同意我，可是你有聽懂我在說什麼。',
    disagreeMan: '你……不同意我……可是……你有聽懂我。'
  },
  philo: {
    name: '孔子',
    host: OW,
    front: '兩千五百多年前，中國有一位老師叫孔子，他有很多很多學生。他說過一句話：「學而時習之，不亦說乎。」意思是：學了一樣東西，常常拿出來練習，練到真的會了，心裡不是很高興嗎？',
    older: '還有一位很久以前的希臘哲學家，叫亞里斯多德。他說：人天生就想要知道。你看小嬰兒，沒有人考他，他還是摸一摸、看一看、問「這是什麼？」。',
    back: '你同意他們嗎？',
    opts: [{ v: 'yes', l: '同意，因為學會的時候真的很開心' }, { v: 'no', l: '不同意，因為有些東西練了也不開心' }, { v: 'part', l: '同意一部分，因為要看學的是什麼' }]
  },

  // 6. 帶回家的問題
  takeHome: {
    title: '學校島的問題單',
    qs: [
      '如果明天開始都不考試了，你還想學什麼？為什麼？',
      '有沒有一樣東西，是你沒有老師、也沒有考試，自己學會的？',
      '大人分享：長大以後，你學會的最後一樣新東西是什麼？是怎麼學會的？',
      '有人學得比較慢的時候，我們可以怎麼陪他？',
      '「學會了」的那一刻，是什麼感覺？'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '學校島每年最大的考試前一晚，一陣大風把三十張考卷吹到海上，變成了紙船。貓頭鷹咕咕老師宣布：今年不考試了。快快大喊「不考試就不用學了！」，可是孩子在教室裡看見：鼴鼠嘟嘟在學畫地圖，兔子阿滿在黑板寫下想問的問題。孩子要決定：明天還要來學校嗎？三個結局都不懲罰也不獎勵：來學的，看到嘟嘟的隧道真的挖到了海邊，再被問「沒有考試，怎麼知道學會了？」；去玩的，看到快快在玩的時候學會了打繩結；只學喜歡的，發現畫地圖要先學數步數。最後，嘟嘟說出他其實很高興考卷飛走了，因為他總是考最後一名。',
    moreQs: ['孩子說「讀書好無聊」的時候，可以先問：哪一部分無聊？有沒有一次學東西很好玩？', '如果孩子覺得自己學得比別人慢，可以怎麼陪他看見自己的進步？'],
    concepts: [
      ['學習的目的', '為什麼要學習，是教育哲學最老的問題之一。島上刻意不給「為了考好成績」或「為了以後找工作」的答案，讓孩子自己說：好玩、做得到、幫別人、想知道……每一個都是真實的理由。'],
      ['想學和要考', '心理學會區分「為了事情本身而學」（內在動機）和「為了分數、獎勵而學」（外在動機）。考卷飛走的故事，就是拿掉外在的理由，看看還剩下什麼。兩種動機都真實存在，不必只選一個。'],
      ['學而時習之', '《論語》第一句：「學而時習之，不亦說乎？」學了之後，時常練習、真的會了，是一件快樂的事。島上的「練習場」小遊戲，就是讓孩子體會「練到會」的那一刻。'],
      ['人天生想要知道', '亞里斯多德《形上學》的第一句話：「所有人天生都想要知道。」他舉的例子是：我們喜歡用眼睛看，不為了什麼用處。'],
      ['站一站（立場光譜）', '不是只有同意、不同意，中間也可以站。站完再說為什麼，常常會發現：站的地方不一樣，理由也都說得通。'],
      ['先找道理，再回應', '阿滿想念考試，因為考試讓她知道自己學會了沒有。先說出對方話裡的道理，再說同不同意，是這座島挑戰關練習的事。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: OW,
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '學習': ['為什麼有些東西一學就會，有些學好久？', '如果什麼都不用學，世界會變怎樣？', '我怎麼知道自己真的學會了？', '發呆的時候，算不算在學東西？'],
      '考試': ['為什麼要有考試？', '如果全世界都沒有考試，大家還會學嗎？', '我怎麼知道考試考得出我會不會？', '考不好，算不算沒學會？'],
      '練習': ['為什麼練習很多次就會了？', '如果一件事練了好久還是不會，要繼續嗎？', '我怎麼知道自己有進步？', '玩遊戲，算不算一種練習？'],
      '大人': ['為什麼大人也要學新東西？', '如果大人不會的東西，小孩會，誰要教誰？', '我怎麼知道大人在學什麼？', '大人上班，算不算在上學？']
    },
    letters: [
      '我把你的問題送到學校島。咕咕老師想了好幾天，請我回你一個問題：最近有沒有一件事，沒人叫你學，你卻自己想學會？',
      '嘟嘟讀了你的問題，在隧道裡挖了一個小房間來放它。他想問你：你學得最慢的一樣東西是什麼？後來學會了嗎？',
      '阿滿看完你的問題，馬上在本子上寫了三個新問題。她想問你：如果你可以出一題考試，你想考大家什麼？'
    ]
  },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。 */
  levels: [
    {
      id: 'exam', main: true, no: 1, name: '考卷飛走了', mins: 5, pos: [160, 420], stickers: ['school-look', 'reason', 'hold', 'change'],
      desc: '大考的前一天晚上，考卷全被風吹到海上，變成了紙船。不考試了，大家還要來學校嗎？',
      async run(g, x) {
        g.scene('school-yard', 3);
        await g.narr('歡迎來到學校島。島上只有一間學校，屋頂上有一個大鈴鐺。');
        await g.narr('明天，是學校一年一次的大考試。');
        g.enter(OW, { x: 330, from: 'right', pose: { papers: true } });
        await g.say(OW, '三十張考卷，都準備好了。', { note: '抱著一疊紙' });
        g.fx('whoosh');
        g.prop('fly', g.A.schoolFlying(), { x: 150, y: 20, w: 330, cls: 'school-fly' });
        await g.narr('忽然，一陣大風吹過來——呼！');
        g.pose(OW, {}); g.emote(OW, '!');
        await g.say(OW, '我的考卷！', { note: '翅膀張得好大' });
        g.unprop('fly'); g.clearCast();
        g.scene('school-shore', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 220, from: 'left' });
        await g.narr('第二天早上，大家在海邊看到：三十張考卷，都變成了紙船，在海上漂。');
        g.enter(OW, { x: 450, from: 'right' });
        await g.say(OW, '考卷都泡濕了。……那麼，今年，就不考試了。', { note: '眨眨大眼睛，慢慢地說' });
        g.emote('kuai', '!'); g.hop('kuai');
        await g.say('kuai', '耶！不考試，就不用學了！小橡，放假囉！');
        g.emote('kid', '?');
        await g.say('kid', '真的嗎？不考試，就不用學了嗎？我去教室看看。');

        g.clearCast();
        g.scene('school-class', 0);
        await g.narr('教室裡，已經有人來了。');
        g.hideCast(true);
        let found = 0;
        await g.find({
          prompt: '教室裡有三個地方，好像有人在做什麼。點點看！',
          spots: [
            { id: 'map', x: 40, y: 160, w: 84, h: 56, label: '桌上的地圖', on: async () => {
              found++;
              g.hideCast(false); g.enter(MO, { x: 80, pose: { map: true } });
              await g.say(MO, '……我在學畫地圖。', { note: '小小聲' });
              await g.say(MO, '我是嘟嘟。我在挖一條隧道，從學校挖到海邊。……沒有地圖，隧道會挖歪。');
              g.leave(MO); g.hideCast(true);
            } },
            { id: 'board', x: 176, y: 48, w: 220, h: 108, label: '黑板上的問題', on: async () => {
              found++;
              g.hideCast(false); g.enter(RB, { x: 408, pose: { book: true } });
              await g.narr('黑板上寫著：「月亮為什麼會變胖變瘦？」');
              await g.say(RB, '那是我寫的！我是阿滿。我本來想，考完試，就去問老師。', { note: '說得很快' });
              await g.say(RB, '現在不考試了……可是，我還是好想知道。');
              g.leave(RB); g.hideCast(true);
            } },
            { id: 'window', x: 444, y: 46, w: 106, h: 98, label: '窗戶外面', on: async () => {
              found++;
              g.hideCast(false); g.enter('kuai', { x: 458, foot: 144, w: 78 });
              await g.narr('窗戶外面，快快鼓起臉頰，在學吹口哨。');
              await g.say('kuai', '呼——呼——。……怎麼只有風跑出來？', { note: '臉都吹紅了' });
              g.leave('kuai'); g.hideCast(true);
            } }
          ]
        });
        g.hideCast(false);
        g.enter('kid', { x: 90, from: 'left' });
        g.emote('kid', '?');
        await g.say('kid', '不考試了，可是大家好像都在學東西。為什麼呢？');
        g.note(`我在教室看到 ${found} 個人在學東西：嘟嘟在學畫地圖、阿滿想知道月亮為什麼會變胖變瘦、快快在學吹口哨。`);
        await g.sticker('school-look');

        g.enter(OW, { x: 450, from: 'right' });
        await g.say(OW, '小問，我想問你一個問題。');
        g.emote(OW, 'dots');
        await g.say(OW, '這題沒有標準答案。你覺得怎樣，就怎樣說。');
        const c = await g.choose({
          key: 'choice', prompt: x.think.prompt, big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.icon] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);
        const r = await g.choose({
          key: 'reason', prompt: '為什麼？選一個最像你想法的。',
          opts: ag(g, ch.reasons).map(o => ({ v: o.id, l: o.label })),
          other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
        });
        g.mem.reason = r.l;
        g.note(`不考試了，明天還要來學校嗎？我選「${ch.label}」：${r.l}。`);
        await g.sticker('reason');

        await g.say(OW, `你說「${r.l}」。我想再問你一個問題。`);
        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        await g.say(OW, f.ask);
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const fa = await g.choose({ who: OW, prompt: f.ask, opts: f.ans, other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`咕咕老師問我：「${f.ask}」我說：${fa.l}。`);
        await g.say(OW, `「${fa.l}」。嗯，我懂了。`);
        if (f.kuai) { g.enter('kuai', { x: 230, from: 'left' }); g.emote('kuai', '!'); await g.say('kuai', f.kuai, { note: '舉起手' }); g.leave('kuai'); }
        if (f.more && !g.young) await g.say(OW, `再多想一步：${f.more}這個不用回答我，放在心裡想就好。`);
        // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
        await g.say(OW, `我們回到明天要不要來學校。你剛剛選了「${ch.label}」，理由是「${r.l}」。`);
        await g.say(OW, g.young ? '想了剛剛那個問題以後，你還是這樣覺得嗎？還是想改一改？兩個都可以喔。'
          : '想了剛剛的問題以後，你還是這樣覺得嗎？守住或改，都可以，只要說得出為什麼。');
        const st = await g.choose({
          key: 'stance', who: OW, prompt: `你還是覺得「${ch.label}」嗎？`,
          opts: [{ v: 'stay', l: `對，我還是覺得「${ch.label}」` }, { v: 'change', l: '我想改一下我的想法' }]
        });
        if (st.v === 'stay') {
          const w = await g.choose({ prompt: '你為什麼還是這樣想？', opts: x.stayWhy, other: { l: '我自己說……' } });
          await g.say(OW, '你想了一下，還是站在這裡，也說得出為什麼。');
          g.note(`被咕咕老師追問之後，我守住原本的想法「${ch.label}」：${w.l}。`);
          await g.sticker('hold');
        } else {
          // 先選想法，再選理由；選項不超過三個
          const nc = await g.choose({
            prompt: '你想改成什麼想法？',
            opts: x.think.choices.map(o => ({ v: o.id, l: o.id === ch.id ? `還是「${o.label}」，換一個理由` : `改成「${o.label}」`, icon: g.A.icons[o.icon] }))
          });
          const ch2 = x.think.choices.find(o => o.id === nc.v);
          g.mem.choice = ch2.id;
          const nr = await g.choose({
            prompt: `你覺得「${ch2.label}」。為什麼？`,
            opts: ag(g, ch2.reasons).filter(o => o.id !== r.v).slice(0, 3).map(o => ({ v: o.id, l: o.label })),
            other: { l: '我有別的理由……', ph: '因為……' }
          });
          g.mem.reason = nr.l;
          const w = await g.choose({ prompt: '是什麼讓你想改？', opts: x.changeWhy, other: { l: '我自己說……' } });
          await g.say(OW, '你改了，也說得出為什麼改。');
          g.note(`被咕咕老師追問之後，我改成「${ch2.label}」：${nr.l}。會改是${w.l}。`);
          await g.sticker('change');
        }
        await g.say(OW, '謝謝你。明天的事，我們明天就知道了。', { note: '把眼睛瞇成一條線' });
      }
    },
    {
      id: 'line', bonus: true, name: '站一站', mins: 3, pos: [316, 404], needs: ['exam'], stickers: ['school-spectrum'],
      desc: '小遊戲：咕咕老師在操場畫了一條長長的線。聽到一句話，你同意多少，就站到哪裡。',
      async run(g, x) {
        g.scene('school-yard', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter(OW, { x: 450, from: 'right' });
        await g.say(OW, '我在操場畫了一條長長的線。一邊是「同意」，一邊是「不同意」。', { note: '用粉筆畫線' });
        await g.say(OW, g.young ? '中間，是「一半一半」。' : '中間，是「一半一半」。旁邊還有「有點同意」和「有點不同意」。');
        const L = x.line;
        const stops = g.young ? ['同意', '一半一半', '不同意'] : ['很同意', '有點同意', '一半一半', '有點不同意', '很不同意'];
        const last = stops.length - 1, mid = Math.floor(last / 2);
        const at = p => p === 'mid' ? mid : p < 0 ? last : 0;
        const items = ag(g, L.items).map(it => ({ t: it.t, kuai: [at(it.kuai[0]), it.kuai[1]], man: [at(it.man[0]), it.man[1]] }));
        const log = await g.game('school-line', Object.assign({}, L, { stops, items, demo: Object.assign({}, L.demo, { at: 0 }) }));
        await g.say(OW, '你看，同一句話，大家站的地方不一樣。每個人都說得出為什麼。');
        const a = await g.choose({ who: OW, prompt: '如果你和快快站的地方不一樣，你覺得要怎麼辦？', opts: L.after.map(o => ({ v: o.v, l: o.l })) });
        await g.say(OW, '嗯。站在哪裡都可以，記得說出你的「因為」。');
        g.note(`站一站：${log.map(l => `「${l.t}」我站在${l.pick}`).join('、')}。和別人站得不一樣時，我會：${a.l}。`);
        await g.sticker('school-spectrum');
      }
    },
    {
      id: 'whatfor', main: true, no: 2, name: '學這個做什麼？', mins: 4, pos: [252, 322], needs: ['exam'], stickers: ['stamp', 'school-forwhat'],
      desc: '不考試了，哪些東西你還想學？咕咕老師準備了一疊卡片。然後，去地底下看看嘟嘟的隧道。',
      async run(g, x) {
        const U = x.forwhat;
        g.scene('school-class', 1);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter(OW, { x: 450, from: 'right' });
        await g.say(OW, '不考試了。那我們來看看，哪些東西，你還是想學？');
        await g.say(OW, '我先示範一張。');
        await g.show(g.A.paper(['學游泳', '不考試也想學', '→ 蓋「想學」'], { kind: 'notice', title: '示範' }), '學游泳，不考試也想學，蓋「想學」。');
        const cases = g.young ? U.youngCases.map(i => U.cases[i]) : U.cases;
        await g.say(OW, `換你。這裡有${'零一二三四五六七八'[cases.length]}張卡，每一張選一個章：想學、不想學，還是看情況。`);
        await g.say(OW, '這題沒有標準答案。你覺得是哪一個，就蓋哪一個。');
        const marks = await g.game('stamp', {
          cases, host: OW, labels: ['想學', '不想學', '看情況'],
          intro: '想學、不想學，還是看情況？選一個章，蓋下去！', fin: '交給咕咕老師 →',
          quips: ['咕，記下了。', '嗯嗯。', '有意思。', '喔？', '好，下一張。', '最後一張！']
        });
        const want = marks.filter(m => m === '想學').length;
        await g.say(OW, want ? `沒有考試，你還是有 ${want} 樣想學。` : '你一樣都不想學……嗯，那一定有你的理由。');
        const rule = await g.choose({
          key: 'rule', who: OW, prompt: '你覺得，沒有考試，我們為什麼還想學東西？',
          opts: ag(g, U.rules).map(o => ({ v: o.id, l: o.label })),
          other: g.young ? null : { l: '我有別的理由……', ph: '還想學，因為……' }
        });
        g.emote(OW, '?');
        await g.say(OW, rule.v === '__other' ? U.otherCounter : U.rules.find(o => o.id === rule.v).counter);

        g.clearCast();
        g.scene('school-tunnel', 1);
        await g.narr('咕咕老師帶大家走下樓梯，到地底下。');
        g.enter('kid', { x: 60, from: 'left' });
        g.enter(MO, { x: 400, pose: { map: true } });
        await g.say(MO, '……這是我的隧道。我已經挖了三個月了。', { note: '擦擦頭上的土' });
        await g.show(g.A.schoolMap(), '嘟嘟的隧道地圖：從學校，一直挖到海邊。');
        await g.say(MO, '還沒挖到海邊。……可是，我每天都比昨天，挖得直一點點。');
        g.enter(OW, { x: 230, from: 'left' });
        const ma = await g.choose({ key: 'mole', who: OW, prompt: '沒有人考嘟嘟挖隧道。你覺得，他為什麼願意一直學、一直挖？', opts: ag(g, U.moleAsk).map(o => ({ v: o.v, l: o.l })), other: g.young ? null : { l: '我自己說……' } });
        g.emote(MO, 'heart');
        await g.say(MO, ma.v === 'better' ? '……對。看到今天比昨天好一點點，我就想再挖一鏟。' : '……嗯。我也是這樣想的。');
        const rs = await g.choose({ key: 'ruleStance', prompt: `你剛剛說「${rule.l}」。聽完嘟嘟的事，你想怎麼辦？`, opts: U.ruleStance.map(o => ({ v: o.v, l: o.l })) });
        let ruleText = rule.l;
        if (rs.v === 'edit') {
          const t = await g.write({ prompt: '把你的理由改一改：還想學，因為……', ph: '還想學，因為……', sayOut: true });
          ruleText += t ? ` → 改成：${t}` : '（我用說的改了理由）';
        }
        if (rs.v === 'many') {
          const rest = ag(g, U.rules).filter(o => o.id !== rule.v).map(o => ({ v: o.id, l: o.label }));
          const more = await g.choose({ prompt: '你想再加哪一個理由？', opts: rest, other: g.young ? { l: '我自己說一個理由……', ph: '還想學，因為……' } : { l: '我有別的理由……', ph: '還想學，因為……' } });
          ruleText += `，還有：${more.l}`;
        }
        await g.say(OW, '想學的理由，原來不只一種。', { note: '在本子上寫下來' });
        g.note(`學這個做什麼？我蓋了 ${marks.length} 個章（${cases.map((c, i) => `${c}：${marks[i]}`).join('、')}）。沒有考試還想學的理由：${ruleText}。嘟嘟一直挖：${ma.l}。`);
        await g.sticker('stamp');
        await g.sticker('school-forwhat');
      }
    },
    {
      id: 'practice', bonus: true, name: '練習場', mins: 3, pos: [334, 232], needs: ['whatfor'], stickers: ['school-practice'],
      desc: '小遊戲：快快在海邊開了一個練習場。打水漂、吹口哨……沒中也沒關係，每練一次就更接近一點。',
      async run(g, x) {
        g.scene('school-shore', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 300, from: 'right' });
        g.emote('kuai', '!');
        await g.say('kuai', '小問！不考試，我就開了一個練習場！想練什麼，就練什麼！');
        await g.say('kuai', '沒有人考你，練到你自己覺得「會了」就好。');
        const P = x.practice;
        const log = await g.game('school-practice', Object.assign({}, P, { skills: ag(g, P.skills) }));
        await g.say('kuai', '你剛剛試了好多次！我打水漂，試了一百次才學會。');
        const a = await g.choose({ who: 'kuai', prompt: '你覺得，練習的時候，哪一刻最開心？', opts: P.after.map(o => ({ v: o.v, l: o.l })) });
        await g.say('kuai', '我最喜歡的是……石頭跳起來的那一刻！咻咻咻！');
        g.note(`練習場：${log.map(l => `${l.name}試了 ${l.tries} 次`).join('、')}。練習的時候最開心的是：${a.l}。`);
        await g.sticker('school-practice');
      }
    },
    {
      id: 'steel', bonus: true, old: true, name: '阿滿的道理', mins: 3, pos: [70, 300], needs: ['whatfor'], stickers: ['steel'],
      desc: '挑戰：大家都很高興不考試，只有阿滿有點想念考試。她的話裡，有沒有道理？',
      async run(g, x) {
        const T = x.steel;
        g.scene('school-class', 2);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter(OW, { x: 250, from: 'left' });
        g.enter(RB, { x: 470, from: 'right', pose: { book: true } });
        await g.say(RB, '大家都很高興不考試。可是……我有一點想念考試。', { note: '抱著本子' });
        await g.say(RB, '我在學九九乘法。以前考完試，我就知道自己哪裡會、哪裡不會。');
        g.pose(RB, { sad: true });
        await g.say(RB, '現在沒有考試，我不知道自己到底學會了沒有。');
        await g.say(OW, '我們先不要急著說同不同意。先找找看，阿滿的話裡，哪裡有道理。');
        await g.say(OW, '我先找一個：阿滿是真的很想學會。這是她話裡的好意。');
        const f = await g.choose({ prompt: '換你。你覺得，阿滿的話裡，哪裡有道理？', opts: ag(g, T.find).map(o => ({ v: o.v, l: o.l })), other: g.young ? null : { l: '我找到別的道理……', ph: '她說得有道理的地方是……' } });
        g.pose(RB, { book: true }); g.emote(RB, 'heart');
        await g.say(RB, '……你聽懂我在擔心什麼。');
        const a = await g.choose({ who: RB, prompt: '那你覺得，「考試可以讓人知道自己學會了沒」，你同意嗎？', opts: T.agree.map(o => ({ v: o.v, l: o.l })) });
        if (a.v === 'no') await g.say(RB, '你不同意我，可是你先聽懂了我。那……你可以考考我九九乘法嗎？不算分數的那種。');
        else await g.say(RB, '謝謝你，先聽我說完。');
        g.note(`阿滿的道理：我先找到她話裡的道理——${f.l}。再說我的想法：${a.l}。`);
        await g.sticker('steel');
      }
    },
    {
      id: 'month', main: true, no: 3, name: '沒有考試的一個月', mins: 5, pos: [118, 214], needs: ['whatfor'], stickers: ['shoes', 'school-cheer'],
      desc: '照你說的過了一個月，學校島變成什麼樣子？還有，嘟嘟有一件一直沒說的事。',
      async run(g, x) {
        const which = x.endings[g.mem.choice] ? g.mem.choice : 'learn';
        const e = x.endings[which];
        if (which === 'learn') {
          g.scene('school-tunnel', 1);
          g.enter(MO, { x: 300 });
          await g.narr('照你說的，大家每天都來學校。沒有考試，教室裡還是很熱鬧。');
          await g.narr('一個月後的早上，嘟嘟的鏟子，忽然碰到一個軟軟、亮亮的東西。');
          g.clearCast();
          g.scene('school-shore', 0);
          g.enter(MO, { x: 300, from: 'left' });
          g.fx('sparkle'); g.emote(MO, '!');
          await g.say(MO, '……是沙子！是海！我的隧道，挖到海邊了！', { note: '眼睛眨了好多下' });
          g.enter('kid', { x: 90, from: 'left' });
          g.enter(OW, { x: 450, from: 'right' });
          await g.say(OW, '沒有人考你，你自己挖到了。');
        } else if (which === 'play') {
          g.scene('school-shore', 0);
          g.enter('kuai', { x: 240 });
          await g.narr('照你說的，大家都不來學校，去海邊玩。快快想做一艘木筏。');
          g.fx('whoosh'); g.emote('kuai', 'sweat');
          await g.narr('可是木筏一下水，繩子就鬆了。木頭一根一根漂走了。');
          await g.say('kuai', '我的木筏！為什麼一直散掉啦！');
          g.enter(MO, { x: 430, from: 'right' });
          await g.say(MO, '……我挖隧道的時候，會用繩子綁木頭。……我教你綁一個結。');
          await g.narr('他們在沙灘上，綁了一整個下午。木筏終於浮起來了。');
          g.emote('kuai', 'note');
          await g.say('kuai', '我學會打繩結了！……咦？我今天不是在玩嗎？');
          g.enter('kid', { x: 90, from: 'left' });
        } else {
          g.scene('school-class', 1);
          g.enter('kid', { x: 90 });
          await g.narr('照你說的，大家只學自己喜歡的。你每天都在畫畫，畫了好多張地圖。');
          await g.say('kid', '我要畫一張學校島的大地圖！從學校，到海邊……咦，到海邊有多遠？', { note: '咬著鉛筆' });
          await g.narr('畫出來的地圖，海邊一下太近，一下太遠。');
          g.enter(RB, { x: 450, from: 'right' });
          await g.say(RB, '我們一起走一次，一步一步數！我最會數數了！');
          await g.narr('你們從學校走到海邊，一共走了一百二十步。這一次，地圖畫準了。');
        }
        if (which !== 'learn') {
          g.clearCast();
          g.enter('kid', { x: 90 });
          g.enter(OW, { x: 450, from: 'right' });
        }
        await g.say(OW, '我想問你一個問題。這題沒有標準答案，你覺得怎樣，就怎樣說。');
        const a = await g.choose({ who: OW, prompt: e.q, opts: e.opts.map(o => ({ v: o.v, l: o.l })), other: g.young ? null : { l: '我自己說……' } });
        g.note(`結局（${{ learn: '要來學', play: '不來了，去玩', like: '只學我喜歡的' }[which]}）：${e.q} 我覺得：${a.l}。`);

        g.clearCast();
        g.scene('school-class', 2);
        await g.narr('我們來換個位子想。如果你是咕咕老師。');
        await g.narr('你是學校的老師。考卷都飛走了，可是你還是想知道：學生們，到底學會了沒有？');
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(OW, { x: 450, from: 'right' });
        const ify = await g.choose({ prompt: '你是咕咕老師。沒有考卷，你會怎麼知道學生學會了？', opts: ag(g, x.ifyou).map(o => ({ v: o.v, l: o.l })), other: g.young ? null : { l: '我自己說……' } });
        g.note(`如果我是咕咕老師，沒有考卷，我會：${ify.l}。`);
        await g.sticker('shoes');

        g.clearCast();
        g.scene('school-tunnel', 3);
        await g.narr('天黑了。嘟嘟一個人，坐在隧道口。');
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(MO, { x: 420, pose: { sad: true } });
        await g.say(MO, '其實……我有一件事，一直沒說。', { note: '低著頭' });
        await g.say(MO, '考卷飛走的那天晚上，我偷偷覺得好高興。');
        await g.say(MO, '因為每次考試，我都是最後一名。大家都說：「嘟嘟好慢喔。」', { note: '很小聲' });
        const k = await g.choose({ prompt: '嘟嘟說了一件難過的事。你想跟他說什麼？', opts: ag(g, x.kinds).map(o => ({ v: o.v, l: o.l })), other: g.young ? null : { l: '我自己說……' } });
        g.pose(MO, {}); g.emote(MO, 'heart');
        await g.say(MO, (x.kinds.find(o => o.v === k.v) || {}).say || '……謝謝你。說出來，好像輕鬆多了。');
        g.enter('kuai', { x: 250, from: 'left' });
        await g.say('kuai', '嘟嘟！你可以教我挖隧道嗎？我挖一下下，就挖歪了！', { note: '跑過來' });
        g.emote(MO, 'note');
        await g.say(MO, '……好。要慢慢挖喔。');
        g.note(`嘟嘟說，以前考試他總是最後一名。我跟他說：「${k.l}」。`);
        await g.sticker('school-cheer');
      }
    },
    {
      id: 'light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [212, 112], needs: ['month'], stickers: ['listen', 'question', 'school-badge'], final: true,
      desc: '鈴鐺下面，快快和慢慢的最後一場討論、一張哲學家卡片，還有你自己的問題。',
      async run(g, x) {
        const b = x.fourbeat;
        g.scene('school-yard', 2);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 240, from: 'right' });
        await g.narr('傍晚，大家坐在學校的鈴鐺下面休息。');
        g.emote('kuai', '!');
        await g.say('kuai', b.kuai1);
        g.enter('man', { x: 460, from: 'right', flip: true });
        await g.choose({ prompt: b.guessAsk, opts: b.guesses, other: g.young ? null : { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '摸摸肚子' });
        await g.say('man', b.man1);
        const ag2 = await g.choose({
          multi: true, prompt: b.agreeAsk,
          opts: ag(g, b.agrees).map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}：「${o.t}」` })).concat([{ v: 'none', l: '兩個我都不同意', only: true }]),
          other: g.young ? null : { l: '我同意的是別的……' }
        });
        if (ag2.v.includes('none')) {
          g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai);
          await g.say('man', b.disagreeMan);
        } else if (!ag2.v.some(v => /^慢慢/.test(v))) await g.say('man', b.disagreeMan);
        else if (!ag2.v.some(v => /^快快/.test(v))) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
        else await g.say('man', '……謝謝你……兩邊……都認真聽完。');
        g.note(`快快說「不考試就不用學了」（他一考試就緊張），慢慢說「學會一件事，心裡會亮一下」。我同意：${ag2.l}。`);
        await g.sticker('listen');

        g.clearCast();
        g.scene('school-yard', 2);
        g.enter(OW, { x: 450, from: 'right', pose: { bell: true } });
        g.enter('kid', { x: 120, from: 'left' });
        await g.say(OW, '這個鈴鐺，以前是叫大家來上課的。我給你看一張卡片。');
        await g.game('philo', x.philo);
        const p = await g.choose({ who: OW, prompt: '孔子說，學了、常常練、真的會了，心裡會很高興。你同意他嗎？', opts: x.philo.opts.map(o => ({ v: o.v, l: o.l })) });
        const chg = await g.choose({ prompt: '從來到學校島到現在，你的想法有沒有改變？', opts: ['沒有變', '變了一點', '變很多'] });
        let where = '';
        if (!g.young && chg.l !== '沒有變') where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say(OW, '守住，或改一下，兩個都算完成。');
        g.note(`哲學家卡片「${x.philo.name}」：${p.l}。我的想法${chg.l}${where ? `：${where}` : ''}。`);

        await g.say(OW, '最後，留下一個你自己想問的問題。我會把它寫在黑板上，留給明天的學生。');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.fx('light'); g.emote(OW, 'note');
        await g.say(OW, '寫好了。從今天起，這個鈴鐺一響，就是叫大家來好奇。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
})();
