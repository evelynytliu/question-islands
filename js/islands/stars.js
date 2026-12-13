/* 星空島：生命從哪裡來、會到哪裡去？
   故事：小問在星空下看到一群像小狗的星星，想起去年死掉的小狗布丁。守星星的咕咕婆婆陪大家一起想。
   概念：生命、死亡、想念。這座島建議大人陪讀：
   - 不給「死了以後去哪裡」的標準答案。不同家庭、不同文化的說法都可以說，也可以說「我不知道」「我很難過」。
   - 用「死了」這個詞，不用「睡著了」「去旅行了」。不恐怖、不血腥、不說教。
   - 隨時可以停：第一關開始前先問要不要玩；難過的地方問「你現在心裡怎麼樣？」，可以休息（跟著星星呼吸）或今天先到這裡；
     遊戲畫面上方還有一顆「休息」按鈕（js/games/stars.js 加的）。
   哲學家卡片：伊比鳩魯（快樂的回憶，誰也拿不走）；10–13 歲加上莊子（妻子過世，後來敲著盆子唱歌）。
   故事和例子都是原創（咕咕婆婆、布丁、布丁座、想念罐、星星塔）。
   題目寫法：直接問「你覺得」，選項寫成「立場＋因為＋理由」，開放題由角色明說沒有標準答案，新玩法先示範。
   old: true 的選項只給 10–13 歲；7–9 歲每題 2 到 3 個選項。所有新的 id 都加 stars- 前綴。 */
