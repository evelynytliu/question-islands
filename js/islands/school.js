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
// 選項旁邊的小圖（emoji）：只是裝飾，念的還是文字
const em = e => e ? `<span class="ic school-emo" aria-hidden="true">${e}</span>` : '';
// 把資料裡的選項變成 choose 的格式：濾掉 10–13 歲專用，帶上圖示
const op = (g, a) => ag(g, a).map(o => typeof o === 'string' ? { v: o, l: o } : { v: o.v || o.id, l: o.l || o.label, icon: em(o.e) || undefined });
// 一句或好幾句，一句一句說
const sayAll = async (g, who, t) => { for (const s of [].concat(t)) await g.say(who, s); };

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
    narr: '歡迎來到學校島。島上有一間學校，屋頂有個大鈴鐺。',
    kuai: '我知道！考卷飛走了，就不用學了！小橡，放假囉！'
  },

  // 第一關：不考試了，明天還要來學校嗎？
  think: {
    prompt: '不考試了。你覺得，明天還要來學校學東西嗎？',
    choices: [
      { id: 'learn', label: '要來學', sub: '不考試也想學', icon: 'school-learn', reasons: [
        { id: 'fun', label: '要來學，因為學新東西好好玩', e: '🎉' },
        { id: 'can', label: '要來學，因為學會了，就能自己做', e: '💪' },
        { id: 'friends', label: '要來學，因為可以跟朋友一起', e: '👫' },
        { id: 'know', label: '要來學，因為我想知道的事情還有好多', old: true }
      ] },
      { id: 'play', label: '不來了，去玩', sub: '不考試就不用學', icon: 'school-play', reasons: [
        { id: 'noexam', label: '不來了，因為學了也沒人知道', e: '🤷' },
        { id: 'tired', label: '不來了，因為上課好累，想休息', e: '😴' },
        { id: 'playlearn', label: '不來了，因為去玩，也可以學到東西', old: true }
      ] },
      { id: 'like', label: '只學我喜歡的', sub: '喜歡的才來學', icon: 'school-like', reasons: [
        { id: 'likefun', label: '只學喜歡的，因為這樣學才開心', e: '😊' },
        { id: 'choose', label: '只學喜歡的，因為我想自己決定', e: '🙋' }
      ] }
    ]
  },
  // 咕咕老師追問理由（10–13 歲多問一句 more）
  // fit 跟 ans 一個對一個：keep＝回答撐住原本的想法和理由；shake＝回答跟原本的想法或理由衝突；open＝看不出來
  // 咕咕老師的追問：ask 先讓孩子回答（ans 三個短選項），10–13 歲再加一句 more（放在心裡想，不用回答）
  // ask 是說明（可以好幾句），q 是最後那一句問題（也是選項上面的題目）
  followups: {
    fun: { ask: ['如果要學的東西，一點都不好玩呢？', '像寫字，同一個字，要一直寫。'], q: '要學的東西不好玩，你還會想學嗎？', more: '不好玩的東西，還值得學嗎？',
      ans: [{ l: '還是會學，我想會寫字', e: '✏️' }, { l: '不好玩，就不想學了', e: '😣' }, { l: '我會把它變好玩', e: '🎈' }],
      fit: ['open', 'shake', 'keep'] },
    can: { ask: ['如果有人幫你做好呢？', '像綁鞋帶，媽媽每天都幫你綁。'], q: '有人幫你綁鞋帶，你還要自己學嗎？', more: '別人可以幫你做，你還需要自己學會嗎？',
      ans: [{ l: '要，我想自己會', e: '👟' }, { l: '不用，有人幫我就好', e: '🤲' }, { l: '媽媽不在，我就要自己綁', e: '🏠' }],
      fit: ['keep', 'shake', 'keep'] },
    friends: { ask: '如果明天，你的朋友都不來了呢？', q: '朋友都不來了，你還會來學嗎？', more: '一個人的時候，你還會想學嗎？',
      ans: [{ l: '我還是會來', e: '🎒' }, { l: '那我也不來了', e: '🏠' }, { l: '我去找新朋友', e: '👋' }],
      fit: ['open', 'shake', 'keep'] },
    know: { ask: '想知道的事，問我就好了呀。', q: '問咕咕老師就好，為什麼要自己學？', more: '「知道答案」和「自己學會」，一樣嗎？',
      ans: ['老師不在的時候，我就不知道了', '問老師比較快，不用自己學', '自己學會的，比較記得住'],
      fit: ['keep', 'shake', 'keep'] },
    noexam: { ask: ['快快上個月，學會了爬樹。', '可是，沒有人考他。'], q: '沒有人考快快，他算學會爬樹了嗎？', more: '一定要有人知道，學會才算數嗎？', kuai: '我學會了！我可以爬到第三根樹枝！',
      ans: [{ l: '算，他真的爬上去了', e: '🌳' }, { l: '不算，沒有人考他', e: '📝' }, { l: '他自己知道會了，就算', e: '💡' }],
      fit: ['shake', 'keep', 'shake'] },
    tired: { ask: ['休息很重要。', '可是，如果一整個月，每天都沒事做呢？'], q: '一整個月都沒事做，你覺得會怎樣？', more: '累，是因為「學」，還是因為別的事情？',
      ans: [{ l: '好棒，可以一直玩', e: '🎮' }, { l: '會覺得好無聊', e: '🥱' }, { l: '玩久了，會想學新東西', e: '✨' }],
      fit: ['keep', 'shake', 'shake'] },
    playlearn: { ask: '玩的時候，也會學到東西。說一個給我聽。', q: '你玩的時候，學到了什麼？', more: '那學校還需要存在嗎？',
      ans: ['玩積木，學會怎麼疊高', '玩捉迷藏，學會怎麼躲', '玩球，學會怎麼丟得準'],
      fit: ['keep', 'keep', 'keep'] },
    likefun: { ask: ['嘟嘟喜歡畫地圖。', '可是畫地圖，要先會量長短。', '量長短，他不喜歡。'], q: '嘟嘟不喜歡量長短。他要學嗎？', more: '喜歡的東西，會不會需要先學不喜歡的東西？',
      ans: [{ l: '要學，不然畫不準', e: '📏' }, { l: '不用，請別人幫他量', e: '🙋' }, { l: '先畫畫看，要用再學', e: '🗺️' }],
      fit: ['shake', 'keep', 'open'] },
    choose: { ask: '如果有一樣東西，你從來沒學過。', q: '沒學過的東西，你怎麼知道喜不喜歡？', more: '小時候不喜歡的東西，長大會不會變喜歡？',
      ans: [{ l: '先試試看才知道', e: '🧪' }, { l: '看一眼就知道', e: '👀' }, { l: '看別人做就知道', e: '👫' }],
      fit: ['open', 'keep', 'keep'] },
    other: { ask: '我來想一個例外……如果明天，學校的鈴鐺不響了，也沒有人叫你起床呢？', q: '鈴鐺不響、沒人叫你，你會怎麼做？', more: '你的想法，還一樣嗎？',
      ans: ['我還是會自己起床去學', '那我就繼續睡覺', '要看那天想學什麼'],
      fit: { learn: ['keep', 'shake', 'open'], play: ['shake', 'keep', 'open'], like: ['open', 'open', 'keep'] } }
  },
  // 回答「你還是覺得……嗎？」之後，再說為什麼守住、為什麼改
  stayWhy: [{ l: '因為老師說的，跟我想的不一樣', e: '🔀' }, { l: '因為我的理由，還是說得通', e: '👍' }, { l: '說不出來，可是我還是這樣想', e: '💭' }],
  changeWhy: [{ l: '因為老師的問題，讓我想到別的事', e: '💡' }, { l: '因為我本來就不太確定', e: '🤔' }, { l: '因為我想到別人的心情', e: '💛' }],

  // 小遊戲：站一站（立場光譜）
  line: {
    host: OW,
    intro: '我念一句話，你決定站哪裡。中間也可以站。',
    demo: { t: '下雨天，要帶傘。', at: 0, say: '我先站一次。我同意，因為羽毛淋濕會好重。' },
    go: '換我試試 →',
    turn: '換你。這句話，你同意嗎？沒有對或錯，站到線上。',
    nextL: '下一句。你同意嗎？',
    lastL: '最後一句。你同意嗎？',
    items: [
      { t: '不考試，就不用學了。', kuai: [0, '沒有考試，學了要給誰看？'], man: [-1, '……我學會游泳……沒有考試……可是……我好開心。'] },
      { t: '玩的時候，也在學東西。', kuai: [0, '我玩捉迷藏，學會了躲在最安靜的地方！'], man: [0, '……玩積木……就學會……怎麼不讓它倒。'] },
      { t: '學東西，一定很辛苦。', kuai: [-1, '學爬樹一點都不辛苦！……摔下來比較辛苦。'], man: ['mid', '……有時候辛苦……有時候……一下就會了。'] },
      { t: '大人就不用再學了。', kuai: [0, '大人什麼都會啦！'], man: [-1, '……我阿媽……八十歲了……還在學打毛線。'], old: true },
      { t: '學校以外的地方，也能學東西。', kuai: [0, '我在海邊學會游泳，又不是在教室！'], man: [0, '……我爸爸……在廚房……教我煮湯。'], old: true }
    ],
    allDone: '每一句都站好了。站的地方不一樣，沒有誰站錯。',
    allDoneCard: '每一句都站好了！',
    after: [
      { v: 'ask', l: '問他：你為什麼站那裡？', e: '🙋' },
      { v: 'stay', l: '站在我的位子，我有我的理由', e: '🧍' },
      { v: 'move', l: '先聽他說，再決定要不要移', e: '👂' }
    ]
  },

  // 第二關：學這個做什麼？
  forwhat: {
    cases: ['學騎腳踏車', '學寫字', '學九九乘法', '學一首歌', '學怎麼交朋友', '學做飯'],
    youngCases: [0, 1, 2, 3],
    rules: [
      { id: 'fun', label: '還想學，因為學東西很好玩', e: '🎉', counter: ['九九乘法要背好久，一點都不好玩。', '可是很多人，還是想學會。為什麼呢？'] },
      { id: 'help', label: '還想學，因為學會了能幫忙', e: '🤝', counter: ['學會一首歌，也幫不了誰。', '可是快快唱了一整天，好開心。', '學歌，沒有用嗎？'] },
      { id: 'self', label: '還想學，因為學會的那一刻，會很開心', counter: '可是嘟嘟挖隧道，挖了三個月，還沒有挖到海邊。他還沒有「學會」，為什麼還一直挖？', old: true }
    ],
    otherCounter: '如果有一件事，你學了，卻一直學不會呢？那還要學嗎？',
    moleAsk: [
      { v: 'goal', l: '因為他想挖到海邊，看大海', e: '🌊' },
      { v: 'better', l: '因為他每天都挖得更直一點', e: '📏' },
      { v: 'love', l: '因為他就是喜歡挖', old: true }
    ],
    ruleStance: [
      { v: 'keep', l: '不改，我的理由還是說得通', e: '👍' },
      { v: 'edit', l: '改一改，我想到別的了', e: '✏️' },
      { v: 'many', l: '再加一個理由，想學的原因不只一個', e: '➕' }
    ]
  },

  // 小遊戲：練習場
  practice: {
    host: 'kuai',
    intro: '黑色的針會左右跑。跑到「這裡」，就按「試一次」！',
    demoSay: ['我先試一次給你看。我要打水漂……嘿！', '沒中也沒關係！每練一次，格子會變大。換你！'],
    go: '換我試試 →',
    turn: '換你！針跑到「這裡」，就按「試一次」。',
    nextL: '下一個！一樣等針跑到「這裡」。',
    lastL: '最後一個！',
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
      { v: 'first', l: '第一次做到的時候', e: '🎉' },
      { v: 'try', l: '一直試，越來越接近的時候', e: '🔁' },
      { v: 'show', l: '學會了，做給別人看的時候', e: '👀' }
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
      q: '沒有考試，要怎麼知道自己學會了？',
      opts: [{ v: 'do', l: '自己做做看，做得到就是會了', e: '🙌' }, { v: 'teach', l: '教別人，教得會，自己就會', e: '🧑‍🏫' }, { v: 'feel', l: '心裡會知道，學會的感覺不一樣', e: '💡' }]
    },
    play: {
      q: '快快在玩的時候，學會了打繩結。這算不算在學？',
      opts: [{ v: 'yes', l: '算，他學會新東西了', e: '✅' }, { v: 'no', l: '不算，沒有人教他', e: '❌' }, { v: 'some', l: '有時候算，要看玩什麼', e: '🤔' }]
    },
    like: {
      q: '畫地圖，要先學數步數。做喜歡的事，也要學不喜歡的事嗎？',
      opts: [{ v: 'yes', l: '要，不會數數，就畫不準', e: '🔢' }, { v: 'no', l: '不用，可以請別人數', e: '🙋' }, { v: 'turn', l: '要，學著學著，就變喜歡了', e: '💛' }]
    }
  },
  ifyou: [
    { v: 'ask', l: '請他們做給我看', e: '👀' },
    { v: 'talk', l: '跟他們聊一聊，就知道懂不懂', e: '💬' },
    { v: 'self', l: '讓他們自己說，因為自己最知道自己會不會', old: true }
  ],
  kinds: [
    { v: 'slow', l: '學得慢，也是在學', e: '🐢', say: '……學得慢……也是在學。……我第一次聽到有人這樣說。' },
    { v: 'straight', l: '你挖的隧道，是全島最直的', e: '🏆', say: '……真的嗎？……因為我每一鏟，都挖得很慢、很小心。' },
    { v: 'me', l: '我也有學很慢的東西', say: '……你也是？……那我們，可以一起慢慢學。', old: true }
  ],

  // 第四關：四拍討論
  fourbeat: {
    kuai1: '我知道！不考試，就不用學了嘛！',
    guessAsk: '猜猜看，快快為什麼不想考試？',
    guesses: [{ v: 'nervous', l: '因為考試很緊張', e: '😰' }, { v: 'play', l: '因為他比較想玩', e: '⚽' }],
    kuai2: '……兩個都有啦。我一考試，肚子就咕嚕咕嚕叫。',
    man1: '……我……不考試……也想學。……因為……學會一件事……心裡……會亮一下。',
    agreeAsk: '哪一句，你也這樣覺得？可以點很多個。',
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
    front: '很久很久以前，中國有一位老師，叫孔子。他說：「學而時習之，不亦說乎。」意思是：學了，常常練，練到會了，好開心！',
    older: '還有一位很久以前的希臘哲學家，叫亞里斯多德。他說：人天生就想要知道。你看小嬰兒，沒有人考他，他還是摸一摸、看一看、問「這是什麼？」。',
    back: '孔子說的，你也這樣覺得嗎？',
    opts: [{ v: 'yes', l: '對，學會的時候真的很開心', e: '😄' }, { v: 'no', l: '不一定，有些練了也不開心', e: '😐' }, { v: 'part', l: '有時候，要看學的是什麼', e: '🤔' }]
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
        await g.narr('歡迎來到學校島。島上有一間學校，屋頂有個大鈴鐺。');
        await g.narr('明天，學校要考一年一次的大考試。');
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
        await g.narr('第二天早上，大家跑到海邊。考卷都變成紙船，在海上漂。');
        g.enter(OW, { x: 450, from: 'right' });
        await g.say(OW, '考卷都泡濕了。……那麼，今年，就不考試了。', { note: '眨眨大眼睛，慢慢地說' });
        g.emote('kuai', '!'); g.hop('kuai');
        await g.say('kuai', '耶！不考試，就不用學了！小橡，放假囉！');
        g.emote('kid', '?');
        await g.say('kid', '不考試，就不用學了嗎？我去教室看看。');

        g.clearCast();
        g.scene('school-class', 0);
        await g.narr('教室裡，已經有人來了。');
        g.hideCast(true);
        let found = 0;
        await g.find({
          prompt: '點一點教室裡的三個地方。誰在做什麼？',
          spots: [
            { id: 'map', x: 40, y: 160, w: 84, h: 56, label: '桌上的地圖', on: async () => {
              found++;
              g.hideCast(false); g.enter(MO, { x: 80, pose: { map: true } });
              await g.say(MO, '……我是嘟嘟。我在學畫地圖。', { note: '小小聲' });
              await g.say(MO, '我在挖隧道，要挖到海邊。……沒有地圖，會挖歪。');
              g.leave(MO); g.hideCast(true);
            } },
            { id: 'board', x: 176, y: 48, w: 220, h: 108, label: '黑板上的問題', on: async () => {
              found++;
              g.hideCast(false); g.enter(RB, { x: 408, pose: { book: true } });
              await g.narr('黑板上寫著：「月亮為什麼會變胖變瘦？」');
              await g.say(RB, '那是我寫的！我是阿滿。', { note: '說得很快' });
              await g.say(RB, '現在不考試了。可是，我還是好想知道。');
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
        await g.say('kid', '不考試了，大家還在學東西。為什麼呢？');
        g.note(`我在教室看到 ${found} 個人在學東西：嘟嘟在學畫地圖、阿滿想知道月亮為什麼會變胖變瘦、快快在學吹口哨。`);
        await g.sticker('school-look');

        g.enter(OW, { x: 450, from: 'right' });
        await g.say(OW, '小問，我想問你一個問題。');
        g.emote(OW, 'dots');
        await g.say(OW, '這題沒有標準答案，就是沒有對或錯。');
        await g.say(OW, '你怎麼想，就怎麼選。');
        const c = await g.choose({
          key: 'choice', prompt: x.think.prompt, big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.icon] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);
        // 第一次出現「理由」：先用孩子的話說清楚
        await g.say(OW, '你為什麼這樣想？這個「為什麼」，就叫做「理由」。');
        const r = await g.choose({
          key: 'reason', who: OW, prompt: '你的理由是什麼？選一個最像的。',
          opts: op(g, ch.reasons),
          other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
        });
        g.mem.reason = r.l;
        g.note(`不考試了，明天還要來學校嗎？我選「${ch.label}」：${r.l}。`);
        await g.sticker('reason');

        await g.say(OW, `你說：「${r.l}」。`);
        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        await sayAll(g, OW, f.ask);
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const fa = await g.choose({ who: OW, prompt: f.q, opts: op(g, f.ans), other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`咕咕老師問我：「${[].concat(f.ask).join('')}${f.q}」我說：${fa.l}。`);
        // 這個回答，是撐住了原本的想法（keep），還是動搖了它（shake）？自己打字的回答算 open
        const fi = (f.ans || []).findIndex(a => (typeof a === 'string' ? a : a.l) === fa.l);
        const fits = Array.isArray(f.fit) ? f.fit : (f.fit || {})[ch.id];
        const fit = fi >= 0 && fits ? fits[fi] || 'open' : 'open';
        if (fit !== 'shake') await g.say(OW, `「${fa.l}」。嗯，我懂了。`);
        if (f.kuai) { g.enter('kuai', { x: 230, from: 'left' }); g.emote('kuai', '!'); await g.say('kuai', f.kuai, { note: '舉起手' }); g.leave('kuai'); }
        // keep 先肯定孩子再說這句；shake 要先把矛盾說出來，就不插這句
        const more = f.more && !g.young ? `再多想一步：${f.more}這個不用回答我，放在心裡想就好。` : '';
        if (more && fit === 'open') await g.say(OW, more);
        if (fit === 'keep') {
          // 回答讓原本的想法更站得住：肯定孩子，不再問要不要改
          await g.say(OW, '你想過了。你原本的想法，還是站得住。');
          if (more) await g.say(OW, more);
          g.note(`被咕咕老師追問之後，我守住原本的想法「${ch.label}」：${fa.l}。`);
          await g.sticker('hold');
          await g.say(OW, '謝謝你。明天的事，我們明天就知道了。', { note: '把眼睛瞇成一條線' });
          return;
        }
        let st;
        if (fit === 'shake') {
          // 先把矛盾說出來，再問要不要改
          await g.say(OW, `你剛剛說：「${fa.l}」。`);
          // 預設的理由已經包含想法（「要來學，因為……」）；自己寫的理由只說想法
          await g.say(OW, r.v === '__other' ? `可是，你原本選的是「${ch.label}」。` : `可是，你原本說的是：「${r.l}」。`);
          await g.say(OW, g.young ? '不改也可以，改也可以。' : '守住或改，都可以，只要說得出為什麼。');
          st = await g.choose({
            key: 'stance', who: OW, prompt: '想到這裡，你要改一改嗎？',
            opts: [{ v: 'stay', l: `不改，還是「${ch.label}」`, icon: em('👍') }, { v: 'change', l: '我想改一改', icon: em('🔄') }]
          });
        } else {
          // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
          await g.say(OW, '我們回到剛剛的問題：明天要不要來學校？');
          // 理由的選項已經包含想法（「要來學，因為……」），不用再說一次；自己寫的理由才把想法也說出來
          await g.say(OW, r.v === '__other' ? `你剛剛選了「${ch.label}」，理由是「${r.l}」。` : `你剛剛說：「${r.l}」。`);
          await g.say(OW, g.young ? '不改也可以，改也可以。'
            : '想了剛剛的問題以後，你還是這樣覺得嗎？守住或改，都可以，只要說得出為什麼。');
          st = await g.choose({
            key: 'stance', who: OW, prompt: `你還是覺得「${ch.label}」嗎？`,
            opts: [{ v: 'stay', l: `對，還是「${ch.label}」`, icon: em('👍') }, { v: 'change', l: '我想改一改', icon: em('🔄') }]
          });
        }
        if (st.v === 'stay') {
          const w = await g.choose({ who: OW, prompt: '你為什麼還是這樣想？', opts: op(g, x.stayWhy), other: { l: '我自己說……' } });
          await g.say(OW, '你想過了，還是這樣想。你也說得出為什麼。');
          g.note(`被咕咕老師追問之後，我守住原本的想法「${ch.label}」：${w.l}。`);
          await g.sticker('hold');
        } else {
          // 先選想法，再選理由；選項不超過三個
          const nc = await g.choose({
            prompt: '你想怎麼改？',
            opts: x.think.choices.map(o => ({ v: o.id, l: o.id === ch.id ? `還是「${o.label}」，換一個理由` : `改成「${o.label}」`, icon: g.A.icons[o.icon] }))
          });
          const ch2 = x.think.choices.find(o => o.id === nc.v);
          g.mem.choice = ch2.id;
          const nr = await g.choose({
            prompt: `你覺得「${ch2.label}」。你的理由是什麼？`,
            opts: op(g, ch2.reasons.filter(o => o.id !== r.v)).slice(0, 3),
            other: { l: '我有別的理由……', ph: '因為……' }
          });
          g.mem.reason = nr.l;
          const w = await g.choose({ prompt: '是什麼讓你想改？', opts: op(g, x.changeWhy), other: { l: '我自己說……' } });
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
        await g.say(OW, '我在操場畫了一條長長的線。', { note: '用粉筆畫線' });
        await g.say(OW, '這一邊是「同意」，就是「我也這樣想」。');
        await g.say(OW, '那一邊是「不同意」，就是「我不這樣想」。');
        await g.say(OW, g.young ? '中間，是「一半一半」。' : '中間，是「一半一半」。旁邊還有「有點同意」和「有點不同意」。');
        const L = x.line;
        const stops = g.young ? ['同意', '一半一半', '不同意'] : ['很同意', '有點同意', '一半一半', '有點不同意', '很不同意'];
        const last = stops.length - 1, mid = Math.floor(last / 2);
        const at = p => p === 'mid' ? mid : p < 0 ? last : 0;
        const items = ag(g, L.items).map(it => ({ t: it.t, kuai: [at(it.kuai[0]), it.kuai[1]], man: [at(it.man[0]), it.man[1]] }));
        const log = await g.game('school-line', Object.assign({}, L, { stops, items, demo: Object.assign({}, L.demo, { at: 0 }) }));
        await g.say(OW, '你看，同一句話，大家站的地方不一樣。');
        const a = await g.choose({ who: OW, prompt: '如果你和快快站得不一樣，你會怎麼做？', opts: op(g, L.after) });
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
        await g.say(OW, '不考試了。哪些東西，你還是想學？');
        await g.say(OW, '我先示範一張。');
        await g.show(g.A.paper(['學游泳', '不考試也想學', '→ 蓋「想學」'], { kind: 'notice', title: '示範' }), '學游泳，不考試也想學，蓋「想學」。');
        const cases = g.young ? U.youngCases.map(i => U.cases[i]) : U.cases;
        await g.say(OW, `換你。這裡有${'零一二三四五六七八'[cases.length]}張卡。`);
        await g.say(OW, '每一張，蓋一個章：想學、不想學，還是看情況。');
        await g.say(OW, '這題沒有標準答案。你怎麼想，就蓋哪一個。');
        const marks = await g.game('stamp', {
          cases, host: OW, labels: ['想學', '不想學', '看情況'],
          intro: '不考試了，這個你還想學嗎？蓋一個章！', fin: '交給咕咕老師 →',
          // 蓋完一張，下一張出來時題目還在（最後一張蓋完就直接收尾）
          quips: cases.map((_, i) => i === cases.length - 1 ? '咕，記下了。' : `${['咕，記下了。', '嗯嗯。', '好。', '喔？', '有意思。'][i % 5]}下一張，你還想學嗎？`)
        });
        const want = marks.filter(m => m === '想學').length;
        await g.say(OW, want ? `沒有考試，你還是有 ${want} 樣想學。` : '你一樣都不想學……嗯，那一定有你的理由。');
        const rule = await g.choose({
          key: 'rule', who: OW, prompt: '你覺得，沒有考試，我們為什麼還想學東西？',
          opts: op(g, U.rules),
          other: g.young ? null : { l: '我有別的理由……', ph: '還想學，因為……' }
        });
        g.emote(OW, '?');
        await sayAll(g, OW, rule.v === '__other' ? U.otherCounter : U.rules.find(o => o.id === rule.v).counter);

        g.clearCast();
        g.scene('school-tunnel', 1);
        await g.narr('咕咕老師帶大家走下樓梯，到地底下。');
        g.enter('kid', { x: 60, from: 'left' });
        g.enter(MO, { x: 400, pose: { map: true } });
        await g.say(MO, '……這是我的隧道。我已經挖了三個月了。', { note: '擦擦頭上的土' });
        await g.show(g.A.schoolMap(), '嘟嘟的隧道地圖：從學校，一直挖到海邊。');
        await g.say(MO, '還沒挖到海邊。……可是，我每天都比昨天，挖得直一點點。');
        g.enter(OW, { x: 230, from: 'left' });
        const ma = await g.choose({ key: 'mole', who: OW, prompt: '沒有人考嘟嘟。你覺得，他為什麼還一直挖？', opts: op(g, U.moleAsk), other: g.young ? null : { l: '我自己說……' } });
        g.emote(MO, 'heart');
        await g.say(MO, ma.v === 'better' ? '……對。看到今天比昨天好一點點，我就想再挖一鏟。' : '……嗯。我也是這樣想的。');
        const rs = await g.choose({ key: 'ruleStance', who: OW, prompt: `你剛剛說：「${rule.l}」。聽完嘟嘟的事，要改嗎？`, opts: op(g, U.ruleStance) });
        let ruleText = rule.l;
        if (rs.v === 'edit') {
          if (g.young) {
            // 7–9 歲不用打字：直接點一個新理由，或用說的；想打字也可以
            const rest = op(g, U.rules.filter(o => o.id !== rule.v)).concat([{ v: 'say', l: '我用說的，說給旁邊的人聽', icon: em('🗣️') }]);
            const t = await g.choose({ who: OW, prompt: '你想改成哪一個理由？', opts: rest, other: { l: '我想用寫的……', ph: '還想學，因為……' } });
            ruleText += t.v === 'say' ? '（我用說的改了理由）' : ` → 改成：${t.l}`;
          } else {
            const t = await g.write({ prompt: '把你的理由改一改：還想學，因為……', ph: '還想學，因為……', sayOut: true });
            ruleText += t ? ` → 改成：${t}` : '（我用說的改了理由）';
          }
        }
        if (rs.v === 'many') {
          const rest = op(g, U.rules.filter(o => o.id !== rule.v));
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
        await g.say('kuai', '小問！我開了一個練習場！');
        await g.say('kuai', '沒有人考你。練到你覺得會了，就好。');
        const P = x.practice;
        const log = await g.game('school-practice', Object.assign({}, P, { skills: ag(g, P.skills) }));
        await g.say('kuai', '你剛剛試了好多次！我打水漂，試了一百次才學會。');
        const a = await g.choose({ who: 'kuai', prompt: '練習的時候，哪一刻最開心？', opts: op(g, P.after) });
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
        const a = await g.choose({ who: RB, prompt: '「考試可以讓人知道自己學會了沒」，你同意嗎？', opts: T.agree.map(o => ({ v: o.v, l: o.l })) });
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
          await g.narr('照你說的，大家每天都來學校。教室好熱鬧。');
          await g.narr('一個月後，嘟嘟的鏟子，碰到軟軟、亮亮的東西。');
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
          await g.narr('照你說的，大家都不來學校，去海邊玩。');
          await g.narr('快快想做一艘木筏。');
          g.fx('whoosh'); g.emote('kuai', 'sweat');
          await g.narr('可是木筏一下水，繩子就鬆了。木頭一根一根漂走了。');
          await g.say('kuai', '我的木筏！為什麼一直散掉啦！');
          g.enter(MO, { x: 430, from: 'right' });
          await g.say(MO, '……我會綁繩結。……我教你。');
          await g.narr('他們在沙灘上，綁了一整個下午。木筏終於浮起來了。');
          g.emote('kuai', 'note');
          await g.say('kuai', '我學會打繩結了！……咦？我今天不是在玩嗎？');
          g.enter('kid', { x: 90, from: 'left' });
        } else {
          g.scene('school-class', 1);
          g.enter('kid', { x: 90 });
          await g.narr('照你說的，大家只學喜歡的。你每天都在畫地圖。');
          await g.say('kid', '我要畫學校島的地圖！……咦，學校到海邊，有多遠？', { note: '咬著鉛筆' });
          await g.narr('畫出來的地圖，海邊一下太近，一下太遠。');
          g.enter(RB, { x: 450, from: 'right' });
          await g.say(RB, '我們一起走一次，一步一步數！我最會數數了！');
          await g.narr('你們從學校走到海邊，一共走了一百二十步。');
          await g.narr('這一次，地圖畫準了。');
        }
        if (which !== 'learn') {
          g.clearCast();
          g.enter('kid', { x: 90 });
          g.enter(OW, { x: 450, from: 'right' });
        }
        await g.say(OW, '我想問你一題。這題沒有標準答案，沒有對或錯。');
        if (e.pre) await sayAll(g, OW, e.pre);
        const a = await g.choose({ who: OW, prompt: e.q, opts: op(g, e.opts), other: g.young ? null : { l: '我自己說……' } });
        g.note(`結局（${{ learn: '要來學', play: '不來了，去玩', like: '只學我喜歡的' }[which]}）：${[].concat(e.pre || []).join('')}${e.q} 我覺得：${a.l}。`);

        g.clearCast();
        g.scene('school-class', 2);
        await g.narr('我們來玩假裝：假裝你是咕咕老師。');
        await g.narr('考卷都飛走了。可是，你想知道學生學會了沒有。');
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(OW, { x: 450, from: 'right' });
        const ify = await g.choose({ prompt: '假裝你是咕咕老師。沒有考卷，你要怎麼知道學生學會了？', opts: op(g, x.ifyou), other: g.young ? null : { l: '我自己說……' } });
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
        const k = await g.choose({ prompt: '嘟嘟以前考試，都是最後一名。你想跟他說什麼？', opts: op(g, x.kinds), other: g.young ? null : { l: '我自己說……' } });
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
        await g.choose({ prompt: b.guessAsk, opts: op(g, b.guesses), other: g.young ? null : { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '摸摸肚子' });
        await g.say('man', b.man1);
        const ag2 = await g.choose({
          multi: true, prompt: b.agreeAsk,
          opts: ag(g, b.agrees).map(o => ({ v: o.who + '：' + o.t, l: `${o.who}說：「${o.t}」` })).concat([{ v: 'none', l: '我都不這樣覺得', only: true }]),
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
        const p = await g.choose({ who: OW, prompt: '孔子說：練到會了，心裡會很開心。你也這樣覺得嗎？', opts: op(g, x.philo.opts) });
        const chg = await g.choose({ prompt: '來到學校島以後，你的想法有變嗎？', opts: op(g, [{ l: '沒有變', e: '🙂' }, { l: '變了一點', e: '🌱' }, { l: '變很多', e: '🌳' }]) });
        let where = '';
        if (!g.young && chg.l !== '沒有變') where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say(OW, '沒變很好，變了也很好。');
        g.note(`哲學家卡片「${x.philo.name}」：${p.l}。我的想法${chg.l}${where ? `：${where}` : ''}。`);

        await g.say(OW, '最後，你也想一個問題。');
        await g.say(OW, '我會寫在黑板上，給明天的學生看。');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.fx('light'); g.emote(OW, 'note');
        await g.say(OW, '寫好了。從今天起，鈴鐺一響，就是叫大家來好奇。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
})();
