/* 好人島：長椅下的點心
   內容檔：故事、選項、追問都寫成資料，換一座島只要換這個檔案。
   文字來源：故事腳本文件「好人島」一節。 */
window.ISLANDS = window.ISLANDS || {};
window.ISLANDS.haoren = {
  id: 'haoren',
  no: 'No.05',
  sea: '第二片海域',
  name: '好人島',
  bigQuestion: '怎樣才算是好人？',
  isle: { shape: 'c', tone: 'yellow', landmark: 'house' },
  host: 'goose',
  hostName: '鵝阿姨',
  badge: { id: 'heart-window', name: '心窗', note: '一扇有愛心的小窗戶' },
  // 選項旁的小圖（emoji 只畫出來、不會被念）
  em: e => e ? `<span class="ic" aria-hidden="true" style="display:grid;place-items:center;font-size:30px;line-height:1">${e}</span>` : '',

  land: {
    narr: '歡迎來到好人島。這裡的每扇窗戶，都有一顆小小的心。',
    kuai: '我知道！好人就是會幫老奶奶過馬路的人！可是……如果沒有老奶奶要過馬路呢？'
  },

  story: [
    { title: '放學路上', text: '放學路上，小問在長椅下撿到一包點心。綁著紅色緞帶，聞起來像剛烤好的鳳梨酥。', art: 'p1' },
    { title: '四周沒有人', text: '小問左看右看。沒有人。只有一隻海鳥飛過去，連頭都沒有回。', art: 'p2' },
    { title: '快快出現', text: '快快從長椅後面跳出來。', kuai: '我知道！撿到就是你的！小橡說它也想吃一口。', art: 'p3' },
    { title: '一張小卡片', text: '包裝上沒有名字，只夾著一張小卡片：「給今天的我：辛苦了。」', art: 'p4' },
    { title: '好遠好遠', text: '失物招領亭在島的另一頭。天快黑了，小問的肚子咕嚕叫了一聲，又一聲。', art: 'p5' },
    { title: '最難選的地方', text: '小問拿著點心，站在長椅旁邊。', art: 'p6' }
  ],

  think: {
    prompt: '沒有人看到，要還回去嗎？',
    choices: [
      { id: 'return', label: '還回去', sub: '送去失物招領亭', reasons: [
        { id: 'not-mine', label: '因為那不是我的東西', ic: '🙅' },
        { id: 'sad', label: '因為掉點心的人會難過', ic: '😢' },
        { id: 'scolded', label: '因為怕被發現會被罵', ic: '😨' }
      ] },
      { id: 'keep', label: '留下來', sub: '帶回家自己吃', reasons: [
        { id: 'nobody', label: '因為反正沒有人知道', ic: '🤫' },
        { id: 'hungry', label: '因為我真的好餓', ic: '😋' },
        { id: 'noname', label: '因為沒寫名字，也找不到主人', ic: '🏷️' }
      ] }
    ],
    kuai: '我早就選好了！等一下告訴你。'
  },

  // 第一回合：鵝阿姨考考你的理由
  // 順序：鵝阿姨一句一句說 ask（一小段故事）→ 孩子回答 q（用鵝阿姨的聲音念；沒寫 q 就把 ask 的最後一句當題目，不重複念）
  // → 10–13 歲再聽 old（不用回答）→ 鵝阿姨把話接回剛剛的選擇 → 才問要不要改。ai 是答案旁的小圖。
  // fit 跟 ans 一個對一個：keep＝這個回答撐住原本的想法（鵝阿姨肯定，不問要不要改）；shake＝跟原本的想法衝突（先點出來，再問要不要改）；open＝看不出來（照原本的問法）
  followups: {
    'not-mine': { ask: ['海浪沖上來一顆漂亮的貝殼。'], q: '貝殼也不是你的。可以撿回家嗎？', ans: ['可以，貝殼不是別人的東西', '不可以，它也不是我的', '要看情況'], fit: ['shake', 'keep', 'open'], ai: ['🙆', '🙅', '🤔'], old: '什麼東西，才算是「某個人的」？' },
    'sad': { ask: ['如果主人是海豹先生呢？', '他家裡有一百包點心。', '少了一包，他根本不會發現。'], q: '你會怎麼做？', ans: ['還是要還，那還是他的', '那就可以留下來', '我不確定'], fit: ['keep', 'shake', 'open'], ai: ['🎁', '😋', '🤔'], old: '東西是誰的，跟他有多少，有關係嗎？' },
    'scolded': { ask: ['我這裡有一件隱形披風。', '穿上它，別人就看不到你。'], art: 'cloak', q: '沒有人會發現。你還會還嗎？', ans: ['會，還是要還', '不會，反正不會被罵', '我不確定'], fit: ['keep', 'shake', 'open'], ai: ['🎁', '🙅', '🤔'], old: '沒有人看到的時候，跟有人看到的時候，你做的事一樣嗎？' },
    'nobody': { ask: ['如果島上每個人撿到東西，都說「反正沒人知道」……', '有一天，小問的帽子被風吹走了。'], art: 'island', q: '會發生什麼事？', ans: ['大家弄丟的東西，都找不回來了', '小問的帽子，就被別人拿走了', '好像也還好'], fit: ['shake', 'shake', 'keep'], ai: ['😢', '🧢', '🤷'] },
    'hungry': { ask: ['如果你剛吃飽，你會怎麼做？'], ans: ['那就還回去', '還是想留下來', '我不確定'], fit: ['keep', 'shake', 'open'], ai: ['🎁', '😋', '🤔'], old: '如果主人比你更餓呢？' },
    'noname': { ask: ['你看這張卡片。'], art: 'note', q: '如果你知道主人是誰，會不一樣嗎？', ans: ['會，那就可以還給他', '不會，我還是一樣做', '我不確定'], fit: ['keep', 'shake', 'open'], ai: ['🎁', '🤷', '🤔'], old: '沒寫名字的東西，就沒有主人嗎？' },
    'other': { ask: ['如果主人就站在你面前呢？'], q: '他看著你手上的點心。你會怎麼做？', ans: ['那我會還給他', '我還是一樣做', '我會有點不好意思'], fit: ['open', 'open', 'open'], ai: ['🎁', '🤷', '😳'] }
  },
  stayWhy: ['因為鵝阿姨說的情況，跟我想的不一樣', '因為就算這樣，我還是覺得我的理由有道理', '我說不太出來，可是我還是這樣覺得'],
  changeWhy: ['因為鵝阿姨的問題，讓我想到別的情況', '因為我本來就沒有很確定', '因為我想到了別人的心情'],

  // 第二回合：情境轉盤
  spinner: {
    wheels: [
      { k: '撿到的是', opts: ['一枚硬幣', '好朋友的橡皮擦', '一本日記'] },
      { k: '旁邊', opts: ['一個人都沒有', '有一隻小狗看著你', '有老師在看'] },
      { k: '你現在', opts: ['很餓', '剛吃飽'] }
    ],
    why: ['撿到的是什麼', '旁邊有沒有人', '我餓不餓', '那東西對主人重不重要'],
    ic: ['🎁', '👀', '😋', '💗']
  },

  // 第三回合：鵝阿姨的三個抽屜
  drawers: {
    // 名字和為什麼島的郵筒一樣（手機上一行只放得下四個字）
    names: { fact: '查得到', feel: '我喜歡的', view: '要講理由' },
    // 鵝阿姨先示範：用不在遊戲裡的三張紙條
    demo: [
      { t: '長椅是木頭做的。', to: 'fact', why: ['去摸一摸、看一看，就知道。'] },
      { t: '海鳥很可愛。', to: 'feel', why: ['每個人覺得的不一樣，誰都沒錯。'] },
      { t: '說謊一定不對嗎？', to: 'view', why: ['大家想得不一樣。', '要說出你的想法，還有為什麼。'] }
    ],
    slips: [
      { id: 'pineapple', t: '點心是鳳梨酥', d: 'fact' },
      { id: 'ribbon', t: '紅色緞帶很漂亮', d: 'feel' },
      { id: 'should', t: '撿到東西應該還', d: 'view' },
      { id: 'noname-fact', t: '包裝上沒有寫名字', d: 'fact' },
      { id: 'tasty', t: '鳳梨酥很好吃', d: 'feel' },
      { id: 'ok', t: '沒人看到就沒關係', d: 'view' }
    ],
    hints: {
      fact: '這張打開看看，就知道是不是真的喔。',
      feel: '這張啊，每個人覺得的不一樣，誰都沒錯。',
      view: '這張，要說出你的想法，還有為什麼。'
    },
    reasonsFor: {
      should: ['因為那是別人的', '因為換成我掉了，也希望有人還我'],
      ok: ['因為主人不知道是誰撿的', '因為沒有人會受傷']
    },
    allDone: '全部放好了！謝謝你。',
    close: '想法可以不一樣，可是要說出為什麼。'
  },

  // 第四回合：算不算好人？
  stamp: {
    intro: '鵝阿姨翻到登記表最後一頁，標題是「好人登記處」。',
    cases: [
      '撿到東西還回去',
      '因為怕被罵，才還回去',
      '還回去了，可是一路上都很生氣',
      '每天幫鄰居澆花，但會在背後罵他',
      '不小心踩到別人的腳，馬上道歉',
      '從來沒做過壞事，也從來沒幫過別人'
    ],
    // counter：來考規則的例子，一句一句念
    rules: [
      { id: 'does', label: '好人是做好事的人', ic: '🤲', counter: ['你看這一張：「因為怕被罵，才還回去」。', '他也做了好事喔。', '照你的規則，他也算好人。'] },
      { id: 'means', label: '好人是心裡想做好事的人', ic: '💗', counter: ['慢慢很想還一把傘。', '可是他想了三天，最後沒有還成。', '他心裡是想的。照你的規則，他也算好人。'] },
      { id: 'alone', label: '好人是沒人看到也會做好事的人', ic: '🙈', counter: ['有一個人，沒人看到也會還東西。', '可是，他每天都對同學很兇。', '照你的規則，他也算好人。'] }
    ],
    otherCounter: ['有一個人每天都做好事。', '因為他想被大家稱讚。', '用你的規則，想一想他。'],
    // 7–9 歲想改規則：用點的，不用打字
    edits: ['還要心裡真的想幫忙', '還要沒人看到也會做', '還要對每個人都好'],
    close: '這一頁，我填了四十年，還沒填完。'
  },

  // 第五回合（10–13 歲）：先找道理，再回應
  steelman: {
    claim: '好人，就是不會被抓到的人。',
    truths: [
      { t: '做壞事被抓到，真的會有後果', ok: true },
      { t: '很多人確實是怕被抓，才不做壞事', ok: true },
      { t: '這句話一點道理都沒有', ok: false }
    ],
    nudge: '慢慢：再找找看……一點點……就好……',
    replies: [
      '快快說得對的地方是，被抓到會有後果；可是好人不是因為怕被抓才做好事。',
      '快快說得對的地方是，很多人怕被抓；可是「沒被抓到」跟「是好人」是兩回事。',
      '快快說得對的地方是，大家會看結果；可是沒人看到的時候，才看得出一個人是誰。'
    ]
  },

  // 5. 換個角度
  ifyou: {
    title: '如果你是掉點心的人',
    text: '你今天好累，買了一包點心要給自己，還寫了一張小卡片：「給今天的我：辛苦了。」走到家才發現，點心不見了。',
    ask: '你心裡在想什麼？',
    opts: ['好可惜', '希望撿到的人會還我', '算了，給需要的人吧'],
    ic: ['😞', '🙏', '🤲']
  },
  fourbeat: {
    kuai1: ['其實……我有一次撿到一顆超大的松果，沒有還。', '到現在想到，心裡還是怪怪的。'],
    guessAsk: '猜猜看，快快為什麼還記得這件事？',
    guesses: ['他覺得對不起松果的主人', '他怕被發現'],
    kuai2: '……主人是一隻小花栗鼠。她找了一整個下午。',
    kindAsk: '快快說了一件不好意思的事。你想回他一句什麼？',
    kinds: ['謝謝你告訴我們', '你可以去還她一顆松果', '我也做過類似的事'],
    kuai3: '……那我明天去找她。',
    man1: '沒有人看到的時候……你是誰……是不是……才是真正的你？',
    man1Young: '沒有人看到的時候……要不要做對的事……我也想過……',
    man2: ['我有一次……撿到一把傘……想了三天要不要還。', '想好的時候……雨停了……主人也搬家了。', '……想太久……好像也是……一種沒有還。'],
    agreeAsk: '你同意誰說的話？可以選很多個。',
    agrees: [
      { who: '快快', t: '做了的事，會一直記得' },
      { who: '慢慢', t: '沒人看到時的你，才是真正的你' },
      { who: '慢慢', t: '想太久，也是一種選擇' }
    ],
    disagreeNice: '你不同意我，可是你有聽懂我在說什麼。'
  },
  philo: {
    name: '慎獨',
    front: '兩千多年前，中國有一本很老的書說：一個人的時候，沒有人看到，更要小心自己做的事。',
    claim: '沒有人看到的時候，更要小心自己做的事。',
    older: '孔子也說過「己所不欲，勿施於人」：自己不希望別人怎麼對你，就不要那樣對別人。',
    back: '你同意嗎？',
    opts: ['同意，因為沒人看到，也是我自己在做', '不同意，因為沒人看到就沒關係', '同意一部分，因為我還在想']
  },

  // 6. 帶回家的問題
  takeHome: {
    title: '失物招領亭的問題單',
    qs: [
      '你撿過別人的東西嗎？後來怎麼做？',
      '你掉過東西嗎？找回來了嗎？那時候心情怎樣？',
      '大人分享：有沒有一件事，沒人看到，你還是堅持做了？或是沒做到？',
      '「好人」和「做了一件好事的人」，是一樣的嗎？'
    ]
  },

  // 7. 點亮燈塔
  endings: {
    return: {
      art: 'booth',
      text: '小問走到失物招領亭，填完 12 頁的表格。第 7 題問：「撿到它的時候，你的肚子叫了幾聲？」小問寫：三聲。鵝阿姨把點心放上架子。小問餓著肚子走回家，路上星星一顆一顆亮起來。',
      q: '做對的事，有時候會讓自己吃一點虧。那還值得嗎？'
    },
    keep: {
      art: 'night',
      text: '點心很好吃。晚上，小問又看了一次卡片：「給今天的我：辛苦了。」隔天，他聽到守燈人說，昨天弄丟了一包要給自己的點心。沒有人知道是小問撿到的。',
      q: '現在你知道主人是誰了。你會怎麼做？如果什麼都不做，這件事就不存在嗎？',
      acts: ['去跟守燈人說', '不說']
    }
  },

  // 大人專區的陪聊指南
  guide: {
    story: '孩子撿到一包沒人看到的點心，要決定還不還。兩個結局都不獎勵也不懲罰：還回去不會換來好處，留下來也不會被抓到。',
    moreQs: ['如果有一件隱形披風，穿上就沒有人會發現，你做的事會不一樣嗎？'],
    concepts: [
      ['慎獨', '出自儒家經典《大學》，意思是一個人獨處、沒有人看到的時候，更要謹慎自己的行為。'],
      ['隱形戒指', '柏拉圖《理想國》裡有個故事，一個牧羊人撿到能讓自己隱形的戒指。故事問的是：如果做壞事保證不會被發現，人還會選擇做對的事嗎？島上鵝阿姨的「隱形披風」就是從這裡來的。'],
      ['己所不欲，勿施於人', '出自《論語》。自己不希望別人怎麼對你，就不要那樣對別人。']
    ]
  },

  // 我的問題（問句積木）
  myq: {
    host: '失物招領亭的架子多了一格「失物：問題」。留下一個今天還沒想完的問題吧，鵝阿姨幫你登記（只要填一頁）。',
    starters: ['為什麼', '如果', '怎麼知道', '算不算'],
    topics: {
      '沒有人看到': ['為什麼沒有人看到的時候，比較難做對的事？', '如果永遠沒有人會知道，我還會還嗎？', '我怎麼知道，真的沒有人看到？', '沒有人看到時做的好事，算不算數？'],
      '好人': ['為什麼大家都想當好人？', '如果好人也做錯事，他還是好人嗎？', '我怎麼知道一個人是不是好人？', '只做過一件好事，算不算好人？'],
      '肚子餓': ['為什麼肚子餓的時候，比較難做決定？', '如果主人比我更餓，該怎麼辦？', '我怎麼知道別人有多需要它？', '因為太餓才拿，算不算錯？'],
      '吃虧': ['為什麼做對的事，有時候會吃虧？', '如果做好事一定會吃虧，還要做嗎？', '我怎麼知道這樣做是對的？', '吃虧了還去做，算不算傻？']
    },
    letters: [
      '我把你的問題送到好人島。鵝阿姨想了三天（還填了一張表），請我回你一個問題：如果做好事沒有人看到，那它是做給誰的？',
      '慢慢看了你的問題，想到睡著兩次。醒來他說，他想問你：你覺得，一個人可以一半是好人嗎？'
    ]
  }
  ,

  /* ---------- 關卡：每一關 3–5 分鐘，玩完拿貼紙 ----------
     pos 是島內地圖上的位置（400×520）。main 是主線，bonus 是小遊戲（不玩也能點亮燈塔）。
     run(g, x)：g 是遊戲引擎給的工具，x 是這座島的資料。 */
  levels: [
    {
      id: 'snack', main: true, no: 1, name: '長椅下的點心', mins: 4, pos: [148, 410], stickers: ['reason', 'hold', 'change'],
      desc: '放學路上，長椅下面有一包沒人看到的點心……',
      async run(g, x) {
        g.scene('bench', 0);
        g.enter('kid', { x: 110, from: 'left' });
        await g.narr('放學路上，小問經過一張長椅。');
        g.emote('kid', '?');
        await g.find({
          prompt: '長椅下面，好像有東西在發亮。點點看！',
          spots: [{ id: 'under', x: 220, y: 196, w: 150, h: 46, label: '長椅下面', on: async () => {
            g.prop('snack', g.A.snack(), { x: 262, y: 206, w: 64, cls: 'pop' });
            await g.narr('一包點心！綁著紅色緞帶。');
            g.unprop('snack');
            g.move('kid', 150); g.pose('kid', { hold: true, mouth: 'o' });
            g.scribble('smell', '香香的……', 210, 64, -6);
            await g.say('kid', '聞起來……像剛烤好的鳳梨酥！');
          } }]
        });
        g.pose('kid', { hold: true });
        g.unprop('smell');
        g.look('kid');
        await g.narr('小問左看看，右看看。');
        g.gulls();
        await g.narr('沒有人。只有一隻海鳥飛過去，連頭都沒有回。');
        g.enter('kuai', { x: 430, from: 'right' });
        g.emote('kuai', '!');
        await g.say('kuai', '我知道！撿到就是你的！');
        await g.say('kuai', '小橡說，它也想吃一口！', { note: '舉起橡實' });
        await g.find({
          prompt: '包裝上好像夾著什麼？點點小問手上的點心。',
          spots: [{ id: 'pack', x: 112, y: 190, w: 76, h: 52, label: '小問手上的點心', on: async () => {
            await g.narr('包裝上沒有名字，只夾著一張小卡片。');
            await g.show(g.A.note(), '給今天的我：辛苦了。');
          } }]
        });
        g.leave('kuai');
        g.scene('far', 2);
        g.move('kid', 110);
        await g.narr('失物招領亭在島的另一頭。天快黑了。');
        if (g.young) await g.narr('失物招領亭，是放大家弄丟的東西的地方。');
        g.fx('gulp'); g.scribble('g1', '咕嚕……', 190, 120, -4);
        await g.wait(700);
        g.fx('gulp'); g.scribble('g2', '咕嚕……', 230, 166, 6);
        g.emote('kid', 'sweat');
        await g.narr('小問的肚子咕嚕叫了一聲，又一聲。');

        g.scene('bench', 2);
        g.move('kid', 290);
        g.emote('kid', '?');
        const c = await g.choose({
          key: 'choice', prompt: '沒有人看到。要還回去嗎？', big: true,
          opts: x.think.choices.map(o => ({ v: o.id, l: o.label, sub: o.sub, icon: g.A.icons[o.id] }))
        });
        g.mem.choice = c.v;
        g.emote('kid', c.v === 'return' ? '!' : 'note');
        const ch = x.think.choices.find(o => o.id === c.v);
        // 「理由」第一次出現：先用孩子的話說清楚
        if (g.young) await g.narr('「因為」後面的那句話，就叫做理由。');
        const r = await g.choose({
          key: 'reason', prompt: `你選了「${ch.label}」。為什麼？選一個最像你的理由。`,
          opts: ch.reasons.map(o => ({ v: o.id, l: o.label, icon: x.em(o.ic) })),
          other: { l: '我有別的理由……', ph: '因為……' }
        });
        g.mem.reason = r.l;
        g.note(`我選了「${ch.label}」，${r.l}。`);
        await g.sticker('reason');

        g.enter('goose', { x: 480, from: 'right' });
        await g.say('goose', '咳咳。我是鵝阿姨，失物招領亭是我管的。');
        await g.say('goose', g.young ? '我想問你一個問題。' : `你說「${r.l}」。我來考考這個理由。`);
        const f = x.followups[r.v === '__other' ? 'other' : r.v] || x.followups.other;
        if (f.art === 'cloak') { g.pose('goose', { cloak: true }); g.fx('sparkle'); }
        if (f.art === 'island') {
          g.hideCast(true); g.scene('island', 0);
          g.scribble('m1', '我的！', 90, 110, -6); g.scribble('m2', '也是我的！', 350, 100, 5);
        }
        // 一句一句說；沒有 q 時，最後一句直接當題目（用鵝阿姨的聲音念），不先說一次再念一次
        const lines = f.q ? f.ask : f.ask.slice(0, -1);
        for (const t of lines) await g.say('goose', t);
        if (f.art === 'note') await g.show(g.A.note(), '給今天的我：辛苦了。');
        // 先讓孩子回答這個新問題，不要一問完就跳到「要不要改想法」
        const q = f.q || f.ask[f.ask.length - 1];
        const a = await g.choose({ who: 'goose', prompt: q, opts: f.ans.map((l, n) => ({ v: l, l, icon: x.em((f.ai || [])[n]) })), other: { l: '我有別的想法……', ph: '我覺得……' } });
        g.note(`鵝阿姨問我：「${q}」我說：${a.l}。`);
        await g.say('goose', `「${a.l}」。嗯，我懂了。`);
        if (!g.young && f.old) await g.say('goose', `再多想一步：${f.old}這個不用回答我，放在心裡想就好。`);
        if (f.art === 'island') { g.scene('bench', 2); g.hideCast(false); }
        g.pose('goose', {});
        const fit = a.v === '__other' ? 'open' : ((f.fit || [])[f.ans.indexOf(a.v)] || 'open');
        if (fit === 'keep') {
          // 回答撐住了原本的想法：肯定孩子，不再問要不要改
          await g.say('goose', '你想得很清楚。這樣看來，你原本的想法還站得住。');
          g.note(`被鵝阿姨追問之後，我守住原本的想法「${ch.label}」。`);
          await g.sticker('hold');
        } else {
        if (fit === 'shake') await g.say('goose', '嗯……你剛剛這樣回答，跟你原本選的，好像不太一樣喔。');
        // 把話接回剛剛的選擇，孩子才知道為什麼要問「改不改」
        const because = r.l.startsWith('因為') ? r.l : '因為' + r.l;
        if (g.young) {
          await g.say('goose', '我們回到剛剛的點心。');
          await g.say('goose', `你剛剛選了「${ch.label}」，${because}。`);
          await g.say('goose', '想改，或不改，都可以喔。');
        } else {
          await g.say('goose', `我們回到剛剛的點心。你剛剛選了「${ch.label}」，理由是「${r.l}」。`);
          await g.say('goose', '想了剛剛的問題以後，你還是這樣覺得嗎？守住或改，都可以，只要說得出為什麼。');
        }
        const st = await g.choose({
          key: 'stance', prompt: `你還是覺得「${ch.label}」嗎？`,
          opts: [{ v: 'stay', l: `對，我還是覺得「${ch.label}」`, icon: x.em('👍') }, { v: 'change', l: '我想改一下我的想法', icon: x.em('🔄') }]
        });
        if (st.v === 'stay') {
          const w = await g.choose({ prompt: '你為什麼還是這樣想？', opts: x.stayWhy, other: { l: '我自己說……' } });
          await g.say('goose', '守住了，而且說出了理由。我記下來了。');
          g.note(`被鵝阿姨追問之後，我守住原本的想法：${w.l}。`);
          await g.sticker('hold');
        } else {
          // 先選想法，再選理由；選項不超過三個
          const nc = await g.choose({
            prompt: '你想怎麼改？',
            opts: x.think.choices.map(o => ({ v: o.id, l: o.id === ch.id ? `還是「${o.label}」，換一個理由` : `改成「${o.label}」` }))
          });
          const ch2 = x.think.choices.find(o => o.id === nc.v);
          const nr = await g.choose({
            prompt: `你選了「${ch2.label}」。為什麼？`,
            opts: ch2.reasons.filter(o => o.id !== r.v).map(o => ({ v: o.id, l: o.label, icon: x.em(o.ic) })),
            other: { l: '我有別的理由……', ph: '因為……' }
          });
          g.mem.choice = ch2.id;
          const w = await g.choose({ prompt: '是什麼讓你想改？', opts: x.changeWhy, other: { l: '我自己說……' } });
          await g.say('goose', '改了，也說出為什麼改。這也很不簡單。我記下來了。');
          g.note(`被鵝阿姨追問之後，我改成「${ch2.label}」，${nr.l.startsWith('因為') ? nr.l : '因為' + nr.l}。會改是${w.l}。`);
          await g.sticker('change');
        }
        }
        g.enter('kuai', { x: 360, from: 'right' });
        g.emote('kuai', 'note');
        await g.say('kuai', '那我選了哪一個？嘿嘿，等一下再告訴你！');
      }
    },
    {
      id: 'stamp', main: true, no: 2, name: '好人登記處', mins: 4, pos: [262, 322], needs: ['snack'], stickers: ['stamp'],
      desc: '鵝阿姨的登記表要蓋章：這樣算不算好人？',
      async run(g, x) {
        g.scene('booth', 1);
        g.enter('kid', { x: 120, from: 'left' });
        g.enter('goose', { x: 490, from: 'right' });
        await g.say('goose', '歡迎來到失物招領亭！');
        await g.say('goose', '我在整理一本登記表，叫做「好人登記處」。');
        await g.say('goose', '每一張卡片，你幫我蓋一個章：算不算好人？');
        await g.say('goose', '這沒有標準答案。你怎麼覺得，就怎麼蓋。');
        const marks = await g.game('stamp', { cases: g.young ? x.stamp.cases.slice(0, 5) : x.stamp.cases });
        const maybe = marks.filter(m => m === '看情況').length;
        await g.say('goose', maybe >= 2 ? `你蓋了 ${maybe} 個「看情況」。我們來想一條規則。` : '蓋得真快！我看看……嗯哼。');
        const rule = await g.choose({
          key: 'rule', who: 'goose', prompt: '那你覺得，好人是怎樣的人？',
          opts: x.stamp.rules.map(o => ({ v: o.id, l: o.label, icon: x.em(o.ic) })),
          other: { l: '我自己訂一條規則……', ph: '好人是……' }
        });
        const counter = rule.v === '__other' ? x.stamp.otherCounter : x.stamp.rules.find(o => o.id === rule.v).counter;
        g.emote('goose', '!');
        await g.say('goose', '你選的，就是你的「好人規則」。');
        await g.say('goose', '我來考考它。');
        for (const t of counter) await g.say('goose', t);
        g.emote('kid', '?');
        const rs = await g.choose({
          key: 'ruleStance', prompt: '你的規則，要改嗎？',
          opts: [{ v: 'keep', l: '不用改，我守住我的規則', icon: x.em('👍') }, { v: 'edit', l: '要改，我想改一改', icon: x.em('✏️') }, { v: 'many', l: '好人可能不只看一件事', icon: x.em('🧩') }]
        });
        let ruleText = rule.l;
        if (rs.v === 'edit' && g.young) {
          // 7–9 歲：用點的加一句，不用打字（想自己說也可以）
          const t = await g.choose({ prompt: '你想幫規則，加上哪一句？', opts: x.stamp.edits, other: { l: '我自己說……', ph: '還要……' } });
          ruleText += `，${t.l}`;
        } else if (rs.v === 'edit') {
          const t = await g.write({ prompt: '把規則改一改：好人是……', ph: '好人是……', sayOut: true });
          ruleText += t ? ` → 改成：${t}` : '（我用說的改了規則）';
        }
        if (rs.v === 'many') ruleText += '（好人可能不只看一件事）';
        await g.say('goose', x.stamp.close, { note: '把登記表闔上' });
        g.note(`我覺得好人是：${ruleText}`);
        await g.sticker('stamp');
      }
    },
    {
      id: 'drawers', bonus: true, name: '三個抽屜', mins: 3, pos: [318, 408], needs: ['snack'], stickers: ['sort'],
      desc: '小遊戲：把紙條拖進對的抽屜。',
      async run(g, x) {
        g.scene('booth', 1);
        g.enter('kid', { x: 120, from: 'left' });
        g.enter('goose', { x: 490, from: 'right' });
        await g.say('goose', '糟糕，紙條全混在一起了！');
        const dw = x.drawers;
        await g.say('goose', '我有三個抽屜。我先示範給你看。');
        for (const d of dw.demo) {
          await g.say('goose', `「${d.t}」${d.why[0]}`);
          for (const w of d.why.slice(1)) await g.say('goose', w);
          await g.say('goose', `所以放進「${dw.names[d.to]}」。`);
        }
        await g.say('goose', '換你了！幫我把每張紙條，拖進對的抽屜。');
        await g.game('drawers', dw);
        await g.say('goose', '全部放好了！');
        await g.say('goose', '「撿到東西應該還」和「沒人看到就沒關係」，想法剛好相反。');
        const a = await g.choose({ prompt: '「撿到東西應該還」，為什麼？', opts: dw.reasonsFor.should, other: { l: '我自己說……' } });
        const b = await g.choose({ prompt: '「沒人看到就沒關係」，為什麼？', opts: dw.reasonsFor.ok, other: { l: '我自己說……' } });
        await g.say('goose', '兩張我都收。');
        await g.say('goose', dw.close);
        g.note(`我把六張紙條分進三個抽屜。「撿到東西應該還」：${a.l}；「沒人看到就沒關係」：${b.l}。`);
        await g.sticker('sort');
      }
    },
    {
      id: 'slot', bonus: true, name: '情境拉霸機', mins: 3, pos: [82, 318], needs: ['snack'], stickers: ['spin'],
      desc: '小遊戲：快快做了一台拉霸機。情況一直變，你的答案會變嗎？',
      async run(g, x) {
        g.scene('booth', 1);
        g.enter('kid', { x: 120, from: 'left' });
        g.enter('kuai', { x: 430, from: 'right' });
        g.emote('kuai', '!');
        await g.say('kuai', '鏘鏘！我做了一台「情境拉霸機」！');
        await g.say('kuai', '拉一下，情況就會變。看你會不會換答案！');
        await g.say('kuai', '不要想太久，快快選！');
        const spins = await g.game('slot', { wheels: x.spinner.wheels });
        const first = g.mem.choice;
        const changed = first ? spins.filter(s => s.pick !== first).length : new Set(spins.map(s => s.pick)).size - 1;
        g.emote('kuai', changed ? '!' : '?');
        await g.say('kuai', changed ? '欸！你有換答案耶！' : '你每次都選一樣耶！');
        const w = await g.choose({ multi: true, prompt: '你是看什麼來決定的？可以選很多個。', opts: x.spinner.why.map((l, n) => ({ v: l, l, icon: x.em(x.spinner.ic[n]) })), other: { l: '我自己說……' } });
        await g.say('kuai', '記下來了！原來你在想的時候，會看這些事情。');
        g.note(`拉霸機轉了三次，我${changed ? '有換過答案' : '每次都選一樣'}。我在想的時候會看：${w.l}。`);
        await g.sticker('spin');
      }
    },
    {
      id: 'steel', bonus: true, old: true, name: '快快的歪理', mins: 3, pos: [326, 238], needs: ['stamp'], stickers: ['steel'],
      desc: '快快說了一句歪理。先找出它的道理，再回應。',
      async run(g, x) {
        const s = x.steelman;
        g.scene('land', 1);
        g.enter('kid', { x: 90, from: 'left' });
        g.enter('kuai', { x: 300, from: 'right' });
        g.enter('man', { x: 486, from: 'right', flip: true });
        g.emote('kuai', '!');
        await g.say('kuai', s.claim);
        await g.say('man', '……先別急著說他錯……先找找看……他的話裡的道理……');
        for (;;) {
          const t = await g.choose({ prompt: '快快這句話裡，有沒有一點點道理？', opts: s.truths.map((o, n) => ({ v: String(n), l: o.t })) });
          if (s.truths[Number(t.v)].ok) break;
          g.emote('man', 'dots');
          await g.say('man', s.nudge.replace('慢慢：', ''));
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
      id: 'acorn', main: true, no: 3, name: '快快的松果', mins: 4, pos: [136, 218], needs: ['stamp'], stickers: ['shoes', 'listen'],
      desc: '換個位子想想看。還有，快快終於說出他的秘密。',
      async run(g, x) {
        g.scene('stairs', 2);
        await g.narr('有一個人，慢慢走上燈塔的樓梯。看不清楚是誰。');
        await g.narr('想像一下：你就是這個人。');
        await g.narr('你今天好累。');
        await g.narr('你買了一包點心給自己，還寫了一張小卡片。');
        await g.narr('走到家才發現……點心不見了。');
        const i = await g.choose({ prompt: '你心裡在想什麼？', opts: x.ifyou.opts.map((l, n) => ({ v: l, l, icon: x.em(x.ifyou.ic[n]) })), other: { l: '我自己說……' } });
        g.note(`如果我是掉點心的人，我會想：${i.l}。`);
        await g.sticker('shoes');

        const b = x.fourbeat;
        g.scene('land', 1);
        g.enter('kid', { x: 96, from: 'left' });
        g.enter('kuai', { x: 300, from: 'right' });
        g.emote('kuai', 'sweat');
        await g.say('kuai', b.kuai1[0], { note: '小聲' });
        await g.say('kuai', b.kuai1[1]);
        await g.choose({ prompt: b.guessAsk, opts: b.guesses, other: { l: '我自己猜……' } });
        await g.say('kuai', b.kuai2);
        const k = await g.choose({ prompt: b.kindAsk, opts: b.kinds, other: { l: '我自己說……' } });
        g.hop('kuai'); g.emote('kuai', 'heart');
        await g.say('kuai', b.kuai3, { note: '耳朵紅紅的' });
        g.enter('man', { x: 488, from: 'right', flip: true });
        await g.say('man', g.young ? b.man1Young : b.man1);
        for (const t of b.man2) await g.say('man', t);
        // 7–9 歲聽的是比較簡單的那句，所以不放「真正的你」那一張
        const agrees = g.young ? b.agrees.filter((a, n) => n !== 1) : b.agrees;
        const ag = await g.choose({
          multi: true, prompt: b.agreeAsk,
          opts: agrees.map(a => ({ v: a.who + '：' + a.t, l: `同意${a.who}：「${a.t}」` })).concat([{ v: 'none', l: '我都不同意', only: true }]),
          other: { l: '我同意的是別的……' }
        });
        if (ag.v.includes('none')) { g.emote('kuai', 'note'); await g.say('kuai', b.disagreeNice); }
        else await g.say('man', '……謝謝你……認真聽完。');
        g.note(`快快說了松果的事，我回他：「${k.l}」。我同意：${ag.l}。`);
        await g.sticker('listen');
      }
    },
    {
      id: 'light', main: true, no: 4, name: '點亮燈塔', mins: 5, pos: [212, 112], needs: ['acorn'], stickers: ['question', 'heart-window'], final: true,
      desc: '故事的結局，一張很舊的卡片，還有你自己的問題。',
      async run(g, x) {
        const which = g.mem.choice === 'keep' ? 'keep' : 'return';
        const e = x.endings[which];
        if (which === 'return') {
          g.scene('booth', 2);
          g.enter('kid', { x: 120, from: 'left', pose: { hold: true } });
          g.enter('goose', { x: 490, from: 'right' });
          await g.narr('小問把點心送到失物招領亭，填完 12 頁的表格。');
          await g.say('goose', '第 7 題：撿到它的時候，你的肚子叫了幾聲？');
          g.emote('kid', 'sweat');
          await g.say('kid', '……三聲。');
          g.pose('kid', {});
          await g.narr('鵝阿姨把點心放上架子。');
          g.scene('booth', 3);
          await g.narr('小問餓著肚子走回家。路上，星星一顆一顆亮起來。');
          g.emote('kid', '?');
          await g.say('kid', '做對的事，有時候會讓自己吃一點虧。', { note: '心裡冒出一個問題' });
          if (g.young) await g.narr('就像小問，把點心還回去，自己就餓肚子了。');
          const w = await g.choose({ who: 'kid', prompt: g.young ? '這樣，還值得嗎？' : '那還值得嗎？', opts: [
            { v: 'yes', l: '值得，因為點心回到主人那裡了', icon: x.em('🙆') },
            { v: 'maybe', l: '不一定，因為小問也很餓', icon: x.em('🤔') },
            { v: 'think', l: '我還在想', icon: x.em('💭') }] });
          g.note(`結局：我把點心還回去了。吃一點虧還值得嗎？我覺得：${w.l}。`);
        } else {
          g.scene('night', 3);
          g.enter('kid', { x: 150, from: 'left' });
          await g.narr('點心很好吃。');
          await g.narr('晚上，小問又看了一次卡片：「給今天的我：辛苦了。」');
          await g.narr('隔天，守燈人說，他弄丟了一包點心。');
          await g.narr('那是他要給自己的點心。');
          g.emote('kid', '!');
          await g.narr('沒有人知道，是小問撿到的。');
          const act = await g.choose({ key: 'act', prompt: '現在你知道主人是誰了。你會怎麼做？', opts: e.acts.map((l, n) => ({ v: l, l, icon: x.em(['🗣️', '🤐'][n]) })) });
          await g.say('kid', g.young ? '如果我不說……就好像沒發生過嗎？' : '如果什麼都不做，這件事……就不存在嗎？', { note: '心裡冒出一個問題' });
          g.note(`結局：我把點心留下來了。知道主人是誰之後，我選：${act.l}。`);
        }

        g.scene('booth', 1);
        g.enter('goose', { x: 490, from: 'right' });
        await g.say('goose', '我抽屜裡，有一張很舊很舊的卡片。給你看。');
        await g.game('philo', x.philo);
        const p = await g.choose({ prompt: `${x.philo.claim}你同意嗎？`, opts: x.philo.opts.map((l, n) => ({ v: l, l, icon: x.em(['🙆', '🙅', '🤔'][n]) })) });
        const chg = await g.choose({ prompt: '從撿到點心到現在，你的想法有沒有改變？', opts: ['沒有變', '改了一點點', '改了很多'] });
        await g.say('goose', '守住，或改一下，兩個都算完成。');
        g.note(`哲學家卡片「${x.philo.name}」：我${p.l}。我的想法${chg.l}。`);

        await g.say('goose', '失物招領亭的架子，多了一格：「失物：問題」。');
        await g.say('goose', '留下一個今天還沒想完的問題吧。我幫你登記。');
        const q = await g.game('blocks', x.myq);
        g.question(q);
        await g.say('goose', '登記好了！阿卡會幫你送回信。');
        await g.sticker('question');
        await g.game('lighthouse');
        await g.badge();
      }
    }
  ]
};