window.ISLANDS = window.ISLANDS || {};
(() => {
const OWL = 'stars-owl', DOG = 'stars-dog';
const ag = (g, a) => a.filter(o => !(o && o.old) || !g.young);
const cn = n => '零一二三四五六七八九十'[n] || String(n);
// 7–9 歲：選項前面放一個圖示（emoji），只聽也看得懂
const em = (g, e) => g.young && e ? `<span class="ic stars-emo" aria-hidden="true">${e}</span>` : '';
// 7–9 歲用短句版本，10–13 歲用原本的句子
const Y = (g, young, old) => g.young ? young : old;
// 一次說好幾句（一句一個泡泡）
async function says(g, who, lines, o) { for (const t of [].concat(lines)) await (who ? g.say(who, t, o) : g.narr(t)); }
// 7–9 歲的選項：l 是短短的立場，sub 是「因為……」，前面配圖示
const yo = (g, a) => a.map(o => ({ v: o.v, l: o.l, sub: o.sub, icon: em(g, o.e) }));

// 休息一下：跟著星星呼吸。回傳 true = 繼續玩；選「今天先到這裡」就回到島上地圖（關卡會停下來，不算完成）
async function rest(g, o = {}) {
  const r = await g.game('stars-rest', o);
  if (r === 'go') return true;
  location.hash = o.leaveTo || 'isle/stars';
  await g.wait(5000);   // 換畫面時，引擎會把這一關停掉
  return false;
}
// 難過的地方問一下：你現在心裡怎麼樣？
async function checkIn(g, who) {
  const c = await g.choose({
    who, prompt: '你現在心裡覺得怎麼樣？怎麼選都可以。',
    opts: [{ v: 'ok', l: '我還好，想繼續聽', icon: em(g, '🙂') }, { v: 'sad', l: g.young ? '有一點難過，可是想繼續' : '我有一點難過，可是想繼續', icon: em(g, '😢') }, { v: 'rest', l: '我想先休息一下', icon: em(g, '🌙') }]
  });
  if (c.v === 'rest') { await rest(g); return c; }
  if (c.v === 'sad') await g.say(who || 'man', '……難過……沒有關係。……我們……在這裡陪你。');
  return c;
}

window.ISLANDS.stars = {
  id: 'stars',
  no: 'No.10',
  sea: '第三片海域',
  name: '星空島',
  bigQuestion: '生命從哪裡來、會到哪裡去？',
  // tone / landmark 是 art-stars.js 加的：暮色藍的島、山頂一支望遠鏡和一顆星星
  isle: { shape: 'a', tone: 'stars-dusk', landmark: 'stars-scope', map: 'stars' },
  host: OWL,
  hostName: '咕咕婆婆',
  badge: { id: 'stars-badge', name: '口袋星星', note: '一顆小小的星星，想念的時候會發光' },

  land: {
    narr: '歡迎來到星空島。這裡的夜晚，星星特別多。',
    kuai: '我知道！今天晚上，我們要在山坡上看星星！……對吧，小橡？'
  },

  // 島的入口：給陪讀大人的提醒（js/games/stars.js 第一次進島時會跳出來，島上地圖也有一顆按鈕可以再打開）
  adultNote: {
    title: '給陪讀的大人',
    lines: [
      '這座島會聊到「死亡」：小問想起去年死掉的小狗布丁。建議大人坐在孩子旁邊，一起玩。',
      '遊戲不給「死了以後去哪裡」的標準答案。不同家庭、不同文化有不同的說法，孩子說哪一種都可以，也可以說「我不知道」。',
      '島上直接說「死了」，不說「睡著了」「去旅行了」，免得孩子擔心睡著就醒不來，或一直等牠回來。',
      '孩子難過、哭了、想停下來，都很正常。可以先抱抱孩子，說出他的感覺（「你很想牠，對不對」）。遊戲畫面上方有「休息」按鈕，也可以按暫停離開，改天再玩。',
      '如果孩子最近剛失去家人或寵物，請大人先自己玩過一次，再決定要不要一起玩。'
    ]
  },

  // 第一關：布丁現在在哪裡？
  where: {
    prompt: '你覺得，布丁現在在哪裡？',
    opts: [
      { v: 'place', l: '去了一個很遠、很好的地方', short: '布丁去了一個很好的地方', sub: '有些家庭叫它天堂', e: '🌈' },
      { v: 'star', l: '變成天上的星星了', short: '布丁變成星星了', e: '⭐' },
      { v: 'reborn', l: '變成別的生命，重新出生了', short: '布丁變成別的生命了', old: true },
      { v: 'nature', l: '回到大自然，變成土、變成花', short: '布丁回到大自然了', old: true },
      { v: 'memory', l: '牠不在了，可是一直在我的記憶裡', short: '布丁在我的記憶裡', old: true },
      { v: 'idk', l: '我不知道', short: '我不知道', e: '🤷' }
    ],
    reasons: [
      { v: 'family', l: '因為我的家人這樣告訴我', y: '因為家人這樣跟我說', e: '👨‍👩‍👧' },
      { v: 'hope', l: '因為我希望牠過得很好', e: '💛' },
      { v: 'book', l: '因為我在書上或故事裡看過', old: true },
      { v: 'feel', l: '我說不出為什麼，可是我覺得是這樣', y: '說不出來，可是我覺得是這樣', e: '💭' }
    ],
    // 咕咕婆婆不說對不對，只說「也有人這樣想」（陣列 = 一句一個泡泡）
    replies: {
      place: ['很多家庭都這樣想。', '想到牠過得很好，心裡會安心一點。'],
      star: '好多人也會看著星星，想念離開的人和動物。',
      reborn: '有些地方的人相信，生命會變成新的生命，一直接下去。',
      nature: '樹葉掉到土裡，會變成土，再讓新的樹長大。有人覺得，生命也是這樣。',
      memory: '牠不在了，可是牠留給你的東西，還在你身上。',
      other: ['謝謝你告訴我你們家的說法。', '每一家，都有自己的說法。']
    }
  },

  // 第二關：最早最早的生命，從哪裡來？
  origin: {
    prompt: '你覺得，最早最早的生命，是從哪裡來的？',
    opts: [
      { v: 'tiny', l: '從很小很小的生物，慢慢變來的，因為書上這樣說' },
      { v: 'made', l: '是被創造出來的，因為我的家人這樣相信' },
      { v: 'always', l: '生命一直都在，沒有開始，因為往前問永遠問不完', old: true },
      { v: 'idk', l: '我不知道，因為那時候沒有人在旁邊看' }
    ],
    // 7–9 歲：立場短短的，「因為」放在下面一行
    young: [
      { v: 'tiny', l: '從很小的生命慢慢變來', sub: '因為書上這樣說', e: '🔬' },
      { v: 'made', l: '是被創造出來的', sub: '因為家人這樣相信', e: '✨' },
      { v: 'idk', l: '我不知道', sub: '因為那時候沒有人在旁邊看', e: '🤷' }
    ]
  },

  // 小遊戲：星座連連看
  draw: {
    host: OWL,
    demoIntro: '我先連一次給你看。一顆接一顆，連到最後。',
    demoDone: '連好了！這是我幫布丁連的「布丁座」。',
    turnIntro: '換你了！點一閃一閃的星星，就會連起來。',
    shapes: [
      { v: 'cat', l: '小貓', name: '小貓座', e: '🐱' },
      { v: 'heart', l: '愛心', name: '愛心座', e: '❤️' },
      { v: 'fish', l: '小魚', name: '小魚座', e: '🐟' },
      { v: 'star', l: '大星星', name: '大星星座', old: true },
      { v: 'house', l: '房子', name: '房子座', old: true }
    ],
    quips: ['亮了！', '再一顆。', '連上了。', '一閃一閃……', '快好了！'],
    wrong: '是一閃一閃的那一顆喔。',
    done: '你的星座，在天上亮起來了。'
  },

  // 第二關：布丁的相簿（照時間排）
  album: {
    host: OWL,
    intro: '我們把照片排回去：從布丁最小，排到最老。',
    demo: '我先放第一張：布丁剛出生，眼睛還沒張開。',
    turn: '換你了。下一張是哪一張？點它，就會放進相簿。',
    photos: [
      { k: 'born', t: '剛出生，小小的，眼睛還沒張開' },
      { k: 'pup', t: '變成小狗狗，追著球跑' },
      { k: 'grown', t: '長大了，偷走小問的襪子' },
      { k: 'baby', t: '小問出生了，布丁守在小嬰兒旁邊', old: true },
      { k: 'old', t: '變老了，嘴巴旁邊的毛白白的' }
    ],
    hints: {
      pup: '這張的布丁眼睛張開了，會跑了喔。',
      grown: '這張的布丁，已經是大狗了。',
      baby: '小問是在布丁長大以後才出生的。',
      old: '這張的布丁毛白白的，是老了的時候喔。'
    },
    oks: ['放好了。', '嗯，接下去。', '對，這張在這裡。'],
    done: '排好了。這就是布丁的一生。'
  },

  // 小遊戲：生命接力圈
  ring: {
    host: OWL,
    intro: '「接力圈」像接力賽：一個結束了，下一個接著開始。',
    demo: { name: '種子的接力圈', cards: [{ k: 'seed', t: '一顆種子' }, { k: 'sprout', t: '發芽' }, { k: 'flower', t: '開花' }, { k: 'fruit', t: '結出果實，果實裡有新的種子' }] },
    demoSay: ['我先排一個給你看。', '種子發芽，發芽開花，開花結果……', '果實裡又有種子。接回第一格，一圈就連好了。'],
    turn: '換你排。第一張放好了，下一張是哪一張？',
    cycles: [
      { name: '樹葉的接力圈', cards: [{ k: 'leaftree', t: '樹上的綠葉子' }, { k: 'fallen', t: '秋天，葉子掉到地上' }, { k: 'soil', t: '葉子慢慢變成土' }, { k: 'sapling', t: '土裡長出新的小樹' }],
        hints: { fallen: '樹上的葉子，秋天會怎麼樣呢？', soil: '掉在地上的葉子，過很久會變成什麼？', sapling: '土裡面，會長出什麼？' } },
      { name: '蝴蝶的接力圈', old: true, cards: [{ k: 'egg', t: '葉子上的小小蛋' }, { k: 'worm', t: '毛毛蟲' }, { k: 'pupa', t: '變成蛹' }, { k: 'fly', t: '蝴蝶飛出來，又生下小小的蛋' }],
        hints: { worm: '蛋裡面，會爬出什麼？', pupa: '毛毛蟲吃飽了，會把自己包起來。', fly: '蛹打開以後，會飛出什麼？' } }
    ],
    oks: ['接上了。', '對，下一格。', '嗯，圈越來越完整了。'],
    done: '一圈連起來了！'
  },

  // 第三關：想念罐
  jar: {
    host: 'kuai',
    intro: '把記得的事，一顆一顆放進罐子裡，罐子就會亮起來！',
    demo: { t: '布丁最喜歡追自己的尾巴', say: '我先放一顆：布丁最喜歡追自己的尾巴！轉圈圈，轉到頭暈！' },
    turn: '換你！想放哪一顆，就點哪一顆。放好了，按「蓋上蓋子」。',
    mems: [
      { t: '布丁把球咬回來，可是不肯放開', say: '哈哈，要球，又不給球！' },
      { t: '布丁偷走小問的襪子，藏在沙發下面', say: '小偷布丁！' },
      { t: '打雷的時候，布丁躲進小問的被子裡', say: '小問抱著牠，兩個都不怕了。' },
      { t: '布丁有一隻咖啡色的耳朵', say: '摸起來軟軟的。' },
      { t: '布丁老了，小問陪牠慢慢散步', say: '走得慢，也是在一起。', old: true },
      { t: '布丁生病的時候，小問一直摸摸牠', say: '難過的回憶，也可以放進來。它也是你們的。', old: true }
    ],
    min: 1,
    close: '蓋上蓋子 ✓',
    done: '罐子亮起來了。'
  },

  // 第三關：四拍討論
  fourbeat: {
    kuai1: ['想起布丁會難過，那就不要想！', '不想，就不會難過了！'],
    guessAsk: '你猜，快快為什麼這樣說？',
    guesses: [{ v: 'friend', l: '因為他不想讓小問難過', e: '🤝' }, { v: 'self', l: '因為他自己也怕難過', e: '😟' }],
    kuai2: '……兩個都是啦。我不喜歡大家難過。',
    man1: ['……可是……不去想……會慢慢忘記。', '……想起來……會難過……也會……暖暖的。'],
    agreeAsk: '你同意誰說的哪一部分？可以兩個都點。這題沒有標準答案。',
    agreeAskY: '你同意誰？可以兩個都點。這題沒有標準答案。',
    agrees: [
      { who: '快快', t: '太難過的時候，可以先不要想' },
      { who: '快快', t: '不想讓好朋友難過', old: true },
      { who: '慢慢', t: '想起來會難過，也會暖暖的' },
      { who: '慢慢', t: '不去想，會慢慢忘記', old: true }
    ],
    disagreeKuai: '你不同意我，可是你有聽懂我在說什麼。',
    disagreeMan: '你……不同意我……可是……你有聽懂我。'
  },

  // 小遊戲（挑戰）：如果永遠不會結束
  forever: {
    cases: ['花一直開著，永遠不會謝', '每個人都不會變老', '冰淇淋永遠吃不完', '因為地方不夠了，不再有小寶寶出生', '「明天再說」永遠都來得及', '生日每天都一樣，沒有下一歲'],
    // 7–9 歲的卡片：都是看得到、摸得到的事
    youngCases: ['花一直開著，永遠不會謝', '每個人都不會變老', '冰淇淋永遠吃不完', '下課時間永遠不會結束'],
    labels: ['會變好', '會變不好', '說不一定'],
    ask: '你覺得，如果生命永遠不會結束，大家會更珍惜在一起的時間，還是比較不珍惜？',
    opts: [
      { v: 'more', l: '會更珍惜，因為可以一直在一起' },
      { v: 'less', l: '比較不珍惜，因為反正永遠都有明天' },
      { v: 'depends', l: '說不一定，因為要看是什麼人、什麼事', old: true }
    ],
    // 7–9 歲：先說「珍惜」是什麼意思，再問
    askY: '如果大家永遠不會分開，你覺得，大家會更珍惜在一起的時間嗎？',
    young: [
      { v: 'more', l: '會更珍惜', sub: '因為可以一直在一起', e: '💛' },
      { v: 'less', l: '比較不珍惜', sub: '因為反正永遠都有明天', e: '😐' }
    ]
  },

  // 第四關：對布丁說一句話
  word: {
    prompt: '有些人想念的時候，會對著星星說話。你想跟布丁說什麼嗎？不說也可以。',
    promptY: '你想跟布丁說什麼？不說也可以。',
    opts: [
      { v: 'thanks', l: '謝謝你陪我', e: '🤗' },
      { v: 'miss', l: '我好想你', e: '💭' },
      { v: 'remember', l: '我會一直記得你', old: true },
      { v: 'sorry', l: '對不起，有時候我忘了陪你玩', old: true },
      { v: 'quiet', l: '我現在不想說，放在心裡就好', y: '不說，放在心裡就好', e: '🤫' }
    ]
  },

  philo: {
    name: '伊比鳩魯',
    host: OWL,
    front: '兩千多年前，古希臘有一位哲學家叫伊比鳩魯。他生了重病，身體很痛。他寫信給朋友說：想起我們一起聊天的快樂時光，我心裡就覺得安慰。快樂的回憶，誰也拿不走。',
    older: '中國的莊子，太太過世了。他一開始也很難過。後來他想：生命像春天、夏天、秋天、冬天一樣，一直在變化。他就敲著盆子，唱起歌來。有人覺得他好奇怪，也有人覺得懂他。',
    // 7–9 歲的卡片：一句只講一件事
    frontY: '很久以前，有一位哲學家叫伊比鳩魯。他生了重病，身體很痛。他寫信給朋友：「想起我們一起聊天，我就好一點了。」他說：「快樂的回憶，誰也拿不走。」',
    back: '你同意伊比鳩魯嗎？',
    opts: [
      { v: 'yes', l: '同意，因為想起快樂的事，心裡會暖暖的' },
      { v: 'no', l: '不太同意，因為想起來的時候，有時候更難過' },
      { v: 'part', l: '同意一部分，因為有時候暖暖的，有時候想哭' }
    ],
    young: [
      { v: 'yes', l: '同意', sub: '因為想起快樂的事，心裡暖暖的', e: '💛' },
      { v: 'no', l: '不太同意', sub: '因為想起來，有時候更難過', e: '😢' },
      { v: 'part', l: '同意一半', sub: '因為有時候暖暖的，有時候想哭', e: '🌗' }
    ]
  },

  // 6. 帶回家的問題（最後一條是給大人的；更完整的陪讀建議在 tips，js/games/stars.js 會把它加在問題單下面）
  takeHome: {
    title: '星空下的問題單',
    qs: [
      '我們家覺得，人或動物死了以後，會去哪裡？你自己覺得呢？',
      '你有沒有很想念的人、動物或東西？你最記得他的哪一件事？',
      '大人分享：你小時候第一次知道「死亡」，是什麼時候？那時候你怎麼想？',
      '難過的時候，什麼事情會讓你好一點？',
      '（給大人）不用急著給答案。孩子說「我不知道」、想停下來、想哭，都可以；陪著、聽著就很好。'
    ],
    tips: [
      '先問孩子怎麼想，再說你們家的想法，也告訴孩子：別的家庭可能想得不一樣，這樣也沒關係。',
      '直接說「死了」，不說「睡著了」「去旅行了」。年紀小的孩子，可能會擔心睡著就醒不來，或一直等牠回來。',
      '孩子可能會問好幾次一樣的問題，這很正常。每次都簡短、誠實地回答就好；不知道的，可以說「我也不知道」。',
      '孩子難過時，不用急著讓他開心起來。可以說出他的感覺（「你很想牠」），陪他一下。',
      '如果孩子很久都很難過、睡不好或不想上學，可以找學校的輔導老師，或兒童心理的專業人員聊聊。'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '小問在星空下看到一群像小狗的星星，想起去年死掉的小狗布丁。守星星的咕咕婆婆陪大家聊「死了以後會去哪裡」「生命從哪裡來」。遊戲不給標準答案：快快說奶奶覺得爺爺變成了一棵松樹，慢慢說烏龜家相信離開的會回到海裡，孩子也可以說自己家的說法，或說「我不知道」。這座島建議大人陪讀。',
    moreQs: ['你覺得，記得一個人或一隻動物，最好的方法是什麼？', '如果生命永遠不會結束，大家會更珍惜，還是比較不珍惜？'],
    concepts: [
      ['陪讀提醒（敏感主題）', '這座島談到死亡，建議大人坐在旁邊一起玩。島上直接說「死了」，不說「睡著了」。遊戲裡沒有「正確」的死後答案：請先聽孩子說，再分享你們家的想法，也告訴孩子，別的家庭可能想得不一樣。如果孩子最近剛失去親人或寵物，請大人先自己玩過一次，再決定要不要一起玩。'],
      ['孩子情緒起伏時', '孩子哭了、生氣了，或突然不想玩，都是正常的反應。可以先停下來：遊戲上方有「休息」按鈕（跟著星星慢慢呼吸），也可以按暫停回到地圖。抱抱孩子，說出他的感覺（「你很想牠，對不對」），不用急著解釋或轉移注意力。難過很久、睡不好、不想上學時，可以找輔導老師或兒童心理專業人員。'],
      ['生命的開始和結束', '出生、長大、變老、死亡，每個生命都有開始，也有結束。島上用小狗的相簿、種子和落葉的接力圈，讓孩子看見「結束」和「新的開始」可以同時存在。這是看自然的一種方式，不是死後問題的標準答案。'],
      ['伊比鳩魯：快樂的回憶', '古希臘哲學家伊比鳩魯（Epicurus）臨終前寫信給朋友，說身體雖然很痛，但想起和朋友一起談話的快樂，心裡就得到安慰。島上用這段話聊「回憶」在想念裡的意義。'],
      ['莊子：鼓盆而歌（10–13 歲卡片）', '《莊子·至樂》記載，莊子的妻子過世，惠子來弔唁，看到莊子敲著盆子唱歌。莊子說，他一開始也很難過，後來想到生命從沒有形體到有形體、又回去，就像四季在變化。這不是要孩子「不要難過」，而是古人看待生死的一個角度。'],
      ['我們是星星做的', '構成身體的碳、氧、鈣、鐵等元素，大多是很久以前在恆星裡形成的。這是科學知識，也可以是一個溫柔的連結：我們和星星、和其他生命，是用同樣的材料做成的。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: OWL,
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '生命': ['為什麼每個生命都會結束？', '如果生命不會結束，會怎麼樣？', '我怎麼知道我是從哪裡來的？', '一棵樹，算不算有生命？'],
      '想念': ['為什麼想念會又暖又難過？', '如果我忘了一件事，想念還在嗎？', '我怎麼知道我還記得牠？', '夢到牠，算不算見到牠？'],
      '星星': ['為什麼星星晚上才看得到？', '如果星星也會變老，會怎麼樣？', '我怎麼知道星星離我們多遠？', '星星算不算有生命？'],
      '長大': ['為什麼大家都會變老？', '如果我一直不長大，會怎麼樣？', '我怎麼知道我長大了？', '變老，算不算一種長大？']
    },
    letters: [
      '我把你的問題送到星空島。咕咕婆婆看了好久的星星，請我回你一個問題：有沒有一個人或一隻動物，你很想把今天的事告訴他？',
      '慢慢看了你的問題，想了三個晚上。他想問你：你覺得，記得一個人，最好的方法是什麼？',
      '快快要我一定要寫上：你最想記得的一件快樂的事，是什麼？他說，他的是第一次找到小橡的那一天。'
    ]
  },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。 */
  levels: [
    {
      id: 'night', main: true, no: 1, name: '星星出來了', mins: 5, pos: [160, 420], stickers: ['stars-feel', 'reason', 'unknown'],
      desc: '晚上在山坡上看星星。小問看到一群像小狗的星星，想起了他的小狗布丁。',
      async run(g, x) {
        // 開始之前：先說這座島會講到什麼，讓孩子選要不要玩
        if (!g.mem.checked) {
          g.scene('stars-hill', 3);
          await g.narr('出發之前，先跟你說一件事。');
          await says(g, null, ['這座島的故事，會說到小問的小狗布丁。', '布丁去年死掉了。']);
          await says(g, null, ['故事裡有一點難過，也有溫暖的地方。', '想停下來，就按上面的月亮「休息」。']);
          const c = await g.choose({
            prompt: '你想怎麼玩？',
            opts: [{ v: 'adult', l: '找大人一起玩', icon: em(g, '👨‍👩‍👧') }, { v: 'self', l: Y(g, '我自己玩，難過再找大人', '我自己玩，難過的時候再找大人'), icon: em(g, '🙂') }, { v: 'no', l: Y(g, '今天先不要玩', '今天先不要玩這座島'), icon: em(g, '🏠') }]
          });
          if (c.v === 'no') {
            await g.narr('沒問題。想玩的時候，星空島都在這裡。');
            location.hash = 'map';
            await g.wait(5000);
          }
          g.mem.checked = true;
          if (c.v === 'adult') await says(g, null, ['好。請大人坐到你旁邊。', '我們一起出發！']);
        }

        g.scene('stars-hill', 3);
        g.enter('kid', { x: 120, from: 'left' });
        g.enter('kuai', { x: 240, from: 'left' });
        g.enter('man', { x: 360, from: 'right', flip: true });
        await says(g, null, ['晚上，小問、快快和慢慢爬上小山坡。', '大家躺在墊子上，一起看星星。']);
        g.emote('kuai', '!');
        await says(g, 'kuai', ['哇！好多星星！我要數！', '一、二、三……一百……兩百……'], { note: '越數越快' });
        await g.say('man', '……那一群星星……好像……一隻小狗。');
        g.prop('dogsky', g.A.starsConstellation('dog'), { x: 300, y: 16, w: 190, cls: 'pop stars-twinkle' });
        g.fx('sparkle');
        g.emote('kid', '!');
        await g.say('kid', '真的耶。像一隻捲成一團的小狗。');
        await g.say('kid', '……好像布丁。', { note: '小聲' });
        await g.say('kid', '我要叫它「布丁座」。');
        await g.say('kuai', '布丁是誰？');
        await says(g, 'kid', ['布丁是我的小狗。', '牠白白的，有一隻咖啡色的耳朵。', '像牛奶布丁淋上焦糖，所以叫布丁。']);

        // 回憶：點點看布丁的東西
        g.clearCast(); g.unprop('dogsky');
        g.scene('stars-memory', 0);
        g.enter('kid', { x: 150, from: 'left' });
        g.enter(DOG, { x: 300, w: 110, pose: { glow: true } });
        await g.narr('布丁在小問出生以前，就住在小問家了。');
        g.prop('ball', '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="#D9826A" stroke="#2F2E38" stroke-width="1.6"/><path d="M8 16 Q20 24 32 16" stroke="#FBF7EE" stroke-width="2.4" fill="none"/></svg>', { x: 440, y: 214, w: 38, cls: 'pop' });
        g.prop('sock', '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 4 h14 v18 l10 6 q4 6 -2 9 l-16 -6 q-6 -2 -6 -8 Z" fill="#7B8FB0" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 10 h14" stroke="#FBF7EE" stroke-width="2.4"/></svg>', { x: 520, y: 236, w: 40, cls: 'pop' });
        g.prop('quilt', '<svg viewBox="0 0 80 40" aria-hidden="true"><path d="M4 34 C2 16 20 6 40 8 C60 6 78 16 76 34 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.6"/><path d="M16 22 h10 M36 16 h10 M54 22 h10" stroke="#FBF7EE" stroke-width="3" stroke-linecap="round"/></svg>', { x: 40, y: 236, w: 80, cls: 'pop' });
        await g.find({
          prompt: '這裡有三樣布丁的東西。點一點，聽布丁的故事。',
          spots: [
            { id: 'ball', x: 424, y: 200, w: 70, h: 66, label: '紅色的球', on: async () => {
              g.move(DOG, 380); g.hop(DOG);
              await g.narr('布丁每次把球咬回來，都不肯放開。'); g.unprop('ball');
            } },
            { id: 'sock', x: 504, y: 222, w: 72, h: 66, label: '一隻襪子', on: async () => {
              g.emote('kid', '!');
              await g.narr('布丁會偷走小問的襪子，藏在沙發下面。'); g.unprop('sock');
            } },
            { id: 'quilt', x: 30, y: 222, w: 100, h: 64, label: '小被子', on: async () => {
              g.emote(DOG, 'heart');
              await says(g, null, ['打雷的時候，布丁會躲進小問的被子裡發抖。', '小問抱著牠，兩個就都不怕了。']); g.unprop('quilt');
            } }
          ]
        });
        g.note('我聽了布丁的故事：咬著球不放、偷襪子、打雷時躲進小問的被子。');

        // 布丁死了：說清楚，不用「睡著了」
        g.clearCast();
        g.scene('stars-hill', 3);
        g.prop('dogsky', g.A.starsConstellation('dog'), { x: 300, y: 16, w: 190, cls: 'stars-twinkle' });
        g.enter('kid', { x: 120 });
        g.enter('kuai', { x: 240 });
        g.enter('man', { x: 360, flip: true });
        await says(g, null, ['後來，布丁越來越老。', '走路變慢了，耳朵也聽不太到了。']);
        await says(g, null, ['去年春天，布丁太老了，身體不能再動了。', '布丁死了。']);
        await says(g, null, ['「死了」，就是身體停下來了。', '不會再呼吸，不會再吃東西。', '也不會再痛了。']);
        g.emote('kuai', 'sweat');
        await g.say('kuai', '……對不起，我剛剛一直在數星星。', { note: '抱緊小橡' });
        await g.say('kid', '沒關係。');

        await g.choose({
          multi: true, prompt: Y(g, '你猜，小問想起布丁，心裡覺得怎麼樣？可以點好幾個。', '想起布丁，小問心裡有好多感覺。你猜，他有哪些感覺？可以選好幾個。'),
          opts: ag(g, [{ v: 'sad', l: '難過', icon: em(g, '😢') }, { v: 'miss', l: '想念', icon: em(g, '💭') }, { v: 'warm', l: '暖暖的', icon: em(g, '🤗') },
            { v: 'empty', l: '心裡空空的', old: true }, { v: 'mad', l: '有一點生氣', old: true }, { v: 'idk', l: '說不出來', old: true }])
        });
        await g.say('man', '……難過……和暖暖的……可以……一起……放在心裡。');
        const ci = await checkIn(g, 'man');
        g.note(`想起布丁的時候，我心裡：${ci.l}。`);
        await g.sticker('stars-feel');

        // 大問題：布丁現在在哪裡？
        g.emote('kid', '?');
        await g.say('kid', '布丁現在……在哪裡呢？', { note: '看著布丁座' });
        g.emote('kuai', '!');
        await g.say('kuai', '我知道！……呃……', { note: '張開嘴，又停住' });
        await g.say('kuai', '……其實，我不知道。');
        await g.say('man', '……這個問題……好多好多人……都想過。');
        g.enter(OWL, { x: 500, from: 'right', flip: true, pose: { lamp: true } });
        await says(g, null, ['一隻貓頭鷹提著小燈，慢慢走過來。', '她圍著一條星星圍巾。']);
        await g.say(OWL, '晚安，孩子們。我是守星星的咕咕婆婆。');
        await says(g, OWL, ['「死了以後，會去哪裡？」', '很久很久以前，大家就在問這個問題了。']);
        await says(g, OWL, ['每一家的說法，都不一樣。', '這題沒有標準答案。你覺得呢？']);
        const W = x.where;
        const wh = await g.choose({
          key: 'where', who: OWL, prompt: W.prompt,
          opts: ag(g, W.opts).map(o => ({ v: o.v, l: o.l, sub: o.sub, icon: em(g, o.e) })),
          other: { l: '我們家的說法不一樣……', ph: '我們家覺得……' }
        });
        g.mem.where = wh.l;
        let gotUnknown = false;
        if (wh.v === 'idk') {
          await says(g, OWL, ['「我不知道」，是很誠實的回答。', '我活了八十年，也還不知道。']);
          g.note('布丁現在在哪裡？我說：我不知道。咕咕婆婆說，她活了八十年，也還不知道。');
          await g.sticker('unknown');
          gotUnknown = true;
        } else {
          const o = W.opts.find(z => z.v === wh.v);
          const head = o ? o.short : `我們家覺得：${wh.l}`;
          // 7–9 歲：題目先說出孩子剛剛選的，選項只放短短的「因為……」
          const why = await g.choose({
            who: OWL, prompt: Y(g, `你說：${head}。為什麼呢？點一個「因為……」。`, '你為什麼這樣想？'),
            opts: g.young ? ag(g, W.reasons).map(r => ({ v: r.v, l: r.y || r.l, icon: em(g, r.e) }))
              : ag(g, W.reasons).map(r => ({ v: r.v, l: r.v === 'feel' ? `${head}。${r.l}` : `${head}，${r.l}` })),
            other: { l: Y(g, '我想自己說……', '我有別的理由……'), ph: '因為……' }
          });
          await says(g, OWL, W.replies[o ? wh.v : 'other']);
          g.note(`布丁現在在哪裡？我覺得：${wh.l}。${why.v === '__other' ? `因為${why.l.replace(/^因為/, '')}` : W.reasons.find(r => r.v === why.v).l}。`);
          await g.sticker('reason');
        }

        // 快快和慢慢家的說法：不一樣，也都可以
        await says(g, 'kuai', ['我奶奶說，爺爺變成一棵大松樹了。', '所以我經過松樹，都會跟它說嗨。'], { note: '小聲' });
        await g.say('man', '……我們烏龜家……說……離開的……會回到海裡。');
        await g.say('man', '……我不知道……是不是真的。……可是……我喜歡這個說法。');
        await says(g, OWL, [`你看，三個人，${gotUnknown ? '有的有說法，有的還不知道' : '三種說法'}。`, '回家以後，可以問問家人：「我們家是怎麼想的？」']);
        await says(g, OWL, ['明天晚上，帶布丁的相簿來星星塔。', '我給你們看一樣東西。']);
      }
    },
    {
      id: 'draw', bonus: true, name: '星座連連看', mins: 3, pos: [316, 404], needs: ['night'], stickers: ['stars-draw'],
      desc: '小遊戲：把星星一顆一顆連起來，畫一個你自己的星座，再說說它讓你想起誰。',
      async run(g, x) {
        const d = x.draw;
        g.scene('stars-hill', 3);
        g.enter('kid', { x: 120, from: 'left' });
        g.enter(OWL, { x: 480, from: 'right', flip: true, pose: { lamp: true } });
        await says(g, OWL, ['很久以前，人們把星星連起來，畫成圖。', '這叫做「星座」。']);
        await g.say(OWL, '今天，你也來畫一個你自己的星座。');
        const sh = await g.choose({
          who: OWL, prompt: Y(g, '你想畫哪一個？', '你想畫哪一個星座？想念的、喜歡的都可以。'),
          opts: ag(g, d.shapes).map(s => ({ v: s.v, l: s.l, icon: em(g, s.e) }))
        });
        const shape = d.shapes.find(s => s.v === sh.v);
        await g.game('stars-connect', Object.assign({}, d, { shape: shape.v, label: shape.l }));
        const nm = await g.choose({
          who: OWL, prompt: '要幫它取什麼名字？',
          opts: [{ v: 'plain', l: `叫它「${shape.name}」` }],
          other: { l: '我想自己取名字……', ph: '它叫……' }
        });
        const name = nm.v === 'plain' ? shape.name : nm.l;
        let said;
        if (g.young) {
          // 7–9 歲不用打字：點一個就好，想自己說再按「我想自己說……」
          const r = await g.choose({
            who: OWL, prompt: `「${name}」讓你想起誰？`,
            opts: [{ v: 'dog', l: '想起布丁', icon: em(g, '🐶') }, { v: 'family', l: '想起我的家人', icon: em(g, '🏠') }, { v: 'quiet', l: '先放在心裡', icon: em(g, '🤫') }],
            other: { l: '我想自己說……', ph: '它讓我想起……' }
          });
          said = r.v === 'quiet' ? '' : r.v === '__other' ? r.l : r.l.replace(/^想起/, '');
        } else said = await g.write({ prompt: `「${name}」讓你想起誰，或想起什麼？寫一句，或說給旁邊的人聽。`, ph: '它讓我想起……', sayOut: true });
        await g.say(OWL, '每次抬頭，它都會在那裡。');
        g.note(`星座連連看：我畫了「${name}」。${said ? `它讓我想起：${said}` : g.young ? '它讓我想起的，我先放在心裡。' : '它讓我想起的，我說給旁邊的人聽了。'}`);
        await g.sticker('stars-draw');
      }
    },
    {
      id: 'album', main: true, no: 2, name: '布丁的相簿', mins: 5, pos: [252, 322], needs: ['night'], stickers: ['stars-life', 'stars-back'],
      desc: '在星星塔裡排好布丁的照片，再一直往前問：生命是從哪裡來的？',
      async run(g, x) {
        g.scene('stars-tower', 3);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('kuai', { x: 210, from: 'left' });
        g.enter('man', { x: 300, from: 'left' });
        g.enter(OWL, { x: 500, from: 'right', flip: true, pose: { lamp: true } });
        await says(g, null, ['第二天晚上，小問來到星星塔。', '他抱著布丁的相簿。']);
        g.emote('kid', 'sweat');
        await g.narr('一進門，相簿掉到地上，照片全都散開了。');
        await g.say(OWL, '別擔心，我們一起排回去。');
        const A2 = x.album;
        await g.game('stars-album', Object.assign({}, A2, { photos: ag(g, A2.photos) }));
        await says(g, OWL, ['你看，這是布丁的一生。', '出生、長大、變老，最後死了。', '每一個生命，都有開始，也有結束。']);
        g.note(`布丁的相簿：我把${cn(ag(g, A2.photos).length)}張照片，從布丁剛出生排到變老。`);
        await g.sticker('stars-life');

        // 往前問：那之前呢？
        g.emote('kid', '?');
        await g.say('kid', '那布丁出生以前，是從哪裡來的？');
        g.emote('kuai', '!');
        await g.say('kuai', '我知道！從布丁的媽媽肚子裡來的！');
        await g.say('man', '……那……布丁的媽媽……又是從哪裡來的？');
        await g.say('kuai', '從布丁的外婆……的外婆……的外婆……的外婆……', { note: '越說越長' });
        g.hop('kuai');
        await g.say('kuai', '哎呀，問不完啦！');
        await says(g, OWL, ['一直往前問：「那之前呢？」', '這是一個很厲害的問法。']);
        await says(g, OWL, ['最早最早的生命，是從哪裡來的？', '連大人也還在找。這題沒有標準答案。']);
        const O = x.origin;
        const or = await g.choose({ key: 'origin', who: OWL, prompt: O.prompt, opts: g.young ? yo(g, O.young) : ag(g, O.opts), other: { l: '我自己說……', ph: '我覺得……' } });
        await says(g, OWL, ['科學家說，最早的生命很小很小。', '小到眼睛看不見，住在海裡。', '它是怎麼開始的？科學家還在找。']);
        await says(g, OWL, ['也有很多家庭，用自己相信的故事來回答。', '大家都還在找。']);
        g.note(`最早最早的生命從哪裡來？我覺得：${or.l}。`);
        await g.sticker('stars-back');

        // 星星做的
        g.move(OWL, 460);
        await g.say(OWL, '最後，我告訴你們一個祕密。');
        g.fx('sparkle');
        await says(g, OWL, ['你的身體裡，有很小很小的東西。', '它們很久很久以前，是在星星裡做出來的。']);
        await g.say(OWL, '布丁也是。快快也是。慢慢也是。');
        g.emote('kuai', '!');
        await g.say('kuai', '所以我是星星做的？那我會發光嗎？', { note: '看自己的手' });
        await g.say('man', '……不會。……可是……很酷。');
        const fe = await g.choose({
          prompt: Y(g, '身體裡有星星做的東西。你覺得怎麼樣？', '聽到「我們身體裡，有星星做的東西」，你覺得怎麼樣？'),
          opts: g.young ? yo(g, [{ v: 'wow', l: '好神奇', sub: '因為我和星星有關係', e: '✨' }, { v: 'hmm', l: '有點想不通', sub: '因為星星那麼遠', e: '🤔' }])
            : ag(g, [{ v: 'wow', l: '很神奇，因為我和星星有關係' }, { v: 'hmm', l: '有點想不通，因為星星那麼遠' }, { v: 'more', l: '我還想多知道一點，因為我想知道是怎麼做的', old: true }])
        });
        await g.say('kid', '那我們和布丁，和星星……好像是一家人耶。', { note: '抬頭看' });
        g.note(`聽到「我們是星星做的」，我覺得：${fe.l}。`);
      }
    },
    {
      id: 'ring', bonus: true, name: '生命接力圈', mins: 3, pos: [334, 232], needs: ['album'], stickers: ['stars-ring'],
      desc: '小遊戲：種子、樹葉、蝴蝶……把卡片排成一個圈，看看結束的地方，是不是也有新的開始。',
      async run(g, x) {
        const r = x.ring;
        g.scene('stars-tower', 3);
        g.enter('kid', { x: 110, from: 'left' });
        g.enter(OWL, { x: 480, from: 'right', flip: true, pose: { lamp: true } });
        await g.say(OWL, '來，我給你看大自然裡的接力圈。');
        await g.game('stars-ring', Object.assign({}, r, { cycles: ag(g, r.cycles) }));
        if (g.young) await says(g, OWL, ['樹葉掉下來，變成了土。', '這題沒有標準答案。']);
        const q = await g.choose({
          who: OWL, prompt: Y(g, '你覺得，那片葉子是結束了，還是變成別的了？', '樹葉掉下來，變成了土。你覺得，那片葉子是「結束了」，還是「變成別的東西了」？這題沒有標準答案。'),
          opts: g.young ? yo(g, [{ v: 'end', l: '結束了', sub: '因為不會再長回樹上', e: '🍂' }, { v: 'change', l: '變成別的了', sub: '因為變成土，幫小樹長大', e: '🌱' }, { v: 'both', l: '兩個都是', sub: '因為結束了，也幫了別的生命', e: '🔄' }])
            : [{ v: 'end', l: '結束了，因為那片葉子不會再長回樹上' }, { v: 'change', l: '變成別的東西了，因為它變成土，幫新的樹長大' }, { v: 'both', l: '兩個都是，因為它結束了，也幫了別的生命' }]
        });
        await says(g, OWL, ['我看樹葉看了好多年。', '有時候這樣想，有時候那樣想。']);
        g.note(`生命接力圈：樹葉掉下來變成土，我覺得是：${q.l}。`);
        await g.sticker('stars-ring');
      }
    },
    {
      id: 'forever', bonus: true, old: true, name: '如果永遠不會結束', mins: 3, pos: [64, 300], needs: ['album'], stickers: ['stars-if'],
      desc: '挑戰小遊戲：想像一個什麼都不會結束的世界。會變得比較好，還是比較不好？',
      async run(g, x) {
        const f = x.forever;
        g.scene('stars-tower', 3);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('kuai', { x: 220, from: 'left' });
        g.enter(OWL, { x: 490, from: 'right', flip: true, pose: { lamp: true } });
        g.emote('kuai', '!');
        await says(g, 'kuai', ['我想到了！如果什麼都不會死，', '就不會有人難過了！']);
        await says(g, OWL, ['我們來玩「想像實驗」。', '不用真的做，只要在腦袋裡想。']);
        await says(g, OWL, ['想像一下：什麼都不會結束。', '每張卡片，你覺得會變好，還是變不好？']);
        const cases = g.young ? f.youngCases : f.cases;
        const marks = await g.game('stamp', {
          cases, host: OWL, labels: f.labels,
          intro: '會變好，還是變不好？選一個章，蓋下去！這題沒有標準答案。', fin: '交給咕咕婆婆 →',
          quips: ['嗯……', '記下了。', '有意思。', '下一張。', '喔？', '最後一張！']
        });
        const good = marks.filter(m => m === f.labels[0]).length, bad = marks.filter(m => m === f.labels[1]).length, mid = marks.length - good - bad;
        const tally = [good && `${good} 個「${f.labels[0]}」`, bad && `${bad} 個「${f.labels[1]}」`, mid && `${mid} 個「${f.labels[2] || '說不一定'}」`].filter(Boolean).join('、');
        await g.say(OWL, `你蓋了 ${tally}。`);
        await says(g, OWL, good && !bad && !mid ? ['你覺得全部都會變好。', '也有人覺得，有些事會變不好。'] : !good && (bad || mid) ? ['原來在你的想像裡，', '永遠不結束，不一定是好事。'] : ['原來，永遠不結束，', '有些地方好，有些地方不好。']);
        if (g.young) await g.say(OWL, '「珍惜」，就是覺得很寶貝，好好對待它。');
        const a = await g.choose({ who: OWL, prompt: Y(g, f.askY, f.ask), opts: g.young ? yo(g, f.young) : ag(g, f.opts), other: { l: '我自己說……' } });
        await says(g, 'kuai', ['……嗯。冰淇淋永遠吃不完的話，', '我好像就不會那麼想吃了。'], { note: '想了一下' });
        await says(g, OWL, ['很久以前的哲學家，也想過這個問題。', '我想了八十年，還在想。']);
        g.note(`想像實驗「如果永遠不會結束」：我覺得${a.l}。`);
        await g.sticker('stars-if');
      }
    },
    {
      id: 'jar', main: true, no: 3, name: '想念罐', mins: 5, pos: [118, 214], needs: ['album'], stickers: ['stars-miss', 'listen'],
      desc: '小問怕自己會忘記布丁。快快想到一個辦法：把記得的事，裝進罐子裡。',
      async run(g, x) {
        g.scene('stars-room', 2);
        g.enter('kid', { x: 150, from: 'left' });
        await g.narr('回到家，小問看著布丁的小床。小床空空的。');
        await g.say('kid', '我有時候會怕……', { note: '小聲' });
        await g.say('kid', '怕我會慢慢忘記布丁。');
        g.enter('kuai', { x: 290, from: 'left' });
        g.enter('man', { x: 400, from: 'right', flip: true });
        g.emote('kuai', '!');
        await g.say('kuai', '我知道！把記得的事，裝進罐子裡，就不會忘記了！');
        await g.say('kuai', '我從家裡拿了一個空罐子來！', { note: '舉起罐子' });
        const J = x.jar;
        const put = await g.game('stars-jar', Object.assign({}, J, { mems: ag(g, J.mems) }));
        g.prop('jar', g.A.starsJar(put.length + 1, 4), { x: 236, y: 108, w: 90, cls: 'pop stars-glow' });
        await g.narr('罐子亮了起來，照亮了布丁的小床。');
        let own;
        if (g.young) {
          // 7–9 歲不用打字：點一個就好
          const r = await g.choose({
            prompt: '你也有想念的人或動物嗎？沒有也沒關係。',
            opts: [{ v: 'family', l: '有，是家裡的人', icon: em(g, '👨‍👩‍👧') }, { v: 'pet', l: '有，是一隻動物', icon: em(g, '🐾') }, { v: 'quiet', l: '沒有，或現在不想說', icon: em(g, '🤫') }],
            other: { l: '我想自己說……', ph: '我想放進……' }
          });
          own = { quiet: '', family: '一顆星星，給我想念的家人', pet: '一顆星星，給我想念的動物' }[r.v] ?? r.l;
          if (r.v !== 'quiet') { g.fx('sparkle'); await g.say('kid', '那我們也幫他放一顆星星。'); }
        } else own = await g.write({ prompt: '你也有想念的人、動物或東西嗎？想放一顆星星給他的話，寫下來，或說給旁邊的人聽。沒有也沒關係。', ph: '我想放進……', sayOut: true });
        g.note(`想念罐：我放進了 ${put.length} 個關於布丁的回憶（${put.join('；')}）。${own ? `我還放進：${own}` : ''}`);
        await g.sticker('stars-miss');

        // 四拍討論：要不要去想？
        const b = x.fourbeat;
        await says(g, 'kuai', b.kuai1);
        await g.choose({ prompt: b.guessAsk, opts: b.guesses.map(o => ({ v: o.v, l: o.l, icon: em(g, o.e) })), other: { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '抱緊小橡、小聲' });
        await says(g, 'man', b.man1);
        const agr = await g.choose({
          multi: true, prompt: Y(g, b.agreeAskY, b.agreeAsk),
          opts: (g.young
            ? ag(g, b.agrees).map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}`, sub: o.t, icon: em(g, o.who === '快快' ? '🐿️' : '🐢') }))
            : ag(g, b.agrees).map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}：「${o.t}」` }))).concat([{ v: 'none', l: '兩個我都不同意', only: true, icon: em(g, '🙅') }]),
          other: { l: '我同意的是別的……' }
        });
        if (agr.v.includes('none')) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); await g.say('man', b.disagreeMan); }
        else if (!agr.v.some(v => /^慢慢/.test(v))) await g.say('man', b.disagreeMan);
        else if (!agr.v.some(v => /^快快/.test(v))) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
        else await g.say('man', '……謝謝你……兩邊……都認真聽完。');
        const mine = await g.choose({
          prompt: Y(g, '你覺得，想念是好事，還是會更難過？這題沒有標準答案。', '那你覺得，想念一個離開的人或動物，是好事，還是會讓人更難過？這題沒有標準答案。'),
          opts: g.young ? yo(g, [{ v: 'good', l: '是好事', sub: '因為想念讓我記得他', e: '💛' }, { v: 'sad', l: '會更難過', sub: '難過的時候，可以先休息', e: '😢' }, { v: 'both', l: '兩個都有', sub: '因為想念又暖又難過', e: '🌗' }])
            : [{ v: 'good', l: '是好事，因為想念可以讓我記得他' }, { v: 'sad', l: '會更難過，所以有時候先休息一下也可以' }, { v: 'both', l: '兩個都有，因為想念又暖又難過' }]
        });
        await g.say('kid', '我想……我會把罐子放在布丁的小床旁邊。', { note: '摸摸罐子' });
        g.note(`快快說「不想就不會難過」，慢慢說「想起來會難過，也會暖暖的」。我同意：${agr.l.replace(/(^|、)同意/g, '$1')}。想念是好事嗎？我覺得：${mine.l}。`);
        await g.sticker('listen');
      }
    },
    {
      id: 'light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [212, 112], needs: ['jar'], stickers: ['stars-word', 'question', 'stars-badge'], final: true,
      desc: '回到山坡上，對布丁座說一句心裡話，看一張哲學家卡片，再留下你自己的問題。',
      async run(g, x) {
        g.scene('stars-hill', 3);
        g.prop('dogsky', g.A.starsConstellation('dog'), { x: 300, y: 16, w: 190, cls: 'stars-twinkle' });
        g.enter('kid', { x: 120, from: 'left' });
        g.enter('kuai', { x: 240, from: 'left' });
        g.enter('man', { x: 350, from: 'left' });
        g.enter(OWL, { x: 500, from: 'right', flip: true, pose: { lamp: true } });
        await says(g, null, ['最後一個晚上，大家回到山坡上。', '布丁座還在老地方。']);
        if (g.young) await g.say(OWL, '有些人想念的時候，會對著星星說話。');
        const wd = await g.choose({ who: OWL, prompt: Y(g, x.word.promptY, x.word.prompt), opts: ag(g, x.word.opts).map(o => ({ v: o.v, l: g.young && o.y || o.l, icon: em(g, o.e) })), other: { l: '我想自己說……', ph: '布丁，……' } });
        if (wd.v === 'quiet') await g.say(OWL, '不想說，也沒關係。想念，可以放在心裡。');
        else { g.fx('sparkle'); await g.narr('風輕輕吹過山坡。布丁座的星星，好像亮了一點點。'); }
        g.note(wd.v === 'quiet' ? '對著布丁座，我把想說的話放在心裡。' : `對著布丁座，我說：「${wd.l}」`);
        await g.sticker('stars-word');

        // 哲學家卡片
        await g.say(OWL, '我年輕的時候，有人送我一張卡片。給你看。');
        await g.game('philo', g.young ? Object.assign({}, x.philo, { front: x.philo.frontY }) : x.philo);
        const p = await g.choose({ who: OWL, prompt: Y(g, '快樂的回憶，誰也拿不走。你同意嗎？', '伊比鳩魯說，快樂的回憶，誰也拿不走。你同意他嗎？'), opts: g.young ? yo(g, x.philo.young) : x.philo.opts });
        const chg = await g.choose({
          prompt: Y(g, '玩到現在，你的想法有沒有變？', '從看到布丁座到現在，你的想法有沒有改變？'),
          opts: g.young ? yo(g, [{ v: 'same', l: '沒有變', sub: '因為我本來就這樣想', e: '🙂' }, { v: 'bit', l: '變了一點', sub: '因為我聽到別人家的說法', e: '🔄' }])
            : ag(g, [{ v: 'same', l: '沒有變，因為我本來就這樣想' }, { v: 'bit', l: '變了一點，因為我聽到別人家的說法' }, { v: 'lot', l: '變很多，因為我想到以前沒想過的事', old: true }])
        });
        let where = '';
        if (!g.young && chg.v !== 'same') where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say(OWL, Y(g, '想法沒變，或變了一點，都很好。', '守住，或改一下，兩個都算完成。'));
        g.note(`哲學家卡片「${x.philo.name}」：${p.l}。我的想法${chg.l.split('，')[0]}${where ? `：${where}` : ''}。`);

        // 留下自己的問題
        await g.say('kuai', '我還有好多問題！可以寄給咕咕婆婆嗎？');
        await says(g, OWL, ['可以。留一個你還想問的問題。', '阿卡會幫我們送信。']);
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.emote(OWL, 'note');
        await g.say(OWL, '收到了。我會看著星星，好好想一想。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.say(OWL, '這顆小星星送給你。想念的時候，就把它拿出來看看。', { note: '從圍巾裡拿出一顆小星星' });
        await g.badge();
      }
    }
  ]
};
})();
