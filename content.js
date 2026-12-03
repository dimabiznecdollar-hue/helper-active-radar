// Helper Active Radar — only the right Dialogs column (Chat / Active).
// Never touches the left Tasks panel (reply to mail / reply to message).
console.log('Helper Active Radar loaded');

if (!window.__HELPER_RADAR__) {
  window.__HELPER_RADAR__ = true;

  let isRunning = false;

  const SKIP_BADGES = [
    'conversation-status-bookmarked',
    'conversation-status-vip',
    'conversation-status-premium'
  ];

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === 'stop') {
      isRunning = false;
      setStatus('Остановлено');
    }
    if (msg.action === 'runRadar' && !isRunning) runRadar(msg.config || {});
  });

  function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

  function setStatus(text) {
    let el = document.getElementById('helper-radar-status');
    if (!el) {
      el = document.createElement('div');
      el.id = 'helper-radar-status';
      el.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#14141a;color:#f4f4f5;border:1px solid #3f3f46;border-radius:12px;padding:10px 14px;font:13px/1.35 system-ui,sans-serif;max-width:280px';
      document.body.appendChild(el);
    }
    el.textContent = text;
  }

  const POOL_VERSION = 4;

  function lower(text) { return text.charAt(0).toLowerCase() + text.slice(1); }

  function generatePool() {
    const opens = ['{name}, your girl {her} is','{her} here, {name}, and I am','Not playing shy with you, {name}. {her} is','Honest moment, {name}. {her} is','Listen, {name}. Your girl {her} is','{name}, I got impatient. {her} is','Be straight with me, {name}. {her} is','{her} misses you already, {name}, and I am','Two things, {name}, then I want a real answer. {her} is','I put a little effort in today, {name}. {her} is'];
    const moods = ['restless in a soft shirt','warm and a little bold tonight','tired of sleeping alone','still wearing lipstick and thinking of you','fresh from the shower and in no mood for a boring hello','curled up and done being polite','in a light mood and a dangerous one','lonely in the good, honest way','smiling at my phone like a fool','ready to be wanted out loud'];
    const wants = ['I have a weakness for slow kisses and a man who does not rush','I keep thinking about your hands on my waist','I want to be pulled close until I forget to be proper','I like a man who can be gentle and a little rough with me','I cooked even though I hate cooking, so you owe me honesty','I look sweet, and that is exactly how I get away with being bold','My intuition clicked the second I saw you','I am ambitious all day and soft when I trust someone','I believe fate is lazy unless someone writes first','I still believe a real conversation can turn into something serious'];
    const questions = ['Will you punish me tonight or just kiss me until I lose the plot, my sweet?','Are you going to spank me for being this direct, or are you the gentle type?','Coffee first, or do you take me straight to bed?','Do you fall asleep faster alone, or with someone breathing on your neck?','Are you sleeping alone tonight?','Would you rather I whisper in your ear or climb into your lap?','What is the shortest way to make you smile?','Do you message first, or do I have to be the bold one?','Are you scared of a woman who takes the lead sometimes?','Have you ever cooked for a girl, or is that not a man\'s job?','Quiet night in with me, or a loud city? I already know my side.','Could you and I get close in just a couple of days?','Do you trust your gut, or only logic?','What kind of woman are you actually looking for here?','Is age really a wall if the chemistry is this obvious?','Would you fly somewhere warm with me if I handled the boring parts?','Are you happy right now, or just pretending on this site?','If your friends disliked me, would you still stay?','Do you sleep with the door locked or open? I need to know.','What is one small thing that makes an ordinary day feel lighter?'];
    const details = ['Call me spoiled, I can take it','I am writing this with the lights low','Do not give me a one-word answer','I want the truth, not a polite line','Say it like you mean it','I left work in my head already','My lipstick is still on, if you care','The room is quiet and I am not','I am done waiting to be chosen','Be a little dangerous with me','I will match whatever energy you bring','No small talk unless you insist','I get shy after I am bold, just so you know','Tonight I feel like trouble in a good way','I keep rereading your name','A serious woman can still want to be ruined a little','I am sweet until I decide not to be','Come closer with your words first','I like being looked at, {name}','Your girl {her} does not beg, she invites'];
    const emojis = ['😏','💋','😘','🔥','😳',''];
    const seen = new Set();
    const out = [];
    let i = 0;
    while (out.length < 4000 && i < 120000) {
      const open = opens[i % opens.length];
      const mood = moods[Math.floor(i / 7) % moods.length];
      const want = wants[Math.floor(i / 11) % wants.length];
      const q = questions[Math.floor(i / 13) % questions.length];
      const detail = details[Math.floor(i / 3) % details.length];
      const em = emojis[Math.floor(i / 17) % emojis.length];
      const pos = i % 5;
      let msg;
      if (pos === 0) msg = open + ' ' + mood + '. ' + detail + '. ' + want + '. ' + q;
      else if (pos === 1) msg = (em + ' ' + open + ' ' + mood + '. ' + detail + '. ' + q).trim();
      else if (pos === 2) msg = (open + ' ' + mood + '. ' + want + '. ' + q + ' ' + em).trim();
      else if (pos === 3) msg = open + ' ' + mood + '. ' + detail + '. ' + q;
      else msg = open + ' ' + mood + ', and ' + lower(want) + '. ' + detail + '. ' + q;
      msg = msg.replace(/\s+/g, ' ').replace(/\s+([?.!])/g, '$1').trim();
      if (!seen.has(msg) && msg.length >= 110 && msg.length <= 290 && msg.indexOf('...') === -1) {
        seen.add(msg);
        out.push(msg);
      }
      i++;
    }
    return out;
  }

  async function getTemplates() {
    const data = await chrome.storage.local.get(['templatePool', 'poolVersion']);
    if (data.poolVersion === POOL_VERSION && data.templatePool && data.templatePool.length) return data.templatePool;
    const pool = generatePool();
    await chrome.storage.local.set({ templatePool: pool, poolVersion: POOL_VERSION });
    return pool;
  }

  function dialogsList() { return document.querySelector('[data-testid="dialogs-list"]'); }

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
    return SKIP_BADGES.some((id) => el.querySelector('[data-testid="' + id + '"]'));
  }

  function visibleTargets() {
    const list = dialogsList();
    if (!list) return [];
    return Array.from(list.querySelectorAll('[data-testid="conversation-list-item"]')).map((el) => ({
      id: el.getAttribute('data-dialoguid') || el.getAttribute('data-item-id'),
      name: (el.querySelector('[data-testid="conversation-list-item-ru-name"]')?.textContent || '').trim(),
      her: (el.querySelector('[data-testid="conversation-list-item-tu-name"]')?.textContent || '').trim(),
      skip: hasSkipBadge(el)
    })).filter((d) => d.id && d.name && !d.skip);
  }

  async function openDialog(id) {
    const el = dialogsList()?.querySelector('[data-dialoguid="' + id + '"]');
    if (!el || hasSkipBadge(el)) return false;
    el.click();
    for (let i = 0; i < 12; i++) {
      if (document.querySelector('.cm-content') && document.querySelector('[data-testid="dialog-footer-form-send-btn"]')) return true;
      await sleep(200);
    }
    return false;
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
      if (!btn.disabled) { btn.click(); return true; }
      await sleep(120);
    }
    return false;
  }

  async function refreshOnline() {
    const sw = document.querySelector('[data-testid="dialogs-switch-online"]');
    if (!sw) return;
    sw.click(); await sleep(700); sw.click(); await sleep(1000);
  }

  async function processViewport(templates, intervalHours, seen) {
    let sent = 0;
    for (const dialog of visibleTargets()) {
      if (!isRunning || !templates.length) break;
      if (seen.has(dialog.id)) continue;
      seen.add(dialog.id);
      const key = 'sent_' + dialog.id;
      const last = (await chrome.storage.local.get(key))[key] || 0;
      if ((Date.now() - last) / 3600000 < intervalHours) continue;
      if (!(await openDialog(dialog.id))) continue;
      await sleep(400);
      const idx = Math.floor(Math.random() * templates.length);
      const template = templates[idx];
      const message = template.replace(/\{name\}/gi, dialog.name).replace(/\{her\}/gi, dialog.her || 'your girl');
      if (!(await typeAndSend(message))) { setStatus('Не вставилось: ' + dialog.name); continue; }
      templates.splice(idx, 1);
      await chrome.storage.local.set({ [key]: Date.now(), templatePool: templates });
      sent++;
      setStatus('Отправлено ' + dialog.name + '. В пуле ' + templates.length);
      await sleep(600);
    }
    return sent;
  }

  async function walkList(templates, intervalHours, seen) {
    const scroller = listScroller();
    if (!scroller) { setStatus('Список Active не найден. Открой Dialogs.'); return 0; }
    scroller.scrollTop = 0;
    await sleep(400);
    let total = 0, idle = 0, last = -1;
    while (isRunning && templates.length && idle < 3) {
      total += await processViewport(templates, intervalHours, seen);
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 24) break;
      scroller.scrollTop += Math.max(240, Math.floor(scroller.clientHeight * 0.65));
      await sleep(550);
      if (scroller.scrollTop === last) idle++; else { idle = 0; last = scroller.scrollTop; }
    }
    return total;
  }

  async function runRadar(config) {
    isRunning = true;
    setStatus('Радар: открываю Chat Active');
    try {
      if (!dialogsList()) { setStatus('Нет правой колонки. Открой Dialogs.'); isRunning = false; return; }
      await ensureChatActive();
      let templates = await getTemplates();
      const intervalHours = Number(config.interval) || 3;
      const seen = new Set();
      let total = 0;
      for (let pass = 1; pass <= 3 && isRunning && templates.length; pass++) {
        setStatus('Проход ' + pass + ' по Active');
        total += await walkList(templates, intervalHours, seen);
        if (config.autoRefresh !== false && pass < 3 && isRunning) {
          setStatus('Обновляю список');
          await refreshOnline();
          await sleep(600);
        }
      }
      setStatus('Готово. Отправлено: ' + total + '. В пуле ' + templates.length);
    } catch (err) {
      console.error(err);
      setStatus('Ошибка радара');
    }
    isRunning = false;
  }
}
