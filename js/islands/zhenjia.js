/* 真假島：海灣裡有怪獸？
   內容檔：故事、選項、追問都寫成資料。台詞來源：voice/錄音腳本.md 的「真假島」（tru-01 到 tru-14），
   腳本裡「待補」的部分（推理偵探每一步的回應、分錯時的提示、回信）在這裡補上。 */
window.ISLANDS = window.ISLANDS || {};
window.ISLANDS.zhenjia = {
  id: 'zhenjia',
  no: 'No.02',
  sea: '第一片海域',
  name: '真假島',
  bigQuestion: '我怎麼知道這是真的？',
  isle: { shape: 'b', tone: 'coral', landmark: 'magnifier', map: 'zhenjia' },
  host: 'otter',
  hostName: '海獺奶奶',
  badge: { id: 'evidence-lens', name: '證據放大鏡', note: '一支照著腳印的放大鏡' },

  land: {
    narr: '歡迎來到真假島。明天是燈籠漂流節，大家要把燈籠放到海上。',
    kuai: '我知道！我早就知道了！海灣裡有怪獸！小橡，我們躲起來！'
  },

  think: {
    prompt: '你覺得燈籠漂流節要怎麼辦？',
    choices: [
      { id: 'go', label: '照常辦', sub: '明天一早放燈籠', reasons: [
        { id: 'nosee', label: '因為沒有人親眼看到', em: '👀' },
        { id: 'blurry', label: '因為線索都糊糊的', em: '📷' },
        { id: 'rumor', label: '因為不能別人一說，就躲起來', em: '📻' }
      ] },
      { id: 'cancel', label: '取消', sub: '今年不放燈籠', reasons: [
        { id: 'danger', label: '因為萬一是真的，很危險', em: '⚠️' },
        { id: 'many', label: '因為很多人都說有怪獸', em: '👥' },
        { id: 'scared', label: '因為快快很害怕，要照顧他', em: '🫂' }
      ] },
      { id: 'wait', label: '延一天，先查清楚', sub: '查好了再決定', reasons: [
        { id: 'notenough', label: '因為還不知道是不是真的', em: '❓' },
        { id: 'calm', label: '因為查清楚，大家才安心', em: '🔍' }
      ] }
    ]
  },

  // 第一關：海獺奶奶考考你的理由
  // lead 先說（可省略），ask 是海獺奶奶的新問題，孩子先回答（ans，em 是配的小圖）；old 是 10–13 歲再多想一步、不用回答的問題
  // 7–9 歲聽得懂：一句只講一件事，大約 20 字以內
  // fit 跟 ans 一個對一個，對照「原本的選擇＋理由」：
  //   keep＝撐住、補強原本的想法 → 肯定孩子，不問要不要改；shake＝跟原本的理由衝突 → 先說出矛盾（shake 那一句），再問要不要改；
  //   open＝看不出來 → 照原本的流程。每個理由只屬於一個選擇，所以照理由寫就好；
  //   other（孩子自己打的理由）不知道理由是什麼，只能照選擇（go／cancel／wait）來看。
  // shake 的句子都是固定整句（錄音用），不帶入孩子的答案。
  followups: {
    nosee: { lead: '地球是圓的。你親眼看過嗎？我也沒有。', ask: '你相信地球是圓的嗎？', ans: ['相信，書上都這樣說', '不太相信，我又沒看過', '我不知道'], em: ['📖', '👀', '🤔'], old: '沒親眼看到的事，就不能相信嗎？',
      fit: ['shake', 'keep', 'open'], shake: ['你沒有親眼看過，也相信地球是圓的。可是你原本的理由是：沒有人親眼看到。'] },
    blurry: { pre: '漁夫阿伯又拿出一張照片，清楚一點了。', art: 'photo2', ask: '照片要多清楚，你才會相信？', ans: ['要看得出是什麼', '要好幾張都拍到', '我要自己去看'], em: ['🔎', '🖼️', '👀'], old: '要多清楚，才算證據？',
      fit: ['keep', 'keep', 'keep'] },
    rumor: { lead: '如果電視的氣象報告說：「明天有颱風。」', ask: '你還會出海嗎？', ans: ['不出海，要聽氣象報告', '還是出海', '先看看天空再說'], em: ['🏠', '⛵', '☁️'], old: '氣象台和海鷗電台，哪裡不一樣？',
      fit: ['shake', 'keep', 'keep'], shake: ['氣象報告一說，你就不出海。可是你原本的理由是：不能別人一說，就躲起來。'] },
    danger: { lead: '萬一天空掉下來呢？萬一燈籠著火呢？', ask: '每一個「萬一」，都要取消嗎？', ans: ['不用，有些萬一很少發生', '要，小心最重要', '要看是哪一個萬一'], em: ['🙂', '🛑', '🤔'], old: '哪些萬一要認真？哪些可以不用怕？',
      fit: ['shake', 'keep', 'open'], shake: ['你說有些萬一很少發生。可是你原本的理由是：萬一是真的，很危險。'] },
    many: { pre: '嘎嘎拿出一張圖。', art: 'newsmap', ask: '這樣，算十個人都知道嗎？', ans: ['不算，其實只有螃蟹一個', '算，十個人都說了', '我不知道'], em: ['🦀', '👥', '🤔'], old: '十個人說，等於十個證據嗎？',
      fit: ['shake', 'keep', 'open'], shake: ['你說其實只有螃蟹一個在說。可是你原本的理由是：很多人都說有怪獸。'] },
    // 理由是「要照顧快快」，不是「真的有怪獸」，所以「怕不代表有」不算衝突
    scared: { lead: '快快的害怕是真的。', ask: '快快很怕，就表示真的有怪獸嗎？', ans: ['不一定，怕不代表有', '是，他一定聽到了什麼', '我不知道'], em: ['🙅', '👂', '🤔'], old: '照顧快快的心情，和決定燈籠節辦不辦，可以分開來想嗎？',
      fit: ['open', 'keep', 'open'] },
    // 原本是「延一天，先查清楚」：三個答案都是查不清楚時的下一步，讓這個計畫更完整
    notenough: { ask: '如果怎麼查，都查不清楚呢？', ans: ['那就再等一等', '那就照常辦', '那就取消'], em: ['⏳', '🏮', '🛑'], old: '要等多久，才算等夠了？',
      fit: ['keep', 'keep', 'keep'] },
    calm: { ask: '要派誰去查呢？', ans: ['我自己去查', '請慢慢一起去', '請大家一起去'], em: ['🙋', '🐢', '👥'], old: '要查到什麼程度，大家才會安心？',
      fit: ['keep', 'keep', 'keep'] },
    other: { lead: '如果明天，嘎嘎又播：「怪獸搬家了！」', ask: '你會相信嗎？', ans: ['會，太好了，不用怕了', '不太信，又是聽說的', '我要先去查查看'], em: ['😄', '🤨', '🔍'], old: '你的理由，還一樣嗎？',
      fit: { go: ['keep', 'open', 'open'], cancel: ['shake', 'open', 'open'], wait: ['shake', 'open', 'keep'] },
      shake: { cancel: ['你說不用怕了。可是你原本選的是：取消。'], wait: ['你說會相信。可是你原本想先查清楚，再決定。'] } }
  },
  // 追問的回答撐住了原本的想法：肯定孩子，就結束這一段（兩個年齡都用這一句）
  keepSay: '你的回答，跟原本的理由接得上。這樣看來，你原本的想法還站得住。',
  stayWhy: ['因為奶奶說的，跟燈籠節不一樣', '因為我的理由還是很好', '我說不出來，可是我還是這樣想'],
  stayEm: ['🏮', '👍', '💭'],
  changeWhy: ['因為奶奶的問題，讓我想到別的事', '因為我本來就不太確定', '因為我想先查清楚'],
  changeEm: ['💡', '🤔', '🔍'],

  // 第二關：算不算證據？
  evidence: {
    cases: [
      '漁夫阿伯拍的照片',
      '嘎嘎在電台說的',
      '十隻動物都說有怪獸',
      '快快夢到了怪獸',
      '沙灘上的大腳印',
      '慢慢說「我覺得沒有」'
    ],
    youngCases: [0, 1, 3, 4],
    rules: [
      { id: 'saw', label: '有人親眼看到的，就算證據', em: '👀', counter: '魔術師把兔子變不見了。大家都親眼看到。兔子真的不見了嗎？' },
      { id: 'photo', label: '拍得到照片的，就算證據', em: '📷', counter: 'photo' },
      { id: 'many', label: '很多人都這樣說，就算證據', em: '👥', counter: 'newsmap' }
    ],
    otherCounter: '如果只有你一個人看到，別人都沒看到呢？這樣算證據嗎？',
    // 7–9 歲想改規則時，用點的就好，不必打字
    youngEdits: [
      { l: '要自己去看過，才算', em: '👀' },
      { l: '要好幾個人都親眼看到，才算', em: '👥' },
      { l: '要有照片，也要有人看到，才算', em: '📷' }
    ]
  },

  // 小遊戲：事實還是意見（卡片左右滑）
  swipe: {
    host: 'otter',
    intro: '往左滑：去看、去問，就知道的事。往右滑：自己的感覺和想法。用按鈕也可以。',
    sides: {
      L: { k: 'fact', l: '去查就知道', sub: '看一看、量一量、問一問' },
      R: { k: 'op', l: '感覺和想法', sub: '我覺得、我喜歡' }
    },
    // 順序刻意不規律（不要一左一右交錯，也不要同一邊連四張）；兩個年齡過濾後都要檢查。
    // 先後要保留：「嗚嗚聲」在「那一定是怪獸」「怪獸的歌」前面；「嘎嘎播了四次」在「嘎嘎說的話可以相信」前面。
    // 10–13：事 想 想 事 事 事 想 想 事 想 想；7–9：事 想 想 事 事 想
    cards: [
      { t: '沙灘上有一個大腳印', k: 'fact' },
      { t: '怪獸很可怕', k: 'op', k2: 'feel' },
      { t: '燈籠節是一年最好玩的一天', k: 'op', k2: 'feel' },
      { t: '照片裡有黑黑的一團', k: 'fact' },
      { t: '燈籠漂流節明天一早開始', k: 'fact', old: true },
      { t: '晚上海灣有「嗚——嗚——」的聲音', k: 'fact' },
      { t: '那一定是怪獸', k: 'op', k2: 'view', hint: '這是快快的猜測，還沒有人查過。猜測要講理由，也要去查。', old: true },
      { t: '明天應該取消燈籠節', k: 'op', k2: 'view' },
      { t: '嘎嘎昨天播了四次快訊', k: 'fact', old: true },
      { t: '怪獸的歌很難聽', k: 'op', k2: 'feel', old: true },
      { t: '嘎嘎說的話可以相信', k: 'op', k2: 'view', old: true }
    ],
    hints: {
      fact: '這張啊，去看一看、問一問，就知道了。',
      op: '這張是想法。我覺得是，你可能覺得不是。'
    },
    oks: ['對。', '嗯哼，放好了。', '好眼力。', '叮！'],
    second: {
      intro: '右邊那疊，再分一次。「我喜歡吃魚」，是我喜歡，往左。「明天應該放假」，要說為什麼，往右。',
      sides: {
        L: { k: 'feel', l: '我覺得、我喜歡', sub: '每個人不一樣，誰都沒錯' },
        R: { k: 'view', l: '要說為什麼的想法', sub: '可以比一比，誰說得有道理' }
      },
      hints: {
        feel: '這張是怕不怕、喜不喜歡。你覺得可怕，我覺得還好。我們都沒錯。',
        view: '這張要說為什麼。大家說說看，再比一比。'
      }
    },
    allDone: '全部分好了！桌子終於看得到木頭了。'
  },

  // 小遊戲：推理偵探
  sleuth: {
    host: 'man',
    intro: '快快……又在推理了。我們來……當偵探。',
    next: '還有一段……這次……是我的。',
    young: [
      {
        who: 'kuai',
        steps: [{ t: '沙灘上有大腳印。', kind: 'ok' }, { t: '所以，那是怪獸！', kind: 'jump' }],
        ask: '從第 1 句到第 2 句，快快哪裡想太快了？',
        opts: [
          { l: '腳印太小了，不像怪獸', say: '真的……是這樣嗎？我們……量過嗎？' },
          { l: '腳印，不一定是怪獸的', ok: true, say: '對……也可能是……別的動物的腳印。' },
          { l: '快快在說謊騙人', by: 'kid', say: '快快沒有說謊。他真的這樣想。' }
        ],
        done: [['kuai', '……好嘛。我只是太緊張了啦。']]
      },
      {
        who: 'man',
        steps: [{ t: '沒有人拍到清楚的照片。', kind: 'ok' }, { t: '所以，海裡什麼都沒有。', kind: 'jump' }],
        ask: '慢慢哪裡想太快了？',
        opts: [
          { l: '照片其實很清楚', by: 'kid', say: '我們看過那張照片……清楚嗎？再想想看。' },
          { l: '慢慢沒有跳，他不會錯', by: 'kuai', say: '慢慢也會跳喔！我們再看一次。' },
          { l: '拍不到，不等於沒有', ok: true, by: 'kid', say: '拍不到，不等於沒有。風也拍不到啊。' }
        ],
        done: [['man', '……嗯。我……也跳了。'], ['man', '跳……不丟臉。……發現了……再走回來……就好。']]
      }
    ],
    old: [
      {
        who: 'kuai',
        tapIntro: '快快的推理……有五步。點點看每一步。哪幾步……跳太快了？',
        steps: [
          { t: '沙灘上有大腳印。', kind: 'ok', say: '這一步……沒問題。腳印……我們都看到了。可以去量。' },
          { t: '所以海裡有很大的動物。', kind: 'maybe', say: '嗯……有可能。可是……腳印在沙灘上……一定是從海裡來的嗎？先記著……「有可能」。' },
          { t: '很大的動物都很兇。', kind: 'jump', say: '鯨魚……很大……可是很溫和。大，不一定就兇。這一步……跳太快了。' },
          { t: '所以那是怪獸。', kind: 'jump', say: '又大……又兇……就是怪獸嗎？「怪獸」……到底是什麼？這一步……也跳了。' },
          { t: '所以牠會吃掉我們！', kind: 'jump', say: '就算……真的有很兇的動物……牠一定會上岸……吃我們嗎？快快……把自己嚇到了。' }
        ],
        done: [['kuai', '……我一口氣跳了三步？難怪我腿好痠。']]
      },
      {
        who: 'man',
        tapIntro: '這段……是我想的。你也……點點看。',
        steps: [
          { t: '沒有人拍到清楚的照片。', kind: 'ok', by: 'kid', say: '這是真的，照片都糊糊的。' },
          { t: '所以海裡根本沒有東西。', kind: 'jump', by: 'kid', say: '拍不到，不等於沒有。風也拍不到啊。' },
          { t: '所以大家不用擔心。', kind: 'jump', by: 'kuai', say: '還沒查清楚，就說不用擔心？慢慢，你也跳得有點快喔！' }
        ],
        done: [['man', '……嗯。我……也跳了。'], ['man', '跳……不丟臉。……發現了……再走回來……就好。']]
      }
    ]
  },

  // 小遊戲：傳話接力
  relay: {
    host: 'gaga',
    intro: '每一站，你可以照樣說、加一點，或說「我是聽來的」。看看最後會變成什麼！',
    from: '小螃蟹',
    start: '海裡好像有東西。',
    ladder: ['海裡好像有東西。', '海裡有一個很大的東西！', '海裡有怪獸！', '怪獸的牙齒跟房子一樣大！', '聽說，怪獸最愛吃松鼠！'],
    stops: [
      { name: '海星', art: '' },
      { name: '小魚', art: '' },
      { name: '海膽', art: '' },
      { name: '嘎嘎', art: '' }
    ],
    quips: {
      same: ['一個字都沒變！', '照樣說，收到。', '跟原來一樣。'],
      more: ['喔？變大了一點。', '又加料了！', '越來越大了……'],
      from: ['還說了是聽誰說的。', '「還不確定」也傳下去了。', '清清楚楚。']
    },
    grewLine: '「{a}」傳到我這裡，變成「{b}」……原來，消息是這樣越傳越大的。',
    sameLine: '傳到我這裡，還是原來那一句！照樣傳，也很好聽。',
    sameUnsure: '傳到我這裡，大家都知道是聽來的、還不確定。這樣播，就不會嚇到快快了。'
  },

  // 第三關：結局
  endings: {
    go: {
      lines: [['narr', '大家划船出海。海面突然鼓起來！大家都尖叫。', 'rise'], ['narr', '原來是海草阿媽，醒來看燈籠。', 'grandma'],
        ['narr', '快快嚇暈了。小橡掉進海裡，被阿媽頂了回來。', 'faint']],
      q: '如果那天真的是怪獸，你那時候的理由，還算好嗎？',
      opts: ['還算，因為那時候只知道這些', '不算了，因為很危險', '要看是什麼理由'],
      em: ['👍', '⚠️', '🤔']
    },
    cancel: {
      lines: [['narr', '隔天，海灣空空的。', ''], ['narr', '傍晚，海草阿媽自己爬上岸。', 'grandma'],
        ['grandma', '今年怎麼沒有燈籠？我每年都等著看。', ''], ['narr', '大家把燈籠一盞一盞點給她看。', 'lanterns']],
      q: '你覺得，「小心」和「害怕」一樣嗎？',
      opts: ['不一樣，因為小心會去查，害怕會躲起來', '差不多，因為都是怕出事', '我還說不出來'],
      em: ['🔍', '😨', '🤔']
    },
    wait: {
      lines: [['narr', '那天晚上，小問他們提著燈籠，去海灣看看。', ''], ['narr', '他們聽著打呼聲，找到了海草阿媽。', 'snore'],
        ['narr', '快快鬆了一口氣，然後又問：', ''], ['kuai', '那海裡還有沒有別的東西？', '']],
      q: '你覺得，我們查到的，就是全部了嗎？',
      opts: ['不一定，因為海那麼大，還可能有別的', '應該是，因為我們查得很仔細', '我還在想'],
      em: ['🌊', '🔍', '🤔']
    }
  },
  ifyou: {
    opts: ['先查清楚再播，因為怕說錯', '馬上播，因為大家都想知道', '播，但說「還不確定」，這樣最老實'],
    em: ['🔍', '📢', '🤔']
  },
  treat: {
    opts: [
      { v: 'pause', l: '讓他先休息，想一想', em: '🛋️', say: '讓他休息一下、想一想，也是一種辦法。' },
      { v: 'laugh', l: '笑一笑就好，因為很好笑', em: '😆', say: '這件事真的很好笑。可是笑他這個人，他會難過喔。' },
      { v: 'check', l: '請他以後先查清楚再播', em: '🔍', say: '這樣，大家以後就比較敢相信他了。' }
    ],
    kinds: ['謝謝你說出來', '大家還是想聽你的電台', '我也講錯過話'],
    kindsEm: ['💛', '📻', '🙋'],
    trust: ['可以，只要他以後先查清楚', '可以，只要他說錯了會改口', '要等一陣子，看他有沒有改'],
    trustEm: ['🔍', '🔁', '⏳']
  },

  // 第四關：四拍討論
  fourbeat: {
    kuai1: '我還是覺得小心一點比較好嘛。小心又不是壞事！',
    guessAsk: '你覺得，快快為什麼這樣想？',
    guesses: ['因為他真的很怕', '因為萬一出事，他不想後悔'],
    guessesEm: ['😨', '😣'],
    kuai2: '……兩個都是啦。',
    man1: '小心……很好。可是……小心之前……可以先問……你怎麼知道？',
    agreeAsk: '你覺得誰說得有道理？可以兩個都選。',
    agrees: [
      { who: '快快', t: '小心不是壞事' },
      { who: '快快', t: '萬一出事會後悔', old: true },
      { who: '慢慢', t: '小心之前，先問你怎麼知道' }
    ],
    disagreeKuai: '你不同意我，可是你有聽懂我在說什麼。',
    disagreeMan: '你……不同意我……可是……你有聽懂我。'
  },
  philo: {
    name: '休謨',
    host: 'otter',
    front: '三百年前，蘇格蘭有一位哲學家叫休謨。他說：一件事你相信多少，要看它的證據有多少。證據一點點，就只相信一點點。',
    // 7–9 歲的卡片正面：一句一件事，「哲學家」用孩子的話說
    frontYoung: '很久以前，有一個很愛想問題的人，叫休謨。他說：證據多，就多相信一點。證據少，就少相信一點。',
    older: '中國的墨子也說，判斷一件事，要去看看大家真的親眼看到、親耳聽到的是什麼。',
    back: '你同意他嗎？',
    opts: ['同意，因為證據少，就該少相信', '不同意，因為有些事沒證據，我也信', '同意一半，要看是什麼事'],
    em: ['👍', '🙅', '🤔']
  },

  // 6. 帶回家的問題
  takeHome: {
    title: '海鷗電台的問題單',
    qs: [
      '你最近聽到一個消息，後來發現不是真的嗎？那時候是怎麼發現的？',
      '「我親眼看到的」和「我聽別人說的」，哪一個比較可信？一定是這樣嗎？',
      '大人分享：有沒有一次，你相信了錯的消息？後來怎麼辦？',
      '有人說錯話的時候，我們可以怎麼對他？',
      '小心和害怕，差在哪裡？'
    ]
  },

  // 大人專區的陪聊指南
  guide: {
    story: '島上的電台說海灣裡有怪獸，快快嚇得躲起來，孩子要幫村長決定燈籠節照常辦、取消，還是延一天。三個結局都不懲罰也不獎勵：照常辦會被嚇一跳，取消會讓等燈籠的海草阿媽失望，延一天去查，也還是會冒出新的問題。',
    moreQs: ['十個人都說一樣的話，等於十個證據嗎？', '說錯話的人，要怎樣才能讓大家再相信他？'],
    concepts: [
      ['證據和相信', '蘇格蘭哲學家休謨（David Hume）的想法：一個人相信一件事的程度，應該跟證據的多少相配。證據少，就只相信一點點，等更多證據出現再調整。'],
      ['墨子的「親眼看、親耳聽」', '墨子主張判斷一件說法要有標準，其中一條是看大家實際看到、聽到的經驗。島上的「是誰看到的？」就是這個問題。'],
      ['事實、喜好、看法', '可以查證的事（去看、去量就知道）、個人喜好（喜不喜歡，誰都沒錯）、要講理由的看法（大家不同，但可以比理由）。要講理由的看法不是怎麼說都對，而是要比理由。'],
      ['推理跳太快', '從「有大腳印」一路跳到「牠會吃掉我們」，中間每一步都要問：一定是這樣嗎？有沒有別的可能？慢慢也會跳，發現了再走回來就好。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: 'gaga',
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '證據': ['為什麼有些證據比較可信？', '如果兩個證據互相打架，要相信哪一個？', '我怎麼知道我看到的是真的？', '夢到的事，算不算證據？'],
      '聽來的話': ['為什麼消息會越傳越大？', '如果大家都說一樣的話，就一定是真的嗎？', '我怎麼知道一個消息是從哪裡來的？', '「聽說」算不算一種知道？'],
      '害怕': ['為什麼害怕的時候，比較會相信壞消息？', '如果怪獸是假的，害怕還算數嗎？', '我怎麼知道自己是小心，還是害怕？', '因為害怕而取消，算不算做錯？'],
      '說錯話': ['為什麼有人會說出還不確定的事？', '如果有人說錯一次，還可以相信他嗎？', '我怎麼知道自己說的是真的？', '說錯了再改口，算不算誠實？']
    },
    letters: [
      '我把你的問題送到真假島了。海獺奶奶想了三天。她想問你：有沒有一件事，你很確定，可是沒有親眼看過？',
      '慢慢看了你的問題，想到睡著兩次。醒來以後，他想問你：好朋友說了一件很奇怪的事，你會先相信，還是先問？',
      '嘎嘎說，這封信他保證照原樣送到：你覺得「還不確定」這四個字，難不難說出口？為什麼？'
    ]
  },

  // 選項配小圖：字串選項加上 emoji（emoji 不會被念出來）
  em(e) { return e ? `<span class="ic emo" aria-hidden="true">${e}</span>` : ''; },
  ic(ls, ems) { return ls.map((l, i) => ({ v: l, l, icon: this.em(ems && ems[i]) })); },
  // 把孩子自己說過的話，像紙條一樣留在場景上（只顯示，不念）
  quote(t) { return `<div class="zj-quote">「${String(t).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c])}」</div>`; },

  /* ---------- 關卡 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。 */
  levels: [
    {
      id: 'monster', main: true, no: 1, name: '海灣有怪獸？', mins: 5, pos: [160, 420], stickers: ['clue', 'reason', 'hold', 'change'],
      desc: '電台說海灣裡有怪獸，快快嚇得躲起來。你要幫村長決定：燈籠節還辦不辦？',
      async run(g, x) {
        g.scene('radio', 0);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 210, from: 'left' });
        await g.narr('明天是燈籠漂流節，大家要把燈籠放到海上。');
        g.enter('gaga', { x: 470, from: 'right' });
        g.fx('flip');
        g.emote('gaga', '!');
        await g.say('gaga', '快訊快訊！昨天晚上，有人在海灣看到怪獸！', { note: '廣播' });
        g.emote('kuai', '!');
        await g.narr('一小時後：');
        g.fx('flip'); g.scribble('b1', '牙齒跟房子一樣大！', 40, 28, -5);
        await g.say('gaga', '怪獸的牙齒跟房子一樣大！', { note: '廣播' });
        await g.narr('再一小時：');
        g.fx('flip'); g.scribble('b2', '會唱歌！', 250, 84, 6);
        await g.say('gaga', '而且牠會唱歌！', { note: '廣播' });
        await g.narr('再一小時：');
        g.fx('flip'); g.scribble('b3', '最愛吃松鼠！', 150, 122, -3);
        await g.say('gaga', '聽說，聽說，大家都說，牠最愛吃松鼠！', { note: '越播越大聲' });
        g.emote('kuai', 'sweat'); g.hop('kuai');
        await g.say('kuai', '我知道！我早就知道了！小橡，我們躲起來！');

        g.clearCast();
        g.scene('tree', 1);
        g.prop('quilt', g.A.quilt(), { x: 160, y: 168, w: 120, cls: 'pop' });
        await g.narr('快快躲進樹洞，裹著棉被，只露出尾巴。');
        g.enter('man', { x: 486, from: 'right', flip: true });
        await g.narr('慢慢慢慢爬過來。');
        await g.say('man', '你……怎麼知道……有怪獸？');
        await g.say('kuai', '電台說的！', { note: '在棉被裡' });
        await g.say('man', '電台……又怎麼知道？');
        g.emote('man', 'dots');

        g.clearCast();
        g.scene('beach', 1);
        g.enter('kid', { x: 100, from: 'left' });
        await g.narr('小問決定自己去海邊，找找線索。');
        g.prop('ph', g.A.photo(), { x: 470, y: 150, w: 86, cls: 'pop' });
        let found = 0;
        await g.find({
          prompt: '沙灘上藏著三個線索。線索，就是幫我們找答案的東西。點點看！',
          spots: [
            { id: 'foot', x: 262, y: 246, w: 112, h: 74, label: '沙灘上的大腳印', on: async () => {
              found++; g.move('kid', 160); g.emote('kid', '!');
              await g.show(g.A.footprint()); await g.narr('沙灘上有一個好大的腳印，形狀像一朵花。');
            } },
            { id: 'photo', x: 462, y: 144, w: 100, h: 84, label: '石頭上的照片', on: async () => {
              found++; g.move('kid', 410);
              await g.show(g.A.photo()); await g.narr('漁夫阿伯拍到一張照片。海上有黑黑的一團。');
              g.unprop('ph');
            } },
            { id: 'sea', x: 214, y: 188, w: 150, h: 36, label: '晚上的海灣', on: async () => {
              found++; g.fx('gulp'); g.scribble('woo', '嗚——嗚——', 240, 160, -4);
              await g.narr('晚上，海灣傳來「嗚——嗚——」的聲音。');
              g.unprop('woo');
            } }
          ]
        });
        g.emote('kid', '?');
        await g.say('kid', '腳印、照片、聲音……這些線索，一定是怪獸嗎？');
        g.note(`我在沙灘上找到 ${found} 個線索：大腳印、黑黑的照片、晚上的聲音。`);
        await g.sticker('clue');

        g.clearCast();
        g.scene('hall', 1);
        g.enter('kid', { x: 120, from: 'left' });
        g.enter('man', { x: 250, from: 'left' });
        g.enter('otter', { x: 470, from: 'right', flip: true });
        await g.narr('村長海獺奶奶，把大家叫來。');
        await g.say('otter', '燈籠漂流節明天一早就開始。要照常辦，還是取消？');
        g.look('otter');
        await g.say('otter', '小問，你來幫我想想。', { note: '轉頭看小問' });
        await g.say('otter', '這題沒有標準答案。我想聽你怎麼想，還有為什麼。');
        const c = await g.choose({
          key: 'choice', prompt: x.think.prompt, big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.id] }))
        });
        g.mem.choice = c.v;
        const ch = x.think.choices.find(o => o.id === c.v);
        const r = await g.choose({
          key: 'reason', prompt: `你選「${ch.label}」。為什麼？`,
          opts: ch.reasons.map(o => ({ v: o.id, l: o.label, icon: x.em(o.em) })),
          other: { l: '我有別的理由……', ph: '因為……' }
        });
        g.mem.reason = r.l;
        g.note(`燈籠節，我選「${ch.label}」，${r.l}。`);
        await g.sticker('reason');

        // 「理由」第一次出現：用孩子剛剛說的話來講
        await g.say('otter', `你說「${r.l}」。這就是你的理由。`);
        await g.say('otter', '我想多問你一個問題，沒有對錯喔。');
        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        if (f.pre) await g.narr(f.pre);
        if (f.art === 'photo2') await g.show(g.A.photo(true), '還是一團黑影，但大很多。');
        if (f.art === 'newsmap') await g.show(g.A.newsmap(), '十個人，全都聽同一隻螃蟹說的。');
        // 圖收起來以後，問題還在說這張圖（「這樣，算……」），所以回答時把小張的圖留在場景裡
        if (f.art) g.prop('fart', f.art === 'photo2' ? g.A.photo(true) : g.A.newsmap(), { x: 228, y: 4, w: 150, cls: 'pop' });
        if (f.lead) await g.say('otter', f.lead);
        await g.say('otter', f.ask);
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const fa = await g.choose({ who: 'otter', prompt: f.ask, opts: x.ic(f.ans, f.em), other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.unprop('fart');
        g.note(`海獺奶奶問我：「${f.ask}」我說：${fa.l}。`);
        await g.say('otter', `「${fa.l}」。嗯哼，我懂了。`);
        // 照 fit 標記走：keep 不再問要不要改；shake 先說出矛盾；open（或自己打字）照原本的流程
        const byChoice = v => Array.isArray(v) ? v : (v && v[ch.id]) || [];
        const ai = f.ans.indexOf(fa.v);
        const fit = ai < 0 ? 'open' : (byChoice(f.fit)[ai] || 'open');
        const shakeSay = fit === 'shake' ? byChoice(f.shake)[ai] : null;
        if (fit === 'keep') {
          await g.say('otter', x.keepSay);
          if (!g.young && f.old) await g.say('otter', `再多想一步：${f.old}這個不用回答我，放在心裡想就好。`);
          g.note(`被海獺奶奶追問之後，我守住原本的想法：${fa.l}。`);
          await g.sticker('hold');
          await g.say('kuai', '……那我先不出來喔。等你們查清楚，再叫我。', { note: '還在棉被裡' });
          return;
        }
        if (!g.young && f.old) await g.say('otter', `再多想一步：${f.old}這個不用回答我，放在心裡想就好。`);
        if (shakeSay) {
          // 把矛盾說出來，孩子才知道為什麼要問「改不改」
          await g.say('otter', shakeSay);
          await g.say('otter', '不變可以，改一改也可以。');
        } else {
          // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
          await g.say('otter', `我們回到燈籠節。你剛剛選了「${ch.label}」。`);
          if (g.young) {
            await g.say('otter', '想了剛剛的問題，你的想法有沒有變？');
            await g.say('otter', '不變可以，改一改也可以。');
          } else await g.say('otter', '想了剛剛的問題以後，你還是這樣覺得嗎？守住或改，都可以，只要說得出為什麼。');
        }
        const st = await g.choose({
          key: 'stance', prompt: `你還是覺得要「${ch.label}」嗎？`,
          opts: [{ v: 'stay', l: `對，還是要「${ch.label}」`, icon: x.em('👍') }, { v: 'change', l: '我想改一改', icon: x.em('🔄') }]
        });
        if (st.v === 'stay') {
          const w = await g.choose({ prompt: `你還是選「${ch.label}」。為什麼？`, opts: x.ic(x.stayWhy, x.stayEm), other: { l: '我自己說……', ph: '因為……' } });
          await g.say('otter', '你想了一下，也說出了為什麼。');
          g.note(`被海獺奶奶追問之後，我守住原本的想法：${w.l}。`);
          await g.sticker('hold');
        } else {
          const all = x.think.choices.filter(o => o.id !== ch.id).map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.id] }));
          const nc = await g.choose({ prompt: '你想改成哪一個？', opts: all });
          g.mem.choice = nc.v;
          const nr = await g.choose({
            prompt: `你改成「${nc.l}」。為什麼？`,
            opts: x.think.choices.find(o => o.id === nc.v).reasons.map(o => ({ v: o.id, l: o.label, icon: x.em(o.em) })),
            other: { l: '我有別的理由……', ph: '因為……' }
          });
          g.mem.reason = nr.l;
          // 7–9 歲：剛剛已經說了新理由，不再多問一題，關卡短一點
          const w = g.young ? null : await g.choose({ prompt: '是什麼讓你改變想法？', opts: x.ic(x.changeWhy, x.changeEm), other: { l: '我自己說……', ph: '因為……' } });
          await g.say('otter', '你想了一下，也說出了為什麼改。');
          g.note(`被海獺奶奶追問之後，我改成「${nc.l}」，${nr.l}。${w ? `因為${w.l.replace(/^因為/, '')}。` : ''}`);
          await g.sticker('change');
        }
        await g.say('kuai', '……那我先不出來喔。等你們查清楚，再叫我。', { note: '還在棉被裡' });
      }
    },
    {
      id: 'swipe', bonus: true, name: '查一查，還是我覺得？', mins: 3, pos: [316, 404], needs: ['monster'], stickers: ['factop'],
      desc: '小遊戲：卡片往左滑或往右滑。哪些去查就知道？哪些是感覺和想法？',
      async run(g, x) {
        g.scene('hall', 1);
        g.enter('kid', { x: 120, from: 'left' });
        g.enter('otter', { x: 470, from: 'right', flip: true });
        await g.say('otter', '哎呀，大家送來的卡片，全混在一起了。');
        await g.say('otter', '有的去查就知道。有的是自己的感覺。我先分兩張給你看。');
        await g.say('otter', '「燈籠是紙做的。」摸一摸就知道。去查就知道的，放左邊。');
        await g.say('otter', '「紅色的燈籠最漂亮。」這是我覺得。你可能喜歡藍色的。這是感覺，放右邊。');
        await g.say('otter', '換你了！分錯也沒關係，我會告訴你為什麼。');
        const s = x.swipe;
        const log = await g.game('swipe', Object.assign({}, s, { cards: s.cards.filter(cd => !cd.old || !g.young) }));
        const facts = s.cards.filter(cd => cd.k === 'fact' && (!cd.old || !g.young)).map(cd => cd.t);
        await g.say('otter', '分好了。我再問你一件事。');
        const why = g.mem.reason;
        const feel = '我的理由不是靠卡片，是一種感覺';
        let pk;
        if (g.young) {
          // 7–9 歲：先問像哪一種卡片，再挑卡片，每一步最多三個選項
          if (why) await g.say('otter', `你在第一關說：「${why}」。`);
          // 下一題的「這句話」指的是上一句裡的理由；那句話換掉以後，把孩子自己說過的理由留在畫面上（只顯示，不念）
          if (why) g.prop('why', x.quote(why), { x: 24, y: 10, w: 330, cls: 'pop' });
          const yn = await g.choose({
            who: 'otter',
            prompt: why ? '這句話，是靠去查就知道的事嗎？' : '決定燈籠節辦不辦，要靠去查就知道的事嗎？',
            opts: [{ v: 'card', l: '是，靠一張去查就知道的卡片', icon: x.em('🔍') }, { v: 'feel', l: '不是，靠的是我的感覺', icon: x.em('💭') }]
          });
          pk = yn.v === 'card' ? await g.choose({ who: 'otter', prompt: '是哪一張卡片？', opts: facts }) : { l: '我的感覺' };
          g.unprop('why');
        } else {
          pk = await g.choose({
            who: 'otter',
            prompt: why ? `你在第一關說「${why}」。你覺得，哪一張可以查證的卡片，最能撐住這個理由？` : '要決定燈籠節辦不辦，你覺得哪一張可以查證的卡片最有用？',
            opts: facts.concat([feel])
          });
        }
        if (/感覺/.test(pk.l)) await g.say('otter', '感覺也很重要。感覺和線索都說出來，大家更聽得懂。');
        else await g.say('otter', '有去查就知道的線索，大家會更相信你。');
        const wrong = log.filter(l => l.tries > 1).length;
        g.note(`我把 ${log.length} 張卡片分成「去查就知道」和「感覺、想法」${wrong ? `（有 ${wrong} 張想了第二次）` : ''}。我的理由靠的是：${pk.l}。`);
        await g.sticker('factop');
      }
    },
    {
      id: 'sleuth', bonus: true, name: '推理偵探', mins: 3, pos: [64, 300], needs: ['monster'], stickers: ['slow'],
      desc: '小遊戲：快快講了一段推理。哪一步跳太快了？',
      async run(g, x) {
        g.scene('tree', 1);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('kuai', { x: 260, from: 'right' });
        g.enter('man', { x: 470, from: 'right', flip: true });
        g.emote('kuai', '!');
        await g.say('kuai', '我想通了！海裡一定有怪獸！我一步一步想出來的！');
        await g.say('man', '……一步一步想……就叫「推理」。好啊……我們聽聽看。');
        await g.say('man', '……我先……說一個。「我聽到門鈴響。」……這是真的。');
        await g.say('man', '「所以……是送包裹的叔叔！」……咦？……也可能是鄰居啊。');
        await g.say('man', '只聽到門鈴……就說是叔叔……這叫……跳太快。');
        if (!g.young) await g.say('man', '等一下……你點一步……我們就幫它蓋章：去看、去聽就知道的……蓋「查得到」；說不定對、還要再查的……蓋「有可能」；說得太遠的……蓋「跳太快」。');
        await g.say('kuai', '哼，我才不會跳太快！你們聽好喔！');
        const d = x.sleuth;
        const log = await g.game('sleuth', Object.assign({}, d, { cases: g.young ? d.young : d.old }));
        await g.say('kuai', '推理就像走樓梯。一次跳太多階，會跌倒。');
        await g.say('man', '……走慢一點……也會到。');
        const jumps = log.filter(l => l.kind === 'jump' || l.pick).map(l => l.step || l.pick);
        g.note(g.young ? `推理偵探：我找到快快和慢慢跳太快的地方（${jumps.join('；')}）。` : `推理偵探：我點出跳太快的步驟：${jumps.join('；')}。連慢慢也會跳。`);
        await g.sticker('slow');
      }
    },
    {
      id: 'source', main: true, no: 2, name: '是誰看到的？', mins: 5, pos: [252, 322], needs: ['monster'], stickers: ['source', 'weigh'],
      desc: '去電台問清楚：消息是從哪裡來的？還有，怎樣才算證據？',
      async run(g, x) {
        g.scene('radio', 1);
        g.enter('kid', { x: 100, from: 'left' });
        g.enter('otter', { x: 230, from: 'left' });
        g.enter('gaga', { x: 470, from: 'right' });
        await g.say('otter', '嘎嘎，我們想問你一件事。');
        await g.say('gaga', '問吧問吧！嘎嘎電台，有問必答！');
        const q = await g.choose({
          prompt: '你覺得，要先問嘎嘎什麼？',
          opts: [{ v: 'who', l: '是誰看到的？', icon: x.em('👀') }, { v: 'how', l: '你怎麼知道？', icon: x.em('❓') }, { v: 'look', l: '怪獸長什麼樣子？', icon: x.em('👾') }]
        });
        if (q.v === 'look') {
          g.emote('gaga', '!');
          await g.say('gaga', '牙齒跟房子一樣大！還會唱歌！');
          await g.say('otter', '嗯……這是他看到的，還是聽來的？我們換個問法。');
          await g.say('otter', '是誰看到的？');
        } else if (q.v === 'how') {
          await g.say('gaga', '我……我是聽說的！');
          await g.say('otter', '好問題。那，是誰看到的？');
        } else await g.say('otter', '好，我也想知道。就問這一句。');
        g.emote('gaga', 'sweat');
        await g.say('gaga', '我是聽螃蟹說的。', { note: '有點心虛' });
        g.enter('crab', { x: 360, from: 'right' });
        const more = await g.choose({
          prompt: '你想再問下去嗎？',
          opts: [{ v: 'more', l: '要，問螃蟹是聽誰說的', icon: x.em('🦀') }, { v: 'stop', l: '不用，問到這裡就好', icon: x.em('✋') }]
        });
        if (more.v === 'stop') await g.say('otter', '好。不過我有點好奇，再問一句就好。');
        await g.say('otter', '螃蟹呢？');
        g.hop('crab');
        await g.say('gaga', '螃蟹是聽海星說的，海星是聽……呃……我忘了。', { note: '越說越小聲' });
        await g.say('otter', '消息傳了好多站。最先是誰看到的？沒有人記得了。');
        g.note(`我問嘎嘎「${q.l}」。一路追問下去：嘎嘎聽螃蟹說，螃蟹聽海星說，海星……沒有人記得了。`);
        await g.sticker('source');

        g.clearCast();
        g.scene('hall', 1);
        g.enter('kid', { x: 120, from: 'left' });
        g.enter('otter', { x: 470, from: 'right', flip: true });
        const E = x.evidence;
        const cases = g.young ? E.youngCases.map(i => E.cases[i]) : E.cases;
        await g.narr(`海獺奶奶攤開${'零一二三四五六七八'[cases.length]}張卡。`);
        await g.say('otter', '有一個詞，叫「證據」。證據，能告訴我們「這是真的」。');
        await g.say('otter', '我摸了鍋子，好燙！我摸到了，這就是「鍋子很燙」的證據。');
        await g.say('otter', '阿伯說「鍋子很燙」呢？要看他有沒有摸過。這種，蓋「看情況」。');
        await g.say('otter', '這題沒有標準答案。每張卡片，你來蓋一個章。');
        const marks = await g.game('stamp', {
          cases, host: 'otter', labels: ['算證據', '不算', '看情況'],
          intro: '你覺得這張算不算證據？選一個章，蓋下去！', fin: '交給海獺奶奶 →',
          quips: ['嗯哼。', '記下了。', '有意思……', '好，下一張。', '喔？', '最後一張！']
        });
        const maybe = marks.filter(m => m === '看情況').length;
        await g.say('otter', maybe >= 2 ? `你蓋了 ${maybe} 個「看情況」。那……是看什麼情況呢？` : '蓋好了！我看看……嗯哼。');
        const rule = await g.choose({
          key: 'rule', who: 'otter', prompt: '那你覺得，怎樣才算證據？',
          opts: E.rules.map(o => ({ v: o.id, l: o.label, icon: x.em(o.em) })),
          other: { l: '我自己想一個……', ph: '證據是……' }
        });
        g.emote('otter', '!');
        if (rule.v === 'photo') {
          g.enter('gaga', { x: 300, from: 'right' });
          await g.say('gaga', '我拍到會飛的阿媽！', { note: '得意' });
          await g.show(g.A.flyingPhoto()); await g.narr('仔細看，那是用海草剪貼的。');
          await g.say('otter', '拍得到的……就一定是真的嗎？');
          g.leave('gaga');
        } else if (rule.v === 'many') {
          await g.narr('嘎嘎的圖，再拿出來一次。');
          await g.show(g.A.newsmap()); await g.narr('十個人說的，全是聽同一隻螃蟹說的。');
          await g.say('otter', '很多人說的……就一定是真的嗎？');
        } else {
          await g.say('otter', rule.v === '__other' ? E.otherCounter : E.rules.find(o => o.id === rule.v).counter);
        }
        g.emote('kid', '?');
        // 「你的想法要改嗎？」「你想改成哪一個？」說的是孩子剛訂的規則，把它留在畫面上
        g.prop('rule', x.quote(rule.l), { x: 24, y: 10, w: 330, cls: 'pop' });
        const rs = await g.choose({
          key: 'ruleStance', prompt: g.young ? '聽完這個，你的想法要改嗎？' : '聽完這個例子，你覺得你的規則要改嗎？',
          opts: [{ v: 'keep', l: '不用改，我還是這樣想', icon: x.em('👍') }, { v: 'edit', l: '要改一改', icon: x.em('✏️') }, { v: 'many', l: '要好幾種證據一起看', icon: x.em('🧩') }]
        });
        let ruleText = rule.l;
        if (rs.v === 'edit' && g.young) {
          // 7–9 歲：用點的改，打字是另一個選擇
          const t = await g.choose({ who: 'otter', prompt: '你想改成哪一個？', opts: E.youngEdits.map(o => ({ v: o.l, l: o.l, icon: x.em(o.em) })), other: { l: '我自己說……', ph: '證據是……' } });
          ruleText += ` → 改成：${t.l}`;
        } else if (rs.v === 'edit') {
          const t = await g.write({ prompt: '把規則改一改：證據是……', ph: '證據是……，可是要……', sayOut: true });
          ruleText += t ? ` → 改成：${t}` : '（我用說的改了規則）';
        }
        g.unprop('rule');
        if (rs.v === 'many') ruleText += '（要好幾種證據一起看才行）';
        await g.say('otter', '怎樣才算證據……我當了五十年村長，還在想呢。', { note: '笑笑地把卡片收好' });
        g.note(`算不算證據：我蓋了 ${marks.length} 個章。我覺得證據是：${ruleText}`);
        await g.sticker('weigh');
      }
    },
    {
      id: 'relay', bonus: true, name: '傳話接力', mins: 3, pos: [334, 232], needs: ['source'], stickers: ['relay'],
      desc: '小遊戲：一句「海裡好像有東西」，一站一站傳下去。傳到嘎嘎那裡，會變成什麼？',
      async run(g, x) {
        g.scene('radio', 1);
        g.enter('kid', { x: 110, from: 'left' });
        g.enter('gaga', { x: 470, from: 'right' });
        await g.say('gaga', '我一直在想：消息是怎麼變成「怪獸最愛吃松鼠」的？');
        await g.say('gaga', '我們來玩傳話！一開始，小螃蟹說了一句話。');
        await g.say('gaga', '你會當海星、小魚、海膽。聽到什麼，就告訴下一個。');
        const rl = x.relay;
        const art = [g.A.starfish('#E9A23F'), '<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M8 20 C18 4 40 4 48 20 C40 36 18 36 8 20 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.6"/><path d="M48 20 L58 10 V30 Z" fill="#A9D8D3" stroke="#2F2E38" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="18" r="2.4" fill="#2F2E38"/></svg>',
          '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="34" r="16" fill="#7B6E9E" stroke="#2F2E38" stroke-width="1.6"/>' + Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<path d="M${30 + Math.cos(a) * 16} ${34 + Math.sin(a) * 16} L${30 + Math.cos(a) * 27} ${34 + Math.sin(a) * 27}" stroke="#2F2E38" stroke-width="2" stroke-linecap="round"/>`; }).join('') + '<circle cx="25" cy="32" r="2" fill="#FBF7EE"/><circle cx="35" cy="32" r="2" fill="#FBF7EE"/></svg>',
          g.A.gaga()];
        const res = await g.game('relay', Object.assign({}, rl, { stops: rl.stops.map((s, i) => Object.assign({}, s, { art: art[i] })) }));
        if (res.lvl > 0) {
          await g.say('gaga', '每一站只加一點點……最後，就變成怪獸了。');
          await g.say('gaga', '我以前……就是這樣加的。', { note: '小聲' });
        } else await g.say('gaga', '原來，不加料也可以傳得很清楚。');
        g.note(`傳話接力：我傳了三站。${res.lvl ? `消息變大了 ${res.lvl} 次。` : '消息一個字都沒變大。'}${res.unsure ? '最後還帶著「還不確定」。' : ''}`);
        await g.sticker('relay');
      }
    },
    {
      id: 'festival', main: true, no: 3, name: '燈籠漂流節', mins: 5, pos: [118, 214], needs: ['source'], stickers: ['shoes', 'forgive'],
      desc: '燈籠節那天，到底發生了什麼事？還有，說錯話的嘎嘎躲起來了。',
      async run(g, x) {
        const which = x.endings[g.mem.choice] ? g.mem.choice : 'wait';
        const e = x.endings[which];
        if (which === 'go') {
          g.scene('bay', 0);
          g.enter('kid', { x: 90, from: 'left' });
          g.enter('kuai', { x: 190, from: 'left' });
        } else if (which === 'cancel') {
          g.scene('empty', 2);
          g.enter('kid', { x: 90, from: 'left' });
        } else {
          g.scene('empty', 3);
          g.enter('kid', { x: 90, from: 'left', pose: {} });
          g.enter('kuai', { x: 180, from: 'left' });
          g.enter('man', { x: 272, from: 'left' });
        }
        for (const [who, t, act] of e.lines) {
          if (act === 'rise') { g.fx('whoosh'); g.prop('hump', g.A.grandma({ sleep: true }), { x: 300, y: 120, w: 230, cls: 'rise' }); }
          if (act === 'grandma' && which === 'go') { g.unprop('hump'); g.enter('grandma', { x: 430, foot: 250 }); g.emote('grandma', 'heart'); }
          if (act === 'grandma' && which === 'cancel') { g.enter('grandma', { x: 430, from: 'right', foot: 250 }); }
          if (act === 'faint') { g.emote('kuai', 'sweat'); g.pose('kuai', {}); g.hop('kuai'); }
          if (act === 'lanterns') { g.scene('bay', 3); g.enter('kid', { x: 90 }); g.enter('grandma', { x: 430, foot: 250 }); g.emote('grandma', 'heart'); }
          if (act === 'snore') { g.fx('gulp'); g.scribble('zz', '呼——嚕——', 420, 96, -6); g.enter('grandma', { x: 455, foot: 250, pose: { sleep: true } }); }
          if (who === 'narr') await g.narr(t); else await g.say(who, t);
        }
        g.unprop('zz');
        await g.narr('「怪獸」是一隻老海龜。她背上長滿海草，叫海草阿媽。');
        await g.narr('大腳印，是她留下的。「嗚——嗚——」，是她在打呼。');
        if (which !== 'wait') g.enter('man', { x: 250, from: 'left' });
        await g.say('man', '……姑婆。', { note: '看了一眼' });
        g.emote('kid', '?');
        await g.say('kid', e.q, { note: '心裡冒出一個問題' });
        await g.narr('這題沒有標準答案，說說你怎麼想。');
        const a = await g.choose({ prompt: e.q, opts: x.ic(e.opts, e.em), other: { l: '我自己說……', ph: '我覺得……，因為……' } });
        g.note(`結局（${{ go: '照常辦', cancel: '取消', wait: '延一天' }[which]}）：「怪獸」是海草阿媽。${e.q} 我覺得：${a.l}。`);

        g.clearCast();
        g.scene('radio', 2);
        await g.narr('海鷗電台又播快訊了：');
        g.fx('flip');
        await g.say('gaga', '說錯了，說錯了！怪獸是阿媽！', { note: '廣播' });
        await g.wait(900);
        await g.say('gaga', '……聽說，阿媽會飛。', { note: '忍不住又加了一句' });
        await g.narr('播完以後，嘎嘎躲在電台角落，不敢出來。');

        g.enter('kid', { x: 100, from: 'left' });
        g.enter('otter', { x: 230, from: 'left' });
        await g.narr('如果你是嘎嘎。');
        g.hideCast(true);
        await g.narr('你在島上播新聞。大家每天都在等你的新消息。');
        await g.narr('螃蟹跑來說：');
        g.hideCast(false);
        g.enter('crab', { x: 370, from: 'right' });
        await g.say('crab', '海裡好像有東西！', { note: '小聲、緊張' });
        await g.say('otter', '換你當嘎嘎。這題沒有標準答案，你會怎麼做？');
        const ify = await g.choose({ prompt: '你是嘎嘎。你覺得要怎麼播？', opts: x.ic(x.ifyou.opts, x.ifyou.em), other: { l: '我自己說……', ph: '我會……，因為……' } });
        g.leave('crab');
        g.note(`如果我是嘎嘎，我會：${ify.l}。`);
        await g.sticker('shoes');

        await g.narr('嘎嘎自己走了出來。');
        g.enter('gaga', { x: 470, from: 'right', pose: { sorry: true } });
        await g.say('gaga', '我怕沒有新消息，大家就不聽我的電台了。', { note: '低著頭' });
        await g.narr('他不是故意騙人。他只是好想有人聽他說話。');
        const tr = await g.choose({
          who: 'otter', prompt: '你覺得，我們要怎麼對嘎嘎？',
          opts: x.treat.opts.map(o => ({ v: o.v, l: o.l, icon: x.em(o.em) })), other: { l: '我自己說……' }
        });
        const said = (x.treat.opts.find(o => o.v === tr.v) || {}).say || '嗯，這也是一種辦法。我們聽聽嘎嘎怎麼說。';
        await g.say('otter', said);
        await g.say('gaga', '對不起。我太想要大家聽我說了。', { note: '小聲' });
        const k = await g.choose({ prompt: '嘎嘎說了「對不起」。你想跟他說什麼？', opts: x.ic(x.treat.kinds, x.treat.kindsEm), other: { l: '我自己說……' } });
        g.pose('gaga', {}); g.emote('gaga', 'heart');
        await g.say('gaga', '……謝謝。我好像，比較敢回去廣播了。');
        g.enter('kuai', { x: 330, from: 'right' });
        await g.say('kuai', '……我也常常講太快。', { note: '抱著小橡' });
        const t = await g.choose({
          who: 'otter', prompt: '你覺得，說錯話的嘎嘎，以後還可以相信嗎？',
          opts: x.ic(x.treat.trust, x.treat.trustEm), other: { l: '我自己說……' }
        });
        await g.say('otter', '你想得好認真。我會告訴全島的人。');
        g.note(`對說錯話的嘎嘎，我選「${tr.l}」，還跟他說：「${k.l}」。要再相信他：${t.l}。`);
        await g.sticker('forgive');
      }
    },
    {
      id: 'light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [212, 112], needs: ['festival'], stickers: ['listen', 'question', 'evidence-lens'], final: true,
      desc: '快快和慢慢的最後一場討論、一張哲學家卡片，還有你自己的問題。',
      async run(g, x) {
        const b = x.fourbeat;
        g.scene('bay', 3);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 260, from: 'right' });
        await g.narr('燈籠一盞一盞漂遠了。快快還有話想說。');
        g.emote('kuai', '!');
        await g.say('kuai', b.kuai1);
        await g.choose({ prompt: b.guessAsk, opts: x.ic(b.guesses, b.guessesEm), other: { l: '我自己猜……' } });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai2, { note: '抱緊小橡、小聲' });
        g.enter('man', { x: 470, from: 'right', flip: true });
        await g.say('man', b.man1);
        await g.narr('快快和慢慢想得不一樣。這題沒有標準答案。');
        const ag = await g.choose({
          multi: true, prompt: b.agreeAsk,
          opts: b.agrees.filter(o => !o.old || !g.young).map(o => ({ v: o.who + '：' + o.t, l: `同意${o.who}：「${o.t}」` })).concat([{ v: 'none', l: '兩個我都不同意', only: true }]),
          other: { l: '我同意的是別的……' }
        });
        if (ag.v.includes('none')) {
          g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai);
          await g.say('man', b.disagreeMan);
        } else if (!ag.v.some(v => /^慢慢/.test(v))) await g.say('man', b.disagreeMan);
        else if (!ag.v.some(v => /^快快/.test(v))) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeKuai); }
        else await g.say('man', '……謝謝你……兩邊……都認真聽完。');
        g.note(`快快說「小心又不是壞事」，慢慢說「小心之前，先問你怎麼知道」。我同意：${ag.l}。`);
        await g.sticker('listen');

        g.clearCast();
        g.scene('hall', 3);
        g.enter('otter', { x: 470, from: 'right', flip: true, pose: { lamp: true } });
        await g.say('otter', '我年輕的時候，有人送我一張卡片。給你看。');
        await g.game('philo', g.young ? Object.assign({}, x.philo, { front: x.philo.frontYoung }) : x.philo);
        const p = await g.choose({ who: 'otter', prompt: g.young ? `${x.philo.name}說：證據多，就多相信。你同意嗎？` : `「${x.philo.name}」說，證據多少，就相信多少。你覺得呢？`, opts: x.ic(x.philo.opts, x.philo.em) });
        const chg = await g.choose({ prompt: '從聽到怪獸快訊到現在，你的想法有變嗎？', opts: x.ic(['沒有變', '變了一點', '變很多'], ['⏸️', '🌱', '🌳']) });
        let where = '';
        if (!g.young && chg.v !== '沒有變') where = await g.write({ prompt: '寫一句，哪裡變了？', ph: '本來我覺得……，現在……', sayOut: true });
        await g.say('otter', '想法不變，或改一改，都很好。');
        g.note(`哲學家卡片「${x.philo.name}」：我${p.l}。我的想法${chg.l}${where ? `：${where}` : ''}。`);

        g.enter('gaga', { x: 300, from: 'right' });
        await g.narr('嘎嘎的電台開了一個新節目：「聽眾來問」。');
        await g.say('gaga', '這次我保證，照原樣播出，一個字都不加！', { note: '很誠懇，結尾忍不住上揚' });
        await g.narr('留下一個你自己想問的問題。');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        g.emote('gaga', 'note');
        await g.say('gaga', '收到！照原樣，一個字都不加。阿卡會把回信送給你。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
