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

  const POOL_VERSION = 5;

  function firstName(raw) {
    const clean = String(raw || '').replace(/[,|]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const word = clean.split(' ').find((part) => /[A-Za-zА-Яа-я]/.test(part) && !/\d/.test(part));
    return word || clean.split(' ')[0];
  }

  function generatePool() {
    const themes = [
      {
        setup: [
          "{name}, your girl {her} misses you so much.",
          "Baby, {her} has been thinking about you, {name}.",
          "{name}, {her} is done being proper tonight.",
          "My sweet {name}, {her} got brave the second she saw you.",
          "{her} is restless in the best way, {name}.",
          "{name}, I saved the bold side of {her} for you.",
          "The lights are low, {name}, and {her} stopped pretending.",
          "{name}, your girl {her} has been good all day.",
          "{her} didn't write this to be polite, {name}.",
          "{name}, {her} is warm, a little spoiled, and looking right at you.",
          "Come closer with your words, {name}. {her} already did.",
          "{name}, {her} likes you enough to risk the direct version."
        ],
        q: [
          "Will you punish me tonight or spank me, my sweet?",
          "Do I deserve a little spank for being this direct?",
          "Are you going to be gentle with me, or a little rough?",
          "Would you rather tease me, or give in first?",
          "If I said come here, would you?",
          "Can you handle me when I'm bold and a little needy?",
          "Do you like being wanted out loud?",
          "Should I behave, or do you like me a little bad?",
          "Are you the man who says good girl, or am I dreaming?",
          "Would you smile if I said this message earned me a spank?",
          "Soft tonight, or a little less polite?",
          "Do you want the sweet me, or the one who misbehaves?",
          "Will you be good to me, or make me ask twice?",
          "Are you dangerous when the room gets quiet?"
        ]
      },
      {
        setup: [
          "{name}, {her} is already in a night mood.",
          "It's late where {her} is, {name}, and the bed feels too big.",
          "{name}, {her} drinks her morning coffee alone and hates it.",
          "Don't picture {her} being shy about this, {name}.",
          "{name}, I'm asking the way {her} would ask you in the dark.",
          "{her} can't sleep, {name}, so she wrote you instead.",
          "{name}, your girl {her} is done with polite good nights.",
          "Be honest, {name}. {her} wants the night version of you.",
          "{name}, {her} is under a blanket and still not warm enough.",
          "This isn't a hello, {name}. It's {her} after dark.",
          "{name}, {her} keeps imagining the quiet part of your night.",
          "If you're still awake, {name}, {her} is too."
        ],
        q: [
          "Are you sleeping alone tonight?",
          "Coffee first, or do you take me straight to bed?",
          "Do you fall asleep faster alone, or with someone breathing next to you?",
          "Would you rather I whisper this, or climb into your lap?",
          "Do you fall asleep faster with someone breathing on your neck?",
          "Would you text me good night, or keep me up on purpose?",
          "Could you handle me on your lap while we talk?",
          "Is tonight a lonely one, or am I already a little yours?",
          "Would you warm me up, or make me admit I'm cold on purpose?",
          "Do you have warm hands? I can't get warm today.",
          "If the lights stayed low, would you still behave?",
          "Are you the kind who holds a girl's waist and forgets the time?",
          "Would a slow night with me be too much, or exactly enough?",
          "Do you want me closer tonight, yes or no?"
        ]
      },
      {
        setup: [
          "{name}, {her} has a weakness for slow kisses.",
          "I keep thinking about hands and voice, {name}. That's {her} being honest.",
          "{name}, {her} put lipstick on and then thought of you.",
          "Your girl {her} gets shy after she's bold, {name}.",
          "{name}, {her} is not asking for a novel. Just a spark.",
          "Something about your photo made {her} stop, {name}.",
          "{name}, {her} likes a man who doesn't rush the good part.",
          "I'm smiling while {her} writes this, {name}.",
          "{name}, consider this {her} leaning in first.",
          "{her} can be soft, {name}, and she can be a handful.",
          "{name}, {her} would rather be clear than cute.",
          "A boring hello was never going to be enough for {her}, {name}."
        ],
        q: [
          "Will you kiss me slow, or are you the impatient kind?",
          "Think I could drive you crazy with just my voice?",
          "Would a slow kiss ruin your night in the best way?",
          "Should I keep my lipstick on for you?",
          "Could you kiss me like you missed me?",
          "Are your kisses patient, or do they get greedy?",
          "Are you a hands-on man, or do you just talk a good game?",
          "If I bit my lip, would you pretend not to notice?",
          "Would you pull me close and make me forget the question?",
          "Do you get braver when a woman is honest?",
          "Would you rather hear what I want, or show me?",
          "If I stole your shirt, would you come get it back?",
          "Do you like a girl who says what she wants without apologizing?",
          "Can I be your favorite good decision tonight?"
        ]
      },
      {
        setup: [
          "{name}, {her} likes taking the lead when she feels safe.",
          "I look sweet, {name}. That's how {her} gets away with being direct.",
          "{name}, curiosity makes {her} bolder than she looks.",
          "{her} isn't cold, {name}. She's waiting for a man who can handle her.",
          "{name}, a serious girl can still want to be wanted. {her} does.",
          "Don't freeze, {name}. {her} is only being warm.",
          "{name}, {her} is ambitious all day and soft when she trusts someone.",
          "Most men get quiet when {her} is this direct, {name}.",
          "{name}, {her} can argue and then be gentle at home.",
          "I'm not performing, {name}. This is just {her} tonight.",
          "{name}, {her} doesn't beg. She invites.",
          "Plain and a little dangerous, {name}. That's {her}."
        ],
        q: [
          "Do you enjoy a woman who takes the lead sometimes?",
          "Are you scared of a woman who knows what she wants?",
          "Are you afraid of a woman with her own mind?",
          "Would you let me be a little bossy with you?",
          "Can you admit when a woman is right?",
          "Do you like a woman who can argue and then go soft at home?",
          "Could you stand next to a woman instead of competing with her?",
          "Do you smile when a woman gets a little bold?",
          "Can you tell when a woman is actually interested?",
          "Are you the type who replies, or do I have to chase you?",
          "If I'm too direct, will you run?",
          "Do you respect a woman who writes first?",
          "What kind of attention actually gets to you?",
          "Would you rather I lead, or do you want the lead back?"
        ]
      },
      {
        setup: [
          "Quick dilemma, {name}. {her} already picked a side.",
          "{name}, {her} trusts her gut more than a perfect plan.",
          "I love a little challenge, {name}. {her} brought you one.",
          "{name}, {her} is an ocean girl on the days she tells the truth.",
          "Friends have opinions, {name}. {her} wants yours.",
          "{name}, this is the kind of question {her} uses to see who's real.",
          "No small talk, {name}. {her} went straight to the interesting part.",
          "{name}, {her} thinks a man's answer says more than his photo.",
          "Pick carefully, {name}. {her} remembers the interesting ones.",
          "{name}, {her} is in a playful mood and a serious one.",
          "Two choices, {name}, and {her} won't accept a shrug.",
          "{name}, {her} likes a man who can choose out loud."
        ],
        q: [
          "Quiet ocean night or a loud city, which side are you on?",
          "If your friends didn't like your girl, would you still stay?",
          "Do you trust your gut, or only logic?",
          "Think you can keep up with my energy?",
          "Would you rather be surprised, or stay in control?",
          "What do you need more, a calm home or a little adventure?",
          "Do you want something real, or do you keep it light?",
          "Are you harder to impress than you look?",
          "Would you rather know what I want, or guess and get it wrong?",
          "Calm morning or a late night, where are you more yourself?",
          "Do you notice the little things, or only the big ones?",
          "Is a rare conversation worth staying up for?",
          "Do you get bored fast, or do you stay when it's good?",
          "If this felt easy, would you trust it?"
        ]
      },
      {
        setup: [
          "{name}, men write {her} strange things.",
          "{name}, {her} is tired of empty chats.",
          "You probably get a lot of messages, {name}. {her} still wants a real one.",
          "{name}, {her} made the first move so you can't call her cold.",
          "Be the man who answers, {name}. {her} is tired of guessing.",
          "{name}, silence is a choice, and {her} noticed.",
          "I'm asking because {her} actually wants to know, {name}.",
          "{name}, {her} doesn't do the cute one-word game.",
          "Your name stayed on the screen, {name}. {her} took that as a sign.",
          "{name}, one honest line would make {her}'s whole evening.",
          "Don't vanish after a cute reply, {name}. {her} has met that man.",
          "{name}, {her} is single, paying attention, and a little hopeful."
        ],
        q: [
          "Are you actually happy right now?",
          "Are you single for real, or just restless tonight?",
          "Do you never message first?",
          "Are you open, or is there already someone?",
          "Are you tired of empty chats too?",
          "How long have you been on here?",
          "Are men here allergic to a simple honest reply?",
          "If I went quiet tomorrow, would you have answered tonight?",
          "Would you leave if this started to feel real?",
          "Do you keep your heart locked?",
          "What makes you feel chosen?",
          "Are you here for love, a friend, or something warmer?",
          "Is your life full, or is the chair beside you empty?",
          "What should I know about you before I get attached?"
        ]
      },
      {
        setup: [
          "{name}, {her} still believes a real feeling doesn't check a birthday.",
          "People love to say it's too late, {name}. {her} doesn't buy it.",
          "{name}, {her} is curious about the man, not the number.",
          "Age comes up a lot around here, {name}. {her} would rather ask you.",
          "{name}, {her} wants love that still feels alive.",
          "Don't hide behind a number, {name}. {her} asked a better question.",
          "{name}, {her} thinks chemistry is ruder than age.",
          "I'm not collecting birthdays, {name}. {her} wants a spark.",
          "{name}, a woman like {her} can want tenderness at any age.",
          "{her} hasn't given up on being wanted, {name}.",
          "{name}, {her} would rather know your truth than your timeline.",
          "If the feeling is there, {name}, {her} won't let a number scare her."
        ],
        q: [
          "Does age matter to you, or is that just an excuse?",
          "How old are you, if you're brave enough to say it?",
          "Is it really so bad to like a woman with her own life already?",
          "What kind of woman are you actually looking for here?",
          "Do you want to be understood, or wanted?",
          "Would you still talk to me if the feeling showed up fast?",
          "Are you looking for something serious, or just a little company?",
          "Can a late start still turn into something real?",
          "Do you believe love keeps a calendar?",
          "What kind of woman makes you stay?",
          "Are you here to feel something, or just to scroll?",
          "Would you choose chemistry over a perfect timeline?",
          "What do you hope a woman understands about you?",
          "Is there still room in your life for someone new?"
        ]
      },
      {
        setup: [
          "{name}, {her} clicked you on purpose.",
          "Listen, {name}. {her}'s intuition doesn't usually miss.",
          "{name}, {her} thinks fate is lazy unless someone writes.",
          "Chance is a cute story, {name}. {her} still chose your name.",
          "{name}, your door looks open. {her} means the one to your heart.",
          "I don't believe in empty accidents, {name}. {her} wrote anyway.",
          "{name}, something in your profile made {her} stop scrolling.",
          "{her} saw you and her thumb just moved, {name}.",
          "{name}, {her} likes the idea that some meetings aren't random.",
          "Call it a sign, {name}. {her} already did.",
          "{name}, {her} is superstitious only about men who feel right.",
          "Before logic joined the chat, {name}, {her} already liked you."
        ],
        q: [
          "Do you trust your gut, or only logic?",
          "Do you believe in fate, or does someone have to write first?",
          "What would you do if I told you I already picked you?",
          "If I said I already like how this feels, would that scare you?",
          "Do you believe some clicks aren't accidents?",
          "Are you the kind who makes a woman feel chosen?",
          "Would you call this luck, or a decision?",
          "What is the first true thing you'd tell me?",
          "If we felt close in a couple of days, would that seem possible?",
          "Do you notice a spark fast, or do you talk yourself out of it?",
          "Are you glad someone trusted her intuition today?",
          "What stayed with you the last time a woman chose you first?",
          "Would you stay if the feeling was mutual this soon?",
          "Tell me one thing you don't tell your friends."
        ]
      },
      {
        setup: [
          "{name}, {her} hates cooking and still thought about feeding you.",
          "Fresh coffee and something warm, {name}. {her} has opinions about who serves it.",
          "{name}, {her} likes being cared for, and she likes caring back.",
          "Breakfast is a love language, {name}, at least for {her}.",
          "{name}, spoiling a man is easy. {her} wants to know if you spoil her too.",
          "I made the cozy version of the question, {name}. {her} still means it.",
          "{name}, {her} thinks attention is sexier than a grand gesture.",
          "Little care goes further than a big speech, {name}. {her} believes that.",
          "{name}, {her} would rather be looked after than impressed.",
          "A good morning from someone would fix {her}'s mood, {name}.",
          "{name}, {her} is soft about the ordinary things.",
          "Don't underestimate a woman who asks about breakfast, {name}. That's {her}."
        ],
        q: [
          "Should a woman spoil you with breakfast, or will you spoil her too?",
          "Have you ever cooked for a girl, or is that not a man's job?",
          "What cheers you up when the day goes dull?",
          "What puts you in a good mood instantly?",
          "What's the shortest way to make you smile?",
          "What does a perfect slow morning look like for you?",
          "How do you like to waste a slow evening?",
          "What's one small thing that makes an ordinary day lighter?",
          "Do you like being the reason a woman smiles at her phone?",
          "If I wished you good night, would anyone else be doing that?",
          "What do you do when you can't sleep?",
          "How do you shake a heavy day off?",
          "Would a simple good morning from me matter to you?",
          "Are you better at grand plans or small care?"
        ]
      },
      {
        setup: [
          "{name}, {her} dreams a little bigger than she admits.",
          "People say {her} wants too much, {name}.",
          "{name}, {her} didn't come here for a tiny conversation.",
          "I'm allowed to want tenderness and trouble, {name}. {her} wants both.",
          "{name}, {her} is asking the question she actually cares about.",
          "Be honest with {her}, {name}, not charming.",
          "{name}, your girl {her} saved the boring hello for someone else.",
          "I want the version of you that doesn't perform, {name}. So does {her}.",
          "{name}, {her} will match your courage if you show any.",
          "One real answer, {name}. That's all {her} is charging you.",
          "{name}, {her} likes men who answer the second question too.",
          "Stay for this one, {name}. {her} made it easy to start."
        ],
        q: [
          "Are you here for love, friendship, or something more carnal?",
          "What kind of woman are you really hoping to find?",
          "Do you want honesty, or a prettier version of me?",
          "What's a dream you don't say out loud?",
          "What would you want me to remember about you?",
          "Are you looking for a spark, or a whole slow story?",
          "Would you rather be adored, or understood?",
          "What matters more to you in a woman, fire or peace?",
          "Do you want a sweet girl, a bold one, or the woman who is both?",
          "If I got attached, would you be careful with that?",
          "Are you capable of something serious without getting dull?",
          "What do you do when a woman wants more than a flirt?",
          "Is there a part of your life you're ready to share?",
          "Would you keep talking if this stopped being casual?"
        ]
      },
      {
        setup: [
          "Oops, {name}. {her} might have found the most interesting man here.",
          "{name}, prove {her} right for writing first.",
          "I have a feeling you're more fun than your photo, {name}. {her} wants proof.",
          "{name}, {her} likes a man who can surprise her back.",
          "Cute is easy, {name}. {her} wants the honest part.",
          "{name}, one fact about you and {her} will give you one back.",
          "Don't give {her} a poster version of yourself, {name}.",
          "{name}, {her} is collecting real answers, not trophies.",
          "Make {her} grin, {name}. She dared you.",
          "{name}, the interesting men answer this. {her} is checking.",
          "I'll go second, {name}. {her} wants you to start.",
          "{name}, {her} already likes the conversation she hasn't had yet."
        ],
        q: [
          "Can you give me one true fact that would surprise me?",
          "What's one thing you don't tell new people?",
          "What should I know about you first?",
          "Where are you from, really?",
          "What are you passionate about when nobody is grading you?",
          "What's the most unexpected thing about your life?",
          "Do you notice beauty in little things, or do you need something grand?",
          "What kind of trouble are you in the mood for?",
          "Are you still the gentleman type, or did that go out of style?",
          "What's your love language, care or fire?",
          "What do you want more of this year?",
          "Who are you when the day is over?",
          "What's a small joy you never get tired of?",
          "If I had to describe you after one reply, what should it be?"
        ]
      },
      {
        setup: [
          "{name}, {her} is in a good mood and it could be better.",
          "A reply from you would honestly improve {her}'s night, {name}.",
          "{name}, {her} is smiling like a fool already.",
          "Good evening feels better when someone means it, {name}. {her} does.",
          "{name}, {her} got ready today and almost talked herself out of this.",
          "I put a little effort in, {name}. {her} hopes you notice.",
          "{name}, one smile from you and {her} stays.",
          "{her} is easy to please tonight, {name}. Just be real.",
          "{name}, {her} likes men who can make an ordinary hour feel lighter.",
          "This is {her} in a bright mood, {name}, not a shy one.",
          "{name}, {her} will match the energy you bring.",
          "Don't underestimate how fast {her} gets attached to a good reply, {name}."
        ],
        q: [
          "Is it possible you'll actually reply?",
          "What's the shortest way to make you smile?",
          "What instantly puts you in a good mood?",
          "Would you make a woman's night if it only took one message?",
          "Do you like being wanted in a simple, obvious way?",
          "Can you keep up with a woman in a dangerous good mood?",
          "What cheers you up faster than anything else?",
          "If I called you cute, would you let it stick?",
          "Are you the kind of man a happy woman writes to twice?",
          "Would you stay in a chat that feels this easy?",
          "What does a good night from you sound like?",
          "Do you flirt back, or do you make her work for it?",
          "Could we feel close in just a couple of days?",
          "Are you fun when someone gives you a little attention?"
        ]
      },
      {
        setup: [
          "{name}, {her} needs a yes for something small and bold.",
          "Urgent, but sweet, {name}. {her} picked you.",
          "{name}, {her} has a secret and terrible taste in who she tells.",
          "Don't panic, {name}. {her} isn't in trouble. She's tempted.",
          "{name}, permission looks good on you, at least to {her}.",
          "I need a partner in a harmless crime, {name}. {her} nominated you.",
          "{name}, {her} is about to be braver than her plan.",
          "This is the message {her} wasn't going to send, {name}.",
          "{name}, say yes before {her} gets sensible again.",
          "Between us, {name}. {her} won't tell a soul.",
          "{name}, {her} trusts you with a ridiculous question.",
          "Lean in, {name}. {her} is sharing the version she hides."
        ],
        q: [
          "Will you help me get away with being this bold?",
          "Do I have your permission to flirt a little harder?",
          "If I told you a fantasy, would you keep it?",
          "Would you fly somewhere warm with me if I handled the boring parts?",
          "Even the drinks by the pool. Too much dream for you?",
          "Can I be a little reckless with you?",
          "Would you keep a secret that makes you smile?",
          "Are you safe to be honest with?",
          "If I got cheeky, would you punish me or laugh?",
          "Do you want the daydream, or should I behave?",
          "Will you stay while I ask the naughty version?",
          "Are you the man a woman tells the risky thought to?",
          "Can I sit this close in words if you promise to answer?",
          "Do you like a woman who asks before she behaves?"
        ]
      },
      {
        setup: [
          "{name}, {her} looks sweet and then ruins it with a real question.",
          "I know I look soft, {name}. {her} uses that.",
          "{name}, curiosity is {her}'s favorite bad habit.",
          "Sweet face, direct mouth, {name}. That's {her} tonight.",
          "{name}, {her} gets in trouble because she asks.",
          "Don't let the gentle tone fool you, {name}. {her} means every word.",
          "{name}, {her} is a good girl until the question lands.",
          "I'm allowed to look innocent and still want an answer, {name}. {her} does.",
          "{name}, people underestimate {her} right before she gets interesting.",
          "Soft voice, {name}. {her} is still not shy.",
          "{name}, {her} will be sweet after you survive the question.",
          "This is {her} being dangerous in a pretty way, {name}."
        ],
        q: [
          "Is it dangerous that I look sweet and ask things like this?",
          "Do you like a good girl with a bold question?",
          "Would you trust a woman who smiles while she flirts?",
          "Are you easy to shock, or do you like it?",
          "Can you handle pretty and direct in the same message?",
          "Do you want me sweeter, or more honest?",
          "If I look innocent, will you forget to be careful?",
          "Would you rather I stay cute, or get specific?",
          "Does a soft voice make the bold question better?",
          "Are you the kind who underestimates a sweet woman?",
          "Should I keep the angel face on while I ask?",
          "Do you fall for the gentle ones who aren't that gentle?",
          "Will you still be nice if I stop being polite?",
          "Is sweet more fun when it has a little bite?"
        ]
      },
      {
        setup: [
          "{name}, {her} is new to wanting a reply this fast.",
          "Weird place to look for a spark, {name}. {her} is here anyway.",
          "{name}, {her} still hasn't found a man who feels real.",
          "I've been on the quiet side of this site, {name}. {her} got tired of it.",
          "{name}, {her} would rather meet you here than keep wondering.",
          "A site like this is strange, {name}, until the right person answers. That's what {her} thinks.",
          "{name}, {her} is done waiting to be chosen by accident.",
          "First messages matter, {name}. {her} tried to make hers worth it.",
          "{name}, {her} doesn't want another chat that dies in two lines.",
          "If you're still reading, {name}, {her} already likes your odds.",
          "{name}, this is {her} trying one more time to find a real one.",
          "Don't be another almost, {name}. {her} has a collection."
        ],
        q: [
          "Isn't it strange to look for a spark on a site like this?",
          "How long have you been here without finding someone real?",
          "Do you actually reply to the girl who risks the first message?",
          "What are you hoping will happen if you answer?",
          "Have you ever felt close to someone here, or not yet?",
          "Would you give a new chat a real chance?",
          "What makes you open a message instead of skipping it?",
          "Are you still looking, or just passing time?",
          "If I keep writing, will you keep reading?",
          "Do you believe a good man is still on here?",
          "What would a good conversation look like for you tonight?",
          "Are you lonely, curious, or both?",
          "Can two strangers get honest faster than old friends?",
          "Will you be a reply worth remembering?",
        ]
      },
      {
        setup: [
          "{name}, {her} misses being wanted in a simple way.",
          "Night mood, {name}. {her} is warm and a little bold.",
          "{name}, your girl {her} is thinking about your hands.",
          "I left the serious day outside, {name}. {her} didn't bring it in.",
          "{name}, {her} is writing before she loses the nerve.",
          "Between us, {name}. {her} won't laugh unless you want her to.",
          "{name}, {her} wants a kind man and a little heat.",
          "The room is quiet, {name}, and {her} is not.",
          "{name}, I'm letting {her} say the needy part out loud.",
          "Your move, {name}. {her} already spent her courage.",
          "{name}, {her} can be the question or the trouble.",
          "Last honest thing, {name}, then {her} waits."
        ],
        q: [
          "Do you want me closer, or should I pretend I don't?",
          "Would you hold me like you mean it?",
          "Are you thinking about me a little now?",
          "Can you be kind and a little rough in the same night?",
          "Do you like a woman who admits she's needy?",
          "Would you rather tease me slowly or pull me in?",
          "If I leaned in, would you meet me halfway?",
          "Are you good with a woman who wants to be touched with words first?",
          "Will you let me be yours for the length of this chat?",
          "Do you want the truth and a little heat?",
          "Could you make me forget I was nervous?",
          "Are you the man who stays gentle when a woman wants more?",
          "Would you call me yours if I called you my sweet?",
          "If I said I miss being kissed, would you know what to do with that?"
        ]
      },
      {
        setup: [
          "{name}, {her} has one question she would ask you in person.",
          "Real talk, {name}. {her} picked you for a reason.",
          "{name}, don't give {her} the pretty answer.",
          "I want a reply I can feel, {name}. So does {her}.",
          "{name}, {her} is listening like you're already in the room.",
          "Say it like you mean it, {name}. {her} can tell.",
          "{name}, this is the part where {her} finds out who you are.",
          "No poster, no pose, {name}. {her} wants the man.",
          "{name}, {her} will know if you dodge it.",
          "I'm staying for the second sentence, {name}. {her} hopes you write one.",
          "{name}, a short truth beats a long performance for {her}.",
          "Answer {her} the way you'd answer if I were looking at you, {name}."
        ],
        q: [
          "What kind of life are you living right now?",
          "What do you do when the day gets heavy?",
          "Where are you from, and what should I know first?",
          "What are you passionate about?",
          "Do you like your life, or are you in the middle of changing it?",
          "What's one ordinary thing you love more than you admit?",
          "Are you closer to peace or to hunger?",
          "What does a good man mean to you?",
          "Who do you take care of, besides yourself?",
          "What would you never joke about?",
          "Are you proud of the man you turned into?",
          "What do you want your next year to feel like?",
          "Do you have a place that feels like home?",
          "If I asked what you need, would you actually say it?"
        ]
      }
    ];

    const leads = ["", "", "", "💋 ", "😏 ", "😘 ", "🔥 ", "😳 "];
    const tails = ["", "", "", " 💋", " 😏", " 😘", " 🔥", " 😳"];
    const seen = new Set();
    const out = [];
    let i = 0;
    while (out.length < 4000 && i < 200000) {
      const theme = themes[i % themes.length];
      const turn = Math.floor(i / themes.length);
      const setup = theme.setup[turn % theme.setup.length];
      const q = theme.q[Math.floor(turn / theme.setup.length) % theme.q.length];
      const flip = Math.floor(turn / (theme.setup.length * theme.q.length)) % 2;
      let msg = flip ? `${q} ${setup}` : `${setup} ${q}`;
      const deco = Math.floor(i / 17) % 5;
      if (deco === 0) msg = leads[(i + turn) % leads.length] + msg;
      else if (deco === 1) msg += tails[(i + 3) % tails.length];
      msg = msg.replace(/\s+/g, " ").replace(/\s+([?.!])/g, "$1").trim();
      if (
        !seen.has(msg) &&
        msg.includes("{name}") &&
        msg.includes("{her}") &&
        msg.length >= 110 &&
        msg.length <= 250 &&
        !msg.includes("...") &&
        !msg.includes("…") &&
        !/^hi\b/i.test(msg)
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
