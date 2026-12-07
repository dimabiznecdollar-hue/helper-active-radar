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
        'position:fixed', 'right:16px', 'bottom:16px', 'z-index:2147483646',
        'background:rgba(23,33,43,.94)', 'color:#fff', 'border:0',
        'border-radius:999px', 'padding:10px 14px', 'font:650 13px/1.35 Segoe UI,sans-serif',
        'box-shadow:none', 'backdrop-filter:blur(14px)', 'max-width:320px'
      ].join(';');
      document.body.appendChild(el);
    }
    el.textContent = text;
  }

  const POOL_VERSION = 18;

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

  async function loadBank(file) {
    const response = await fetch(chrome.runtime.getURL(file));
    if (!response.ok) throw new Error('нет файла ' + file);
    const text = await response.text();
    return text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && line.length <= 300);
  }

  async function getTemplates(mode) {
    const vip = mode === 'vip';
    const key = vip ? 'vipPool' : 'activePool';
    const file = vip ? 'vip.txt' : 'active.txt';
    const data = await chrome.storage.local.get([key, 'poolVersion', 'templates', 'extraStamp']);
    let pool;
    let fresh = false;
    if (data.poolVersion === POOL_VERSION && Array.isArray(data[key]) && data[key].length) {
      pool = data[key].slice();
    } else {
      pool = await loadBank(file);
      fresh = true;
    }
    const extra = String(data.templates || '').split('\n').map((t) => t.trim()).filter((t) => t && t.length <= 300);
    const stamp = mode + '\n' + extra.join('\n');
    if (extra.length && (fresh || data.extraStamp !== stamp)) {
      const have = new Set(pool);
      pool = extra.filter((t) => !have.has(t)).concat(pool);
      await chrome.storage.local.set({ [key]: pool, poolVersion: POOL_VERSION, extraStamp: stamp });
      return pool;
    }
    if (fresh) await chrome.storage.local.set({ [key]: pool, poolVersion: POOL_VERSION });
    return pool;
  }

  async function savePool(mode, templates) {
    const key = mode === 'vip' ? 'vipPool' : 'activePool';
    await chrome.storage.local.set({ [key]: templates, poolVersion: POOL_VERSION });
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

  function switchOn(el) {
    if (!el) return false;
    const state = el.getAttribute('data-state') || el.getAttribute('aria-checked') || '';
    return state === 'checked' || state === 'true';
  }

  async function setOnline(on) {
    const sw = document.querySelector('[data-testid="dialogs-switch-online"]');
    if (!sw) return;
    if (switchOn(sw) !== on) {
      sw.click();
      await sleep(800);
    }
  }

  async function ensureColumn(mode) {
    const type = document.querySelector('[data-testid="select-dialog-type-trigger"]');
    if (type && !/^Chat\b/i.test((type.innerText || '').trim())) {
      type.click();
      await sleep(350);
      const opt = document.querySelector('[data-testid="select-dialog-type-content-chat"]')
        || Array.from(document.querySelectorAll('[role="option"]')).find((o) => (o.innerText || '').trim() === 'Chat');
      if (opt) opt.click();
      await sleep(700);
    }
    const want = mode === 'vip' ? 'VIP' : 'Active';
    const testId = mode === 'vip' ? 'select-dialog-state-content-VIP' : 'select-dialog-state-content-active';
    const state = document.querySelector('[data-testid="select-dialog-state-trigger"]');
    if (state && (state.innerText || '').trim() !== want) {
      state.click();
      await sleep(350);
      const opt = document.querySelector(`[data-testid="${testId}"]`)
        || Array.from(document.querySelectorAll('[role="option"]')).find((o) => (o.innerText || '').trim() === want);
      if (opt) opt.click();
      await sleep(900);
    }
    await setOnline(mode !== 'vip');
  }

  function hasSkipBadge(el, mode) {
    if (mode === 'vip') return false;
    return SKIP_BADGES.some((id) => el.querySelector(`[data-testid="${id}"]`));
  }

  function isRuOnline(el) {
    const ru = el.querySelector('[data-testid="conversation-avatar-ru"]');
    return !!ru && !!ru.querySelector('.bg-green-500');
  }

  function visibleTargets(mode) {
    const list = dialogsList();
    if (!list) return [];
    return Array.from(list.querySelectorAll('[data-testid="conversation-list-item"]'))
      .map((el) => ({
        id: el.getAttribute('data-dialoguid') || el.getAttribute('data-item-id'),
        name: (el.querySelector('[data-testid="conversation-list-item-ru-name"]')?.textContent || '').trim(),
        her: (el.querySelector('[data-testid="conversation-list-item-tu-name"]')?.textContent || '').trim(),
        skip: hasSkipBadge(el, mode),
        online: isRuOnline(el)
      }))
      .filter((d) => d.id && d.name && !d.skip && !(mode === 'vip' && d.online));
  }

  async function openDialog(id, mode) {
    const el = dialogsList()?.querySelector(`[data-dialoguid="${id}"], [data-item-id="${id}"]`);
    if (!el || hasSkipBadge(el, mode)) return false;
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
      if (!btn.disabled && (cm.textContent || '').trim()) {
        const before = (cm.textContent || '').trim();
        btn.click();
        for (let k = 0; k < 8; k++) {
          await sleep(200);
          const now = (cm.textContent || '').trim();
          if (!now || now !== before) return true;
        }
        return false;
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

  function personKey(dialog) {
    return `${dialog.name}|${dialog.her}`.replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function latestOurMessageAt() {
    let latest = 0;
    document.querySelectorAll('[data-testid="dialog-message"]').forEach((el) => {
      if (!el.querySelector('[data-testid="sent-icon"], [data-testid="read-icon"]')) return;
      const ts = Date.parse(el.getAttribute('data-message-date') || '');
      if (ts > latest) latest = ts;
    });
    return latest;
  }

  async function processViewport(templates, intervalHours, seen, mode) {
    let sent = 0;
    const targets = visibleTargets(mode);
    for (const dialog of targets) {
      if (!isRunning || !templates.length) break;
      const person = personKey(dialog);
      if (seen.has(dialog.id) || seen.has(person)) continue;
      seen.add(dialog.id);
      seen.add(person);
      const keys = [`sentp_${mode}_${person}`, `sent_${mode}_${dialog.id}`];
      const data = await chrome.storage.local.get(keys);
      const stored = Math.max(data[keys[0]] || 0, data[keys[1]] || 0);
      if (stored && (Date.now() - stored) / 3600000 < intervalHours) continue;

      const opened = await openDialog(dialog.id, mode);
      if (!opened) continue;
      await sleep(500);
      const onScreen = latestOurMessageAt();
      const last = Math.max(stored, onScreen);
      if (last && (Date.now() - last) / 3600000 < intervalHours) {
        await chrome.storage.local.set({ [keys[0]]: last, [keys[1]]: last });
        setStatus(`Пропуск ${dialog.name}: наше смс было меньше ${intervalHours} ч назад`);
        continue;
      }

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
      const now = Date.now();
      await chrome.storage.local.set({ [keys[0]]: now, [keys[1]]: now });
      await savePool(mode, templates);
      sent++;
      setStatus(`Отправлено ${dialog.name}. В пуле ${templates.length}`);
      await sleep(600);
    }
    return sent;
  }

  async function walkList(templates, intervalHours, seen, mode) {
    const scroller = listScroller();
    if (!scroller) {
      setStatus('Список не найден. Открой Dialogs.');
      return 0;
    }
    scroller.scrollTop = 0;
    await sleep(400);
    let total = 0;
    let idle = 0;
    let last = -1;
    while (isRunning && templates.length && idle < 3) {
      total += await processViewport(templates, intervalHours, seen, mode);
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
    const mode = config.mode === 'vip' ? 'vip' : 'active';
    const title = mode === 'vip' ? 'VIP оффлайн' : 'Chat Active';
    setStatus('Радар: открываю ' + title);
    try {
      if (!dialogsList()) {
        setStatus('Нет правой колонки. Открой вкладку Dialogs.');
        isRunning = false;
        return;
      }
      await ensureColumn(mode);
      let templates = await getTemplates(mode);
      const intervalHours = Number(config.interval) || (mode === 'vip' ? 1 : 3);
      const seen = new Set();
      let total = 0;

      for (let pass = 1; pass <= 3 && isRunning && templates.length; pass++) {
        setStatus(`Проход ${pass} по ${title}`);
        total += await walkList(templates, intervalHours, seen, mode);
        if (config.autoRefresh !== false && pass < 3 && isRunning) {
          setStatus('Обновляю список');
          await refreshOnline();
          await setOnline(mode !== 'vip');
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
