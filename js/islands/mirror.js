/* 鏡子島：只會問問題的老鏡子
   大問題「我真的了解自己嗎？」。概念：認識自己、蘇格拉底式提問、思想實驗（換到第幾樣，就不是原來的了？）。
   規矩：老鏡子說的每一句都是問句，它從來不說答案。故事和例子都是原創。 */
window.ISLANDS = window.ISLANDS || {};
window.ISLANDS.mirror = {
  id: 'mirror',
  no: 'No.03',
  sea: '第一片海域',
  name: '鏡子島',
  bigQuestion: '我真的了解自己嗎？',
  // tone / landmark 是 art-mirror.js 加的：淡紫色的島、山頂一面小立鏡
  isle: { shape: 'c', tone: 'mirror-lilac', landmark: 'mirror-glass', map: 'mirror' },
  host: 'mirror-glass',
  hostName: '老鏡子',
  badge: { id: 'mirror-badge', name: '清亮小鏡', note: '一面擦亮的小圓鏡，裡面有一個問號' },
  // 選項旁的小圖（只給眼睛看，不會被念出來）
  emo: e => e ? `<span class="ic mr-emo" aria-hidden="true">${e}</span>` : undefined,

  land: {
    narr: '歡迎來到鏡子島。島的正中間，站著一面很老很老的鏡子。',
    kuai: '我知道！我最了解我自己了！我是全世界最勇敢的松鼠。對吧，小橡？'
  },

  // 第一關：鏡子的三個問題（沒有對的答案，說真的就好）
  warmup: {
    young: [
      { q: '你最喜歡做什麼事？', opts: [{ l: '跑跑跳跳、玩遊戲', e: '🏃' }, { l: '畫畫、看書、做東西', e: '🎨' }] },
      { q: '你什麼時候會生氣？', opts: [{ l: '東西被拿走的時候', e: '🧸' }, { l: '玩遊戲輸了的時候', e: '🎲' }] },
      { q: '你覺得自己比較像哪一種動物？', opts: [{ l: '松鼠，喜歡動來動去', e: '🐿️' }, { l: '烏龜，喜歡慢慢來', e: '🐢' }] }
    ],
    old: [
      { q: '你最喜歡做什麼事？', opts: ['畫畫、做東西', '跑跑跳跳', '看書、聽故事', '跟朋友玩'], other: true,
        then: { q: '那件事，你是真的喜歡，還是因為大家都說它好玩？', opts: ['真的喜歡', '有一點是因為大家', '我沒想過耶'] } },
      { q: '你什麼時候會生氣？', opts: ['被冤枉的時候', '東西被拿走的時候', '輸了的時候', '我很少生氣'] },
      { q: '有沒有一件事，你很難說出口？', opts: ['有，可是我想先放在心裡', '好像沒有', '有，我可以說一點點'], write: 2 }
    ],
    idk: '我不知道',
    idkSay: '「我不知道」也是一句真話。你知道自己不知道，不是嗎？',
    idkSayYoung: '說「我不知道」，也是說真話，對不對？',
    keepSay: '放在心裡，也可以是誠實的，對不對？'
  },

  think: {
    prompt: '你覺得，你了解你自己嗎？',
    choices: [
      { id: 'yes', label: '很了解', sub: '我是怎樣的人，我最清楚', reasons: [
        { id: 'inside', label: '因為我每天都跟自己在一起' },
        { id: 'feel', label: '因為我的感覺只有我知道' },
        { id: 'like', label: '因為我知道自己喜歡什麼、討厭什麼' }
      ] },
      { id: 'part', label: '了解一部分', sub: '有些知道，有些還不知道', reasons: [
        { id: 'surprise', label: '因為我有時候會被自己嚇一跳' },
        { id: 'grow', label: '因為我一直在長大、在改變' },
        { id: 'others', label: '因為別人有時候比我更懂我' }
      ] },
      { id: 'no', label: '不太了解', sub: '我常常搞不懂自己', reasons: [
        { id: 'why', label: '因為我常常不知道自己為什麼那樣做' },
        { id: 'mood', label: '因為我的心情變來變去' }
      ] }
    ]
  },
  // 老鏡子追問理由（只問不說；10–13 歲多問一句 more）
  followups: {
    inside: { ask: '你也每天都跟你的後腦勺在一起。你看過自己的後腦勺嗎？', more: '天天在一起，就一定看得清楚嗎？',
      ans: ['沒看過，要用鏡子才看得到', '看過，在照片裡', '好像從來沒看過耶'], fit: ['shake', 'open', 'shake'],
      shake: ['你說，後腦勺要用鏡子才看得到。可是你原本覺得自己「很了解」。這兩個放在一起，會不會有一點打架呢？', '', '你說，好像從來沒看過自己的後腦勺。可是你原本覺得自己「很了解」。這兩個放在一起，會不會有一點打架呢？'] },
    feel: { ask: '有沒有一次，你以為自己在生氣？後來才發現，其實是難過？', more: '那一次，你知道自己的感覺嗎？',
      ans: ['有，好像有過', '沒有，我都分得清楚', '我不記得了'], fit: ['shake', 'keep', 'open'],
      shake: ['你說，好像有過一次，把難過當成了生氣。可是你原本覺得自己「很了解」。這兩個放在一起，會不會有一點打架呢？', '', ''] },
    like: { ask: '你小時候最喜歡的東西，現在還喜歡嗎？', more: '那你怎麼知道，現在喜歡的，以後也會喜歡？',
      ans: ['還是很喜歡', '沒那麼喜歡了', '有些還喜歡，有些不喜歡了'], fit: ['keep', 'open', 'open'] },
    surprise: { ask: '被自己嚇一跳，是哪一次呢？那一次，你做了什麼？', more: '如果你一點都不了解自己，還會被嚇一跳嗎？',
      ans: ['生氣的時候，突然好大聲', '害怕的時候，跑得好快', '做到一件以前不敢做的事'], fit: ['keep', 'keep', 'keep'] },
    grow: { ask: '你一直在長大、在變，對嗎？那你對自己的了解，也要跟著變嗎？', more: '昨天的你和今天的你，是同一個人嗎？',
      ans: ['要，跟著一起變', '不用，了解一次就好', '有些要，有些不用'], fit: ['keep', 'shake', 'keep'],
      shake: ['', '你說，對自己的了解，了解一次就好。可是你原本說，你一直在長大、在改變。這兩個放在一起，會不會有一點打架呢？', ''] },
    others: { ask: '別人說的你，一定是對的嗎？', more: '如果有人說你很兇，可是你知道，自己只是在害怕呢？',
      ans: ['不一定，他們只看到一下下', '對，因為他們看得到我', '有時候對，有時候不對'], fit: ['shake', 'keep', 'keep'],
      shake: ['你說，別人只看到你一下下。可是你原本說，別人有時候比你更懂你。這兩個放在一起，會不會有一點打架呢？', '', ''] },
    why: { ask: '你常常不知道，自己為什麼那樣做，對嗎？能發現這件事，算不算懂自己一點點？', more: '要怎麼做，才能知道多一點？',
      ans: ['算，懂了一點點', '不算，還是不知道', '我不確定'], fit: ['shake', 'keep', 'open'],
      shake: ['你說，能發現這件事，算懂了一點點。可是你原本覺得自己「不太了解」。這兩個放在一起，會不會有一點打架呢？', '', ''] },
    mood: { ask: '心情變來變去的時候，是誰發現它在變的？', more: '能發現心情在變，算不算了解自己？',
      ans: ['是我自己發現的', '是別人先發現的', '有時候是我，有時候是別人'], fit: ['shake', 'keep', 'open'],
      shake: ['你說，心情在變，是你自己發現的。可是你原本覺得自己「不太了解」。這兩個放在一起，會不會有一點打架呢？', '', ''] },
    other: { ask: '你說的這個理由，有沒有一個例子，剛好相反呢？', more: '找到相反的例子以後，你的理由還站得住嗎？',
      ans: ['有，我想得到一個', '沒有，我想不到', '我還要想一想'], fit: ['shake', 'keep', 'open'],
      shake: ['你說，想得到一個相反的例子。那你原本的理由，會不會有一點站不穩了呢？', '', ''] }
  },
  // 追問的回答撐住了原本的想法（fit: keep）：不再問要不要改，直接收尾
  holdSay: '這樣看來，你原本的想法還站得住。鏡子是不是更亮了？',
  // 聽完追問：立場＋因為（10–13 歲四個；7–9 歲用 youngStances，句子短、配小圖）
  stances: [
    { v: 'stay', l: '對，我還是覺得自己「{c}」，因為我的理由還在' },
    { v: 'change', l: '我想改一下，因為鏡子讓我想到新的情況' },
    { v: 'stay', l: '對，我還是覺得自己「{c}」，因為鏡子問的是別的情況', old: true },
    { v: 'change', l: '我想改一下，因為我本來就沒有很確定', old: true }
  ],
  youngStances: [
    { v: 'stay', l: '對，不改，因為我還是這樣想', e: '👍' },
    { v: 'change', l: '我想改，因為鏡子讓我想到別的', e: '🔄' }
  ],

  // 第二關：問到底（玩家當鏡子，只問問題）
  ladder: {
    host: 'mirror-glass', who: 'kuai',
    intro: '這次換你當鏡子。鏡子只問問題，不說答案。你想問快快什麼呢？',
    tip: '點一張問題卡。小心，有一張不是問題。',
    tipNext: '再點一張問題卡。小心，有一張不是問題。',
    askNext: '你還想問快快什麼呢？',
    okAsk: '這是一個問題，沒錯吧？',
    end: '問完了。快快有沒有看清楚自己一點呢？',
    rounds: [
      { say: '我是全世界最勇敢的松鼠！我什麼都不怕！', cards: [
        { k: 'def', q: '「勇敢」是什麼意思？', a: '勇敢就是……就是什麼都不怕啊！' },
        { k: 'ex', q: '可以說一次，你很勇敢的時候嗎？', a: '上次我從最高的樹枝跳下來！大家都在看！' },
        { k: 'tell', q: '你才不勇敢呢。', no: '這是答案，不是問題。換一張，好嗎？' }
      ] },
      { say: '反正我什麼都不怕，問什麼都一樣！', cards: [
        { k: 'counter', q: '那你怕不怕打雷？', a: '……打、打雷不算！打雷是天空太大聲！' },
        { k: 'know', q: '你怎麼知道，自己什麼都不怕？', a: '因為……我一直說我不怕啊。說久了，就是真的……吧？' },
        { k: 'tell', q: '你最勇敢了，不用再問了！', no: '這是替他說答案。換一張，好嗎？' }
      ] },
      { say: '……好啦。昨天晚上打雷，我抱著小橡，躲進被子裡。', cards: [
        { k: 'then', q: '那時候，你後來做了什麼？', a: '……我想到小橡的帽子還晾在外面。我還是跑出去收了。腿一直在抖。' },
        { k: 'feel', q: '躲在被子裡，是什麼感覺？', a: '心跳得好快。可是……小橡的帽子還在外面，我還是跑出去收了。' },
        { k: 'tell', q: '原來你是膽小鬼！', no: '叫他「膽小鬼」，不是在問他。換一張，好嗎？' }
      ] },
      { old: true, say: '所以……我到底是勇敢，還是不勇敢？', cards: [
        { k: 'def2', q: '怕了，還是去做，算不算勇敢？', a: '……咦？好像也算？那勇敢，不一定是「不怕」？' },
        { k: 'both', q: '一個人，可不可以又怕、又勇敢？', a: '又怕又勇敢……我昨天晚上，好像就是這樣！' },
        { k: 'tell', q: '我說你勇敢，你就是勇敢。', no: '這是你說了算，不是問快快。換一張，好嗎？' }
      ] }
    ]
  },
  kindToKuai: [
    { l: '謝謝你說出來', e: '🙏', say: '……嗯。說出來，好像沒有那麼可怕。' },
    { l: '我也怕打雷', e: '⛈️', say: '真的嗎？原來不是只有我……' },
    { l: '怕了還跑出去，很不容易', e: '💪', say: '……你這樣說，我的耳朵好熱。' }
  ],
  // 第二關：算不算勇敢？
  brave: {
    cases: [
      '從最高的樹枝跳下來，因為大家都在看',
      '很怕打雷，還是跑出去收小橡的帽子',
      '一點都不怕黑的貓頭鷹，晚上出門',
      '打破了花瓶，跑去說「對不起，是我弄的」',
      '朋友被笑的時候，說「不要這樣」',
      '很怕，就老實說「我不敢」'
    ],
    youngCases: [0, 1, 2, 3],
    rules: [
      { id: 'nofear', label: '勇敢就是一點都不害怕', e: '😎', counter: '那……一點都不怕黑的貓頭鷹……晚上出門……也算勇敢嗎？' },
      { id: 'scared', label: '勇敢就是害怕了，還是去做', e: '😰', counter: '……快快很怕高。……可是……大家在看……他就跳下來了。……這也算嗎？' },
      { id: 'right', label: '勇敢就是為了對的事，不怕被笑', e: '🙋', counter: '那……「對的事」……是誰……決定的呢？' }
    ],
    otherCounter: '可以……舉一個例子嗎？……再舉一個……剛好相反的？',
    // 7–9 歲聽完慢慢的問題：不用打字，想改就直接換一條
    youngRuleStances: [
      { v: 'keep', l: '不用改，因為我的規則還是對的' },
      { v: 'swap', l: '我想換一條，因為慢慢說得有道理' },
      { v: 'many', l: '勇敢不只一種，因為每次都不一樣' }
    ]
  },

  // 小遊戲：這個還是那個？
  pairs: {
    host: 'mirror-glass',
    intro: '我說兩樣，你很快地選一樣。兩樣都有，也可以選。你比較像哪一個呢？',
    ask: '你比較像哪一個呢？',
    mix: '兩樣都有', idk: '我不知道',
    title: '我的自畫像',
    pairs: [
      { a: '喜歡安靜', b: '喜歡熱鬧', ea: '🤫', eb: '🎉', ia: 'book', ib: 'party' },
      { a: '先做再想', b: '先想再做', ea: '🏃', eb: '🤔', ia: 'shoe', ib: 'think' },
      { a: '喜歡一個人玩', b: '喜歡一群人玩', ea: '🧸', eb: '👫', ia: 'bear', ib: 'friends' },
      { a: '早上精神最好', b: '晚上精神最好', ea: '☀️', eb: '🌙', ia: 'sun', ib: 'moon' },
      { a: '照計畫來', b: '想到什麼做什麼', ea: '📋', eb: '💡', ia: 'plan', ib: 'bulb', old: true },
      { a: '難過會說出來', b: '難過會放在心裡', ea: '🗣️', eb: '🤐', ia: 'talk', ib: 'heart', old: true }
    ],
    quips: {
      pick: ['是這樣啊？', '嗯，是這樣嗎？', '原來是這樣？', '喔，是嗎？', '真的嗎？', '是這樣啊？'],
      mix: ['兩樣都有一點，對嗎？', '兩樣都有，不是很有趣嗎？', '有時候這樣，有時候那樣，對嗎？'],
      idk: ['不知道，也是一句真話，對不對？', '還不知道，也沒關係，對嗎？']
    },
    end: '這張自畫像，像不像你呢？',
    // 「像不像」就在自畫像下面回答（最後一個是「少了東西」）
    likes: ['很像', '有一點像', '少了好多東西'],
    likeSay: { whole: '一張卡片，裝得下一整個人嗎？', miss: '少了什麼呢？', missYoung: '少了什麼呢？說給旁邊的人聽，好嗎？', again: '下次再來玩，自畫像會不會不一樣呢？' },
    write: { prompt: '寫一句自畫像上沒有的你。', ph: '我其實也是一個……的人', sayOut: true }
  },

  // 小遊戲：三面鏡子
  eyes: {
    host: 'mirror-glass',
    intro: '每個人說的快快，都不一樣。他們是在什麼時候看到的呢？',
    headV: '先點一句話', headM: '再點他看到的那一刻',
    views: [
      { id: 'thunder', who: 'man', t: '快快很膽小。' },
      { id: 'hat', who: 'kid', t: '快快很勇敢。' },
      { id: 'shout', who: 'mirror-hermit', t: '快快很吵。' },
      { id: 'tree', who: 'kuai', t: '我是全世界最勇敢的松鼠！', old: true }
    ],
    moments: [
      { id: 'thunder', t: '打雷的晚上，躲在被子裡發抖', art: 'thunder' },
      { id: 'hat', t: '雷雨裡跑出去，收小橡的帽子', art: 'hat' },
      { id: 'shout', t: '在潮池邊大喊「我知道！我知道！」', art: 'shout' },
      { id: 'tree', t: '從最高的樹枝跳下來，大家都在看', art: 'tree', old: true }
    ],
    oks: ['找到了，原來是這一刻，對嗎？', '又找到一個，對不對？'],
    okOne: '只剩最後一個了，找得到嗎？',
    hint: '不是這一刻喔。再找一張，好嗎？',
    end: '那麼，哪一個才是真正的快快呢？',
    // 就在連好的卡片下面回答
    reals: ['都是真的，只是不同的時候', '要看他大部分的時候是怎樣', '要問快快自己才知道'],
    realOther: { l: '我自己說……', ph: '我覺得……' }
  },

  // 第三關：阿殼換到第幾樣，就不是阿殼了？
  swap: {
    host: 'mirror-glass',
    intro: '阿殼會一點一點改變。這題沒有標準答案。每變一次，我就問你：他還是阿殼嗎？',
    ask: '他還是阿殼嗎？',
    btns: [{ k: 'same', l: '還是阿殼', short: '還是' }, { k: 'not', l: '不是阿殼了', short: '不是了' }, { k: 'unsure', l: '說不準', short: '說不準' }],
    steps: [
      { t: '他換了一個新殼：粉紅色的茶杯。', art: { shell: 'cup' } },
      { t: '大家開始叫他「阿杯」。', art: { shell: 'cup', tag: '阿杯' } },
      { t: '他本來很怕水，後來變得超愛游泳。', art: { shell: 'cup', tag: '阿杯', swim: true } },
      { t: '他長得好大好大，大到要住進水桶裡。', art: { shell: 'bucket', tag: '阿杯', swim: true, big: true } },
      { t: '他忘記了以前在潮池的所有事。', art: { shell: 'bucket', tag: '阿杯', swim: true, big: true, forget: true }, old: true },
      { t: '他變得一點都不在乎朋友，只在乎他的殼。', art: { shell: 'bucket', tag: '阿杯', swim: true, big: true, forget: true, cold: true }, old: true }
    ],
    quips: {
      same: ['還是阿殼？那是什麼沒有變呢？', '還是阿殼？有什麼一直沒變呢？', '那還有什麼，是一樣的呢？'],
      not: ['不是了嗎？是哪一樣不見了呢？', '那現在的他，是誰呢？', '是這一樣特別重要嗎？'],
      unsure: ['說不準，也是一個誠實的答案，不是嗎？', '還要知道什麼，才說得準呢？', '如果問阿殼自己，他會怎麼說呢？']
    },
    lineAt: '你在第 {n} 次改變的時候，覺得他不是阿殼了。',
    noLine: '換了這麼多，你還是覺得，他沒有變成別人。',
    end: '你覺得，是哪一樣東西，讓阿殼是阿殼的呢？'
  },
  core: {
    prompt: '那你呢？你覺得，哪一樣東西換掉了，你就不是你了？',
    opts: [
      { v: 'memory', l: '我記得的事。全部忘光，我就不是我了', e: '💭', counter: '那……你忘了三歲時候的事，三歲的你，就不是你了嗎？' },
      { v: 'heart', l: '我在乎的人和事。不在乎了，我就不是我了', e: '❤️', old: true, counter: '你小時候最在乎的玩具，現在可能沒那麼在乎了。那時候的你，跟現在的你，不是同一個人嗎？' },
      { v: 'body', l: '我的身體。換掉身體，我就不是我了', e: '🧍', counter: '你的身體一直在長大。頭髮、指甲剪掉了，又會長出來。去年的身體，跟現在一樣嗎？' },
      { v: 'nothing', l: '換什麼都沒關係，我還是我', e: '😊', counter: '那如果你變成一棵樹呢？還是你嗎？' }
    ],
    otherCounter: '可以舉一個例子嗎？那個東西換掉以後，會發生什麼事？',
    after: ['我還是原來的想法', '我覺得要好幾樣加起來才算', '我還在想，還不確定']
  },

  // 小遊戲：往心裡走三步
  steps: {
    host: 'mirror-glass',
    ask1: '我們往心裡走三步。第一步：你很喜歡做什麼呢？',
    ask2: '第二步：你為什麼喜歡「{a}」呢？',
    ask2Stuck: '說不出來也沒關係。猜猜看，你會喜歡一件事，通常是為什麼呢？',
    ask3: '最後一步：再往裡面想，你心裡最想要的是什麼呢？',
    stuck: '我說不出來', stuckStart: '一件我說不出來的事',
    starts: [
      { id: 'draw', l: '畫畫、做東西', e: '🎨' }, { id: 'play', l: '跟朋友玩', e: '👫' }, { id: 'run', l: '跑跑跳跳、運動', e: '🏃' },
      { id: 'read', l: '看書、聽故事', e: '📚' }, { id: 'game', l: '玩遊戲', e: '🎲' }
    ],
    valueE: { '我想跟別人在一起': '👫', '我想變得更厲害': '💪', '我想開開心心的': '😄', '我想自由自在': '🕊️', '我想被看見': '👀', '我想知道更多': '🔍', '我想安安心心的': '🏠' },
    whys: {
      draw: ['因為可以做出世界上沒有的東西', '因為做好的時候很開心', '因為大人會稱讚我'],
      play: ['因為一個人很無聊', '因為可以一起大笑', '因為朋友會聽我說話'],
      run: ['因為跑起來像在飛', '因為我想跑得比別人快', '因為流汗很舒服'],
      read: ['因為可以去別的世界', '因為可以知道好多事', '因為很安靜'],
      game: ['因為贏了很開心', '因為可以一直挑戰', '因為可以跟朋友一起玩'],
      other: ['因為做的時候很開心', '因為做完覺得自己很厲害', '因為可以跟別人在一起']
    },
    youngStarts: ['play', 'run', 'draw'],
    youngValues: ['我想跟別人在一起', '我想變得更厲害', '我想開開心心的'],
    values: ['我想自由自在', '我想跟別人在一起', '我想變得更厲害', '我想被看見', '我想知道更多', '我想安安心心的'],
    endFound: '原來在你心裡最裡面的，是「{c}」嗎？',
    endStuck: '說不出來，也是走到底了，不是嗎？',
    // 走到最裡面時，就在走過的路下面回答
    knows: ['我早就知道了', '我以前沒發現', '我還想再走一次']
  },

  // 第四關：四拍討論
  fourbeat: {
    kuai1: '我想通了！別人說的都不算！只有我自己，最懂我自己！',
    guessAsk: '猜猜看，快快為什麼這樣想？',
    guesses: ['他怕別人說他膽小', '他今天被問了好多問題，有點累'],
    kuai2: '……都有一點啦。被別人說「膽小」，很難受。',
    man1: '……自己……很重要。可是……有時候……朋友……看得到……你自己……看不到的地方。……像你的……後腦勺。',
    agreeAsk: '你同意誰的哪一部分？可以兩邊都點。',
    youngAgreeAsk: '你覺得誰說得比較有道理？',
    youngAgrees: [
      { v: 'kuai', l: '我同意快快：我的感覺，我自己最知道' },
      { v: 'man', l: '我同意慢慢：朋友看得到我看不到的地方' },
      { v: 'both', l: '兩個都有道理' }
    ],
    agrees: [
      { who: '快快', t: '被別人亂說，很難受' },
      { who: '快快', t: '我的感覺，我自己最知道' },
      { who: '慢慢', t: '朋友看得到我看不到的地方' }
    ],
    disagreeKuai: '你不同意我，可是你有聽懂我在說什麼。',
    disagreeMan: '你……不同意我……可是……你有聽懂我。'
  },
  philo: {
    name: '蘇格拉底',
    host: 'mirror-glass',
    front: '兩千四百年前，希臘有一位哲學家，叫蘇格拉底。哲學家，就是很愛想問題的人。他每天在市場裡，找人問問題：「什麼是勇敢？」「你怎麼知道？」他說：「我知道的，其實很少。」',
    older: '那時候，有一座神殿的門口刻著一句話：「認識你自己。」蘇格拉底覺得，要認識自己，就要一直問自己問題、檢查自己的想法。中國的老子也說：「知人者智，自知者明。」了解別人是聰明，了解自己，才是真的看得清楚。',
    back: '你同意他嗎？',
    opts: ['同意，因為問自己問題，會發現新的事', '不同意，因為有些事做了就知道，不用一直問', '同意一部分，因為有時候要問，有時候不用'],
    youngOpts: ['同意，因為問一問，會發現新的事', '不同意，因為有些事做了就知道', '一半一半，因為有時候要問、有時候不用']
  },

  // 帶回家的問題
  takeHome: {
    title: '鏡子的問題單',
    qs: [
      '用三個詞說說「我是怎樣的人」。再請大人也用三個詞說說你。哪裡一樣、哪裡不一樣？',
      '有沒有一次，你被自己的反應嚇一跳？',
      '大人分享：小時候的你，和現在的你，哪裡一樣、哪裡不一樣？',
      '「害怕了還是去做」算不算勇敢？有沒有例外？',
      '如果可以問鏡子一個關於自己的問題，你會問什麼？'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '島中間有一面只會問問題的老鏡子，回答得越誠實，鏡面上的霧就越淡。快快以為自己「什麼都不怕」，被孩子用一張張問題卡問出了打雷時的害怕，也發現自己其實是「怕了還去做」；寄居蟹阿殼一直換殼、換名字，大家一起想：換到哪裡，就不是原來的他了？整座島不告訴孩子「你是怎樣的人」，只練習問自己問題，也練習不替別人說答案、不幫人貼標籤。',
    moreQs: ['別人眼中的你，和你自己看到的你，哪一個比較準？', '如果你忘了所有以前的事，你還是你嗎？', '你最近一次說「我不知道」，是什麼時候？說出口難不難？'],
    concepts: [
      ['認識你自己', '古希臘德爾菲神殿刻著「認識你自己」。蘇格拉底（Socrates）把它當成一輩子的功課。他認為人最常犯的錯，是以為自己知道其實不知道的事，所以他說自己唯一的智慧，是知道自己知道得很少。島上老鏡子歡迎孩子說「我不知道」，就是這個意思。'],
      ['蘇格拉底式提問', '不直接給答案，而是一個問題接一個問題：「你說的勇敢是什麼意思？」「可以舉個例子嗎？」「有沒有例外？」讓對方自己發現想法裡的漏洞。柏拉圖的對話錄《拉凱斯篇》裡，蘇格拉底就這樣和兩位將軍討論「什麼是勇敢」。陪孩子時，大人可以當那面鏡子：多問，少說，也不幫孩子貼標籤。'],
      ['自知者明', '《老子》第三十三章：「知人者智，自知者明。」了解別人是聰明，了解自己才是真的清楚。島上的「三面鏡子」小遊戲，讓孩子發現每個人只看到別人的某一刻，連自己看自己也是。'],
      ['思想實驗：換到第幾樣？', '寄居蟹阿殼一直換殼、換名字，最後連以前的事都忘了。這和「忒修斯之船」是同一類思想實驗：一樣一樣換掉，到哪裡就不是原來的了？沒有標準答案，重點是說出「我覺得是記憶／在乎的事／身體……讓我是我」，再找例子考考自己的想法。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: 'mirror-glass',
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '我自己': ['為什麼我有時候會不懂自己？', '如果我變成另一個人，我會發現嗎？', '我怎麼知道自己是真的喜歡，還是跟著大家？', '別人沒看過的我，算不算真的我？'],
      '勇敢': ['為什麼有人怕的東西，別人一點都不怕？', '如果什麼都不怕，還需要勇敢嗎？', '我怎麼知道自己是勇敢，還是只是想耍帥？', '說出「我不敢」，算不算一種勇敢？'],
      '改變': ['為什麼人會長大、會改變？', '如果我忘了以前的事，我還是我嗎？', '我怎麼知道十年後的我，會喜歡什麼？', '換了名字，算不算變成另一個人？'],
      '別人眼中的我': ['為什麼別人看到的我，跟我想的不一樣？', '如果大家都說我很兇，我就是很兇嗎？', '我怎麼知道朋友說的是真心話？', '聽別人說我，算不算認識自己的一種方法？']
    },
    letters: [
      '我把你的問題送到鏡子島。老鏡子照了三天三夜。它請我回你一個問題：今天的你，知道了什麼昨天還不知道的事？',
      '阿殼看了你的問題，又換了一次殼。他想問你：哪一樣東西最像你？為什麼？',
      '快快看了你的問題，說要先問問小橡。小橡沒有回答，因為它是一顆橡實。快快想問你：你上次被自己嚇一跳，是什麼時候？'
    ]
  },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。 */
  levels: [
    {
      id: 'mirror-fog', main: true, no: 1, name: '霧濛濛的鏡子', mins: 5, pos: [228, 414], stickers: ['mirror-honest', 'reason', 'hold', 'change'],
      desc: '鏡子島上有一面老鏡子，它從來不回答，只會問問題。答得越真，鏡子就越清楚。',
      async run(g, x) {
        const W = x.warmup;
        const before = g.mem.choice && x.think.choices.find(o => o.id === g.mem.choice);
        g.scene('mirror-shore', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 210, from: 'left' });
        await g.narr('歡迎來到鏡子島。島的中間，有一面很老很老的鏡子。聽說，它只會問問題。');
        g.emote('kuai', '!');
        await g.say('kuai', '我知道！那是魔鏡！問它誰最厲害，它就會說出來！');
        if (before) await g.say('kid', `上次來，我說我對自己「${before.label}」。這次會不一樣嗎？`, { note: '想起上次' });

        g.clearCast();
        g.scene('mirror-hall', 0);
        g.enter('mirror-glass', { x: 440, pose: { fog: 3 } });
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('kuai', { x: 250, from: 'left' });
        await g.narr('鏡子上有一層厚厚的霧。什麼都照不出來。');
        g.hop('kuai');
        await g.say('kuai', '鏡子鏡子，誰是全世界最勇敢的松鼠？是我，對吧？');
        await g.say('mirror-glass', '你上一次害怕，是什麼時候？');
        g.emote('kuai', 'sweat');
        await g.say('kuai', '我、我才不會害怕！我什麼都不怕！', { note: '抱緊小橡' });
        g.emote('mirror-glass', 'dots');
        await g.narr('鏡子上的霧，變得更厚了。');
        await g.say('kuai', '奇怪的鏡子！我要去跟慢慢說！');
        g.leave('kuai');
        g.move('kid', 250);
        await g.say('kid', '……換我試試看。');
        if (!g.young) {
          await g.say('mirror-glass', '你是誰？');
          await g.say('kid', '我是小問。');
          await g.say('mirror-glass', '「小問」是你的名字。那「你」，是誰呢？');
          g.emote('kid', '?');
          await g.say('kid', '……我從來沒想過，要怎麼回答這個。');
        }
        await g.narr(g.young ? '鏡子要問你三個問題。沒有對錯。你真的怎麼想，就選哪一個。' : '鏡子要問你三個問題。沒有對的答案，也不用說給誰聽。答得越真，霧就越淡。');

        const qs = g.young ? W.young : W.old;
        const said = [];
        let fog = 3, idk = 0;
        for (let i = 0; i < qs.length; i++) {
          const q = qs[i];
          const opts = q.opts.map(z => typeof z === 'string' ? { v: z, l: z } : { v: z.l, l: z.l, icon: x.emo(z.e) })
            .concat([{ v: '__idk', l: W.idk, icon: g.young ? x.emo('🤔') : undefined }]);
          const a = await g.choose({ who: 'mirror-glass', prompt: q.q, opts, other: q.other && !g.young ? { l: '我自己說……', ph: '我……' } : null });
          let ans = a.l;
          if (a.v === '__idk') { idk++; await g.say('mirror-glass', g.young ? W.idkSayYoung : W.idkSay); }
          else if (q.write !== undefined && a.v === q.opts[q.write]) {
            const t = await g.write({ prompt: '說一點點就好。也可以說給旁邊的人聽。', ph: '我……', sayOut: true });
            ans = t || '（我說給旁邊的人聽了）';
          } else if (q.write !== undefined && a.v === q.opts[0]) await g.say('mirror-glass', W.keepSay);
          if (q.then && a.v !== '__idk') {
            const t = await g.choose({ who: 'mirror-glass', prompt: q.then.q, opts: q.then.opts.concat([W.idk]) });
            ans += `（${t.l}）`;
          }
          said.push(`${q.q} ${ans}`);
          fog = Math.max(1, 3 - (i + 1));
          if (i === qs.length - 1) fog = 1;
          g.pose('mirror-glass', { fog }); g.fx('sparkle');
          if (i < qs.length - 1) await g.narr(['霧淡了一點。', '霧又淡了一點。'][i]);
        }
        await g.narr('霧散了一大半。鏡子裡，出現了小問的樣子。');
        g.note(`老鏡子問了我 ${qs.length} 個問題：${said.join('；')}${idk ? `。我說了 ${idk} 次「我不知道」` : ''}。`);
        await g.sticker('mirror-honest');

        if (g.young) {
          await g.say('mirror-glass', '再問你一題，好嗎？這一題沒有標準答案。每個人選的，可以不一樣，不是嗎？');
          // 「了解自己」第一次出現，先用孩子的話說一次
          await g.say('kid', '「了解自己」，就是知道自己喜歡什麼、會怕什麼吧？');
        } else {
          await g.say('mirror-glass', '那我想再問你一個，可以嗎？');
          await g.say('mirror-glass', '這一題沒有標準答案。你真的怎麼想，就選哪一個，好嗎？');
        }
        const c = await g.choose({
          key: 'choice', who: 'mirror-glass', prompt: x.think.prompt, big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons['mirror-' + o.id] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);
        // 7–9 歲：題目已經說了「很了解」，選項只念「因為……」，比較短
        const reasonAsk = cc => g.young ? `為什麼你覺得自己「${cc.label}」呢？` : `你覺得自己「${cc.label}」。為什麼呢？`;
        const reasonOpts = cc => cc.reasons.map(o => ({ v: o.id, l: g.young ? o.label : `${cc.label}，${o.label}`, why: o.label }));
        const r = await g.choose({
          key: 'reason', prompt: reasonAsk(ch), opts: reasonOpts(ch),
          other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
        });
        const why = r.v === '__other' ? r.l : ch.reasons.find(o => o.id === r.v).label;
        g.mem.reason = why;
        g.note(`我對自己「${ch.label}」，${why}。`);
        await g.sticker('reason');

        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        // 先讓孩子回答鏡子的新問題，不要一問完就跳到「要不要改想法」（題目會由老鏡子念出來）
        const fa = await g.choose({ who: 'mirror-glass', prompt: f.ask, opts: f.ans, other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`老鏡子問我：「${f.ask}」我說：${fa.l}。`);
        await g.say('mirror-glass', `「${fa.l}」。原來你是這樣想的，對嗎？`);
        // 回答跟原本的想法合不合（fit）：keep 撐住了 → 不再問改不改；shake 有矛盾 → 先說出矛盾再問；open／自己打字 → 照舊
        const ai = f.ans.indexOf(fa.v), fit = (ai >= 0 && f.fit && f.fit[ai]) || 'open';
        if (fit === 'keep') {
          g.pose('mirror-glass', { fog: 0, glow: true }); g.fx('sparkle');
          await g.say('mirror-glass', x.holdSay);
          g.note('被鏡子追問之後，我守住了原本的想法。');
          await g.sticker('hold');
        } else {
        if (!g.young && f.more) await g.say('mirror-glass', `再多想一步：${f.more}這個不用回答我，放在心裡想就好，好嗎？`);
        // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
        if (fit === 'shake' && f.shake && f.shake[ai]) {
          await g.say('mirror-glass', f.shake[ai]);
          await g.say('mirror-glass', g.young ? `你說：「${why}。」對嗎？不改，或改一改，都可以，不是嗎？` : '想了剛剛的問題以後，你還是這樣覺得嗎？守住或改，都可以，只要說得出為什麼，不是嗎？');
        } else if (g.young) {
          await g.say('mirror-glass', `我們回到剛剛那一題，好嗎？你說你對自己「${ch.label}」，對嗎？`);
          await g.say('mirror-glass', `你說：「${why}。」對嗎？不改，或改一改，都可以，不是嗎？`);
        } else {
          await g.say('mirror-glass', `我們回到剛剛的問題，好嗎？你剛剛選了「${ch.label}」，理由是「${why}」，對嗎？`);
          await g.say('mirror-glass', '想了剛剛的問題以後，你還是這樣覺得嗎？守住或改，都可以，只要說得出為什麼，不是嗎？');
        }
        const sts = g.young ? x.youngStances : x.stances;
        const st = await g.choose({
          key: 'stance', prompt: g.young ? `現在，你還是覺得自己「${ch.label}」嗎？` : `你還是覺得自己「${ch.label}」嗎？`,
          opts: sts.map((o, i) => ({ v: o.v + i, l: o.l.replace('{c}', ch.label), icon: x.emo(o.e) }))
        });
        if (/^stay/.test(st.v)) {
          g.pose('mirror-glass', { fog: 0, glow: true }); g.fx('sparkle');
          await g.say('mirror-glass', g.young ? '你沒有改，也說得出為什麼。鏡子是不是更亮了？' : '你守住了，也說出了為什麼。鏡子是不是更亮了？');
          g.note(`被鏡子追問之後，${st.l}。`);
          await g.sticker('hold');
        } else {
          const rest = x.think.choices.filter(o => o.id !== ch.id);
          const nc = await g.choose({ prompt: '你想改成哪一個？', opts: rest.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons['mirror-' + o.id] })) });
          g.mem.choice = nc.v;
          const nch = x.think.choices.find(o => o.id === nc.v);
          const nr = await g.choose({
            prompt: reasonAsk(nch), opts: reasonOpts(nch),
            other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
          });
          const nwhy = nr.v === '__other' ? nr.l : nch.reasons.find(o => o.id === nr.v).label;
          g.mem.reason = nwhy;
          g.pose('mirror-glass', { fog: 0, glow: true }); g.fx('sparkle');
          await g.say('mirror-glass', '你改了，也說得出為什麼改。鏡子是不是更亮了？');
          g.note(`被鏡子追問之後，${st.l.replace(/，因為/, '。因為')}。我改成「${nch.label}」，${nwhy}。`);
          await g.sticker('change');
        }
        }
        await g.narr('遠遠的，快快在大叫：「慢慢！那面鏡子一直問我問題！」');
      }
    },
    {
      id: 'mirror-pairs', bonus: true, name: '這個還是那個', mins: 3, pos: [332, 392], needs: ['mirror-fog'], stickers: ['mirror-portrait'],
      desc: '小遊戲：鏡子說兩樣，你很快地選一樣。選完，會變成一張你的自畫像。',
      async run(g, x) {
        g.scene('mirror-hall', 0);
        g.enter('mirror-glass', { x: 440, pose: { fog: 3 } });
        g.enter('kid', { x: 130, from: 'left' });
        await g.say('mirror-glass', '要不要玩一個很快的遊戲？');
        await g.say('kid', '好啊！');
        const P = x.pairs;
        const res = await g.game('mirror-pairs', Object.assign({}, P, { pairs: P.pairs.filter(p => !p.old || !g.young) }));
        g.pose('mirror-glass', { fog: 0, glow: true });
        // 「像不像你」和 10–13 歲寫的那一句，都在小遊戲的自畫像下面完成（看得到自畫像）
        const like = res.like, more = res.more || '';
        // 7–9 歲說「少了好多東西」：自畫像畫面上問了「少了什麼」，這裡再接「下次再來玩」
        if (g.young && like === P.likes[P.likes.length - 1]) await g.say('mirror-glass', P.likeSay.again);
        const mix = res.picks.filter(p => p.v === 'mix').length;
        await g.say('kid', mix ? `我選了 ${mix} 次「${P.mix}」。原來我不只一種樣子。` : '原來我是這樣的人……嗎？');
        g.note(`我的自畫像：${res.lines.join('；')}。我覺得${like}${more ? `。還有：${more}` : ''}。`);
        await g.sticker('mirror-portrait');
      }
    },
    {
      id: 'mirror-brave', main: true, no: 2, name: '快快最勇敢？', mins: 5, pos: [126, 322], needs: ['mirror-fog'], stickers: ['mirror-ask', 'stamp'],
      desc: '快快說自己什麼都不怕。這次換你當鏡子：只問問題，幫他看清楚自己。',
      async run(g, x) {
        g.scene('mirror-shore', 1);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 260, from: 'right' });
        g.enter('man', { x: 470, from: 'right', flip: true });
        g.emote('kuai', '!');
        await g.say('kuai', '那面鏡子好奇怪！它一直問我，上次害怕是什麼時候！');
        await g.say('man', '……那……你上次……害怕……是什麼時候？');
        g.hop('kuai');
        await g.say('kuai', '連你也這樣！');
        await g.say('man', '……我不是……說你膽小。……我只是……想知道。');
        g.emote('kid', '!');
        await g.say('kid', '我有一個辦法！我們像鏡子一樣，只問問題，不說答案。');
        await g.say('kid', '像這樣：「你為什麼這樣想？」這是問題。', { note: '示範一次' });
        await g.say('kid', '「你才不勇敢呢。」這不是問題。這是替他說答案。');
        const L = x.ladder;
        const log = await g.game('mirror-ladder', Object.assign({}, L, { rounds: L.rounds.filter(r => !r.old || !g.young) }));
        g.pose('kuai', {});
        await g.say('kuai', '我一直以為，勇敢就是不怕。原來，我沒有很懂我自己。', { note: '小聲' });
        const k = await g.choose({ prompt: '快快說出了怕打雷。你想回他什麼？', opts: x.kindToKuai.map(o => ({ v: o.l, l: o.l, icon: x.emo(o.e) })), other: g.young ? null : { l: '我自己說……' } });
        g.emote('kuai', 'heart');
        await g.say('kuai', (x.kindToKuai.find(o => o.l === k.v) || {}).say || '……謝謝你。');
        const wrong = log.reduce((s, l) => s + l.wrong, 0);
        g.note(`我當鏡子問快快：${log.map(l => `「${l.q}」`).join('、')}。${wrong ? `有 ${wrong} 次先拿到不是問題的卡，換了一張。` : ''}我跟快快說：「${k.l}」。`);
        await g.sticker('mirror-ask');

        const B = x.brave;
        const cases = g.young ? B.youngCases.map(i => B.cases[i]) : B.cases;
        await g.say('man', '……那……我們來……想一想。……哪些……算勇敢？');
        await g.say('man', '……每張卡片……是一件事。……算勇敢……就蓋「算勇敢」。……有時候算、有時候不算……就蓋「看情況」。');
        const marks = await g.game('stamp', {
          cases, host: 'man', labels: ['算勇敢', '不算', '看情況'],
          intro: '算不算勇敢？……選一個章……蓋下去。', fin: '交給慢慢 →',
          quips: ['嗯……', '記下了……', '有意思……', '下一張……', '喔？', '最後一張……']
        });
        const maybe = marks.filter(m => m === '看情況').length;
        await g.say('man', maybe >= 2 ? `……你蓋了 ${maybe} 個……「看情況」。……那是……看什麼情況呢？` : '……蓋好了。……嗯。');
        await g.say('man', '……這一題……沒有……標準答案。……每個人……想的……可以不一樣。');
        const rule = await g.choose({
          key: 'rule', who: 'man', prompt: '那你覺得，怎樣才算勇敢？',
          opts: B.rules.map(o => ({ v: o.id, l: o.label, icon: x.emo(o.e) })),
          other: g.young ? null : { l: '我自己訂一條規則……', ph: '勇敢是……' }
        });
        g.emote('man', '?');
        await g.say('man', rule.v === '__other' ? B.otherCounter : B.rules.find(o => o.id === rule.v).counter);
        const rs = await g.choose({
          key: 'ruleStance', prompt: '聽完慢慢的問題，你覺得呢？',
          opts: g.young ? B.youngRuleStances
            : [{ v: 'keep', l: '我的規則不用改，因為它還是對的' }, { v: 'edit', l: '我想改一改規則，因為慢慢說的有道理' }, { v: 'many', l: '我覺得勇敢不只一種，因為每次情況都不一樣' }]
        });
        let ruleText = rule.l;
        if (rs.v === 'swap') {
          // 7–9 歲不用打字：直接點另一條規則
          const nr = await g.choose({ who: 'man', prompt: '……你想……換成哪一條？', opts: B.rules.filter(o => o.id !== rule.v).map(o => ({ v: o.id, l: o.label, icon: x.emo(o.e) })) });
          ruleText += ` → 換成：${nr.l}`;
        }
        if (rs.v === 'edit') {
          const t = await g.write({ prompt: '把規則改一改：勇敢是……', ph: g.young ? '勇敢是……' : '勇敢是……，可是要……', sayOut: true });
          ruleText += t ? ` → 改成：${t}` : '（我用說的改了規則）';
        }
        if (rs.v === 'many') ruleText += '（勇敢可能不只一種）';
        await g.say('man', '……「什麼是勇敢」……兩千多年前……就有人……在問了。……到現在……還在問。', { note: '慢慢眨眼' });
        await g.say('kuai', '那我也要問！一直問到我知道為止！……好吧，一直問。');
        g.note(`算不算勇敢：我蓋了 ${marks.length} 個章。我的勇敢規則：${ruleText}`);
        await g.sticker('stamp');
      }
    },
    {
      id: 'mirror-eyes', bonus: true, name: '三面鏡子', mins: 3, pos: [70, 230], needs: ['mirror-brave'], stickers: ['mirror-eyes'],
      desc: '小遊戲：慢慢說快快膽小，小問說他勇敢，阿殼說他很吵。每個人看到的，是哪一刻的快快？',
      async run(g, x) {
        g.scene('mirror-hall', 1);
        g.enter('mirror-glass', { x: 440, pose: { fog: 1 } });
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('kuai', { x: 230, from: 'left' });
        await g.say('kuai', '大家說的我，怎麼都不一樣？慢慢說我膽小，阿殼說我很吵！');
        await g.say('mirror-glass', '他們看到的，是哪一刻的你呢？');
        const E = x.eyes;
        // 「哪一個才是真正的快快」在小遊戲裡、連好的卡片下面回答（看得到三個人說的話和那一刻）
        const { got, real } = await g.game('mirror-match', Object.assign({}, E, { views: E.views.filter(v => !v.old || !g.young), moments: E.moments.filter(m => !m.old || !g.young) }));
        if (/問快快/.test(real.l)) await g.say('kuai', '可是……我以前一直以為自己什麼都不怕耶。我自己看的，也不一定準。');
        else if (/大部分/.test(real.l)) await g.say('kuai', '大部分的時候……那我要一直被大家看著，才知道嗎？好累喔。');
        else await g.say('kuai', '又膽小、又勇敢、又很吵……我好像是一整盒的松鼠！');
        const you = await g.choose({ who: 'mirror-glass', prompt: '那你呢？別人眼中的你，和你自己看到的，一樣嗎？', opts: ['差不多', '有一點不一樣', '我沒想過'] });
        let who = '';
        if (!g.young) who = await g.write({ prompt: '有沒有一個人，看到了你自己沒發現的地方？他看到了什麼？', ph: '有一次，○○說我……', sayOut: true });
        await g.say('mirror-glass', '每一面鏡子，都只照到一小片，不是嗎？');
        g.note(`三面鏡子：${got.map(z => `${z.who}說「${z.t}」，是看到「${z.moment}」`).join('；')}。真正的快快：${real.l}。別人眼中的我和我自己看到的：${you.l}${who ? `。${who}` : ''}。`);
        await g.sticker('mirror-eyes');
      }
    },
    {
      id: 'mirror-shell', main: true, no: 3, name: '阿殼換新殼', mins: 5, pos: [262, 222], needs: ['mirror-brave'], stickers: ['shoes', 'mirror-thought'],
      desc: '寄居蟹阿殼要搬家，換了一個新殼。換到第幾樣，他就不是阿殼了？',
      async run(g, x) {
        g.scene('mirror-pool', 0);
        g.enter('kid', { x: 80, from: 'left' });
        g.enter('kuai', { x: 180, from: 'left' });
        g.enter('mirror-hermit', { x: 330, foot: 262 });
        await g.narr('潮池邊住著寄居蟹阿殼。今天，他要搬家。');
        await g.say('mirror-hermit', '舊殼太小了。我長大了，住不下了。');
        g.fx('whoosh');
        g.pose('mirror-hermit', { shell: 'cup' }); g.hop('mirror-hermit');
        await g.narr('阿殼鑽進一個粉紅色的茶杯。');
        g.emote('kuai', 'note'); g.hop('kuai');
        await g.say('kuai', '哈哈哈！阿殼住在杯子裡！好好笑喔！');
        g.pose('mirror-hermit', { shell: 'cup', shy: true }); g.emote('mirror-hermit', 'sweat');
        await g.narr('阿殼縮進杯子裡，只露出一雙眼睛。');

        await g.narr('如果你是阿殼。');
        g.hideCast(true);
        await g.narr('你剛搬進一個很特別的新家。有人笑了。');
        const feel = await g.choose({ prompt: '如果你是阿殼，你心裡會怎樣？', opts: g.young ? ['有點難過', '想躲起來', '還好，我不在意'] : ['有點難過', '想躲起來', '也覺得有點好笑', '還好，我不在意'], other: g.young ? null : { l: '我自己說……' } });
        const hope = await g.choose({ prompt: '你會希望大家怎麼做？', opts: ['先問我喜不喜歡', '可以笑杯子，不要笑我', '讓我自己決定要不要換'], other: g.young ? null : { l: '我自己說……' } });
        g.hideCast(false);
        g.note(`如果我是阿殼，被笑的時候我會${feel.l}。我希望大家：${hope.l}。`);
        await g.sticker('shoes');

        const act = await g.choose({
          prompt: '快快還在笑。你想怎麼做？',
          opts: [{ v: 'tell', l: '跟快快說：可以笑杯子，不要笑阿殼', icon: x.emo('🗣️') }, { v: 'ask', l: '問阿殼：你喜歡這個新殼嗎？', icon: x.emo('❓') }, { v: 'sit', l: '先不說話，坐到阿殼旁邊', icon: x.emo('🪑') }],
          other: g.young ? null : { l: '我自己說……' }
        });
        if (act.v === 'ask') { await g.say('mirror-hermit', '……我還不知道。我才剛搬進來。'); }
        else if (act.v === 'sit') { g.move('kid', 250); await g.narr('你坐到阿殼旁邊。快快看了看，也走過來坐下。'); g.move('kuai', 200); }
        else if (act.v === 'tell') { await g.say('kuai', '……喔。我是覺得杯子很好笑，不是覺得阿殼好笑。'); }
        await g.say('kuai', '阿殼，對不起。我剛剛笑太大聲了。', { note: '抓抓耳朵' });
        g.pose('mirror-hermit', { shell: 'cup' });
        await g.say('mirror-hermit', '沒關係。其實……我在想一件事。');
        await g.say('mirror-hermit', '換了新殼，我還是不是原來的我？');
        g.emote('kid', '?');

        const S = x.swap;
        const res = await g.game('mirror-swap', Object.assign({}, S, { steps: S.steps.filter(s => !s.old || !g.young) }));
        const C = x.core;
        await g.say('mirror-hermit', '這一題沒有標準答案。我自己也還在想。');
        const core = await g.choose({ who: 'mirror-hermit', prompt: C.prompt, opts: C.opts.filter(o => !o.old || !g.young).map(o => ({ v: o.v, l: o.l, icon: x.emo(o.e) })), other: g.young ? null : { l: '我覺得是別的……', ph: '是……' } });
        await g.say('kid', core.v === '__other' ? C.otherCounter : C.opts.find(o => o.v === core.v).counter, { note: '自己問自己' });
        const now = await g.choose({ prompt: '聽完這個問題，你現在覺得呢？', opts: C.after, other: g.young ? null : { l: '我自己說……' } });
        await g.say('mirror-hermit', '我決定先住在杯子裡。不管住哪個殼，我都是愛朋友的阿殼……吧？');
        g.note(`阿殼換殼：${res.line ? `第 ${res.line} 次改變（${res.answers[res.line - 1].t}）我覺得他不是阿殼了` : '換了這麼多，我覺得他還是阿殼'}。我覺得：${core.l}。聽了反例：${now.l}。`);
        await g.sticker('mirror-thought');
      }
    },
    {
      id: 'mirror-steps', bonus: true, name: '往心裡走三步', mins: 3, pos: [318, 148], needs: ['mirror-shell'], stickers: ['mirror-deep'],
      desc: '小遊戲：從一件你喜歡的事開始，對自己問三次「為什麼」，看看心裡最裡面是什麼。',
      async run(g, x) {
        g.scene('mirror-hall', 2);
        g.enter('mirror-glass', { x: 440, pose: { fog: 3 } });
        g.enter('kid', { x: 140, from: 'left' });
        await g.say('kid', '鏡子，要怎樣才能更了解自己？');
        await g.say('mirror-glass', '你有沒有試過，問自己「為什麼」？');
        const St = x.steps;
        const res = await g.game('mirror-steps', g.young ? Object.assign({}, St, { starts: St.youngStarts.map(id => St.starts.find(o => o.id === id)), values: St.youngValues }) : St);
        g.pose('mirror-glass', { fog: res.value ? 0 : 1, glow: !!res.value });
        // 走到最裡面的孩子，已經在走過的路下面回答了；說不出來的孩子才在這裡問
        const knew = res.knew || await g.choose({ prompt: '走完三步，你發現了什麼？', opts: ['我早就知道了', '我以前沒發現', '我還想再走一次'] });
        await g.say('mirror-glass', knew.v === '我以前沒發現' ? '原來心裡最裡面，也藏著你不知道的事，對嗎？' : '下次再走一次，會不會走到別的地方呢？');
        let alt = '';
        if (!g.young && res.value) alt = await g.write({ prompt: `如果有一天，不能再做${res.start === 'other' ? '你最喜歡的那件事' : `「${res.startL}」`}了，你還可以用什麼方法，得到「${res.value.replace(/^我想/, '')}」？`, ph: '我還可以……', sayOut: true });
        g.note(`往心裡走三步：${res.start === 'other' ? '我喜歡的事，還說不出來' : `我喜歡「${res.startL}」`}，${res.why || '（為什麼？說不出來）'}。再往裡：${res.value || '說不出來'}。${alt ? `不能做的話，我還可以：${alt}。` : ''}我覺得：${knew.l}。`);
        await g.sticker('mirror-deep');
      }
    },
    {
      id: 'mirror-light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [188, 116], needs: ['mirror-shell'], stickers: ['listen', 'question', 'mirror-badge'], final: true,
      desc: '快快和慢慢的最後一場討論、一張哲學家卡片，還有鏡子終於照出來的東西。',
      async run(g, x) {
        const b = x.fourbeat;
        g.scene('mirror-hall', 2);
        g.enter('mirror-glass', { x: 470, pose: { fog: 1 } });
        g.enter('kid', { x: 80, from: 'left' });
        g.enter('kuai', { x: 230, from: 'right' });
        await g.narr('傍晚，大家回到老鏡子前面。快快還有話想說。');
        g.emote('kuai', '!');
        await g.say('kuai', b.kuai1);
        await g.choose({ prompt: b.guessAsk, opts: b.guesses, other: g.young ? null : { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '抱緊小橡、小聲' });
        g.enter('man', { x: 340, from: 'right', flip: true });
        await g.say('man', b.man1);
        await g.say('kid', '快快和慢慢想得不一樣。這一題沒有標準答案，我來想想看。');
        const ag = g.young ? await (async () => {
          const a = await g.choose({ prompt: b.youngAgreeAsk, opts: b.youngAgrees });
          return { v: a.v === 'kuai' ? ['快快：'] : a.v === 'man' ? ['慢慢：'] : ['快快：', '慢慢：'], l: a.l.replace(/^我同意/, '同意') };
        })() : await g.choose({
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
        g.note(`快快說「只有我自己最了解我自己」，慢慢說「朋友看得到你看不到的地方」。我同意：${ag.l}。`);
        await g.sticker('listen');

        await g.say('mirror-glass', '很久以前，也有一個人很愛問問題。你想認識他嗎？');
        await g.game('philo', x.philo);
        const p = await g.choose({ who: 'mirror-glass', prompt: `${x.philo.name}說，要認識自己，就要一直問自己問題。你同意他嗎？`, opts: g.young ? x.philo.youngOpts : x.philo.opts, other: g.young ? null : { l: '我自己說……' } });
        const chg = await g.choose({ prompt: g.young ? '跟剛來的時候比，你對自己的想法，有變嗎？' : '從碰到老鏡子到現在，你對「了解自己」的想法，有沒有改變？', opts: ['沒有變', '變了一點', '變很多'] });
        let where = '';
        if (!g.young && chg.v !== '沒有變') where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say('mirror-glass', g.young ? '不改，或改一改，都是在認識自己，不是嗎？' : '守住，或改一下，都是在認識自己，不是嗎？');
        g.note(`哲學家卡片「${x.philo.name}」：我${p.l.replace(/，因為/, '。因為')}。我對「了解自己」的想法${chg.l}${where ? `：${where}` : ''}。`);

        g.pose('mirror-glass', { fog: 0, glow: true }); g.fx('light');
        await g.narr('鏡子上的霧，全部散了。');
        await g.narr('鏡子裡，照出了小問、快快和慢慢。每個人頭上，都有一個大大的問號。');
        await g.say('kid', '鏡子，你為什麼只問問題，從來不說答案？');
        await g.say('mirror-glass', '如果我把答案說出來，你還會自己去找嗎？');
        await g.say('kuai', '……鏡子連最後一句，都是問題耶！');
        await g.narr('留一個問題給老鏡子吧。它最喜歡問題了。');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.emote('mirror-glass', 'note');
        await g.say('mirror-glass', '這個問題，我可以照很久很久。阿卡會把回信送給你，好嗎？');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
