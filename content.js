// Helper Active Radar — only the right Dialogs column (Chat / Active).
// Never touches the left Tasks panel (reply to mail / reply to message).
console.log('Helper Active Radar loaded');

if (!window.__HELPER_RADAR__) {
  window.__HELPER_RADAR__ = true;

  let isRunning = false;

  const SKIP_BADGES = [
    'conversation-status-bookmarked', // star / Saved
    'conversation-status-vip',        // ruby / VIP
    'conversation-status-premium'     // crown / Premium
  ];

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === 'stop') {
      isRunning = false;
      setStatus('Остановлено');
    }
    if (msg.action === 'runRadar' && !isRunning) runRadar(msg.config || {});
  });

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  function setStatus(text) {
    let el = document.getElementById('helper-radar-status');
    if (!el) {
      el = document.createElement('div');
      el.id = 'helper-radar-status';
      el.style.cssText = [
        'position:fixed', 'right:18px', 'bottom:18px', 'z-index:2147483647',
        'background:rgba(8,9,14,.94)', 'color:#f6f1e7', 'border:1px solid rgba(231,179,90,.5)',
        'border-radius:16px', 'padding:12px 14px', 'font:500 13px/1.4 Segoe UI,sans-serif',
        'box-shadow:0 12px 40px rgba(0,0,0,.45)', 'max-width:300px', 'letter-spacing:.01em'
      ].join(';');
      document.body.appendChild(el);
    }
    el.textContent = text;
  }

  const POOL_VERSION = 6;

  function firstName(raw) {
    const clean = String(raw || '').replace(/[,|]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const word = clean.split(' ').find((part) => /[A-Za-zА-Яа-я]/.test(part) && !/\d/.test(part));
    return word || clean.split(' ')[0];
  }

  function generatePool() {
    const packs = [
      {
        lead: [
          "ok {name}, I'm {her} and I'm skipping the polite hello.",
          "hey {name}, it's {her}. I'm in a mood, just so you know.",
          "I'm {her}. {name}, I almost didn't send this.",
          "{name} it's me, {her}. don't make this boring.",
          "so {name}, I'm {her} and I already decided to be direct.",
          "I'm {her} btw. {name}, I hate small talk when I like someone.",
          "not gonna lie {name}, I'm {her} and I'm a little worked up.",
          "hey, I'm {her}. {name}, read this before you scroll past me.",
          "I'm {her} and I clicked you on purpose, {name}.",
          "{name} I'm {her}. this isn't a hello, it's a question.",
          "real quick {name}. I'm {her} and I want an honest answer.",
          "I'm {her}. {name}, I look sweet and then I don't."
        ],
        q: [
          "coffee in the morning, or do you take me straight to bed?",
          "are you sleeping alone tonight? be honest.",
          "do you fall asleep faster alone, or with someone breathing on your neck?",
          "if I was already in your bed, would you behave?",
          "would you rather kiss me slow or pull me onto your lap?",
          "u have warm hands? I can't get warm today no matter what I do.",
          "what would you do if I said come here, right now?",
          "would you text me good night or keep me up on purpose?",
          "are you the kind who holds my waist and forgets what we were saying?",
          "if I was in your shirt and nothing under it, would you come get it?",
          "do you like a girl who says she wants you, or does that scare you off?",
          "do you want the lights low for this, or do you like to look?"
        ]
      },
      {
        lead: [
          "be honest with me {name}. I'm {her} and I'm done being cute.",
          "I'm {her}, {name}. I get bold and then I get shy, so answer fast.",
          "{name} I'm {her} and I want the version of you that isn't performing.",
          "ok {name} I'll go first. I'm {her}, and I'm not that innocent tonight.",
          "I'm {her}. {name}, I didn't open this chat to talk about the weather.",
          "{name}, my name is {her}. I have a dirty little question.",
          "I'm smiling while I type this, {name}. I'm {her}, and I'm trouble.",
          "don't scroll, {name}. I'm {her} and I already picked you for this.",
          "I'm {her}. {name}, tell me if this is too much or exactly your type.",
          "{name} it's {her}. I want a real answer, not a gentleman script.",
          "I'm {her} and I'm a little bad tonight, {name}.",
          "so {name}. I'm {her}. I can be sweet after you survive the question."
        ],
        q: [
          "would you spank me for texting like this, or would you just get shy?",
          "should I behave, or do you like me a little bad?",
          "do you want the sweet me, or the one who misbehaves?",
          "if I sat on your lap mid-chat, would you freeze?",
          "gentle with me, or a little rough? I can take either.",
          "would you pull me closer by the waist or wait till I ask?",
          "I get bold when I want someone. does that turn you on or scare you?",
          "do you like when a girl takes the lead in bed?",
          "if I whispered what I want, would you actually do it?",
          "are you dangerous when the door is closed?",
          "would a slow kiss on my neck ruin your night in a good way?",
          "should I stay polite, or do you want the less polite version?"
        ]
      },
      {
        lead: [
          "I'm {her}, {name}. no photo talk, I want your words.",
          "{name} my name is {her}. I'll trade you a secret if you don't dodge.",
          "I'm {her}. {name}, I have a weakness and I'm not hiding it.",
          "hey {name}. I'm {her}. this question makes me blush, ask me why later.",
          "I'm {her} and I'm curious in a way that gets me in trouble, {name}.",
          "{name}, it's {her}. I want to know what you're like when you're not polite.",
          "I'm {her}. {name}, I like a man who can say the spicy part out loud.",
          "ok {name}, I'm {her}. don't give me a one-word answer.",
          "I'm {her}, nice to meet you {name}. now the interesting part.",
          "{name} I'm {her} and I already know I talk too much when I want someone.",
          "I'm {her}. {name}, if you're shy, this is your warning.",
          "my name is {her}. {name}, I clicked you because you felt like trouble."
        ],
        q: [
          "when was your first time? I'll tell you mine if you don't chicken out.",
          "think I could drive you crazy with just my voice?",
          "I have a weakness for slow kisses that don't stay innocent. what about you?",
          "where do you like to be kissed first?",
          "are your kisses patient, or do they get greedy?",
          "if I bit my lip, would you pretend not to notice?",
          "what makes you drop the polite version of yourself?",
          "do you get turned on when a girl is direct, or only when she plays shy?",
          "could you handle me saying exactly what I want?",
          "what's the first thing you'd do if I was close enough to touch?",
          "would you rather hear me, or feel my hands?",
          "do you like a girl who gets a little loud when the kiss is right?"
        ]
      },
      {
        lead: [
          "quick dilemma {name}. I'm {her} and I already picked a side.",
          "ok {name} choose. I'm {her} and I don't accept a shrug.",
          "I'm {her}. {name}, this is how I tell who's actually fun.",
          "{name} I'm {her}. one choice, and I'll know if we match.",
          "hey {name}, I'm {her}. I like a man who can pick out loud.",
          "I'm {her} and I'm an ocean girl on honest days, {name}.",
          "{name}, my name is {her}. friends have opinions, I want yours.",
          "I'm {her}. {name}, don't give me the safe answer.",
          "real talk {name}. I'm {her} and I remember the interesting replies.",
          "{name} it's {her}. two options, I already hate boring men.",
          "I'm {her}, {name}. humor me, then I'll flirt harder.",
          "so {name}. I'm {her}. pick like you mean it."
        ],
        q: [
          "ocean at night or a loud city with music?",
          "if your friends didn't like me, would you still talk to me?",
          "do you trust your gut, or only logic?",
          "think you can keep up with my energy?",
          "calm home or a little trouble, what do you actually need?",
          "would you rather be surprised, or stay in control?",
          "do you notice little things, or do you need something huge?",
          "are you harder to impress than you look?",
          "if this felt easy, would you trust it or get suspicious?",
          "do you get bored fast, or do you stay when it's good?",
          "quiet night with me, or do you need a crowd?",
          "would you rather know what I want, or guess and mess it up?"
        ]
      },
      {
        lead: [
          "people love to say it's too late for love. I'm {her} and I don't buy it, {name}.",
          "I'm not telling you my age yet {name}. I'm {her}, you go first.",
          "{name} I'm {her}. I still want the real thing, not a polite chat.",
          "hey {name}. I'm {her}. I get weird messages from men who are scared of feelings.",
          "I'm {her}, {name}. I want love that still feels alive.",
          "{name}, my name is {her}. don't hide behind a number.",
          "I'm {her}. {name}, chemistry is ruder than age and I like that.",
          "so {name}, I'm {her} and I'm asking before I get attached.",
          "I'm {her}. {name}, I didn't come here for a tiny boring talk.",
          "{name} it's {her}. I dream of love, yeah, I'm not ashamed.",
          "I'm {her} and I'm curious about the man, not the birthday, {name}.",
          "ok {name}. I'm {her}. tell me if you're actually looking or just killing time."
        ],
        q: [
          "how old are you, if you're brave enough to say it?",
          "does age actually matter to you, or is that just an excuse?",
          "what kind of woman are you really looking for here?",
          "are you here for love, a friend, or something more carnal?",
          "would you still talk to me if the feeling showed up fast?",
          "are you looking for something serious, or just a little company?",
          "what kind of woman makes you stay?",
          "do you want to be understood, or wanted?",
          "is there still room in your life for someone new?",
          "would you choose chemistry over a perfect timeline?",
          "are you single for real, or just restless tonight?",
          "if I got attached, would you be careful with that?"
        ]
      },
      {
        lead: [
          "listen {name}. I'm {her}. my gut made me click you, I don't do that for nothing.",
          "oops {name}. I'm {her} and I think I just found the interesting one.",
          "I'm {her}. {name}, chance is a cute story, I still chose your name.",
          "{name} my name is {her}. I don't believe empty accidents.",
          "I'm {her}, {name}. prove I wasn't stupid for writing first.",
          "hey {name}. I'm {her}. I want one true thing, not a poster version of you.",
          "I'm {her}. {name}, the interesting men answer this.",
          "{name} it's {her}. I'll go second if you give me something real.",
          "I'm {her} and I'm collecting real answers, not trophies, {name}.",
          "ok {name}, I'm {her}. make me grin.",
          "I'm {her}. {name}, your door is open. to your heart, I mean.",
          "{name} I'm {her}. I have a feeling you're more fun than this site."
        ],
        q: [
          "do you trust your intuition, or only logic?",
          "prove me right. 3 facts about you that would surprise me.",
          "where are you from, and what should I know first?",
          "what are you actually passionate about when nobody is grading you?",
          "if I said I already like how this feels, would that scare you?",
          "what's one thing you don't tell new people?",
          "are you glad a woman trusted her gut today?",
          "what would you do if I told you I already picked you?",
          "who are you when the day is over?",
          "what's a small joy you never get tired of?",
          "do you believe some clicks aren't accidents?",
          "if we felt close in a couple of days, would that seem possible?"
        ]
      },
      {
        lead: [
          "I'm {her}. I drink my morning coffee alone and it's so boring, {name}.",
          "I'm in a good mood {name}. I'm {her}, but it'd be better if you reply.",
          "{name} I'm {her}. a good morning from someone would fix my whole day.",
          "hey {name}. I'm {her}. I made dinner and I hate cooking, so you owe me honesty.",
          "I'm {her}, {name}. fresh coffee and something warm, I have opinions.",
          "{name}, my name is {her}. it always cheers me up when someone says good night. nobody does.",
          "I'm {her}. {name}, I like being cared for and I like caring back.",
          "so {name}. I'm {her}. don't underestimate a woman who asks about breakfast.",
          "I'm {her} and I'm easy to please tonight, {name}. just be real.",
          "{name} I'm {her}. I put a little effort in and almost talked myself out of this.",
          "I'm {her}. {name}, one reply from you and my mood stays.",
          "hey {name}, I'm {her}. I smile at my phone like an idiot when a man is actually nice."
        ],
        q: [
          "are you completely single too?",
          "what instantly puts you in a good mood?",
          "should a woman spoil you with breakfast, or will you spoil her sometimes too?",
          "what cheers you up when nobody says good morning?",
          "have you ever cooked for a girl, or is that not a man's job?",
          "if I wished you good night, would anyone else be doing that?",
          "what's the shortest way to make you smile?",
          "what does a perfect slow morning look like for you?",
          "would a simple good morning from me matter?",
          "how do you shake a heavy day off?",
          "are you better at big plans or small care?",
          "what do you do when you can't sleep?"
        ]
      },
      {
        lead: [
          "hey {name}, I'm {her}. I have one annoying question and I actually want the answer.",
          "I'm {her}. {name}, men write me strange stuff and I can't tell what's real.",
          "{name} I'm {her}. I write first because most of you never do.",
          "ok {name}. I'm {her}. don't be another man who vanishes after one cute line.",
          "I'm {her}, {name}. I want to know if you're different or the same as the rest.",
          "{name}, my name is {her}. this site is weird and I'm still here anyway.",
          "I'm {her}. {name}, I have my own plans and I don't want to compete with a man.",
          "so {name}. I'm {her}. I'm asking the thing that makes men panic.",
          "I'm {her} and I'm tired of empty chats, {name}.",
          "{name} it's {her}. be the man who answers.",
          "I'm {her}. {name}, I can argue all day and be soft at home. different skill.",
          "hey {name}. I'm {her}. I look like I want too much. maybe I do."
        ],
        q: [
          "why do so many men panic about a woman who already has a kid? do you?",
          "do you never message first?",
          "are you happy right now?",
          "are you afraid of a woman who has her own plans?",
          "isn't it weird to look for someone on a site like this? how long have you been here?",
          "if your friends didn't like your girl, would you break up with her?",
          "could you be with a woman who doesn't want to compete, just to be on the same side?",
          "are you able to admit when a woman is right, or do I have to drag it out of you?",
          "are men here allergic to a simple reply?",
          "do you actually answer the girl who risks the first message?",
          "what are you hoping happens if you answer me?",
          "are you lonely, curious, or both?"
        ]
      },
      {
        lead: [
          "URGENT {name}. I'm {her} and I need a yes before I get sensible again.",
          "I'm {her}. {name}, I need your permission and I'm only a little joking.",
          "{name} it's {her}. I have a fantasy and terrible taste in who I tell.",
          "don't panic {name}. I'm {her}. I'm not in trouble, I'm tempted.",
          "I'm {her}, {name}. say yes before I delete this.",
          "hey {name}. I'm {her}. between us, I won't tell a soul.",
          "{name} my name is {her}. I need a partner in something harmless and bold.",
          "I'm {her}. {name}, this is the message I wasn't going to send.",
          "ok {name}, I'm {her}. I trust you with a ridiculous question.",
          "I'm {her} and I'm about to be braver than my plan, {name}.",
          "{name} I'm {her}. lean in, this is the version I hide.",
          "so {name}. I'm {her}. I want a yes, not a speech."
        ],
        q: [
          "will you help me get away with being this bold?",
          "do I have your permission to flirt harder?",
          "would you fly somewhere warm with me if I paid for everything? even the drinks. my fantasy.",
          "if I told you a little fantasy, would you keep it?",
          "are you gonna help me, or leave me on read?",
          "can I be a little reckless with you?",
          "would you keep a secret that makes you smile?",
          "are you safe to be honest with?",
          "if I got cheeky, would you laugh or make me pay for it?",
          "do you want the daydream, or should I behave?",
          "will you stay while I ask the naughtier version?",
          "can I sit this close in words if you promise to answer?"
        ]
      },
      {
        lead: [
          "I look sweet, I know. I'm {her}. curiosity makes me bold, {name}.",
          "I tell myself I'm fine alone, {name}. I'm {her}. chemistry disagrees.",
          "I'm {her}. {name}, sweet face, direct mouth. that's me tonight.",
          "{name} I'm {her}. people underestimate me right before I get interesting.",
          "I'm {her}, {name}. don't let the gentle tone fool you.",
          "hey {name}. I'm {her}. I look like a good girl until the question lands.",
          "I'm {her}. {name}, I get in trouble because I ask.",
          "{name}, my name is {her}. I'm soft and I'm still not shy.",
          "I'm {her} and I'm dangerous in a pretty way, {name}.",
          "so {name}. I'm {her}. I'll be sweet after you answer.",
          "I'm {her}. {name}, I read that bright colors mean you feel more. maybe that's me.",
          "{name} I'm {her}. cute? we'll see if you earn that word."
        ],
        q: [
          "is that dangerous?",
          "right? or am I imagining it.",
          "do you enjoy a woman who takes the lead sometimes? I feel like I could surprise you.",
          "what's your boldest dream, the one you don't tell your friends?",
          "do you think we'll get to the point where I call you cute, or would you refuse?",
          "will there actually be a man who notices, or are you just scrolling?",
          "do you like a good girl with a bold question?",
          "would you trust a woman who smiles while she flirts?",
          "are you easy to shock, or do you like it?",
          "should I keep the sweet face on while I ask?",
          "do you fall for the gentle ones who aren't that gentle?",
          "is sweet more fun when it has a little bite?"
        ]
      },
      {
        lead: [
          "I'm {her}. {name}, I'm sitting here thinking about your hands. too much?",
          "{name} my name is {her}. night mood. I'm warm and a little unwise.",
          "I'm {her}, {name}. I want a kind man and a little heat. both.",
          "hey {name}. I'm {her}. the room is quiet and I'm not.",
          "I'm {her}. {name}, I left the serious day outside.",
          "{name} it's {her}. I'm writing before I lose the nerve.",
          "I'm {her} and I miss being wanted in a simple way, {name}.",
          "so {name}. I'm {her}. your move, I already spent my courage.",
          "I'm {her}. {name}, I can be the question or the trouble.",
          "{name} I'm {her}. last honest thing, then I wait.",
          "I'm {her}. {name}, I want a reply I can feel.",
          "hey {name}. I'm {her}. don't give me the pretty answer."
        ],
        q: [
          "do you want me closer, or should I pretend I don't?",
          "would you hold me like you mean it, or keep it safe?",
          "are you thinking about me a little now?",
          "can you be kind and a little rough on the same night?",
          "do you like a woman who admits she wants you?",
          "would you rather tease me slowly or pull me in?",
          "if I leaned in, would you meet me halfway?",
          "will you let me be a little yours for this chat?",
          "could you make me forget I was nervous?",
          "if I said I miss being kissed, would you know what to do with that?",
          "do you want the truth and a little heat?",
          "are you the man who stays gentle when a woman wants more?"
        ]
      },
      {
        lead: [
          "I'm {her}!! hi {name}. I'm new to wanting a reply this fast.",
          "{name} my name is {her}. weird place to look for a spark, I'm here anyway.",
          "I'm {her}. {name}, I still haven't found a man who feels real.",
          "hey {name}. I'm {her}. first messages matter and I tried.",
          "I'm {her}, {name}. I don't want another chat that dies in two lines.",
          "{name} it's {her}. if you're still reading, I already like your odds.",
          "I'm {her}. {name}, don't be another almost. I have a collection.",
          "so {name}. I'm {her}. I'm trying one more time to find a real one.",
          "I'm {her} and I'm done waiting to be chosen by accident, {name}.",
          "{name} I'm {her}. a site like this is strange until the right person answers.",
          "hey {name}, I'm {her}. I figured it's better to write first than wait.",
          "I'm {her}. {name}, tell me you're not just passing time."
        ],
        q: [
          "how long have you been here without finding someone real?",
          "would you give a new chat a real chance?",
          "what makes you open a message instead of skipping it?",
          "are you still looking, or just bored?",
          "if I keep writing, will you keep reading?",
          "what would a good conversation look like for you tonight?",
          "can two strangers get honest faster than people who already know each other?",
          "will you be a reply worth remembering?",
          "do you believe a good man is still on here?",
          "have you felt close to someone here, or not yet?",
          "what do you want more this year, quiet or a spark?",
          "where are you from? I want the real answer."
        ]
      }
    ];

    const closers = ['', ' I\'m waiting.', ' your turn, and don\'t vanish.', ' I\'ll say more if you answer.'];
    const seen = new Set();
    const out = [];
    let i = 0;
    while (out.length < 4000 && i < 250000) {
      const pack = packs[i % packs.length];
      const turn = Math.floor(i / packs.length);
      const lead = pack.lead[turn % pack.lead.length];
      const q = pack.q[Math.floor(turn / pack.lead.length) % pack.q.length];
      const flip = Math.floor(turn / (pack.lead.length * pack.q.length)) % 2;
      const closer = closers[Math.floor(turn / (pack.lead.length * pack.q.length * 2)) % closers.length];
      let msg = flip ? `${q} ${lead}` : `${lead} ${q}`;
      msg += closer;
      const deco = (i + turn) % 6;
      if (deco === 0) msg = '💋 ' + msg;
      else if (deco === 1) msg = '😏 ' + msg;
      else if (deco === 2) msg += '))';
      else if (deco === 3) msg = '😳 ' + msg;
      else if (deco === 4) msg += ' 🔥';
      msg = msg.replace(/\s+/g, ' ').replace(/\s+([?.!])/g, '$1').trim();
      const voice = msg.replace(/\{name\}/g, 'Derek').replace(/\{her\}/g, 'Irina');
      const third = /your girl|\{her\} (is|was|has|wants|misses|thinks|likes)\b/i.test(msg);
      const first = /\b(I|I'm|me|my|I'll|I'd|I've)\b/.test(voice);
      const photo = /\b(photo|picture|pic|gaze)\b/i.test(msg);
      const dirty = /\b(fuck|cock|pussy|cum|dick|anal)\b/i.test(msg);
      if (
        !seen.has(msg) &&
        !third &&
        first &&
        !photo &&
        !dirty &&
        msg.includes('{name}') &&
        msg.includes('{her}') &&
        msg.length >= 80 &&
        msg.length <= 250 &&
        !msg.includes('...') &&
        !msg.includes('…')
      ) {
        seen.add(msg);
        out.push(msg);
      }
      i++;
    }
    for (let n = out.length - 1; n > 0; n--) {
      const j = (n * 1103515245 + 12345) % (n + 1);
      const tmp = out[n];
      out[n] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  async function getTemplates() {
    const data = await chrome.storage.local.get(['templatePool', 'poolVersion', 'templates', 'extraStamp']);
    let pool;
    let fresh = false;
    if (data.poolVersion === POOL_VERSION && data.templatePool && data.templatePool.length) {
      pool = data.templatePool.slice();
    } else {
      pool = generatePool();
      fresh = true;
    }
    const extra = String(data.templates || '').split('\n').map((t) => t.trim()).filter((t) => t && t.length <= 300);
    const stamp = extra.join('\n');
    if (extra.length && (fresh || data.extraStamp !== stamp)) {
      const have = new Set(pool);
      pool = extra.filter((t) => !have.has(t)).concat(pool);
      await chrome.storage.local.set({ templatePool: pool, poolVersion: POOL_VERSION, extraStamp: stamp });
      return pool;
    }
    if (fresh) await chrome.storage.local.set({ templatePool: pool, poolVersion: POOL_VERSION });
    return pool;
  }

  function dialogsList() {
    return document.querySelector('[data-testid="dialogs-list"]');
  }

  function listScroller() {
    const list = dialogsList();
    if (!list) return null;
    let node = list.parentElement;
    while (node && node !== document.body) {
      if (node.scrollHeight > node.clientHeight + 30) return node;
      node = node.parentElement;
    }
    return list;
  }

  async function ensureChatActive() {
    const state = document.querySelector('[data-testid="select-dialog-state-trigger"]');
    if (state && !/Active/i.test(state.innerText || '')) {
      state.click();
      await sleep(350);
      const opt = Array.from(document.querySelectorAll('[role="option"]')).find((o) => (o.innerText || '').trim() === 'Active');
      if (opt) opt.click();
      await sleep(700);
    }
    const type = document.querySelector('[data-testid="select-dialog-type-trigger"]');
    if (type && !/^Chat\b/i.test((type.innerText || '').trim())) {
      type.click();
      await sleep(350);
      const opt = Array.from(document.querySelectorAll('[role="option"]')).find((o) => (o.innerText || '').trim() === 'Chat');
      if (opt) opt.click();
      await sleep(700);
    }
  }

  function hasSkipBadge(el) {
    return SKIP_BADGES.some((id) => el.querySelector(`[data-testid="${id}"]`));
  }

  function visibleTargets() {
    const list = dialogsList();
    if (!list) return [];
    return Array.from(list.querySelectorAll('[data-testid="conversation-list-item"]'))
      .map((el) => ({
        id: el.getAttribute('data-dialoguid') || el.getAttribute('data-item-id'),
        name: (el.querySelector('[data-testid="conversation-list-item-ru-name"]')?.textContent || '').trim(),
        her: (el.querySelector('[data-testid="conversation-list-item-tu-name"]')?.textContent || '').trim(),
        skip: hasSkipBadge(el)
      }))
      .filter((d) => d.id && d.name && !d.skip);
  }

  async function openDialog(id) {
    const el = dialogsList()?.querySelector(`[data-dialoguid="${id}"], [data-item-id="${id}"]`);
    if (!el || hasSkipBadge(el)) return false;
    el.click();
    for (let i = 0; i < 12; i++) {
      if (location.href.includes(id.replace('dialog_', '')) || document.querySelector('.cm-content')) {
        if (document.querySelector('.cm-content') && document.querySelector('[data-testid="dialog-footer-form-send-btn"]')) return true;
      }
      await sleep(200);
    }
    return !!document.querySelector('[data-testid="dialog-footer-form-send-btn"]');
  }

  async function typeAndSend(text) {
    const cm = document.querySelector('.cm-content');
    const btn = document.querySelector('[data-testid="dialog-footer-form-send-btn"]');
    if (!cm || !btn) return false;
    cm.focus();
    const data = new DataTransfer();
    data.setData('text/plain', text);
    cm.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: data }));
    for (let i = 0; i < 12; i++) {
      if (!btn.disabled) {
        btn.click();
        return true;
      }
      await sleep(120);
    }
    return false;
  }

  async function refreshOnline() {
    const sw = document.querySelector('[data-testid="dialogs-switch-online"]');
    if (!sw) return;
    sw.click();
    await sleep(700);
    sw.click();
    await sleep(1000);
  }

  async function processViewport(templates, intervalHours, seen) {
    let sent = 0;
    const targets = visibleTargets();
    for (const dialog of targets) {
      if (!isRunning || !templates.length) break;
      if (seen.has(dialog.id)) continue;
      seen.add(dialog.id);
      const key = `sent_${dialog.id}`;
      const last = (await chrome.storage.local.get(key))[key] || 0;
      if ((Date.now() - last) / 3600000 < intervalHours) continue;

      const opened = await openDialog(dialog.id);
      if (!opened) continue;
      await sleep(400);

      const idx = Math.floor(Math.random() * templates.length);
      const template = templates[idx];
      const message = template
        .replace(/\{name\}/gi, firstName(dialog.name) || dialog.name)
        .replace(/\{her\}/gi, firstName(dialog.her) || 'your girl');
      const ok = await typeAndSend(message);
      if (!ok) {
        setStatus(`Не вставилось: ${dialog.name}`);
        continue;
      }
      templates.splice(idx, 1);
      await chrome.storage.local.set({ [key]: Date.now(), templatePool: templates });
      sent++;
      setStatus(`Отправлено ${dialog.name}. В пуле ${templates.length}`);
      await sleep(600);
    }
    return sent;
  }

  async function walkList(templates, intervalHours, seen) {
    const scroller = listScroller();
    if (!scroller) {
      setStatus('Список Active не найден. Открой Dialogs.');
      return 0;
    }
    scroller.scrollTop = 0;
    await sleep(400);
    let total = 0;
    let idle = 0;
    let last = -1;
    while (isRunning && templates.length && idle < 3) {
      total += await processViewport(templates, intervalHours, seen);
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 24) break;
      scroller.scrollTop += Math.max(240, Math.floor(scroller.clientHeight * 0.65));
      await sleep(550);
      if (scroller.scrollTop === last) idle++;
      else {
        idle = 0;
        last = scroller.scrollTop;
      }
    }
    return total;
  }

  async function runRadar(config) {
    isRunning = true;
    setStatus('Радар: открываю Chat Active');
    try {
      if (!dialogsList()) {
        setStatus('Нет правой колонки. Открой вкладку Dialogs.');
        isRunning = false;
        return;
      }
      await ensureChatActive();
      let templates = await getTemplates();
      const intervalHours = Number(config.interval) || 3;
      const seen = new Set();
      let total = 0;

      for (let pass = 1; pass <= 3 && isRunning && templates.length; pass++) {
        setStatus(`Проход ${pass} по Active`);
        total += await walkList(templates, intervalHours, seen);
        if (config.autoRefresh !== false && pass < 3 && isRunning) {
          setStatus('Обновляю список, Online два раза');
          await refreshOnline();
          await sleep(600);
        }
      }
      setStatus(`Готово. Отправлено за заход: ${total}. В пуле ${templates.length}`);
    } catch (err) {
      console.error(err);
      setStatus('Ошибка радара, смотри консоль');
    }
    isRunning = false;
  }
}
