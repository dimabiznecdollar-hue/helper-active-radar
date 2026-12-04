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
    if (msg.action === 'runVip' && !isRunning) runVip(msg.config || {});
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
        'position:fixed', 'right:16px', 'bottom:16px', 'z-index:2147483646',
        'background:#17212b', 'color:#e7eef6', 'border:0',
        'border-radius:999px', 'padding:10px 14px', 'font:650 13px/1.35 Segoe UI,sans-serif',
        'box-shadow:none', 'backdrop-filter:blur(14px)', 'max-width:320px'
      ].join(';');
      document.body.appendChild(el);
    }
    el.textContent = text;
  }

  const POOL_VERSION = 10;

  function firstName(raw) {
    const clean = String(raw || '').replace(/[,|]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const word = clean.split(' ').find((part) => /[A-Za-zА-Яа-я]/.test(part) && !/\d/.test(part));
    return word || clean.split(' ')[0];
  }

  function generatePool() {
    const hooks = [
      '',
      '{name}, ',
      'hey {name}, ',
      'ok {name}, ',
      '{name}, be honest, ',
      "I'm {her}. ",
      "{name}, I'm {her}. ",
      'hey, ',
      'be honest, ',
      "I'm not shy about this. ",
      'I want you. ',
      'my libido is loud today. ',
      "I'm in a mood. ",
      'before I lose the nerve. ',
      "I'm {her}, and I want you. ",
      'no cute hello. ',
      'straight question. ',
      'I like you already. ',
      "don't get shy. ",
      'I say what I want. '
    ];
    const questions = [
      'would you rather spank my butt or kiss me',
      'spank my ass or kiss me, what are you picking',
      'kiss me or smack my butt, which one',
      'my neck or my lips first',
      'pull me on your lap or kiss me slow',
      'gentle tonight or a little rough',
      'lights off, or do you want to look at me',
      'coffee in the morning or straight to bed',
      'are you sleeping alone tonight, yes or no',
      'do you have warm hands, yes or no',
      'could I drive you crazy with just my voice, yes or no',
      'do you like a girl who takes the lead, yes or no',
      'were you nervous your first time, or brave',
      'would you keep me up or let me sleep',
      'if I was there, shirt on or off',
      'sweet talk, or do you just want me',
      'should I behave, or do you like me a little bad',
      'kiss me first or pin me a little',
      'morning sex or night sex, which one are you',
      'do you like being begged a little, yes or no',
      'my waist or my hips, where do your hands go',
      'would you call me good girl or trouble',
      'slow kiss or a bite on my lip',
      'are you the jealous type, yes or no',
      'would you spank me for this text, yes or no',
      'do you want the cute me or the horny me',
      'do you go to church often, yes or no',
      'are you a church person, or only on holidays',
      'do you pray, yes or no',
      'does faith matter to you in a couple, yes or no',
      'does wanting sex make me a bad woman, yes or no',
      'if our faiths were different, could we still be together, yes or no',
      'dark chocolate or me, what do you want more',
      'chocolate in bed or just me',
      'would you kiss chocolate off my lips, yes or no',
      'sweet dessert or a girl on your lap',
      'red wine or me, which one wins',
      'did I catch your attention, yes or no',
      'am I your type, yes or no',
      'do you like me a little already, yes or no',
      'what got you more, a bold girl or a shy one',
      'did my message pull you in, yes or no',
      'too direct for you, yes or no',
      'do you like a woman with a high sex drive, yes or no',
      'should I flirt, or just say I want you',
      'are you single for real, yes or no',
      'are you happy right now, yes or no',
      'do you never message first, yes or no',
      'are you in bed right now, yes or no',
      'do you sleep with the door locked or open',
      'does a woman who wants sex and love scare you, yes or no',
      'if your friends hated me, would you still stay, yes or no',
      'does kid talk scare you, yes or no',
      'is age a big deal for you, yes or no',
      'would you let me pay for a warm trip, yes or no',
      'can I flirt harder, yes or no',
      'do you want a fantasy or should I stop',
      'does a direct girl turn you on, yes or no',
      'yes or no, do you want me closer',
      'are you turned on or just being polite',
      'bed now, or do you need a little chase first',
      'would you let me sit on your lap while we text, yes or no',
      'do you like being wanted out loud, yes or no',
      'am I moving too fast, yes or no',
      'would you keep a dirty little secret, yes or no',
      'fantasy or the real thing tonight',
      'gentleman, or do you get bad when a girl asks',
      'are you loud in bed or quiet',
      'lights on or off',
      'slow kiss or a greedy one',
      'would you spank me if I asked nicely, yes or no',
      'kiss my forehead or my neck',
      'makeup on or off in the morning',
      'should I cook in just your shirt, yes or no',
      'breakfast in bed or me first',
      'is sex in the first week too fast for you, yes or no',
      'do you fall asleep faster alone or with someone breathing next to you',
      'voice or text, which one would mess you up more',
      'are you nervous with a direct woman, yes or no',
      'do you want love, sex, or both',
      'both, or just the naughty part',
      'pool and drinks, or the hotel room',
      'are you allergic to an honest horny girl, yes or no',
      'does a woman with her own plans scare you, yes or no',
      'can you admit when I am right, yes or no',
      'if I said come here, would you, yes or no',
      'are you dangerous with the door closed, yes or no',
      'tease me or give in first',
      'do you want me to beg a little, yes or no',
      'rough kiss or soft kiss',
      'stay the night or leave before morning',
      'would you text me good night, yes or no',
      'is your bed empty tonight, yes or no',
      'underwear or nothing when you sleep',
      'would you let me wear your shirt, yes or no',
      'steal your shirt or get spanked for it',
      'am I trouble, yes or no',
      'do you like trouble, yes or no',
      'curious, or already into me',
      'should I be sweeter, yes or no',
      'my lips or my neck, pick one',
      'spank or cuddle, what do you actually want',
      'cuddle first or skip to the point',
      'does dirty talk work on you, yes or no',
      'want me to say what I want, yes or no',
      'too honest, yes or no',
      'do you smile when a girl is bold, yes or no',
      'would you laugh at me or pull me closer',
      'are you free enough for this, yes or no',
      'do you already have someone, yes or no',
      'if you have a girl, should I stop, yes or no',
      'happy, or just a little horny tonight',
      'a kiss or trouble, what do you want from me',
      'did I make you curious, yes or no',
      'would you open this chat again tomorrow, yes or no',
      'am I your kind of bad idea, yes or no',
      'do you want the next question dirtier, yes or no',
      'do you chase the sweet girl or the bedroom one',
      'I can be both, do you want both, yes or no',
      'do you get jealous easy, yes or no',
      'if another man wrote me, would you care, yes or no',
      'possessive or chill',
      'my hands in your hair or on your chest',
      'eyes open or closed when you kiss',
      'music on or quiet with a woman',
      'shower together, yes or no',
      'do you like a sleepy morning voice, yes or no',
      'would you call me baby or good girl',
      'good girl, yes or no',
      'do you want me louder or sweeter',
      'is my energy too much, yes or no',
      'can you keep up with a girl who wants it often, yes or no',
      'quickie or slow, what are you',
      'noon or midnight',
      'your place or mine, if we stopped pretending',
      'is it too fast if I say I want you, yes or no',
      'do you like being wanted this plain, yes or no',
      'should I chase you, or will you come to me',
      'creepy or cute that I already like this',
      'are you nice, or are you pretending',
      'good man with a bad streak, yes or no',
      'would you misbehave with me, yes or no',
      'do you kiss with tongue right away, yes or no',
      'lip bite, yes or no',
      'a mark on my neck, yes or no',
      'public tease or only in private',
      'hold my hand or my ass first',
      'ass or lips, where does your head go',
      'my mouth or the worse idea, which one do you want',
      'do you want the idea, yes or no',
      'would you pull my hair a little, yes or no',
      'do you like eye contact or do you get shy',
      'boxers or naked when you sleep',
      'would you warm me up, yes or no',
      'am I allowed to be this horny, yes or no',
      'do you want me to behave in public and not in private, yes or no',
      'soft butt smack or a real kiss, be honest',
      'would you pick my kiss over your phone, yes or no',
      'are you the type who answers a bold girl, yes or no',
      'do you want love that still wants sex, yes or no',
      'is my libido a problem or a plus',
      'problem, or exactly what you like',
      'would you still talk to me if I want it often, yes or no',
      'shy in chat or already picturing it',
      'do you like when a woman says come to bed, yes or no',
      'permission to be naughtier, yes or no',
      'should I stop, yes or no',
      'are you smiling, yes or no',
      'yes or no, would you kiss me if I was close',
      'yes or no, do you like a grabby girl',
      'waist grab or neck kiss',
      'on top or under you, what do you like more',
      'do you want me confident or a little nervous',
      'I am both, which one do you want first',
      'would a slow kiss ruin your night in a good way, yes or no',
      'are you a hands-on man, yes or no',
      'talk a good game or actually do it',
      'do you want the dirty version, yes or no',
      'stay polite or say the real thing',
      'is tonight lonely, yes or no',
      'would you make me ask twice, yes or no',
      'do you like lipstick on when you kiss, yes or no',
      'would you rather hear me or feel my hands',
      'first, a compliment or a kiss',
      'what do you want more right now, me or sleep',
      'me or sleep',
      'brave enough to say what you want, yes or no',
      'do you get shy when a girl wants you, yes or no',
      'would you let me lead for a minute, yes or no',
      'bossy in a cute way, yes or no',
      'do you like a woman who writes first, yes or no',
      'if I wished you good night, would you wish it back, yes or no',
      'are you the reply type, yes or no',
      'one word answer is fine, bed or kiss',
      'bed or kiss',
      'spank or kiss',
      'yes or no, are you into this',
      'into me, yes or no',
      'too much woman for you, yes or no',
      'can you handle me, yes or no',
      'do you want to handle me, yes or no',
      'honestly, would you choose me tonight, yes or no',
      'chocolate, church, or my bed, what is winning',
      'be honest, bed or your morals tonight',
      'would you still want me after church, yes or no',
      'sin a little with me, yes or no',
      'is a sweet tooth or a sweet girl more dangerous',
      'feed you or kiss you, what should I do first',
      'do you like being spoiled, yes or no',
      'spoil you or make you work for it',
      'are you easy to spoil, yes or no',
      'do you notice a girl who wants you, yes or no',
      'was it my nerve or my mouth that got you',
      'nerve or mouth',
      'do you like a messy honest girl, yes or no',
      'pretty and direct, too much, yes or no',
      'would you keep this between us, yes or no',
      'are you safe to be filthy-honest with, yes or no',
      'filthy-honest or sweet, what should I be',
      'I can do both, do you want both, yes or no',
      'do you fall for trouble, yes or no',
      'is trouble a yes from you',
      'say yes or no, do you want my next text dirtier',
      'dirtier, yes or no',
      'should I behave now, yes or no',
      'are you hoping I do not behave',
      'hoping, yes or no',
      'do you like a girl with plans and a sex drive, yes or no',
      'plans and sex, too much, yes or no',
      'would your friends like me, or do you not care',
      'do you care what they think, yes or no',
      'stay even if they hate me, yes or no',
      'are you loyal or easily scared',
      'loyal, yes or no',
      'do you want something real, yes or no',
      'real, or just tonight',
      'tonight only, or more',
      'would you ghost a girl like me, yes or no',
      'are you a ghost, yes or no',
      'prove you are not boring, bed or kiss',
      'boring or dangerous',
      'which one are you, boring or fun',
      'fun, yes or no',
      'do you want fun, yes or no',
      'can you be fun and kind, yes or no',
      'kind in the street and bad in bed, is that you, yes or no',
      'is that you, yes or no',
      'do you want me bad in private, yes or no',
      'private only, yes or no',
      'would you hold my face or my hips',
      'face or hips',
      'soft or filthy',
      'I am asking soft or filthy',
      'pick, soft or filthy',
      'do you want my mouth on yours, yes or no',
      'yes or no, mouth',
      'would you taste my lip, yes or no',
      'slow, yes or no',
      'greedy, yes or no',
      'are you greedy, yes or no',
      'do you want me greedy, yes or no',
      'leave a mark, yes or no',
      'hair pull, too far, yes or no',
      'still a yes, or too far',
      'too far, yes or no',
      'stay a little bad with me, yes or no',
      'yes or no, stay',
      'are you still reading, yes or no',
      'still here, yes or no',
      'do you like this, yes or no',
      'want another, yes or no',
      'should I keep going, yes or no',
      'your turn, kiss or spank',
      'kiss or spank, hurry',
      'I am waiting, yes or no',
      'yes or no, I am right here',
      'do you want me right now, yes or no',
      'right now, yes or no',
      'later or now',
      'now, yes or no',
      'are you brave, yes or no',
      'coward or flirt',
      'flirt back, yes or no',
      'will you flirt back, yes or no',
      'do you want the lead, yes or no',
      'or should I take it, yes or no',
      'take it, yes or no',
      'I will if you say yes, yes or no',
      'say yes, do you want that',
      'want that, yes or no',
      'bed, yes or no',
      'kiss, yes or no',
      'spank, yes or no',
      'all three is greedy, but do you want that, yes or no',
      'greedy boy, yes or no',
      'are you a greedy one, yes or no',
      'chocolate on my mouth, yes or no',
      'would you lick it off, yes or no',
      'too cute or too horny',
      'which one am I, cute or horny',
      'both, yes or no',
      'do you like both, yes or no',
      'Sunday dress or nothing under it, what are you hoping',
      'dress or nothing',
      'be honest, dress or skin',
      'skin, yes or no',
      'do you want skin, yes or no',
      'are you blushing, yes or no',
      'blush or grin',
      'grinning, yes or no',
      'did I win, yes or no',
      'am I winning, yes or no',
      'your type or a bad idea',
      'bad idea, yes or no',
      'keep the bad idea, yes or no',
      'would you risk it, yes or no',
      'risk, yes or no',
      'one tap, yes or no you want me',
      'want me, yes or no',
      'say it, yes or no',
      'I am asking nicely, yes or no',
      'nicely, or should I beg',
      'beg, yes or no',
      'do you want me to beg, yes or no',
      'or will you beg first',
      'you first, yes or no',
      'me first, yes or no',
      'who starts, you or me',
      'you, yes or no',
      'come here, yes or no',
      'stay, yes or no',
      'closer, yes or no',
      'too close, yes or no',
      'I like too close, do you',
      'do you, yes or no',
      'warm hands on my waist, yes or no',
      'waist, yes or no',
      'lower, too much, yes or no',
      'too much or perfect',
      'perfect, yes or no',
      'is this perfect or too soon',
      'too soon, yes or no',
      'soon is fine, yes or no',
      'fine, yes or no',
      'are we fine, yes or no',
      'do you want more, yes or no',
      'more, yes or no',
      'stop me, yes or no',
      'do not stop, yes or no',
      'should I not stop',
      'keep going, yes or no',
      'I can keep going, want that, yes or no',
      'want the spicy one, yes or no',
      'spicy or sweet',
      'sweet kiss or spicy kiss',
      'spicy, yes or no',
      'I vote spicy, you',
      'you voting yes or no',
      'yes if you want my kiss, no if you are scared',
      'scared, yes or no',
      'scared of me, yes or no',
      'I am not scary, just horny, still a yes',
      'still a yes or a no',
      'final answer, kiss or spank',
      'final, bed or church',
      'final, chocolate or me',
      'final, yes or no',
      'last one, do you want me, yes or no',
      'do you want me, yes or no'
    ];
    const winter = [
      'are you ready for Christmas, yes or no',
      'is your place already ready for the holiday, yes or no',
      'do you decorate early or last minute',
      'tree up already, yes or no',
      'quiet Christmas or a loud one, which one is you',
      'do you like Christmas more than New Year, yes or no',
      'are you counting the days, yes or no',
      'gifts or just being together, what matters more',
      'do you buy gifts early, yes or no',
      'hot cocoa or wine by the tree',
      'fireplace and a movie, or going out',
      'Christmas morning in pajamas or dressed up',
      'do you actually like the holiday rush, yes or no',
      'spending Christmas alone, yes or no',
      'would you want company for the holiday, yes or no',
      'would you want me there, yes or no',
      'cozy night in or a big party',
      'sweater weather or stay in bed',
      'snow outside, me inside, sound good, yes or no',
      'tree lights or candles',
      'do you still get excited in December, yes or no',
      'would a winter date with me be a yes or a no',
      'would a Christmas kiss count as a gift, yes or no',
      'do you want a girl who cooks a holiday dinner, yes or no',
      'lonely in December or you like it quiet',
      'are you the guy who makes the holiday feel warm, yes or no',
      'cold hands, warm evening, want company, yes or no',
      'is December your favorite, yes or no'
    ];
    const core = questions.slice(0, 150 - winter.length);
    const bank = [];
    let w = 0;
    const gap = Math.max(1, Math.floor(core.length / winter.length));
    for (let k = 0; k < core.length; k++) {
      bank.push(core[k]);
      if ((k + 1) % gap === 0 && w < winter.length) bank.push(winter[w++]);
    }
    while (w < winter.length) bank.push(winter[w++]);
    const emos = ['❤️', '💋', '⁉️', '‼️', '😅', '🍑', '🥰', '😍', '😇', '💖'];
    const seen = new Set();
    const out = [];
    let i = 0;
    while (out.length < 3000 && i < 200000) {
      const turn = Math.floor(i / hooks.length);
      let q = bank[turn % bank.length];
      const faithQ = /church|pray|faith|religion|religious/i.test(q);
      const winterQ = /\bchristmas\b|\bnew year\b|\bwinter\b|\bsnow\b|\bcocoa\b|\bfireplace\b|\bdecember\b|\bsweater\b|\bthe holiday\b/i.test(q);
      const calm = ['', '{name}, ', 'hey {name}, ', "I'm {her}. ", '{name}, I\'m {her}. ', 'hey, ', 'cute question, ', 'honest one, '];
      const cozy = ['', '{name}, ', 'hey {name}, ', "I'm {her}. ", '{name}, I\'m {her}. ', 'hey, ', 'winter thought, ', 'quick one, ', 'honest one, '];
      const hook = faithQ ? calm[i % calm.length] : winterQ ? cozy[i % cozy.length] : hooks[i % hooks.length];
      if ((turn + (i % hooks.length)) % 5 === 0) q = q.toUpperCase();
      const soft = ['❤️', '🥰', '😍', '😇', '💖', '😅'];
      const a = (faithQ || winterQ) ? soft[i % soft.length] : emos[(i + 2) % emos.length];
      const b = (faithQ || winterQ) ? soft[(i + 3) % soft.length] : emos[(i + 9) % emos.length];
      let msg = `${a} ${hook}${q}? ${b}`;
      msg = msg.replace(/\s+/g, ' ').replace(/\s+\?/g, '?').trim();
      const banned = /\b(fuck|cock|pussy|cum|dick|anal|ocean|panda|photo|picture|pic|gaze)\b/i.test(msg)
        || /your girl/i.test(msg)
        || /church on sunday or me|skip church|god first|bedroom girl|bed or church|after church|sin a little|sunday dress/i.test(msg)
        || msg.includes('...')
        || msg.includes('…');
      if (!seen.has(msg) && /\? \S+$/u.test(msg) && !banned && msg.length >= 28 && msg.length <= 220) {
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

  const VIP_SKIP_HARD = ['145689070', 'maxx'];

  function generateVipPool() {
    const leads = [
      'Hey {name}, ',
      '{name}, ',
      'Hi {name}, ',
      '',
      'Hey, ',
      'Hi, ',
      '{name}, honey, ',
      'Honey, ',
      'My dear, ',
      '{name}, my dear, ',
      'Hey you, ',
      'Baby, ',
      'So, {name}, ',
      '{name}, baby, ',
      'Just so you know, ',
      '{name}, just so you know, ',
      'Soft hello, ',
      '{name}, a soft hello. ',
      'I wanted to say this gently. ',
      '{name}, I wanted to say this gently. ',
      'No big speech. ',
      '{name}, no big speech. ',
      'Thinking of you. ',
      '{name}, thinking of you. ',
      'A quiet hello. '
    ];
    const hearts = [
      'I missed you.',
      'I missed you a little more than I expected.',
      'You crossed my mind and I smiled.',
      'I felt a little lonely for you.',
      'I wanted you to feel loved today.',
      'I am still here, warm and patient.',
      'My day is quieter without you.',
      'I kept wishing I could hear from you.',
      'I miss the way we talk.',
      'You matter to me, even when it is quiet.',
      'I am not going anywhere.',
      'I just wanted some sweetness between us.',
      'I miss your attention in a soft way.',
      'I feel close to you even like this.',
      'I saved a little tenderness for you.',
      'I hope you feel wanted.',
      'I was hoping you are alright.',
      'I like knowing you are mine to talk to.',
      'I miss our little conversations.',
      'You make me feel soft.'
    ];
    const tails = [
      'If you feel like talking, I would love that.',
      'I am here whenever you want me.',
      'No rush at all.',
      'Only if you have a free minute for me.',
      'Tell me how you are, only if you want.',
      'A few words from you would make me happy.',
      'I can wait. I just needed you to know.',
      'Want to talk a little?',
      'How are you, really?',
      'I will be glad if you answer, and fine if you are busy.'
    ];
    const banned = /\b(meet|meeting|city|year|ukraine|come|visit|phone|number|email|whatsapp)\b/i;
    const out = [];
    const seen = new Set();
    for (let i = 0; i < leads.length; i++) {
      for (let j = 0; j < hearts.length; j++) {
        const tail = tails[(i * 3 + j) % tails.length];
        let heart = hearts[j];
        if (leads[i] && !/[.!?]\s*$/.test(leads[i]) && heart.startsWith('You')) {
          heart = `y${heart.slice(1)}`;
        }
        const msg = `${leads[i]}${heart} ${tail}`.replace(/\s+/g, ' ').trim();
        if (seen.has(msg) || banned.test(msg) || msg.length > 280 || msg.length < 20) continue;
        seen.add(msg);
        out.push(msg);
      }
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
    const found = [];
    let node = list;
    while (node && node !== document.documentElement) {
      const oy = getComputedStyle(node).overflowY;
      if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 4) {
        found.push(node);
      }
      node = node.parentElement;
    }
    return found[0] || list;
  }

  async function ensureChatActive(config) {
    const want = config && config.mode === 'vip' ? 'VIP' : 'Active';
    const state = document.querySelector('[data-testid="select-dialog-state-trigger"]');
    if (state && !(new RegExp(want, 'i').test(state.innerText || ''))) {
      state.click();
      await sleep(350);
      const opt = Array.from(document.querySelectorAll('[role="option"]')).find((o) => (o.innerText || '').trim() === want);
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

  async function openDialog(id, opts) {
    const el = dialogsList()?.querySelector(`[data-dialoguid="${id}"], [data-item-id="${id}"]`);
    if (!el) return false;
    if (!opts?.allowVip && hasSkipBadge(el)) return false;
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
      const key = `sent_${dialog.id}`;
      const last = (await chrome.storage.local.get(key))[key] || 0;
      if ((Date.now() - last) / 3600000 < intervalHours) {
        seen.add(dialog.id);
        continue;
      }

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
      seen.add(dialog.id);
      templates.splice(idx, 1);
      await chrome.storage.local.set({ [key]: Date.now(), templatePool: templates });
      sent++;
      setStatus(`Отправлено ${dialog.name}. В пуле ${templates.length}`);
      await sleep(600);
    }
    return sent;
  }

  async function nudgeDown(scroller, stepPx) {
    const list = dialogsList();
    const items = list ? [...list.querySelectorAll('[data-testid="conversation-list-item"]')] : [];
    const last = items[items.length - 1];
    if (last && last.scrollIntoView) last.scrollIntoView({ block: 'end', inline: 'nearest' });
    const step = stepPx || Math.max(72, Math.floor((scroller.clientHeight || 360) * 0.42));
    const before = scroller.scrollTop;
    const next = Math.min(scroller.scrollHeight, before + step);
    scroller.scrollTop = next;
    scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
    try {
      scroller.dispatchEvent(new WheelEvent('wheel', { deltaY: step, bubbles: true, cancelable: true }));
    } catch (e) {}
    await sleep(420);
    return scroller.scrollTop > before + 1;
  }

  async function walkList(templates, intervalHours, seen) {
    const scroller = listScroller();
    if (!scroller) {
      setStatus('Список Active не найден. Открой Dialogs.');
      return 0;
    }
    scroller.scrollTop = 0;
    scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
    await sleep(450);
    let total = 0;
    let idle = 0;
    while (isRunning && templates.length && idle < 6) {
      const before = seen.size;
      const batch = await processViewport(templates, intervalHours, seen);
      total += batch;
      const atEnd = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 8;
      const moved = await nudgeDown(scroller);
      if (!moved && atEnd && seen.size === before) idle++;
      else idle = 0;
      setStatus(`Active: видно ${visibleTargets().length}, отмечено ${seen.size}`);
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
      await ensureChatActive(config);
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

  function vipSkipKeys(extra) {
    const more = String(extra || '').split(/[\s,;]+/).map((s) => s.trim().toLowerCase()).filter(Boolean);
    return [...new Set([...VIP_SKIP_HARD.map((s) => s.toLowerCase()), ...more])];
  }

  function rowBlob(el) {
    const attrs = [...el.attributes].map((a) => `${a.name}=${a.value}`).join(' ');
    return `${attrs} ${el.innerText || ''}`.toLowerCase();
  }

  function isSkippedVip(name, el, skips) {
    const blob = rowBlob(el);
    const who = firstName(name).toLowerCase();
    return skips.some((key) => {
      if (!key) return false;
      if (/^\d+$/.test(key)) return blob.includes(key);
      const safe = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return who === key || new RegExp(`\\b${safe}\\b`, 'i').test(blob);
    });
  }

  function activityHours(el) {
    const bits = [];
    el.querySelectorAll('span, time').forEach((n) => {
      if (n.children.length) return;
      const t = (n.textContent || '').trim();
      if (t && t.length <= 20) bits.push(t);
    });
    const leaf = bits.join(' ');
    const rel = (text) => {
      if (!text) return null;
      const mins = text.match(/(?:^|[^\w])(\d{1,3})\s*m(?:in(?:ute)?s?)?(?:$|[^\w])/i);
      if (mins) return Number(mins[1]) / 60;
      const hours = text.match(/(?:^|[^\w])(\d{1,2})\s*h(?:r|rs|our|ours)?(?:$|[^\w])/i);
      if (hours) return Number(hours[1]);
      const days = text.match(/(?:^|[^\w])(\d{1,3})\s*d(?:ay|ays)?(?:$|[^\w])/i);
      if (days) return Number(days[1]) * 24;
      if (/\byesterday\b/i.test(text)) return 30;
      if (/\b(just now|now)\b/i.test(text)) return 0;
      if (/\b\d{1,2}[./]\d{1,2}\b/.test(text)) return 48;
      return null;
    };
    const fromLeaf = rel(leaf);
    if (fromLeaf != null) return fromLeaf;
    const fromAll = rel(el.innerText || '');
    if (fromAll != null) return fromAll;
    const clock = leaf.match(/\b(\d{1,2}):(\d{2})\b/);
    if (!clock) return null;
    const now = new Date();
    const dt = new Date();
    dt.setHours(Number(clock[1]), Number(clock[2]), 0, 0);
    let diff = (now - dt) / 3600000;
    if (diff < 0) diff += 24;
    return diff;
  }

  function rowOnline(el) {
    const nodes = el.querySelectorAll('*');
    for (const n of nodes) {
      const bag = `${n.getAttribute?.('title') || ''} ${n.getAttribute?.('aria-label') || ''} ${n.getAttribute?.('data-testid') || ''} ${n.className || ''}`;
      if (/\bonline\b/i.test(bag) && !/offline/i.test(bag)) return true;
    }
    return false;
  }

  function vipTargets(skips) {
    const list = dialogsList();
    if (!list) return [];
    return Array.from(list.querySelectorAll('[data-testid="conversation-list-item"]'))
      .map((el) => ({
        id: el.getAttribute('data-dialoguid') || el.getAttribute('data-item-id'),
        name: (el.querySelector('[data-testid="conversation-list-item-ru-name"]')?.textContent || '').trim(),
        her: (el.querySelector('[data-testid="conversation-list-item-tu-name"]')?.textContent || '').trim(),
        el,
        skipped: false
      }))
      .filter((d) => d.id && d.name)
      .map((d) => ({ ...d, skipped: isSkippedVip(d.name, d.el, skips) }));
  }

  async function ensureVipList() {
    await ensureChatActive({ mode: 'vip' });
    const sw = document.querySelector('[data-testid="dialogs-switch-online"]');
    if (!sw) return;
    const aria = (sw.getAttribute('aria-checked') || '').toLowerCase();
    const state = (sw.getAttribute('data-state') || '').toLowerCase();
    const input = sw.querySelector('input');
    const on = aria === 'true' || state === 'checked' || state === 'on' || !!(input && input.checked);
    if (on) {
      sw.click();
      await sleep(800);
    }
  }

  async function processVipViewport(templates, skips, seen) {
    let sent = 0;
    const scroller = listScroller();
    const keep = scroller ? scroller.scrollTop : 0;
    for (const dialog of vipTargets(skips)) {
      if (!isRunning || !templates.length) break;
      if (seen.has(dialog.id)) continue;
      if (dialog.skipped || rowOnline(dialog.el)) {
        seen.add(dialog.id);
        continue;
      }
      const hours = activityHours(dialog.el);
      if (hours != null && hours < 1) {
        seen.add(dialog.id);
        continue;
      }
      const key = `vipSent_${dialog.id}`;
      const last = (await chrome.storage.local.get(key))[key] || 0;
      if (Date.now() - last < 24 * 3600000) {
        seen.add(dialog.id);
        continue;
      }
      const opened = await openDialog(dialog.id, { allowVip: true });
      if (!opened) continue;
      await sleep(400);
      const template = templates[Math.floor(Math.random() * templates.length)];
      const message = template
        .replace(/\{name\}/gi, firstName(dialog.name) || dialog.name)
        .replace(/\{her\}/gi, firstName(dialog.her) || '');
      const ok = await typeAndSend(message);
      if (scroller && Math.abs(scroller.scrollTop - keep) > 30) scroller.scrollTop = keep;
      if (!ok) {
        setStatus(`Не вставилось: ${dialog.name}`);
        continue;
      }
      seen.add(dialog.id);
      await chrome.storage.local.set({ [key]: Date.now() });
      sent++;
      setStatus(`VIP: ${dialog.name}. Отправлено ${sent}, просмотрено ${seen.size}`);
      await sleep(500);
    }
    return sent;
  }

  async function walkVip(templates, skips, seen) {
    const scroller = listScroller();
    if (!scroller) {
      setStatus('Список VIP не найден. Открой Dialogs.');
      return 0;
    }
    scroller.scrollTop = 0;
    scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
    await sleep(500);
    let total = 0;
    let idle = 0;
    while (isRunning && idle < 16) {
      const before = seen.size;
      const at = scroller.scrollTop;
      total += await processVipViewport(templates, skips, seen);
      const atEnd = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 8;
      const moved = await nudgeDown(scroller, 68);
      if (!moved && atEnd && seen.size === before && scroller.scrollTop <= at + 1) idle++;
      else idle = 0;
      setStatus(`VIP вниз: видно ${vipTargets(skips).length}, отмечено ${seen.size}, писем ${total}`);
    }
    return total;
  }

  async function runVip(config) {
    isRunning = true;
    setStatus('VIP: открываю Chat VIP, Online выключаю');
    try {
      if (!dialogsList()) {
        setStatus('Нет правой колонки. Открой вкладку Dialogs.');
        isRunning = false;
        return;
      }
      await ensureVipList();
      const templates = generateVipPool();
      if (templates.length < 500) {
        setStatus(`VIP заготовок ${templates.length}, нужно 500. Остановилась.`);
        isRunning = false;
        return;
      }
      const skips = vipSkipKeys(config.vipSkip);
      const seen = new Set();
      const total = await walkVip(templates, skips, seen);
      setStatus(`VIP готово. Отправлено: ${total}. Пропущено свежих, онлайн и исключений: ${seen.size - total}`);
    } catch (err) {
      console.error(err);
      setStatus('Ошибка VIP, смотри консоль');
    }
    isRunning = false;
  }
}
