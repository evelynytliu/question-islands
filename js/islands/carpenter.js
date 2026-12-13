/* 木匠島：只做「沒用」東西的木匠
   大問題「沒有用的東西，就不重要嗎？」。概念：有用與無用、有用和重要不一樣、對誰有用。
   哲學家卡片：莊子「無用之用」（大樹因為木頭不好用，沒人砍，才長得那麼大）；10–13 歲加上「只想到一種用法」。
   故事和例子都是原創（河狸刨刨師傅、喜鵲阿算、有用市集、會唱歌的盒子、木頭小鳥）。
   題目寫法：直接問「你覺得」，選項寫成「立場＋因為＋理由」，開放題由角色明說沒有標準答案，新玩法先示範。
   old: true 的選項只給 10–13 歲；7–9 歲每題 2 到 3 個選項。 */
window.ISLANDS = window.ISLANDS || {};
(() => {
const BV = 'carpenter-beaver', MG = 'carpenter-magpie';
const ag = (g, a) => a.filter(o => !(o && o.old) || !g.young);
// 選項旁邊的小圖示（emoji）：唸的時候不會唸到它
const em = e => `<span class="ic carpenter-emo" aria-hidden="true">${e}</span>`;
const op = o => ({ v: o.v, l: o.l, icon: o.e ? em(o.e) : undefined });
// 一句一句說，長的話拆成好幾個泡泡
const says = async (g, who, list, o) => { let first = true; for (const t of [].concat(list || [])) { await g.say(who, t, first ? o : undefined); first = false; } };

window.ISLANDS.carpenter = {
  id: 'carpenter',
  no: 'No.08',
  sea: '第二片海域',
  name: '木匠島',
  bigQuestion: '沒有用的東西，就不重要嗎？',
  // tone / landmark 是 art-carpenter.js 加的：木頭色的島、山頂一棵歪歪的大樹
  isle: { shape: 'c', tone: 'carpenter-wood', landmark: 'carpenter-tree', map: 'carpenter' },
  host: BV,
  hostName: '刨刨師傅',
  badge: { id: 'carpenter-badge', name: '木頭小鳥', note: '一隻不會飛、不會叫，大家卻都捨不得的木頭小鳥' },

  land: {
    narr: '歡迎來到木匠島。每個月的第一天，島上都有「有用市集」。',
    kuai: '我知道！沒有用的東西，就是垃圾！可以吃的松果才重要！……對吧，小橡？'
  },

  // 第一關：刨刨師傅要改做船槳嗎？
  think: {
    prompt: '你覺得，刨刨師傅要怎麼做？',
    choices: [
      { id: 'oar', label: '改做船槳', sub: '冬天大家用得到', icon: 'carpenter-oar', reasons: [
        { id: 'need', label: '改做船槳，因為冬天大家需要船槳' },
        { id: 'useful', label: '改做船槳，因為有用的東西比較重要' },
        { id: 'skill', label: '改做船槳，因為他的手藝可以幫到全島的人', old: true }
      ] },
      { id: 'keep', label: '繼續做沒用的小東西', sub: '做大家喜歡的東西', icon: 'carpenter-keep', reasons: [
        { id: 'like', label: '繼續做，因為大家都很喜歡他做的東西' },
        { id: 'love', label: '繼續做，因為那是他最想做的事' },
        { id: 'maybe', label: '繼續做，因為沒有用的東西，也可能很重要', old: true }
      ] },
      { id: 'both', label: '兩種都做', sub: '船槳和小東西都做', icon: 'carpenter-both', reasons: [
        { id: 'happy', label: '兩種都做，因為這樣大家都開心' },
        { id: 'first', label: '兩種都做，因為可以先做船槳，再做喜歡的' }
      ] }
    ]
  },
  // 刨刨師傅追問理由（pre 是問之前先說的話；10–13 歲多問一句 more）
  // fit 跟 ans 一個對一個，對照「原本的選擇加理由」：
  //   keep＝回答撐住了原本的想法，肯定孩子就結束，不再問要不要改；
  //   shake＝回答跟原本的想法衝突，先用 shake 裡同一格的整句把矛盾說出來，再問要不要改；
  //   open＝看不出來，照原本的流程。孩子自己打字回答，一律當 open。
  // other 接在孩子自己寫的理由後面，選擇可能是三種之一，所以 fit / shake 照選擇分開。
  followups: {
    need: { ask: '冬天過了，船槳也夠了。那我要做什麼？', ans: ['再做好玩的小東西', '繼續做船槳，留著明年用', '先休息一下'], fit: ['keep', 'keep', 'open'], more: '一樣東西有沒有用，會不會跟著季節變？' },
    useful: { pre: ['快快一直帶著一顆橡實，叫「小橡」。', '小橡不能吃，也不能用。'], ask: '那小橡就不重要嗎？', kuai: '小橡很重要！……咦？', ans: ['小橡很重要', '小橡不重要', '對快快來說很重要'], fit: ['shake', 'keep', 'shake'],
      shake: ['你剛剛說「小橡很重要」，可是你原本說的是「有用的東西比較重要」。', null, '你剛剛說「對快快來說很重要」，可是你原本說的是「有用的東西比較重要」。'], more: '「有用」和「重要」，是一樣的意思嗎？' },
    skill: { ask: '可是，如果我做船槳，做到一點都不開心了呢？', ans: ['那就換做喜歡的東西', '還是要做，因為大家需要', '船槳和喜歡的，各做一點'], fit: ['shake', 'keep', 'shake'],
      shake: ['你剛剛說「那就換做喜歡的東西」，可是你原本選的是「改做船槳」。', null, '你剛剛說「船槳和喜歡的，各做一點」，可是你原本選的是「改做船槳」。'], more: '大家需要的，和我想做的，要先顧哪一個？' },
    like: { ask: '如果有一天，大家都不喜歡了呢？', ans: ['那就不用做了', '刨刨師傅自己喜歡，還是可以做', '換做大家喜歡的東西'], fit: ['shake', 'keep', 'open'],
      shake: ['你剛剛說「那就不用做了」，可是你原本選的是「繼續做沒用的小東西」。'], more: '沒有人喜歡的東西，就變得不重要了嗎？' },
    love: { pre: ['如果每個人，都只做自己想做的事……'], ask: '那冬天的船槳，誰來做？', ans: ['喜歡做船槳的人來做', '大家輪流做', '可能就沒有人做了'], fit: ['keep', 'open', 'shake'],
      shake: [null, null, '你剛剛說「可能就沒有人做了」，可是你原本選的是「繼續做沒用的小東西」，那冬天就沒有船槳了。'], more: '想做的事和需要做的事，要怎麼排？' },
    maybe: { ask: '「可能很重要」……你想得到，它哪裡重要嗎？', ans: ['它讓大家開心', '它讓人想起重要的事', '我還說不出來'], fit: ['keep', 'keep', 'open'], more: '一樣東西，一定要有用，才算重要嗎？' },
    happy: { pre: ['兩種都做，我就要做到很晚。'], ask: '很累的時候，要先放下哪一種？', ans: ['先放下沒用的小東西', '先放下船槳', '兩個都放下，先睡覺'], fit: ['open', 'open', 'keep'], more: '真的能讓每個人都開心嗎？' },
    first: { ask: '如果做完船槳，就沒有時間了呢？', ans: ['那就不做喜歡的了', '每天留一點點時間給喜歡的', '請別人幫忙做船槳'], fit: ['shake', 'keep', 'keep'],
      shake: ['你剛剛說「那就不做喜歡的了」，可是你原本選的是「兩種都做」。'], more: '喜歡的事，一定要等「有空」才能做嗎？' },
    other: { ask: '我來想一個例外……如果明天就有大風暴，大家今天就需要船槳呢？', ans: ['那今天先做船槳', '還是做我想做的', '大家一起趕快做'],
      fit: { oar: ['keep', 'shake', 'keep'], keep: ['shake', 'keep', 'open'], both: ['keep', 'open', 'keep'] },
      shake: { oar: [null, '你剛剛說「還是做我想做的」，可是你原本選的是「改做船槳」。'], keep: ['你剛剛說「那今天先做船槳」，可是你原本選的是「繼續做沒用的小東西」。'] },
      more: '很急的事，和很重要的事，是一樣的嗎？' }
  },
  // 追問的回答撐住了原本的想法（keep）時說的話；回答跟原本的想法衝突（shake）時，說完矛盾再問
  holdUp: '你想得很清楚。這樣看來，你原本的想法還站得住。',
  shakeOk: { young: '你可以不改，也可以改。兩個都可以喔。', old: '守住或改，都可以，只要說得出為什麼。' },
  shakeAsk: '想到這裡，你要改一改嗎？',
  // 第一關：問刨刨師傅要怎麼做時，用比較口語的說法
  doLabel: { oar: '改做船槳', keep: '繼續做沒用的小東西', both: '兩種都做' },
  stayWhy: ['因為我還是覺得，我想得對', '因為刨刨師傅說的事，不太會發生', '我說不出來，可是我還是這樣想'],
  // 改想法之後「是什麼讓你想改」只問 10–13 歲（7–9 歲少答一題）
  changeWhy: ['因為刨刨師傅的問題，讓我想到別的情況', '因為我本來就沒有很確定', '因為我想到了別人的心情'],


  // 第二關：算不算有用？
  useful: {
    cases: ['一把椅子', '一首歌', '路邊的一顆石頭', '刨刨師傅的木頭小鳥', '一場大雨', '發呆五分鐘'],
    youngCases: [0, 1, 2, 3],
    // counter 是阿算的反問，一句一個泡泡
    rules: [
      { id: 'work', label: '能拿來做事，就算有用', counter: ['一首歌，不能拿來做事。', '可是快快難過的時候，聽一首歌，就好多了。', '那歌沒有用嗎？'] },
      { id: 'happy', label: '能讓人開心，就算有用', counter: ['生病吃的藥，苦苦的。', '吃藥，一點都不開心。', '那藥沒有用嗎？'] },
      { id: 'money', label: '能換到錢，就算有用', counter: '快快的小橡，一塊錢都換不到，可是快快每天都帶著它。小橡沒有用嗎？', old: true }
    ],
    otherCounter: '如果一樣東西，對你有用，對我沒用呢？那它算有用，還是沒用？',
    stoneAsk: [
      { v: 'yes', l: '有用，因為螞蟻需要它', e: '🐜' },
      { v: 'no', l: '沒用，因為它對我們沒有用', e: '🚫' },
      { v: 'who', l: '要看對誰，因為螞蟻和我們需要的不一樣', e: '🤔' },
      { v: 'when', l: '要看什麼時候，因為下雨天它才是屋頂', old: true }
    ],
    ruleStance: [
      { v: 'keep', l: '不改，因為這句話還是對的', e: '👍' },
      { v: 'edit', l: '改一改，因為我想到不一樣的例子', e: '✏️' },
      { v: 'who', l: '加一句：「要看對誰」', e: '➕' }
    ],
    // 7–9 歲改句子：用點的，不用打字
    newRules: ['有人需要它，就算有用', '能做事或讓人開心，就算有用', '不管對誰有用，都算有用']
  },

  // 小遊戲：換個用法
  reuse: {
    host: BV,
    intro: '東西壞了先別丟。想想看，還能拿來做什麼！',
    demoTip: '刨刨師傅先做一次給你看。',
    demo: { k: 'bucket', name: '破了洞的水桶', use: '花盆', say: ['我先做一次。這個水桶破了洞，裝不了水。', '可是拿來種花，剛剛好！多的水，會從洞流出去。'] },
    go: '換我試試 →',
    turn: '換你了。沒有標準答案。第一個：',
    ask: '你想把它變成什麼？',
    items: [
      { k: 'oar', name: '斷掉的船槳', uses: ['鞦韆的座位', '門口的招牌'], more: ['書架的一層'],
        say: { '鞦韆的座位': '綁兩條繩子，掛在大樹上，就可以盪鞦韆了！', '門口的招牌': '寫上名字，掛在門口。好主意。', '書架的一層': '釘在牆上，可以放三本書。' } },
      { k: 'leaf', name: '太大的葉子', uses: ['一把雨傘', '一條小船'], more: ['一條小棉被'],
        say: { '一把雨傘': '下雨的時候，螞蟻全家都可以躲在下面。', '一條小船': '放在水上，載一顆橡實去旅行。', '一條小棉被': '冬天蓋在種子上，種子就不冷了。' } },
      { k: 'sock', name: '只剩一隻的襪子', uses: ['一隻手偶', '裝彈珠的袋子'], more: ['一個小沙包'],
        say: { '一隻手偶': '縫兩顆鈕扣當眼睛，它就會說話了。', '裝彈珠的袋子': '彈珠再也不會滾得到處都是。', '一個小沙包': '裝一點米，綁起來，就可以丟著玩。' } },
      { k: 'bowl', name: '裂開的碗', uses: ['小鳥的澡盆', '種小草的盆子'], more: ['敲出聲音的樂器'], old: true,
        say: { '小鳥的澡盆': '放在院子裡，小鳥會來洗澡。', '種小草的盆子': '裂縫剛好讓水流出去。', '敲出聲音的樂器': '叩、叩、叩，裂開的地方，聲音不一樣。' } }
    ],
    own: '我想到別的用法……',
    ownPh: '我想把它變成……',
    ownSay: '這個用法，我做了四十年木工，從來沒想過！',
    quips: ['好主意。', '真的耶。', '我怎麼沒想到？'],
    allDone: '阿算的「沒用堆」，變成寶物堆了！',
    afterAsk: '你覺得，東西為什麼會「沒用」？',
    after: [
      { v: 'thing', l: '因為它壞掉了，壞掉就是壞掉了', e: '💔' },
      { v: 'us', l: '因為我們還沒想到，可以怎麼用', e: '💡' },
      { v: 'both', l: '兩種都有，因為有些真的修不好', e: '🤔' }
    ]
  },

  // 小遊戲：有用機（想像一座只留下有用東西的島）
  machine: {
    host: MG,
    intro: '點一下，收進機器。再點一下，放回島上。',
    demo: 'flower',
    demoSay: '我先收走路邊的花。……咦，蜜蜂沒地方停了。',
    turn: '換你。哪個沒用，就點它。好了，按「這樣就好」。',
    things: [
      { k: 'flower', name: '路邊的花', gone: '蜜蜂繞了三圈，找不到地方停。', back: '花回來了，蜜蜂也回來了。' },
      { k: 'joke', name: '快快的笑話', gone: '快快講完笑話，沒有人笑。他自己也笑不出來。', back: '快快又在講笑話了。大家笑得東倒西歪。' },
      { k: 'candle', name: '生日蠟燭', gone: '蛋糕上沒有蠟燭，大家不知道什麼時候許願。', back: '蠟燭點起來了。快許願！' },
      { k: 'bird', name: '木頭小鳥', gone: '……咦？我的口袋，突然變得空空的。', back: '……口袋又暖暖的了。' },
      { k: 'rainbow', name: '雨後的彩虹', gone: '雨停了，天空灰灰的。大家抬頭看了一下，又低下頭。', back: '彩虹回來了。有人停下來，指給旁邊的人看。', old: true },
      { k: 'story', name: '睡前故事', gone: '晚上，小問躺在床上，眼睛一直睜著，睡不著。', back: '「從前從前……」小問一下就睡著了。', old: true }
    ],
    fin: '這樣就好 →',
    askQ: '只剩下有用東西的島，你想住嗎？',
    ask: [
      { v: 'yes', l: '想住，因為東西都很好用', e: '😊' },
      { v: 'no', l: '不想住，因為會變得很無聊', e: '😕' },
      { v: 'some', l: '一半一半，因為有些沒用的東西，我也不要', e: '🤔' }
    ]
  },

  // 挑戰：阿算的道理（先找出別人話裡的道理，再說同不同意）
  steel: {
    find: [
      { v: 'prepare', l: '冬天要先準備，因為去年真的有船回不了家' },
      { v: 'rescue', l: '船槳很重要，因為槳斷了就回不了家' },
      { v: 'care', l: '她要替全島的人想，因為大家都靠市集過冬', old: true }
    ],
    agree: [
      { v: 'yes', l: '同意，因為能幫忙的東西最重要', e: '👍' },
      { v: 'no', l: '不同意，因為沒用的東西也讓大家開心', e: '👎' },
      { v: 'half', l: '同意一半，因為要看是什麼時候', e: '🤔' }
    ]
  },

  // 第三關：刨刨的選擇（看第一關選了什麼）。say 是小問心裡想的話，q 是題目
  endings: {
    oar: {
      say: ['船槳很有用。', '可是，大家好像沒那麼開心了。'],
      q: '你覺得，刨刨做的事，變得更重要了嗎？',
      opts: [{ v: 'more', l: '更重要了，因為冬天大家需要船槳' }, { v: 'less', l: '沒有更重要，因為大家開心也很重要' }, { v: 'idk', l: '我還說不出來，因為兩邊都有道理' }]
    },
    keep: {
      say: ['盒子救了全島的船。', '可是，如果那天晚上沒有風暴呢？'],
      q: '如果盒子只會唱歌，它還重要嗎？',
      opts: [{ v: 'yes', l: '重要，因為它唱歌，大家聽了很開心' }, { v: 'no', l: '不重要，因為它沒有幫上忙' }, { v: 'who', l: '要看對誰，因為有的人很喜歡它' }]
    },
    both: {
      say: ['刨刨師傅累壞了。', '一天的時間，只有這麼多。'],
      q: '有用的事和喜歡的事，你覺得要怎麼分？',
      opts: [{ v: 'useful', l: '先做有用的，因為大家在等' }, { v: 'like', l: '先做喜歡的，因為做了才有力氣' }, { v: 'half', l: '一半一半，因為兩個都要' }]
    }
  },
  ifyou: [
    { v: 'only', l: '只能賣有用的，因為冬天要先準備', e: '🛶' },
    { v: 'all', l: '什麼都可以賣，因為大家要的不一樣', e: '🎪' },
    { v: 'corner', l: '留一個角落給沒用的，因為兩種都需要', e: '🧸' }
  ],
  kinds: [
    { v: 'thanks', l: '謝謝妳說出來', say: '……謝謝。說出來，好像輕鬆多了。', e: '🙏' },
    { v: 'me', l: '我也有一個捨不得丟的東西', say: '真的嗎？原來不是只有我……', e: '🎁' },
    { v: 'same', l: '原來妳也覺得它很重要', say: '……嗯。我一直不敢承認。', old: true, e: '💛' }
  ],

  // 第四關：四拍討論（陣列是好幾個泡泡）
  fourbeat: {
    kuai1: ['我知道！沒有用的東西，就不重要！', '像松果可以吃，才重要！'],
    man0: '……那……小橡呢？',
    kuaiHug: '小橡……不能吃。',
    guessAsk: '猜猜看，快快為什麼一直帶著小橡？',
    guesses: ['因為小橡是他的好朋友', '因為他捨不得'],
    kuai2: ['……小橡，是我第一次自己找到的橡實。', '吃掉了，就沒有東西讓我想起那一天了。'],
    man1: ['……有用的東西……很重要。', '……可是……重要的東西……不一定……有用。'],
    kuai3: '而且，沒用的東西太多，會很亂！',
    agreeAsk: '你同意誰說的？可以兩個都點。',
    agreeAskOld: '你同意哪幾句？可以點好幾個。',
    agrees: [
      { who: '快快', t: '沒有用的東西，就不重要' },
      { who: '慢慢', t: '重要的東西，不一定有用' },
      { who: '快快', t: '沒用的東西太多，會很亂', old: true }
    ],
    disagreeKuai: '你不同意我，可是你有聽懂我在說什麼。',
    disagreeMan: '你……不同意我……可是……你有聽懂我。'
  },
  philo: {
    name: '莊子',
    host: BV,
    front: '兩千多年前，中國有一位哲學家，叫莊子。他講過一棵大樹。這棵樹的木頭彎彎曲曲，做不成桌子，也做不成船。所以，沒有人砍它。它一直長，長得又高又大。很多人都在樹下乘涼。莊子說：「沒有用」，也有它的用處。',
    older: '他還說過：你覺得一樣東西沒用，也許是因為你只想到一種用法。',
    back: '你同意他嗎？',
    opts: [{ v: 'yes', l: '同意，因為沒用的東西也有它的好', e: '👍' }, { v: 'no', l: '不同意，因為有用的東西還是比較重要', e: '👎' }, { v: 'part', l: '同意一部分，因為要看是什麼東西', e: '🤔' }]
  },

  // 6. 帶回家的問題
  takeHome: {
    title: '木匠島的問題單',
    qs: [
      '你有沒有一樣東西，沒什麼用，可是捨不得丟？為什麼？',
      '「有用」和「重要」，是一樣的意思嗎？',
      '大人分享：小時候有沒有一個「沒用」的寶貝？現在還在嗎？',
      '如果一整天都只能做有用的事，你想過這樣的一天嗎？',
      '一樣東西對你沒用，對別人可能有用嗎？舉一個例子。'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '木匠島有一個「只賣有用東西」的市集，可是最多人排隊的，是河狸刨刨師傅賣的「沒用」小東西：給瓢蟲坐的小椅子、會唱歌的盒子、不會飛的木頭小鳥。冬天快到了，管理員喜鵲阿算請刨刨改做船槳，孩子要幫刨刨決定。三個結局都不懲罰也不獎勵：改做船槳，大家有槳可用，卻少了開心；繼續做小東西，唱歌的盒子剛好在風暴夜叫醒全島，但孩子會被問「如果沒派上用場，它還重要嗎？」；兩種都做，刨刨累到在工作檯上睡著。最後，最堅持「有用」的阿算，承認自己一直帶著一隻沒用的木頭小鳥。',
    moreQs: ['一樣東西對誰有用、什麼時候有用，會改變它重不重要嗎？', '孩子覺得自己「沒用」、沒幫上忙的時候，可以怎麼陪他想？'],
    concepts: [
      ['無用之用', '《莊子》講過好幾次「沒有用」的用處：〈人間世〉說「人皆知有用之用，而莫知無用之用也」，也講到木材不好用的大樹，因為沒人砍，反而長得巨大、讓人乘涼；〈逍遙遊〉裡，莊子笑朋友只想到一種用法。島上的「換個用法」小遊戲就是這個想法。'],
      ['有用和重要', '「有用」通常是說能幫我們做到別的事；「重要」還包括本身就值得珍惜的東西，例如友誼、回憶、美、玩。孩子常會發現：最捨不得的東西，往往不是最有用的。'],
      ['對誰有用、什麼時候有用', '同一顆石頭，對螞蟻是屋頂，對人是擋路；下雨天有用，晴天沒用。說「有沒有用」之前，可以先問：對誰？什麼時候？'],
      ['先找道理，再回應', '阿算主張先做有用的東西，背後是去年冬天有船回不了家的擔心。先說出對方話裡的道理，再說同不同意，是這座島挑戰關練習的事。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: BV,
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '有用': ['為什麼有些東西有用，有些沒用？', '如果世界上只剩下有用的東西，會怎麼樣？', '我怎麼知道一樣東西有沒有用？', '玩，算不算一種有用？'],
      '重要': ['為什麼沒用的東西，有時候很重要？', '如果一樣東西對我重要、對別人不重要，它算重要嗎？', '我怎麼知道什麼對我最重要？', '捨不得丟，算不算一種重要？'],
      '喜歡的事': ['為什麼做喜歡的事，會讓人有力氣？', '如果喜歡的事一點用都沒有，還要做嗎？', '我怎麼知道自己真正喜歡什麼？', '發呆，算不算在做事？'],
      '我自己': ['為什麼有時候我會覺得自己沒用？', '如果我沒有幫上忙，我還重要嗎？', '我怎麼知道別人需要我？', '只是陪在旁邊，算不算有用？']
    },
    letters: [
      '我把你的問題送到木匠島了。刨刨師傅想了好幾天。他想問你：你有沒有一樣東西，沒什麼用，可是好捨不得丟？',
      '阿算讀了你的問題。她拿尺量了三次，還是量不出答案。她想問你：今天你做的事，哪一件最「沒用」，卻最開心？',
      '快快抱著小橡，看了你的問題好久。他想問你：如果你沒有幫上忙，你還是重要的人嗎？'
    ]
  },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。 */
  levels: [
    {
      id: 'market', main: true, no: 1, name: '沒用的攤位', mins: 5, pos: [160, 420], stickers: ['carpenter-look', 'reason', 'hold', 'change'],
      desc: '最多人排隊的攤位，賣的全是「沒用」的東西。刨刨師傅想請你幫忙。',
      async run(g, x) {
        g.scene('carpenter-market', 0);
        await g.narr('歡迎來到木匠島！');
        await g.narr('島上每個月都有一個市集，叫「有用市集」。');
        g.enter(MG, { x: 330, from: 'right' });
        await g.say(MG, '一、二、三！船槳，有用！水桶，有用！', { note: '拿著尺，一攤一攤量' });
        await g.say(MG, '我是阿算，我管這個市集。這裡只能賣有用的東西。');
        await g.say(MG, '有用，就是可以拿來做事。像船槳，可以划船。');
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 200, from: 'left' });
        g.emote('kuai', '!');
        await g.say('kuai', '我知道！排最多人的攤位，一定最有用！');
        g.gulls();
        await g.narr('可是排最多人的，是河狸刨刨師傅的攤位。');
        g.emote(MG, 'sweat');
        await g.say(MG, '就是那一攤……刨刨做的東西，全都沒有用。', { note: '嘆一口氣' });
        g.leave(MG); g.leave('kuai');
        g.enter(BV, { x: 250, from: 'right' });
        await g.say(BV, '歡迎。……這些東西，你可以拿起來看看。', { note: '慢慢地、小聲' });
        let found = 0;
        await g.find({
          prompt: '刨刨師傅的攤位上，有三樣東西。點點看！',
          spots: [
            { id: 'chair', x: 342, y: 136, w: 62, h: 60, label: '小小的椅子', on: async () => {
              found++; g.emote('kid', '!');
              await g.show(g.A.carpenterChair(), '一把小小的椅子。');
              await g.narr('它只有一顆草莓那麼高。人坐不下。');
              await g.say(BV, '這是給瓢蟲坐的。可是，瓢蟲還沒來坐過。');
            } },
            { id: 'box', x: 412, y: 132, w: 64, h: 62, label: '有洞的木盒子', on: async () => {
              found++; g.fx('whoosh');
              await g.show(g.A.carpenterBox(), '一個有洞的木盒子。');
              await g.narr('盒子上有三個洞。風一吹，它就「嗚嗚」地唱歌。');
              await g.say(BV, '它只會唱歌。風大，就唱大聲一點。');
            } },
            { id: 'bird', x: 486, y: 136, w: 64, h: 60, label: '木頭小鳥', on: async () => {
              found++; g.pose(BV, { hold: 'bird' });
              await g.show(g.A.carpenterBird(), '一隻木頭小鳥。');
              await g.narr('一隻木頭小鳥。不會飛，也不會叫。');
              await g.say(BV, '它什麼都不會。可是拿在手上，暖暖的。');
            } }
          ]
        });
        g.pose(BV, {});
        g.emote('kid', '?');
        await g.say('kid', '這些東西，好像都沒什麼用。');
        await g.say('kid', '可是大家都好喜歡。為什麼呢？');
        g.note(`我在刨刨師傅的攤位上看了 ${found} 樣東西：給瓢蟲坐的小椅子、會唱歌的盒子、不會飛的木頭小鳥。`);
        await g.sticker('carpenter-look');

        g.enter(MG, { x: 470, from: 'right' });
        await g.say(MG, '刨刨，冬天快到了。船槳不夠，出海會危險。');
        await g.say(MG, '你最會做木頭東西了。改做船槳吧！');
        g.emote(BV, 'dots');
        await g.say(BV, '……小問，你幫我想想。');
        await g.say(BV, '這題沒有標準答案。你怎麼想，就怎麼選。');
        const c = await g.choose({
          key: 'choice', prompt: x.think.prompt, big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.icon] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);
        const r = await g.choose({
          key: 'reason', prompt: '為什麼這樣選？選一個最像你想的。',
          opts: ag(g, ch.reasons).map(o => ({ v: o.id, l: o.label })),
          other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
        });
        g.mem.reason = r.l;
        g.note(`刨刨師傅要怎麼做？我選「${ch.label}」：${r.l}。`);
        await g.sticker('reason');

        // 「理由」第一次出現，用孩子的話講清楚
        if (g.young) {
          await g.say(BV, '你說出了「為什麼」。這就叫「理由」。');
          await g.say(BV, '我想再問你一個問題。');
        } else await g.say(BV, '你說得出理由。我想問你一個問題。');
        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        if (f.kuai) g.enter('kuai', { x: 380, from: 'right' });
        await says(g, BV, f.pre);
        await g.say(BV, f.ask);
        if (f.kuai) { g.emote('kuai', '!'); await g.say('kuai', f.kuai, { note: '抱緊小橡' }); }
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const fa = await g.choose({ who: BV, prompt: f.ask, opts: f.ans, other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`刨刨師傅問我：「${f.ask}」我說：${fa.l}。`);
        // 這個回答是撐住、動搖，還是看不出來（孩子自己打字的一律看不出來）
        const ai = f.ans.indexOf(fa.v);
        const pick = t => (Array.isArray(t) ? t : (t || {})[ch.id]) || [];
        const fit = ai < 0 ? 'open' : pick(f.fit)[ai] || 'open';
        const shakeLine = fit === 'shake' ? pick(f.shake)[ai] : null;
        const more = () => !g.young && f.more ? g.say(BV, `再多想一步：${f.more}這個不用回答我，放在心裡想就好。`) : null;
        if (fit === 'keep') {
          // 回答讓原本的想法更站得住：肯定孩子，不再問要不要改
          if (f.kuai) g.leave('kuai');
          g.emote(BV, 'heart');
          await g.say(BV, x.holdUp);
          g.note(`被刨刨師傅追問之後，我守住原本的想法「${ch.label}」：${fa.l}。`);
          await g.sticker('hold');
          await more();
          await g.say(BV, '謝謝你。今天晚上，我就照你說的試試看。');
          await g.say(MG, '……那我們下個月的市集見。', { note: '一邊量一邊走' });
          return;
        }
        if (shakeLine) {
          // 回答跟原本的想法衝突：先把矛盾說出來，再問要不要改
          if (f.kuai) g.leave('kuai');
          await g.say(BV, shakeLine);
          await g.say(BV, g.young ? x.shakeOk.young : x.shakeOk.old);
        } else {
          await g.say(BV, `你說：「${fa.l}」。嗯，我懂了。`);
          if (f.kuai) g.leave('kuai');
          await more();
          // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
          await g.say(BV, '我們回到你剛剛的選擇。');
          await g.say(BV, r.v === '__other' ? `你剛剛選了「${ch.label}」，因為「${r.l}」。` : `你剛剛說：「${r.l}」。`);
          await g.say(BV, g.young ? '你可以不改，也可以改。兩個都可以喔。'
            : '想了剛剛的問題以後，你還是這樣覺得嗎？守住或改，都可以，只要說得出為什麼。');
        }
        const dl = x.doLabel[ch.id];
        const st = await g.choose({
          key: 'stance', who: BV, prompt: shakeLine ? x.shakeAsk : `你還是覺得，刨刨師傅要「${dl}」嗎？`,
          opts: [{ v: 'stay', l: '不改，還是這樣想', icon: em('👍') }, { v: 'change', l: '我想改一改', icon: em('🔄') }]
        });
        if (st.v === 'stay') {
          const w = await g.choose({ prompt: '你為什麼不改？', opts: x.stayWhy, other: { l: '我自己說……' } });
          await g.say(BV, '你想過了，還是不改，也說得出為什麼。我記住了。');
          g.note(`被刨刨師傅追問之後，我守住原本的想法「${ch.label}」：${w.l}。`);
          await g.sticker('hold');
        } else {
          // 先選想法，再選理由；選項不超過三個
          const nc = await g.choose({
            prompt: '你想改成哪一個？',
            opts: x.think.choices.map(o => ({ v: o.id, l: o.id === ch.id ? `還是「${x.doLabel[o.id]}」，換一個理由` : `改成「${x.doLabel[o.id]}」` }))
          });
          const ch2 = x.think.choices.find(o => o.id === nc.v);
          const nr = await g.choose({
            prompt: `你覺得要「${x.doLabel[ch2.id]}」。為什麼？`,
            opts: ag(g, ch2.reasons).filter(o => o.id !== r.v).map(o => ({ v: o.id, l: o.label })),
            other: { l: '我有別的理由……', ph: '因為……' }
          });
          g.mem.choice = ch2.id; g.mem.reason = nr.l;
          // 7–9 歲少答一題：不再問「是什麼讓你想改」
          const w = g.young ? null : await g.choose({ prompt: '是什麼讓你想改？', opts: x.changeWhy, other: { l: '我自己說……' } });
          await g.say(BV, '你改了想法，也說得出為什麼。這很不簡單喔！');
          g.note(`被刨刨師傅追問之後，我改成「${ch2.label}」：${nr.l}。${w ? `會改是${w.l}。` : ''}`);
          await g.sticker('change');
        }
        if (shakeLine) await more();
        await g.say(BV, '謝謝你。今天晚上，我就照你說的試試看。');
        await g.say(MG, '……那我們下個月的市集見。', { note: '一邊量一邊走' });
      }
    },
    {
      id: 'reuse', bonus: true, name: '換個用法', mins: 3, pos: [316, 404], needs: ['market'], stickers: ['carpenter-newuse'],
      desc: '小遊戲：阿算要把壞掉的東西燒掉。先別急，幫它們想一個新用法！',
      async run(g, x) {
        g.scene('carpenter-shop', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter(BV, { x: 230, from: 'left' });
        g.enter(MG, { x: 480, from: 'right' });
        await g.say(MG, '這是「沒用堆」。有破的、斷的、只剩一隻的。', { note: '推來一車東西' });
        await g.say(MG, '冬天一到，就拿去燒掉。');
        await g.say(BV, '等一等。……我們先看看。');
        const R = x.reuse;
        const items = ag(g, R.items).map(it => Object.assign({}, it, { uses: g.young ? it.uses : it.uses.concat(it.more || []) }));
        const log = await g.game('carpenter-reuse', Object.assign({}, R, { items, own: g.young ? null : R.own }));
        g.emote(MG, 'sweat');
        await g.say(MG, '……這些，好像不用燒了。', { note: '把尺收起來' });
        const a = await g.choose({ who: BV, prompt: R.afterAsk, opts: R.after.map(op) });
        await g.say(BV, '我做了四十年木工，也常常想這一題。');
        g.note(`換個用法：${log.map(l => `${l.name}變成${l.use}`).join('、')}。東西為什麼會沒用？我覺得：${a.l}。`);
        await g.sticker('carpenter-newuse');
      }
    },
    {
      id: 'scale', main: true, no: 2, name: '算不算有用？', mins: 4, pos: [252, 322], needs: ['market'], stickers: ['stamp', 'carpenter-forwho'],
      desc: '什麼東西有用？什麼東西沒用？還有，路邊的石頭下面，藏著什麼？',
      async run(g, x) {
        const U = x.useful;
        g.scene('carpenter-market', 1);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(MG, { x: 470, from: 'right' });
        await g.say(MG, '我想了一整晚：什麼有用？什麼沒用？');
        await g.say(MG, '我們來蓋章吧！我先做一張給你看。');
        await g.show(g.A.paper(['一把鋸子', '可以鋸木頭', '→ 蓋「有用」'], { kind: 'notice', title: '示範' }), '一把鋸子，可以鋸木頭，蓋「有用」。');
        const cases = g.young ? U.youngCases.map(i => U.cases[i]) : U.cases;
        await g.say(MG, `換你。這裡有${'零一二三四五六七八'[cases.length]}張卡。`);
        await g.say(MG, '每張選一個章：有用、沒用、看情況。');
        await g.say(MG, '「看情況」，就是有時候有用，有時候沒用。');
        await g.say(MG, '這題沒有標準答案。你覺得是哪個，就蓋哪個。');
        const marks = await g.game('stamp', {
          cases, host: MG, labels: ['有用', '沒用', '看情況'],
          intro: '有用、沒用，還是看情況？選一個章，蓋下去！', fin: '交給阿算 →',
          quips: ['一、記下了。', '二、好。', '三、嗯嗯。', '四、有意思。', '五、喔？', '最後一張！']
        });
        const maybe = marks.filter(m => m === '看情況').length;
        await g.say(MG, maybe >= 2 ? `你蓋了 ${maybe} 個「看情況」。那……是看什麼情況呢？` : '蓋好了！我看看……嗯嗯。');
        const rule = await g.choose({
          key: 'rule', who: MG, prompt: '你覺得，怎樣才算「有用」？',
          opts: ag(g, U.rules).map(o => ({ v: o.id, l: o.label })),
          other: g.young ? null : { l: '我自己訂一條規則……', ph: '有用就是……' }
        });
        g.emote(MG, '!');
        await says(g, MG, rule.v === '__other' ? U.otherCounter : U.rules.find(o => o.id === rule.v).counter);

        g.enter(BV, { x: 290, from: 'right' });
        await g.say(BV, '我想給你們看一樣東西。');
        await g.narr('刨刨師傅走到路邊，輕輕掀起一顆石頭。');
        await g.show(g.A.carpenterStone(true), '石頭下面，是螞蟻的家。');
        await g.narr('石頭下面，是螞蟻的家。');
        await g.say(BV, '阿算覺得，這顆石頭擋路。');
        await g.say(BV, '可是下雨的時候，它是螞蟻的屋頂。');
        const sa = await g.choose({ key: 'stone', who: BV, prompt: '你覺得，這顆石頭有用嗎？', opts: ag(g, U.stoneAsk).map(op) });
        if (sa.v === 'who' || sa.v === 'when') await g.say(BV, sa.v === 'when' ? '原來，有沒有用，還要問：什麼時候？' : '原來，有沒有用，還要問：對誰有用？');
        else { await g.say(BV, '你說得出為什麼，這樣就很好。'); await g.say(BV, '我做了四十年木工，也還在想這一題。'); }
        // 「這句話」是哪一句，直接寫在題目上，不靠上一個對話框
        const rs = await g.choose({ key: 'ruleStance', prompt: `你說：「${rule.l}」。看了石頭，你想改這句話嗎？`, opts: U.ruleStance.map(op) });
        let ruleText = rule.l;
        if (rs.v === 'edit') {
          if (g.young) {
            // 7–9 歲：點一句新的，想自己說也可以，按「回去選」就能略過打字
            const nr = await g.choose({ prompt: '你想改成哪一句？', opts: U.newRules, other: { l: '我想自己說……', ph: '有用就是……' } });
            ruleText += ` → 改成：${nr.l}`;
          } else {
            const t = await g.write({ prompt: '把這句話改一改：有用就是……', ph: '有用就是……', sayOut: true });
            ruleText += t ? ` → 改成：${t}` : '（我用說的改了規則）';
          }
        }
        if (rs.v === 'who') ruleText += '，可是要看對誰';
        await g.say(MG, '我的尺，量得出多長、多重。可是，量不出「對誰有用」。', { note: '看著尺發呆' });
        g.note(`算不算有用：我蓋了 ${marks.length} 個章（${cases.map((c, i) => `${c}：${marks[i]}`).join('、')}）。我覺得有用是：${ruleText}。石頭有沒有用？${sa.l}。`);
        await g.sticker('stamp');
        await g.sticker('carpenter-forwho');
      }
    },
    {
      id: 'machine', bonus: true, name: '有用機', mins: 3, pos: [334, 232], needs: ['scale'], stickers: ['carpenter-imagine'],
      desc: '小遊戲：阿算的「有用機」，會把沒用的東西收走。島會變成什麼樣子？',
      async run(g, x) {
        g.scene('carpenter-market', 1);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(MG, { x: 470, from: 'right' });
        g.emote(MG, '!');
        await g.say(MG, '我發明了一台機器，叫「有用機」！');
        await g.say(MG, '沒用的東西放進去，就會從島上消失。');
        g.emote('kid', '?');
        await g.say('kid', '消失？那島會變成什麼樣子？');
        await g.say(MG, '我們來想像看看！這只是想像，不是真的喔。');
        const M = x.machine;
        const res = await g.game('carpenter-machine', Object.assign({}, M, { things: ag(g, M.things) }));
        await g.say(MG, res.removed.length ? `你收走了 ${res.removed.length} 樣。島上變得好安靜。` : '你一樣都沒有收走！連我收走的花，都放回來了。');
        const a = await g.choose({ who: MG, prompt: M.askQ, opts: M.ask.map(op) });
        await g.say(MG, '……其實，我也不確定，我想不想住。', { note: '摸摸口袋' });
        g.note(`有用機（想像）：我收走了 ${res.removed.length ? res.removed.join('、') : '什麼都沒有'}，留下了 ${res.kept.join('、') || '什麼都沒有'}。只有有用東西的島，我覺得：${a.l}。`);
        await g.sticker('carpenter-imagine');
      }
    },
    {
      id: 'steel', bonus: true, old: true, name: '阿算的道理', mins: 3, pos: [70, 300], needs: ['scale'], stickers: ['steel'],
      desc: '挑戰：大家都說刨刨好。阿算說：先聽我說完。她說的話，哪裡對？',
      async run(g, x) {
        const T = x.steel;
        g.scene('carpenter-dock', 2);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter(BV, { x: 230, from: 'left' });
        g.enter(MG, { x: 470, from: 'right' });
        await g.say(MG, '大家都說刨刨的東西好。可是，你們先聽我說完。', { note: '有點急' });
        await g.say(MG, '去年冬天，有三艘船的槳斷了。');
        await g.say(MG, '船回不了家。大家在海上，等了一整夜。');
        await g.say(MG, '所以，要先做有用的東西。沒用的東西……就沒那麼重要。');
        await g.say(BV, '先別急著說同不同意。');
        await g.say(BV, '我們先找找看：阿算說的話，哪裡說得對？');
        await g.say(BV, '我先找一個：阿算是在擔心大家。');
        const f = await g.choose({ prompt: '換你。你覺得，阿算說的哪裡對？', opts: ag(g, T.find).map(o => ({ v: o.v, l: o.l })), other: g.young ? null : { l: '我找到別的道理……', ph: '她說得有道理的地方是……' } });
        g.emote(MG, 'heart');
        await g.say(MG, '……你聽懂我在擔心什麼。');
        const a = await g.choose({ who: MG, prompt: '阿算說：沒用的東西，沒那麼重要。你同意嗎？', opts: T.agree.map(op) });
        if (a.v === 'no') { await g.say(MG, '你不同意我，可是你先聽懂了我。'); await g.say(MG, '這樣，我比較聽得進去。'); }
        else await g.say(MG, '謝謝你，先聽我說完。');
        g.note(`阿算的道理：我先找到她話裡的道理——${f.l}。再說我的想法：${a.l}。`);
        await g.sticker('steel');
      }
    },
    {
      id: 'night', main: true, no: 3, name: '刨刨的選擇', mins: 5, pos: [118, 214], needs: ['scale'], stickers: ['shoes', 'carpenter-kindword'],
      desc: '刨刨師傅照你說的做了。後來呢？還有，阿算有一個秘密。',
      async run(g, x) {
        const which = x.endings[g.mem.choice] ? g.mem.choice : 'both';
        const e = x.endings[which];
        if (which === 'oar') {
          g.scene('carpenter-shop', 3);
          g.enter(BV, { x: 300, pose: { hold: 'oar' } });
          await g.narr('刨刨師傅照你說的，改做船槳。');
          await g.narr('一支、兩支、三支……做了五十支。');
          g.clearCast();
          g.scene('carpenter-dock', 0);
          g.enter('kid', { x: 90, from: 'left' });
          await g.narr('下個月，每艘船都有新船槳了。大家出海，都很放心。');
          await g.narr('可是，刨刨的攤位上只剩船槳。小朋友看一眼，就走了。');
          g.scene('carpenter-shop', 3); g.clearCast();
          g.enter(MG, { x: 400, from: 'right' });
          await g.narr('那天晚上，阿算睡不著。');
          await g.say(MG, '好安靜……', { note: '小聲' });
          await g.say(MG, '以前，刨刨窗台上的盒子，每天晚上都會唱歌。');
        } else if (which === 'keep') {
          g.scene('carpenter-shop', 0);
          g.enter(BV, { x: 300, pose: { hold: 'box' } });
          await g.narr('刨刨師傅照你說的，繼續做小東西。');
          await g.narr('阿算氣得把尺折彎了一點點。');
          g.clearCast();
          g.scene('carpenter-storm', 3);
          await g.narr('有一天晚上，大家都睡著了。風，越來越大。');
          g.fx('whoosh'); g.scribble('woo', '嗚——嗚——！', 300, 70, -5);
          await g.narr('窗台上的盒子，唱得越來越大聲：「嗚——嗚——！」');
          g.enter(MG, { x: 200, from: 'left' });
          g.emote(MG, '!');
          await g.say(MG, '風暴要來了！大家快起來，把船綁好！', { note: '大聲' });
          g.unprop('woo');
          await g.narr('那天晚上，全島的船，一艘都沒有被吹走。');
          g.emote(MG, 'heart');
        } else {
          g.scene('carpenter-shop', 3);
          g.enter(BV, { x: 330, pose: { tired: true } });
          await g.narr('刨刨師傅照你說的，兩種都做。');
          await g.narr('白天做船槳，晚上做小東西。');
          g.scribble('zz', 'Zzz……', 380, 60, -6);
          await g.narr('做到第七天，他坐在工作檯前，睡著了。');
          g.enter('kuai', { x: 140, from: 'left' });
          g.emote('kuai', '!');
          await g.say('kuai', '刨刨師傅！你的鼻子上，黏了一片木屑！');
          g.unprop('zz'); g.pose(BV, { wow: true });
          await g.say(BV, '……嗯？我剛剛，是在做船槳，還是在做小鳥？');
          g.pose(BV, {});
        }
        g.enter('kid', { x: 90, from: 'left' });
        g.emote('kid', '?');
        await says(g, 'kid', e.say, { note: '心裡冒出一個問題' });
        await g.narr('這題沒有標準答案。你覺得呢？');
        const a = await g.choose({ prompt: e.q, opts: e.opts.map(o => ({ v: o.v, l: o.l })), other: g.young ? null : { l: '我自己說……' } });
        g.note(`結局（${{ oar: '改做船槳', keep: '繼續做沒用的小東西', both: '兩種都做' }[which]}）：${e.q} 我覺得：${a.l}。`);

        g.clearCast();
        g.scene('carpenter-market', 2);
        await g.narr('我們來玩一個遊戲：假裝你是阿算。');
        await g.narr('你管這個市集。冬天快到了，你最怕船回不了家。');
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(MG, { x: 470, from: 'right' });
        const ify = await g.choose({ prompt: '你是阿算。你會怎麼管市集？', opts: x.ifyou.map(op), other: g.young ? null : { l: '我自己說……' } });
        g.note(`如果我是阿算，我會：${ify.l}。`);
        await g.sticker('shoes');

        g.clearCast();
        g.scene('carpenter-hill', 2);
        await g.narr('市集散了。阿算一個人，坐在山坡的大樹下。');
        g.enter('kid', { x: 100, from: 'left' });
        g.enter(MG, { x: 470, pose: { sorry: true } });
        g.pose(MG, { sorry: true });
        await g.say(MG, '其實……我有一件事，一直沒說。', { note: '低著頭' });
        g.pose(MG, { hold: 'bird' });
        await g.narr('阿算從翅膀底下，拿出一隻舊舊的木頭小鳥。');
        await g.say(MG, '這是我小時候，刨刨送我的。');
        await g.say(MG, '它什麼都不會，可是我每天都帶著。');
        g.pose(MG, { sorry: true });
        await g.say(MG, '我一直說，沒用的東西不重要。', { note: '很小聲' });
        await g.say(MG, '其實……我自己最捨不得它。');
        const k = await g.choose({ prompt: '阿算說出了她的秘密。你想跟她說什麼？', opts: ag(g, x.kinds).map(op), other: g.young ? null : { l: '我自己說……' } });
        g.pose(MG, { hold: 'bird' }); g.emote(MG, 'heart');
        await g.say(MG, (x.kinds.find(o => o.v === k.v) || {}).say || '……謝謝你。說出來，好像輕鬆多了。');
        g.enter(BV, { x: 280, from: 'left' });
        await g.say(BV, '那隻小鳥……原來還在。', { note: '眼睛有點濕' });
        g.note(`阿算說，她一直帶著一隻沒用的木頭小鳥。我跟她說：「${k.l}」。`);
        await g.sticker('carpenter-kindword');
      }
    },
    {
      id: 'light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [212, 112], needs: ['night'], stickers: ['listen', 'question', 'carpenter-badge'], final: true,
      desc: '大樹下的最後一場討論、一張哲學家卡片，還有你自己的問題。',
      async run(g, x) {
        const b = x.fourbeat;
        g.scene('carpenter-hill', 2);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 240, from: 'right' });
        await g.narr('市集結束了。大家坐在山坡的大樹下休息。');
        g.emote('kuai', '!');
        await says(g, 'kuai', b.kuai1);
        g.enter('man', { x: 460, from: 'right', flip: true });
        await g.say('man', b.man0);
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuaiHug, { note: '抱緊小橡' });
        await g.choose({ prompt: b.guessAsk, opts: b.guesses, other: g.young ? null : { l: '我自己猜……' } });
        await says(g, 'kuai', b.kuai2, { note: '很小聲' });
        await says(g, 'man', b.man1);
        // 10–13 歲多一句：快快真的說過，選項才不會冒出沒人說過的話
        if (!g.young) { g.emote('kuai', '!'); await g.say('kuai', b.kuai3); }
        const ag2 = await g.choose({
          multi: true, prompt: g.young ? b.agreeAsk : b.agreeAskOld,
          opts: ag(g, b.agrees).map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}：「${o.t}」` })).concat([{ v: 'none', l: g.young ? '兩個我都不同意' : '我都不同意', only: true }]),
          other: g.young ? null : { l: '我同意的是別的……' }
        });
        if (ag2.v.includes('none')) {
          g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai);
          await g.say('man', b.disagreeMan);
        } else if (!ag2.v.some(v => /^慢慢/.test(v))) await g.say('man', b.disagreeMan);
        else if (!ag2.v.some(v => /^快快/.test(v))) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
        else await g.say('man', '……謝謝你……兩邊……都認真聽完。');
        g.note(`快快說「沒有用的東西，就不重要」，慢慢說「重要的東西，不一定有用」。我同意：${ag2.l}。`);
        await g.sticker('listen');

        g.clearCast();
        g.scene('carpenter-hill', 2);
        g.enter(BV, { x: 460, from: 'right', pose: { hold: 'bird' } });
        g.enter('kid', { x: 120, from: 'left' });
        await g.say(BV, '這棵歪歪的大樹，我小時候就在了。');
        await g.say(BV, '我給你看一張卡片。');
        await g.game('philo', x.philo);
        const p = await g.choose({ who: BV, prompt: '莊子說，「沒有用」也有它的用處。你同意嗎？', opts: x.philo.opts.map(op) });
        const chg = await g.choose({ prompt: '來到木匠島以後，你的想法有變嗎？', opts: ['沒有變', '變了一點', '變很多'] });
        let where = '';
        if (!g.young && chg.l !== '沒有變') where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say(BV, '沒變也好，變了也好，都很棒。');
        g.note(`哲學家卡片「${x.philo.name}」：${p.l}。我的想法${chg.l}${where ? `：${where}` : ''}。`);

        await g.say(BV, '最後，想一個你自己的問題。');
        await g.say(BV, '我會把它刻在一塊小木牌上。');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.emote(BV, 'note');
        await g.say(BV, '刻好了。阿卡會把回信送給你。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
})();
