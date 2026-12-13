/* 約定島：答應朋友的事，一定要做到嗎？
   故事：小問答應星期六下午兩點陪慢慢放風箏，結果結結阿姨的熱氣球一年只飛一次，也是兩點出發。
   概念：信用、責任。哲學家卡片：孔子「人而無信，不知其可也」，10–13 歲再加曾子「與朋友交而不信乎」。
   題目寫法：直接問「你覺得」、選項寫成「立場＋因為＋理由」、沒有標準答案的題目由角色明說、新玩法先示範。
   故事和例子都是原創。 */
window.ISLANDS = window.ISLANDS || {};
window.ISLANDS.promise = {
  id: 'promise',
  no: 'No.06',
  sea: '第二片海域',
  name: '約定島',
  bigQuestion: '答應朋友的事，一定要做到嗎？',
  // tone / landmark 是 art-promise.js 加的：淡藍色的島、山頂一根約定柱
  isle: { shape: 'b', tone: 'promise-blue', landmark: 'promise-post', map: 'promise' },
  host: 'promise-octo',
  hostName: '結結阿姨',
  badge: { id: 'promise-badge', name: '約定結', note: '兩條繩子打成的蝴蝶結，一條是你的，一條是朋友的' },

  land: {
    narr: '這裡是約定島。島的中間，有一根綁滿繩結的柱子。',
    kuai: '答應的事，一定要做到！……除非有更好玩的事。對吧，小橡？'
  },

  // 第一關：要不要答應慢慢（立場都是「答應」，理由不一樣）
  agree: {
    young: ['好，我陪你，因為一起放風箏很好玩', '好，我陪你，因為慢慢需要有人幫忙跑'],
    old: ['好，我陪你，因為一起放風箏很好玩', '好，我陪你，因為慢慢需要有人幫忙跑', '我先想想那天有沒有空，因為答應了就要做到']
  },

  // 第一關：兩點鐘，要去哪裡？
  think: {
    prompt: '你覺得，小問該怎麼做？',
    choices: [
      { id: 'keep', label: '去陪慢慢放風箏', sub: '照約定，兩點到海邊', reasons: [
        { id: 'said', label: '因為答應了，就要做到' },
        { id: 'wait', label: '因為慢慢會一直等' },
        { id: 'trust', label: '因為我不想讓慢慢以後不相信我', old: true }
      ] },
      { id: 'go', label: '去坐熱氣球', sub: '風箏改天再放', reasons: [
        { id: 'once', label: '因為熱氣球一年只飛一次' },
        { id: 'later', label: '因為風箏改天也可以放' },
        { id: 'small', label: '因為放風箏只是一件小事', old: true }
      ] },
      { id: 'ask', label: '先去找慢慢商量', sub: '問問他怎麼想', reasons: [
        { id: 'both', label: '因為要改，也要兩個人說好' },
        { id: 'maybe', label: '因為說不定兩件事都做得到' }
      ] }
    ]
  },
  // 結結阿姨追問理由（10–13 歲多問一句 more）
  // 結結阿姨追問理由：先問 ask，孩子用 ans 回答；10–13 歲再聽 more（不用回答，放在心裡想）
  // fit 跟 ans 一個對一個：keep＝這個回答撐住原本的想法（不再問要不要改）、shake＝跟原本的想法衝突（先說出 clash 那句，再問要不要改）、open＝看不出來（照原本的流程）
  // other 的 fit / clash 照孩子原本的選擇分開寫
  followups: {
    said: { ask: '如果星期六那天，你發高燒了呢？還要去海邊放風箏嗎？', ans: ['不用去了，可是要先跟慢慢說', '還是要去，因為答應了', '要問慢慢怎麼想'], more: '「一定要做到」，是不管發生什麼事都要嗎？',
      fit: ['shake', 'keep', 'open'], clash: ['你說，發燒就不用去了。可是你原本說：答應了，就要做到。'] },
    wait: { ask: '如果你先跑去跟慢慢說一聲呢？他還會一直等嗎？', ans: ['他就不會一直等了', '他還是會有一點難過', '要看慢慢怎麼想'], more: '讓人難過的，是「沒有去」，還是「沒有說」？',
      fit: ['shake', 'keep', 'open'], clash: ['你說，先說一聲，他就不會一直等了。可是你原本的理由，是慢慢會一直等。'] },
    trust: { ask: '有沒有人答應過你一件事，後來沒做到？那時候，你還相信他嗎？', ans: ['還是相信他', '有一點不太相信了', '要看他有沒有說對不起'], more: '一次沒做到，就不能再相信了嗎？',
      fit: ['shake', 'keep', 'open'], clash: ['你說，你還是相信那個人。可是你原本擔心的，是慢慢以後不相信你。'] },
    once: { ask: '如果慢慢的風箏，也是一年只能放一次呢？', ans: ['那我會陪慢慢', '我還是想坐熱氣球', '那我會很難選'], more: '要怎麼比，才知道哪一件事比較難得？',
      fit: ['shake', 'keep', 'open'], clash: ['你說，那你會陪慢慢。可是你原本選的，是去坐熱氣球。'] },
    later: { ask: '「改天再放」，是你決定的，還是慢慢決定的？', ans: ['是我決定的', '應該讓慢慢決定', '要兩個人一起決定'], more: '一個約定，可以只有一個人說改就改嗎？',
      fit: ['open', 'shake', 'shake'], clash: [null, '你說，應該讓慢慢決定。可是你原本覺得，風箏改天也可以放。', '你說，要兩個人一起決定。可是你原本覺得，風箏改天也可以放。'] },
    small: { ask: '小事和大事，是誰說了算？對慢慢來說呢？', ans: ['對我來說是小事', '對慢慢來說，可能是大事', '要問慢慢才知道'], more: '如果慢慢為了這個風箏，準備了好幾天呢？',
      fit: ['keep', 'shake', 'shake'], clash: [null, '你說，對慢慢來說可能是大事。可是你原本覺得，放風箏只是小事。', '你說，要問慢慢才知道。可是你原本覺得，放風箏只是小事。'] },
    both: { ask: '如果慢慢說：「不行，我只想今天放。」你會怎麼辦？', ans: ['那我就陪他放風箏', '我會再跟他商量看看', '我還是會去坐熱氣球'], more: '商量的時候，兩個人想的不一樣，要怎麼辦？',
      fit: ['keep', 'keep', 'shake'], clash: [null, null, '你說，你還是會去坐熱氣球。可是你原本說，要改也要兩個人說好。'] },
    maybe: { ask: '如果兩件事，只能做一件呢？', ans: ['先陪慢慢', '先坐熱氣球', '那我會很難選'], more: '你選的時候，是看什麼來選的？',
      fit: ['shake', 'shake', 'open'], clash: ['你說，只能做一件就先陪慢慢。可是你原本想的，是兩件事都做得到。', '你說，只能做一件就先坐熱氣球。可是你原本想的，是兩件事都做得到。'] },
    other: { ask: '如果你是慢慢，抱著風箏等到兩點，你會希望小問怎麼做？', ans: ['希望他來陪我', '希望他先來跟我說一聲', '希望他玩得開心就好'], more: '你的理由，對慢慢來說，也說得通嗎？',
      // 自己寫的理由看不出內容，只照原本的選擇判斷
      fit: { keep: ['keep', 'open', 'open'], go: ['shake', 'open', 'keep'], ask: ['open', 'keep', 'open'] },
      clash: { go: ['你說，你會希望小問來陪你。可是你原本選的，是去坐熱氣球。'] } }
  },
  // 回到剛剛的選擇：立場＋因為，7–9 歲只有前兩個，要短（{c} 換成孩子剛剛選的）
  stances: [
    { v: 'stay', l: '不改，因為我的理由還在' },
    { v: 'change', l: '我想改，因為我想到新的情況' },
    { v: 'stay', l: '不改，因為她問的是不一樣的情況', old: true },
    { v: 'change', l: '我想改，因為我本來就沒有很確定', old: true }
  ],
  // 追問的回答撐住原本的想法（fit: keep）時，結結阿姨說這句就結束，不再問要不要改
  keepLine: '你想了新的情況，還是說得通。你原本的想法，站得住喔。',

  // 第二關：快快忘了自己的約定，你想怎麼跟他說？
  remind: {
    opts: [
      { v: 'tell', l: '提醒他：「快快，你四點答應了結結阿姨喔。」', say: '啊！對耶……謝謝你提醒我。' },
      { v: 'ask', l: '問他：「熱氣球和收繩子，你想怎麼辦？」', say: '我……我也不知道耶。讓我想一下。' },
      { v: 'laugh', l: '笑他：「你自己也忘了耶！」', old: true, say: '……對啦，我忘了。', octo: '這件事是有一點好笑。可是笑他這個人，他會不會有點難過？換一種說法，好不好？' }
    ]
  },
  // 第二關：算不算約定？
  cases: {
    all: [
      '打勾勾說：「明天一起玩。」',
      '隨便說說：「改天請你吃冰。」',
      '寫在紙條上，還簽了名',
      '被拉著手，只好說：「好啦好啦。」',
      '自己跟自己說：「明天開始早起。」',
      '點點頭，可是沒有說話'
    ],
    youngCases: [0, 1, 3, 4],
    rules: [
      // counter 可以是好幾句，一句一句說；edits 是 7–9 歲「改一改」時可以直接點的新規則
      { id: 'both', label: '兩個人都說好，才算約定', counter: ['自己跟自己說：「明天開始早起。」', '這裡只有一個人耶。算不算約定？'],
        edits: ['自己答應自己，也算約定', '有人在等我，就算約定'] },
      { id: 'say', label: '嘴巴說出來，就算約定', counter: ['快快說：「改天請你吃冰。」說完就忘了。', '可是慢慢一直記著。這算不算約定？'],
        edits: ['兩個人都記得，才算約定', '有人在等我，就算約定'] },
      { id: 'heart', label: '心裡真的想做到，才算約定', old: true, counter: '如果嘴巴說「好」，心裡沒想做到，朋友卻還是在等你呢？' }
    ],
    otherCounter: '可以舉一個例子嗎？……再舉一個，剛好相反的？'
  },

  // 小遊戲：快快的行事曆
  calendar: {
    host: 'kuai',
    intro: '明天有早上、中午、下午、晚上。每個時間，只能放一件事。有人來約我，你就幫我按一個按鈕！',
    slots: [{ k: 'am', l: '早上' }, { k: 'noon', l: '中午' }, { k: 'pm', l: '下午' }, { k: 'eve', l: '晚上' }],
    asks: [
      { who: 'goose', t: '明天早上，可以幫我送一封信嗎？', short: '送信', slot: 'am' },
      { who: 'aka', t: '明天早上，可以幫我數郵票嗎？', short: '數郵票', slot: 'am', old: true },
      { who: 'man', t: '明天下午，陪我放風箏好嗎？', short: '放風箏', slot: 'pm' },
      { who: 'baker', t: '明天中午，來試吃新麵包好不好？', short: '試吃麵包', slot: 'noon', old: true },
      { who: 'promise-octo', t: '明天下午，來幫我收繩子好嗎？', short: '收繩子', slot: 'pm' },
      { who: 'kid', t: '明天晚上，一起看星星好不好？', short: '看星星', slot: 'eve' }
    ],
    btns: { yes: '好，我答應', no: '不行，那時候沒空', move: '可以換個時間嗎？' },
    btnIcons: { yes: '✓', no: '✕', move: '↷' },
    quips: {
      yes: ['好！寫進去了。', '答應了！記下來。', '好，這個時間放這件。'],
      no: ['好，我跟{w}說：「那時候不行，謝謝你找我。」', '說不行，{w}就可以去找別人幫忙了。'],
      move: ['我問{w}：改到{s}可以嗎？……可以！', '跟{w}說好了，改到{s}。']
    },
    freeMove: '{s}明明還空著耶！不用換，就照原本的時間吧。',
    clash: '等一下！{a}已經答應{b}了。同一個時間，我做得到兩件事嗎？',
    full: '每個時間都排滿了……換不了時間了耶。',
    askLine: '你要怎麼回？',
    doneLine: '明天排好了！',
    end: '答應之前，先看看有沒有空。這樣就不會撞在一起！',
    endClash: '同一個時間，做不到兩件事。答應之前，要先看看！'
  },

  // 小遊戲：約定天平（挑戰）
  scale: {
    host: 'promise-octo',
    intro: '左邊放小問的約定。右邊放一個理由。你覺得哪一邊比較重？沒有對錯，你怎麼想就怎麼選。',
    promise: '答應陪慢慢，兩點放風箏',
    cases: [
      { t: '熱氣球比較好玩', q: '如果慢慢也很想坐熱氣球呢？' },
      { t: '突然發高燒，頭好暈', q: '發燒的時候，要怎麼讓慢慢知道？' },
      { t: '下大雨，風箏飛不起來', q: '下雨了，約定是取消，還是改天？誰來決定？' },
      { t: '路上看到小貓卡在樹上', q: '如果救完小貓，還來得及去呢？', old: true },
      { t: '只是懶得出門', q: '懶得出門的時候，等的人知道嗎？', old: true },
      { t: '慢慢自己說：「今天我不想放了。」', q: '如果是慢慢先說不要，約定還在嗎？', old: true }
    ],
    btns: [
      { k: 'promise', l: '約定比較重，還是要去', i: '◀' },
      { k: 'reason', l: '理由比較重，可以改天', i: '▶' },
      { k: 'ask', l: '差不多重，先去問慢慢', i: '＝' }
    ],
    quips: {
      promise: ['往約定那邊沉下去了。', '約定這邊比較重。'],
      reason: ['往理由那邊沉下去了。', '理由這邊比較重。'],
      ask: ['天平晃呀晃，停在中間。', '兩邊差不多，要先問問。']
    },
    askLine: '這一個呢？哪一邊比較重？',
    end: '你看，同一個約定，換一個理由，天平就不一樣了。'
  },

  // 小遊戲：等的人
  wait: {
    host: 'man', waiter: 'man', late: 'aka', waitLine: '……',
    intro: '阿卡……答應我……三點……送風箏線來。我們來猜……等的時候……心裡想什麼。沒有……對錯。',
    ticks: [
      { time: '三點', min: 0, ask: '三點了，阿卡還沒來。你覺得，慢慢心裡在想什麼？',
        opts: ['「阿卡快來了吧。」', '「我先把風箏整理好。」', '「他會不會記錯時間？」'], young: 2,
        after: '……嗯。剛開始等……心裡……還很輕鬆。' },
      { time: '三點十分', min: 10, ask: '三點十分了。你覺得，慢慢心裡在想什麼？',
        opts: ['「是不是我記錯時間了？」', '「也許他路上有事。」', '「我要不要去郵局找他？」'], young: 2,
        after: '……等久了……會開始……想東想西。' },
      { time: '三點二十分', min: 20, ask: '三點二十分了。你覺得，慢慢心裡在想什麼？',
        opts: ['「他是不是忘了我？」', '「再等一下下就好。」', '「下次還要跟他約嗎？」'], young: 2,
        after: '……等的人……不知道……發生了什麼事。' }
    ],
    arrive: { time: '三點半', min: 30, say: '對不起對不起！路上有一隻小螃蟹找不到家，我陪牠找了好久！' },
    end: '……原來……他是去幫忙。剛剛……我想了好多。'
  },

  // 第三關：兩點鐘到了（三種結局都不懲罰也不獎勵）
  endings: {
    keep: {
      q: '小問來了，可是心裡有一點可惜。你覺得，這樣還算說到做到嗎？',
      opts: ['算，因為做到了就是做到了', '算，而且更厲害，因為他心裡很想去', '我還在想']
    },
    go: {
      q: '慢慢等了一個小時。你覺得，還可以補回來嗎？',
      opts: ['可以，因為說清楚、再約一次就好', '補不回來，因為他已經等過了', '要看慢慢怎麼想，因為他才是等的人']
    },
    ask: {
      q: '如果慢慢說：「不行，我只想在海邊放。」你會怎麼辦？',
      opts: ['陪他放風箏，因為約定是先說好的', '再一起想別的辦法，因為兩個人都想開心', '我還在想']
    }
  },
  sorryToMan: [
    { l: '說：「對不起，我沒做到，也沒先跟你說。」', say: '……嗯。下次……先說……我就不會……一直等。' },
    { l: '說：「明天兩點，我陪你放風箏，好不好？」', say: '……明天……兩點。這次……我們打兩個結。' },
    { l: '說：「我把熱氣球上看到的，畫給你看。」', say: '……真的？……那……我想看……約定柱……從天上……長什麼樣子。' }
  ],
  kuaiNow: {
    opts: [
      { v: 'sorry', l: '去說對不起，因為她一個人收好辛苦', say: '說對不起……要很大的勇氣耶。' },
      { v: 'hide', l: '先躲起來，因為不好意思', say: '躲起來的時候，心裡是不是更不舒服？' },
      { v: 'mend', l: '明天早一點去幫忙，因為要把沒做到的補回來', old: true, say: '補回來，是一個好辦法。可是結結阿姨現在還不知道耶。' }
    ],
    kind: ['謝謝你說出來', '我也忘記過約定', '明天我陪你一起去幫忙'],
    trust: [
      '下次答應之前，先看看自己做不做得到',
      '做不到的時候，早一點說',
      '明天把今天沒做到的補回來'
    ]
  },

  // 第四關：四拍討論
  fourbeat: {
    kuai1: '約定又不是鐵做的！有更好玩的事，改一下也沒關係嘛！',
    guessAsk: '你覺得，快快為什麼會這樣想？',
    guesses: ['因為他很怕錯過好玩的事', '因為他覺得朋友不會生氣'],
    kuai2: '……兩個都有啦。',
    man1: '改……可以。可是……要先……跟等的人……說一聲。不然……他會一直等。',
    agreeAsk: '你同意誰說的話？可以兩個都選。',
    agrees: [
      { who: '快快', t: '約定不是鐵做的，可以改' },
      { who: '快快', t: '有時候，真的有更重要的事', old: true },
      { who: '慢慢', t: '要改之前，先跟等的人說一聲' }
    ],
    disagreeKuai: '你沒有選我的想法，可是你有認真聽我說。',
    disagreeMan: '你……沒有選我的……沒關係。你有……認真聽我說。'
  },
  philo: {
    name: '孔子',
    host: 'promise-octo',
    front: '兩千五百年前，中國有一位老師叫孔子。他說：「人而無信，不知其可也。」意思是：說話不算話的人，別人就很難再相信他。',
    older: '孔子還說：說到做到，就像車子上的小木栓。少了它，車子就走不動。',
    back: '你同意孔子嗎？',
    opts: ['同意，因為說到做到，朋友才會相信我', '不同意，因為有時候真的有更重要的事', '有的同意，因為要看是什麼約定']
  },

  // 6. 帶回家的問題
  takeHome: {
    title: '約定柱的問題單',
    qs: [
      '你最近答應過別人什麼事？後來做到了嗎？',
      '有沒有一次，你答應了，後來發現做不到？那時候你怎麼辦？',
      '大人分享：你小時候，有沒有等過一個一直沒來的朋友？那時候心裡在想什麼？',
      '什麼樣的理由，可以改約定？什麼樣的理由不行？',
      '自己答應自己的事，算不算約定？'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '小問答應星期六下午兩點陪慢慢放風箏，結果結結阿姨的熱氣球一年只飛一次，也是兩點出發。孩子要幫小問決定：守約、去坐熱氣球，還是先找慢慢商量。三個結局都不懲罰也不獎勵：守約的人心裡有一點可惜，去坐熱氣球的人從天上看見慢慢在等，商量的人也要想「如果對方不同意怎麼辦」。另一條線是快快忘了答應結結阿姨的事，孩子要站到快快的位子上，想想怎麼補回來。',
    moreQs: ['「沒有去」和「沒有先說」，哪一個比較讓人難過？', '答應之前，要先想什麼？'],
    concepts: [
      ['信用：人而無信，不知其可也', '出自《論語・為政》。孔子用車子的小木栓比喻信用：少了它，車子就走不動；人少了信用，就很難跟別人合作。島上的約定柱，就是把「說好的事」看得見。'],
      ['曾子的每日三問', '《論語・學而》裡，曾子說他每天問自己三件事，其中一件是「與朋友交而不信乎」：跟朋友來往，有沒有說到做到？可以和孩子一起試試，睡前問自己一題。'],
      ['責任：答應之前先想', '守約不只是事後做到，也包括答應之前先想想做不做得到（快快的行事曆）。做不到的時候，早一點說、請對方一起決定，也是負責任的做法。'],
      ['約定可以改嗎？', '這題沒有標準答案。可以和孩子比一比理由：生病、危險、對方同意，和「只是比較好玩」，在天平上一樣重嗎？重點不是背出答案，而是說出理由，並想到等的人。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: 'promise-octo',
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '約定': ['為什麼答應了，就要做到？', '如果約定的事變得很危險，還要做嗎？', '我怎麼知道自己做不做得到？', '點點頭，算不算答應？'],
      '答應自己': ['為什麼答應自己的事，最容易忘記？', '如果沒有人知道我沒做到，還算沒守約嗎？', '我怎麼知道自己是真的想做到？', '跟自己說好的事，算不算約定？'],
      '改約定': ['為什麼改約定，要先說一聲？', '如果朋友不同意改，怎麼辦？', '我怎麼知道哪一個理由夠重要？', '臨時說不去，算不算說話不算話？'],
      '相信': ['為什麼有人沒做到，大家就不太相信他了？', '如果一個人一直守約，有一次沒做到，還能相信他嗎？', '我怎麼知道一個人會不會說到做到？', '忘記了，算不算故意的？']
    },
    letters: [
      '我把你的問題送到約定島。結結阿姨把它綁在約定柱上，想了好幾天，請我回你一個問題：有沒有一個約定，你很久很久以前答應的，到現在還記得？',
      '慢慢看了你的問題，想到睡著兩次。醒來他說，他想問你：等人的時候，你最想聽到對方說的是哪一句話？',
      '快快說，他這次保證把信準時送到（他還在信封上打了一個結）。他想問你：答應別人之前，你會先想什麼？'
    ]
  },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。 */
  levels: [
    {
      id: 'promise-two', main: true, no: 1, name: '兩點鐘的約定', mins: 5, pos: [160, 420], stickers: ['promise-knot', 'reason', 'hold', 'change'],
      desc: '小問答應陪慢慢放風箏。可是，熱氣球也是兩點出發……',
      async run(g, x) {
        const before = g.mem.choice && x.think.choices.find(o => o.id === g.mem.choice);
        g.scene('promise-square', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 200, from: 'left' });
        await g.narr('這裡是約定島。島的中間，有一根綁滿繩結的柱子。');
        g.emote('kuai', '!');
        await g.say('kuai', '我知道！那是晾襪子的柱子！');
        g.enter('promise-octo', { x: 500, from: 'right', flip: true, pose: { wave: true } });
        await g.say('promise-octo', '不是喔。我是結結阿姨。這根柱子，叫做約定柱。', { note: '從打結舖探出頭' });
        await g.say('promise-octo', '答應別人一件事，就叫做「約定」。答應了，就來這裡打一個結。');
        await g.say('promise-octo', '事情做到了，就把結綁成蝴蝶結。');
        await g.show(g.A.promiseKnotCard(), '答應了，打個結。做到了，綁成蝴蝶結。');
        g.pose('promise-octo', {});
        if (before) await g.narr(`上次來，你覺得小問應該「${before.label}」。這次呢？`);
        g.leave('kuai');

        g.enter('man', { x: 250, from: 'left' });
        await g.narr('慢慢慢慢爬過來，懷裡抱著一個風箏。');
        g.prop('kite', g.A.promiseKite(), { x: 262, y: 150, w: 44, cls: 'pop' });
        await g.say('man', '小問……星期六……下午兩點……可以陪我……放風箏嗎？');
        await g.say('man', '我跑不快……風箏……一直飛不起來。');
        g.unprop('kite');
        const ag = await g.choose({ who: 'man', prompt: '慢慢問你，可不可以陪他放風箏。你想怎麼回答？', opts: g.young ? x.agree.young : x.agree.old });
        if (/先想想/.test(ag.l)) {
          await g.say('kid', '我看看……星期六下午，空著！好，我陪你。');
          await g.say('promise-octo', '先看看做不做得到，再答應。你也是這樣想的嗎？');
        } else await g.say('kid', '好！星期六下午兩點，我陪你放風箏。');
        g.emote('man', 'heart');
        await g.say('promise-octo', '那你們兩個，一起去約定柱打一個結吧。');
        await g.find({
          prompt: '點一下約定柱，幫小問和慢慢打一個結。',
          spots: [{ id: 'post', x: 312, y: 66, w: 64, h: 176, label: '約定柱', on: async () => {
            g.fx('stamp');
            g.prop('myknot', g.A.promiseKnot('#B8533D'), { x: 313, y: 204, w: 26, cls: 'pop' });
            await g.narr('小問拉一頭，慢慢拉一頭。打好了一個紅色的結！');
          } }]
        });
        await g.say('man', '……星期六……兩點。', { note: '笑得眼睛彎彎的' });
        g.note(`慢慢約我星期六兩點放風箏，我說：「${ag.l}」。我們在約定柱上打了一個結。`);
        await g.sticker('promise-knot');

        g.clearCast();
        g.scene('promise-square', 1);
        g.prop('myknot', g.A.promiseKnot('#B8533D'), { x: 313, y: 204, w: 26 });
        g.enter('kid', { x: 120, from: 'left' });
        await g.narr('星期六中午。');
        g.enter('kuai', { x: 240, from: 'right' });
        g.hop('kuai'); g.emote('kuai', '!');
        await g.say('kuai', '小問！大消息！結結阿姨的熱氣球，今天要飛了！');
        g.prop('balloon', g.A.promiseBalloon(), { x: 420, y: 4, w: 84, cls: 'pop promise-float' });
        await g.say('kuai', '熱氣球一年只飛一次！下午兩點出發，我幫你留了位子！');
        g.emote('kid', '?');
        await g.say('kid', '兩點……可是我答應慢慢，兩點要陪他放風箏……');
        await g.say('kuai', '風箏天天都可以放啊！熱氣球一年才一次耶！');
        await g.narr('小問看看紅色的結，又看看天上的熱氣球。');
        g.enter('promise-octo', { x: 500, from: 'right', flip: true });
        await g.say('promise-octo', '這一題沒有對錯。你怎麼想，就選哪一個。');
        const c = await g.choose({
          key: 'choice', who: 'promise-octo', prompt: x.think.prompt, big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons['promise-' + o.id] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);
        const reasons = ch.reasons.filter(o => !o.old || !g.young);
        const chIcon = g.A.icons['promise-' + ch.id];
        await g.say('promise-octo', '你為什麼這樣選？說出「為什麼」，就是你的「理由」。');
        const r = await g.choose({
          key: 'reason', prompt: `你為什麼覺得，小問應該「${ch.label}」？`,
          opts: reasons.map(o => ({ v: o.id, l: o.label, icon: chIcon })),
          other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
        });
        const why = r.v === '__other' ? r.l : ch.reasons.find(o => o.id === r.v).label;
        g.mem.reason = why;
        g.note(`兩點鐘，熱氣球和風箏撞在一起。我覺得小問應該「${ch.label}」，${why}。`);
        await g.sticker('reason');

        await g.say('promise-octo', '我可以問你一個問題嗎？');
        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        await g.say('promise-octo', f.ask);
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const fa = await g.choose({ who: 'promise-octo', prompt: f.ask, opts: f.ans, other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`結結阿姨問我：「${f.ask}」我說：${fa.l}。`);
        // 照回答走：keep＝回答撐住原本的想法，就不再問要不要改；shake＝先把衝突說出來再問；open／自己寫的＝照原本的流程
        const fi = f.ans.indexOf(fa.v);
        const pickFor = t => (Array.isArray(t) ? t : (t || {})[ch.id]) || [];
        const fit = fi < 0 ? 'open' : (pickFor(f.fit)[fi] || 'open');
        const clash = fit === 'shake' ? pickFor(f.clash)[fi] : '';
        let st = null;
        if (fit === 'keep') {
          await g.say('promise-octo', x.keepLine);
          g.note(`被結結阿姨追問之後，我守住原本的想法：小問應該「${ch.label}」，${why}。`);
          await g.sticker('hold');
        } else if (clash) {
          await g.say('promise-octo', clash);
          await g.say('promise-octo', g.young ? '想完剛剛的問題，你可以不改，也可以改喔。'
            : '想了剛剛的問題以後，你可以不改，也可以改。只要說得出為什麼。');
          st = await g.choose({
            key: 'stance', prompt: '想到這裡，你要改一改嗎？',
            opts: x.stances.filter(o => !o.old || !g.young).map((o, i) => ({ v: o.v + i, l: o.l.replace('{c}', ch.label), icon: o.v === 'stay' ? chIcon : '' }))
          });
        } else {
          await g.say('promise-octo', `「${fa.l}」。嗯，我懂了。`);
          if (!g.young && f.more) await g.say('promise-octo', `再多想一步：${f.more}這個不用回答我，放在心裡想就好。`);
          // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
          await g.say('promise-octo', `我們回到兩點鐘。你剛剛選了「${ch.label}」。`);
          await g.say('promise-octo', `你的理由是：「${why}」。`);
          await g.say('promise-octo', g.young ? '想完剛剛的問題，你可以不改，也可以改喔。'
            : '想了剛剛的問題以後，你可以不改，也可以改。只要說得出為什麼。');
          st = await g.choose({
            key: 'stance', prompt: `你剛剛選「${ch.label}」。你想改嗎？`,
            opts: x.stances.filter(o => !o.old || !g.young).map((o, i) => ({ v: o.v + i, l: o.l.replace('{c}', ch.label), icon: o.v === 'stay' ? chIcon : '' }))
          });
        }
        if (!st) {
          // keep：已經守住了，不再問
        } else if (/^stay/.test(st.v)) {
          await g.say('promise-octo', '你守住了，也說出了為什麼。我幫你記下來。');
          g.note(`被結結阿姨追問之後，我還是覺得小問應該「${ch.label}」，${st.l.replace(/^[^，]*，/, '')}。`);
          await g.sticker('hold');
        } else {
          const rest = x.think.choices.filter(o => o.id !== ch.id);
          const nc = await g.choose({ prompt: '你想改成哪一個？', opts: rest.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons['promise-' + o.id] })) });
          g.mem.choice = nc.v;
          const nch = x.think.choices.find(o => o.id === nc.v);
          const nr = await g.choose({
            prompt: `你為什麼覺得，小問應該「${nch.label}」？`,
            opts: nch.reasons.filter(o => !o.old || !g.young).map(o => ({ v: o.id, l: o.label, icon: g.A.icons['promise-' + nch.id] })),
            other: g.young ? null : { l: '我有別的理由……', ph: '因為……' }
          });
          const nwhy = nr.v === '__other' ? nr.l : nch.reasons.find(o => o.id === nr.v).label;
          g.mem.reason = nwhy;
          await g.say('promise-octo', '你改了，也說得出為什麼改。我幫你記下來。');
          g.note(`被結結阿姨追問之後，${st.l}。我改成「${nch.label}」，${nwhy}。`);
          await g.sticker('change');
        }
        g.hop('kuai');
        await g.say('kuai', '快一點喔！熱氣球兩點就要飛走了！');
        await g.narr('兩點鐘，就快到了。');
      }
    },
    {
      id: 'promise-cal', bonus: true, name: '快快的行事曆', mins: 3, pos: [316, 404], needs: ['promise-two'], stickers: ['promise-plan'],
      desc: '小遊戲：大家都來約快快，他全部都說好。你幫他排排看明天！',
      async run(g, x) {
        g.scene('promise-square', 0);
        g.enter('kid', { x: 110, from: 'left' });
        g.enter('kuai', { x: 280, from: 'right' });
        g.emote('kuai', 'note');
        await g.say('kuai', '大家都來約我！我全部都想說「好」！');
        await g.say('kid', '全部？你明天有那麼多時間嗎？');
        await g.say('kuai', '呃……你當我的小祕書，幫我排！');
        const C = x.calendar;
        const res = await g.game('promise-calendar', Object.assign({}, C, { asks: C.asks.filter(a => !a.old || !g.young) }));
        const p = await g.choose({
          who: 'kuai', prompt: '你覺得，答應別人之前，要先想什麼？',
          opts: ['先想有沒有空，因為撞在一起就做不到', '先想做不做得到，因為別人會等我']
            .concat(g.young ? [] : ['先想自己是不是真的想做，因為勉強答應很難做好'])
        });
        await g.say('kuai', '那我以後……答應之前，先數到三！一、二……好！', { note: '數得很快' });
        g.note(`快快的行事曆：我幫他答應了 ${res.yes} 件、說不行 ${res.no} 件、換時間 ${res.moved} 件${res.clash ? `，有 ${res.clash} 次差點撞在一起` : ''}。我覺得答應之前，要${p.l.replace(/，因為.*$/, '')}。`);
        await g.sticker('promise-plan');
      }
    },
    {
      id: 'promise-shop', main: true, no: 2, name: '算不算約定？', mins: 5, pos: [252, 322], needs: ['promise-two'], stickers: ['promise-remind', 'stamp'],
      desc: '在結結阿姨的打結舖，快快發現自己也忘了一個約定。還有：怎樣才算約定？',
      async run(g, x) {
        g.scene('promise-shop', 1);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('kuai', { x: 220, from: 'left' });
        g.enter('promise-octo', { x: 480, from: 'right', flip: true, pose: { rope: true } });
        await g.narr('還沒到兩點。小問和快快，跑進結結阿姨的打結舖。');
        g.emote('kuai', '!');
        await g.say('kuai', '約定很簡單！說「好」，就是約定！我每天答應一百件事！');
        await g.say('promise-octo', '一百件？那你都記得嗎？');
        await g.say('kuai', '當然……記得……吧。');
        await g.say('promise-octo', '每打一個結，我就寫一張小紙條。紙條都收在這個籃子裡。');
        await g.narr('快快翻到一張紙條，上面寫著：');
        await g.show(g.A.paper(['快快答應結結阿姨：', '星期六下午四點，', '來打結舖幫忙收繩子。'], { title: '約定紙條' }), '快快答應結結阿姨：星期六四點，來幫忙收繩子。');
        g.emote('kuai', 'sweat');
        await g.say('kuai', '……今天就是星期六。四點……那時候，熱氣球還在天上……', { note: '小小聲' });
        const R = x.remind;
        let rm = await g.choose({ prompt: '快快忘了自己的約定。你想怎麼跟他說？', opts: R.opts.filter(o => !o.old || !g.young).map(o => ({ v: o.v, l: o.l })) });
        let said = R.opts.find(o => o.v === rm.v);
        if (said.octo) {
          await g.say('kuai', said.say);
          await g.say('promise-octo', said.octo);
          rm = await g.choose({ prompt: '換一種說法，你想怎麼跟快快說？', opts: R.opts.filter(o => !o.octo).map(o => ({ v: o.v, l: o.l })) });
          said = R.opts.find(o => o.v === rm.v);
        }
        await g.say('kuai', said.say);
        await g.say('kuai', '我……等一下再想。', { note: '把紙條收進口袋' });
        g.note(`快快忘了答應結結阿姨四點收繩子。我選擇這樣跟他說——${rm.l}`);
        await g.sticker('promise-remind');

        await g.say('promise-octo', '快快說，說「好」就是約定。我們來看看別的紙條吧。');
        const C = x.cases;
        const cases = g.young ? C.youngCases.map(i => C.all[i]) : C.all;
        await g.say('promise-octo', `這裡有${'零一二三四五六七八'[cases.length]}張紙條。每一張，你都蓋一個章。`);
        await g.say('promise-octo', '覺得是約定，就蓋「算約定」。覺得不是，就蓋「不算」。');
        await g.say('promise-octo', '不確定，就蓋「看情況」。這裡沒有對錯喔。');
        const marks = await g.game('stamp', {
          cases, host: 'promise-octo', labels: ['算約定', '不算', '看情況'],
          intro: '你覺得算不算約定？選一個章，蓋下去！', fin: '交給結結阿姨 →',
          quips: ['嗯哼。', '記下了。', '有意思……', '好，下一張。', '喔？', '最後一張！']
        });
        const maybe = marks.filter(m => m === '看情況').length;
        await g.say('promise-octo', maybe >= 2 ? `你蓋了 ${maybe} 個「看情況」。那……是看什麼情況呢？` : '蓋好了！我看看……嗯哼。');
        const rules = C.rules.filter(o => !o.old || !g.young);
        const rule = await g.choose({
          key: 'rule', who: 'promise-octo', prompt: '那你覺得，怎樣才算約定？',
          opts: rules.map(o => ({ v: o.id, l: o.label })),
          other: g.young ? null : { l: '我自己訂一條規則……', ph: '約定是……' }
        });
        g.emote('promise-octo', '!');
        const ruleDef = C.rules.find(o => o.id === rule.v);
        for (const t of [].concat(ruleDef ? ruleDef.counter : C.otherCounter)) await g.say('promise-octo', t);
        g.emote('kid', '?');
        const rs = await g.choose({
          key: 'ruleStance', prompt: '聽完這個例子，你想改你的規則嗎？',
          opts: [{ v: 'keep', l: '不改，因為這個例子不一樣' }, { v: 'edit', l: '想改，因為我想到新的情況' }]
            .concat(g.young ? [] : [{ v: 'many', l: '想改成「約定有好幾種」，因為每個例子都不太一樣' }])
        });
        let ruleText = rule.l;
        if (rs.v === 'edit' && g.young && ruleDef && ruleDef.edits) {
          // 7–9 歲：直接點一條新規則，想自己說的再打字（可以按「回去選」）
          const ed = await g.choose({ who: 'promise-octo', prompt: '你想改成哪一個？', opts: ruleDef.edits, other: { l: '我想自己說……', ph: '約定是……' } });
          ruleText += ` → 改成：${ed.l}`;
        } else if (rs.v === 'edit') {
          const t = await g.write({ prompt: '把規則改一改：約定是……', ph: g.young ? '約定是……' : '約定是……，可是要……', sayOut: true });
          ruleText += t ? ` → 改成：${t}` : '（我用說的改了規則）';
        }
        if (rs.v === 'many') ruleText += '（約定可能有好幾種）';
        await g.say('promise-octo', '怎樣才算約定……我打了三十年的結，還在想。', { note: '笑笑地把繩子捲好' });
        g.note(`算不算約定：我蓋了 ${marks.length} 個章。我覺得約定是：${ruleText}`);
        await g.sticker('stamp');
      }
    },
    {
      id: 'promise-scale', bonus: true, old: true, name: '約定天平', mins: 3, pos: [336, 236], needs: ['promise-shop'], stickers: ['promise-weigh'],
      desc: '挑戰小遊戲：一邊放約定，一邊放理由。你覺得哪一邊比較重？',
      async run(g, x) {
        g.scene('promise-shop', 1);
        g.enter('kid', { x: 110, from: 'left' });
        g.enter('promise-octo', { x: 470, from: 'right', flip: true });
        await g.say('promise-octo', '我的打結舖裡，有一個很老的天平。');
        await g.say('promise-octo', '我們來玩秤一秤的遊戲！');
        const S = x.scale;
        const log = await g.game('promise-scale', Object.assign({}, S, { cases: S.cases.filter(c => !c.old || !g.young) }));
        const p = await g.choose({
          who: 'promise-octo', prompt: '你覺得，什麼時候可以改約定？',
          opts: ['生病或危險的時候，因為那比好玩重要', '兩個人都同意的時候，因為約定是兩個人的']
            .concat(g.young ? [] : ['有人需要幫忙的時候，因為幫忙也是一種責任']),
          other: g.young ? null : { l: '我自己說……', ph: '我覺得……' }
        });
        await g.say('promise-octo', '這個天平上沒有數字。多重才算重，要你自己秤一秤。');
        const heavy = log.filter(l => l.k === 'promise').length;
        g.note(`約定天平：秤了 ${log.length} 個理由，有 ${heavy} 次我覺得約定比較重。我覺得可以改約定的時候是：${p.l}。`);
        await g.sticker('promise-weigh');
      }
    },
    {
      id: 'promise-time', main: true, no: 3, name: '兩點鐘到了', mins: 5, pos: [118, 214], needs: ['promise-shop'], stickers: ['shoes', 'promise-mend'],
      desc: '兩點鐘，到底發生了什麼事？還有，快快躲在約定柱後面，不敢出來。',
      async run(g, x) {
        const which = x.endings[g.mem.choice] ? g.mem.choice : 'ask';
        const e = x.endings[which];
        if (which === 'keep') {
          g.scene('promise-beach', 1);
          g.enter('man', { x: 330, from: 'right', flip: true });
          g.enter('kid', { x: 90, from: 'left' });
          await g.narr('兩點整，小問跑到海邊。慢慢已經在那裡了，抱著風箏。');
          await g.say('man', '……你……真的來了。');
          g.move('kid', 180);
          g.prop('kite', g.A.promiseKiteFly(), { x: 150, y: 10, w: 230, cls: 'pop promise-float' });
          await g.narr('小問拉著線往前跑。風箏晃了晃，飛起來了！');
          g.emote('man', 'heart');
          g.prop('balloon', g.A.promiseBalloon(true), { x: 460, y: 0, w: 74, cls: 'promise-drift' });
          await g.narr('這時候，熱氣球從頭上飄過去。快快在籃子裡揮手。');
          await g.say('kuai', '小問——好可惜喔——', { note: '從天上' });
          g.look('kid');
          await g.narr('小問抬頭看了好久。');
          await g.say('man', '……你……是不是……也很想去？');
          await g.say('kid', '……有一點。可是，我們說好了。');
        } else if (which === 'go') {
          g.scene('promise-sky', 1);
          await g.narr('兩點整，熱氣球飛起來了。小問和快快在籃子裡，看見整座約定島。');
          await g.say('kuai', '哇——！你看！約定柱變得好小！');
          await g.narr('小問往下看。海邊有一個小小的人影。');
          await g.narr('他抱著風箏，一直看著路口。');
          await g.show(g.A.promiseLookDown(), '海邊有一個小小的人影，是慢慢。');
          await g.say('kid', '……是慢慢。我忘了先跟他說。', { note: '小小聲' });
          g.scene('promise-beach', 2);
          g.enter('man', { x: 330 });
          g.prop('kite', g.A.promiseKite(), { x: 380, y: 200, w: 40 });
          g.enter('kid', { x: 100, from: 'left' });
          await g.narr('三點，熱氣球降落了。小問跑到海邊。');
          await g.say('man', '……我……等到……三點。', { note: '風箏放在沙灘上' });
        } else {
          g.scene('promise-beach', 1);
          g.enter('man', { x: 330, from: 'right', flip: true });
          g.enter('kid', { x: 90, from: 'left' });
          await g.narr('一點半，小問先跑到海邊找慢慢。');
          await g.say('kid', '慢慢，我答應你兩點放風箏。');
          await g.say('kid', '可是熱氣球一年只飛一次。我可以跟你商量嗎？');
          g.emote('man', 'dots');
          await g.say('man', '……熱氣球……');
          await g.say('man', '……我……其實……也好想看。');
          g.enter('promise-octo', { x: 500, from: 'right', flip: true, pose: { wave: true } });
          await g.say('promise-octo', '熱氣球的籃子邊，綁一個風箏，剛剛好喔！');
          g.prop('balloon', g.A.promiseBalloon(true), { x: 250, y: 0, w: 84, cls: 'pop promise-float' });
          g.prop('kite', g.A.promiseKite(), { x: 326, y: 62, w: 32, cls: 'pop promise-float' });
          await g.narr('那天下午，熱氣球帶著風箏飛上天。慢慢說，他的風箏從來沒飛這麼高。');
        }
        g.emote('kid', '?');
        const a = await g.choose({ prompt: e.q, opts: e.opts, other: g.young ? null : { l: '我自己說……' } });
        let extra = '';
        if (which === 'go') {
          const s = await g.choose({ prompt: '你想跟慢慢說什麼？', opts: x.sorryToMan.map(o => o.l) });
          await g.say('man', x.sorryToMan.find(o => o.l === s.l).say);
          extra = `我跟慢慢${s.l}`;
        }
        g.note(`結局（${{ keep: '陪慢慢放風箏', go: '去坐熱氣球', ask: '先找慢慢商量' }[which]}）：${e.q} 我覺得：${a.l}。${extra}`);

        g.clearCast();
        g.scene('promise-square', 2);
        g.prop('myknot', g.A.promiseKnot('#B8533D'), { x: 313, y: 204, w: 26 });
        g.enter('promise-octo', { x: 480, from: 'right', flip: true, pose: { rope: true } });
        await g.narr('傍晚四點。約定柱旁邊，結結阿姨一個人，用八隻腳收繩子。');
        await g.say('promise-octo', '還好我有八隻腳。……可是一個人收，還是好慢喔。');
        await g.narr('快快躲在約定柱後面，不敢出來。');
        g.enter('kid', { x: 100, from: 'left' });
        await g.narr('如果你是快快。');
        g.hideCast(true);
        await g.narr('你答應了結結阿姨，四點來幫忙。可是熱氣球太好玩，你忘記了。現在，結結阿姨一個人收完了繩子。');
        g.hideCast(false);
        const K2 = x.kuaiNow;
        const now = await g.choose({ prompt: '你是快快。你現在會怎麼做？', opts: K2.opts.filter(o => !o.old || !g.young).map(o => ({ v: o.v, l: o.l })), other: g.young ? null : { l: '我自己說……' } });
        await g.say('kid', (K2.opts.find(o => o.v === now.v) || {}).say || '嗯，這也是一種辦法。');
        g.note(`如果我是忘了約定的快快，我會：${now.l}。`);
        await g.sticker('shoes');

        g.enter('kuai', { x: 230, from: 'left' });
        await g.narr('快快自己走了出來。');
        await g.say('kuai', '結結阿姨……對不起。我答應了，可是沒做到。', { note: '低著頭' });
        g.pose('promise-octo', { sad: true });
        await g.say('promise-octo', '我有一點失望。可是，你自己走出來說，我很高興。');
        const k = await g.choose({ prompt: '快快說了一句很不容易說的話。你想跟他說什麼？', opts: K2.kind, other: g.young ? null : { l: '我自己說……' } });
        g.emote('kuai', 'heart');
        await g.say('kuai', '……嗯。我的耳朵好燙。');
        g.pose('promise-octo', {});
        const t = await g.choose({
          who: 'promise-octo', prompt: '快快要怎麼做，結結阿姨才會再相信他？',
          opts: K2.trust.slice(0, g.young ? 2 : 3), other: g.young ? null : { l: '我自己說……' }
        });
        await g.say('promise-octo', '那我們把它，打成一個新的結。');
        g.fx('stamp');
        g.prop('newknot', g.A.promiseKnot('#E9C15F'), { x: 313, y: 99, w: 26, cls: 'pop' });
        await g.narr('約定柱上，多了一個黃色的結。是快快和結結阿姨的。');
        g.note(`快快跟結結阿姨說對不起。我跟快快說：「${k.l}」。要讓結結阿姨再相信他：${t.l}。`);
        await g.sticker('promise-mend');
      }
    },
    {
      id: 'promise-wait', bonus: true, name: '等的人', mins: 3, pos: [80, 146], needs: ['promise-time'], stickers: ['promise-wait'],
      desc: '小遊戲：慢慢在海邊等阿卡。時鐘一格一格走，猜猜等的人心裡在想什麼。',
      async run(g, x) {
        g.scene('promise-beach', 1);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('man', { x: 330, from: 'right', flip: true });
        await g.say('man', '我在等……阿卡。他說……三點……會來。');
        await g.say('kid', '那我陪你等。我們來猜猜，等的時候，心裡會想什麼。');
        const W = x.wait;
        const res = await g.game('promise-wait', Object.assign({}, W, { ticks: W.ticks.map(t => Object.assign({}, t, { opts: g.young ? t.opts.slice(0, t.young) : t.opts })) }));
        g.enter('aka', { x: 480, from: 'right', flip: true });
        const p = await g.choose({
          who: 'aka', prompt: '你覺得，阿卡可以怎麼做，讓慢慢不用一直擔心？',
          opts: ['先請海鷗去說一聲，因為慢慢就知道了', '到了就說清楚，因為慢慢想知道發生什麼事']
            .concat(g.young ? [] : ['先幫完小螃蟹，再跑去說清楚，因為幫忙也很重要'])
        });
        await g.say('aka', '下次會晚到，我先請海鷗去說一聲！');
        g.note(`等的人：我猜慢慢心裡想的是——${res.thoughts.join('；')}。我覺得阿卡可以：${p.l}。`);
        await g.sticker('promise-wait');
      }
    },
    {
      id: 'promise-light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [212, 112], needs: ['promise-time'], stickers: ['listen', 'question', 'promise-badge'], final: true,
      desc: '快快和慢慢的最後一場討論、一張哲學家卡片，還有你自己的問題。',
      async run(g, x) {
        const b = x.fourbeat;
        g.scene('promise-square', 3);
        g.prop('myknot', g.A.promiseKnot('#B8533D'), { x: 313, y: 204, w: 26 });
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 210, from: 'left' });
        await g.narr('晚上，約定柱上的結，在月光下一個一個亮起來。快快還有話想說。');
        g.emote('kuai', '!');
        await g.say('kuai', b.kuai1);
        await g.choose({ prompt: b.guessAsk, opts: b.guesses, other: g.young ? null : { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '抱緊小橡、小聲' });
        g.enter('man', { x: 470, from: 'right', flip: true });
        await g.say('man', b.man1);
        await g.say('kid', '快快和慢慢想得不一樣。沒有對錯，我來想想看。');
        const ag = await g.choose({
          multi: true, prompt: b.agreeAsk,
          opts: b.agrees.filter(o => !o.old || !g.young).map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}：「${o.t}」` })).concat([{ v: 'none', l: '兩個我都不同意', only: true }]),
          other: g.young ? null : { l: '我同意的是別的……' }
        });
        if (ag.v.includes('none')) {
          g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai);
          await g.say('man', b.disagreeMan);
        } else if (!ag.v.some(v => /^慢慢/.test(v))) await g.say('man', b.disagreeMan);
        else if (!ag.v.some(v => /^快快/.test(v))) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
        else await g.say('man', '……謝謝你……兩邊……都認真聽完。');
        g.note(`快快說「約定又不是鐵做的」，慢慢說「要改之前，先跟等的人說一聲」。我同意：${ag.l}。`);
        await g.sticker('listen');

        g.clearCast();
        g.scene('promise-shop', 3);
        g.enter('promise-octo', { x: 470, from: 'right', flip: true, pose: { rope: true } });
        await g.say('promise-octo', '我奶奶的奶奶，留給我一張卡片。給你看。');
        await g.game('philo', x.philo);
        const p = await g.choose({ who: 'promise-octo', prompt: `孔子說，說話要算話。你同意他嗎？`, opts: x.philo.opts });
        const chg = await g.choose({ prompt: '從答應慢慢到現在，你的想法有沒有改變？', opts: ['沒有變，我還是一樣想', '變了一點', '變了很多'] });
        let where = '';
        if (!g.young && !/沒有變/.test(chg.l)) where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say('promise-octo', '不管改沒改，你都認真想過了。');
        g.note(`哲學家卡片「${x.philo.name}」：${p.l}。我的想法${chg.l.replace(/，.*$/, '')}${where ? `：${where}` : ''}。`);

        await g.say('promise-octo', '最後，你也來問一個問題吧！');
        await g.say('promise-octo', '我把它綁在約定柱上。阿卡會送回信來。');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.emote('promise-octo', 'note');
        await g.say('promise-octo', '綁好了。這個結，等回信來了再解開。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
