// Restyles helper-app.com. Does not click tasks. Chimes only on new
// "Reply to mail" and "Reply to message" cards.
(function () {
  if (window.__HANA_SKIN__) return;
  window.__HANA_SKIN__ = true;

  const CSS = `
    html, :root, body {
      --bg-primary: 30 8% 10% !important;
      --bg-secondary: 30 7% 13% !important;
      --bg-tertiary: 30 6% 16% !important;
      --bg-input: 30 6% 12% !important;
      --bg-card: 30 7% 14% !important;
      --bg-menu-item: 30 6% 18% !important;
      --bg-user-chat: 350 8% 20% !important;
      --bg-table-line: 30 6% 18% !important;
      --bg-dropdown-hover: 30 6% 20% !important;
      --bg-back: 30 8% 9% !important;
      --bg-comment-card: 30 8% 17% !important;
      --text-primary: 36 24% 92% !important;
      --text-secondary: 32 12% 76% !important;
      --text-tertiary: 30 8% 64% !important;
      --text-disabled: 30 6% 46% !important;
      --border-primary: 30 8% 26% !important;
      --border-secondary: 30 6% 20% !important;
      --border-tertiary: 30 8% 34% !important;
      --primary: 22 22% 62% !important;
      --secondary: 30 8% 70% !important;
      --tertiary: 36 18% 90% !important;
      --ring: 22 16% 46% !important;
      --violet: 262 12% 64% !important;
      --white-on-the-dark-bg: 36 24% 94% !important;
      --icon-color-primary: 36, 16%, 88%, 100% !important;
      --icon-color-secondary: 32, 8%, 70%, 100% !important;
      --icon-color-tertiary: 22 18% 66% !important;
      --icon-color-disabled: 30, 6%, 40%, 100% !important;
      --task-card-bg: #221e1b !important;
      --task-color-mail: #8eb4d4 !important;
      --task-gradient-mail: #24303a !important;
      --task-color-reply: #b7a6d6 !important;
      --task-gradient-reply: #2a2633 !important;
      --task-color-like-wink: #d2b48a !important;
      --task-gradient-like-wink: #332c22 !important;
      --task-color-vip: #d4a0a4 !important;
      --task-gradient-vip: #332426 !important;
      --task-color-premium: #c9a4cc !important;
      --task-gradient-premium: #2e2630 !important;
      --task-color-system: #8fbfae !important;
      --task-gradient-system: #22302b !important;
      --task-color-resend: #a8c48a !important;
      --task-gradient-resend: #283024 !important;
      --task-color-like-wink-paid: #d4a0b4 !important;
      --task-gradient-like-wink-paid: #33262c !important;
      --task-accent-overdue: #e0a0a0 !important;
      --task-danger: #e0a0a0 !important;
      --task-danger-text: #f6e8e6 !important;
      --gradients-danger: linear-gradient(90deg, #3a2828 0%, #1a1714 78%) !important;
      --gradients-successful: linear-gradient(90deg, #243028 0%, #1a1714 78%) !important;
      --gradients-attention: linear-gradient(90deg, #332c20 0%, #1a1714 78%) !important;
      --gradients-info: linear-gradient(90deg, #24303a 0%, #1a1714 78%) !important;
      --note-text-default: #ebe6df !important;
      --bg-custom-disable-btn-color: 30, 6%, 22%, 100% !important;
    }
    html, body {
      background: #141210 !important;
      color: #ebe6df !important;
    }
    body {
      font-family: "Segoe UI", "Yu Gothic", system-ui, sans-serif !important;
    }
    [data-testid="navigation-logo-link"] {
      position: relative;
      min-width: 72px;
    }
    [data-testid="navigation-logo-link"] img,
    [data-testid="navigation-logo-link"] svg {
      opacity: 0 !important;
    }
    [data-testid="navigation-logo-link"]::after {
      content: "hana";
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      color: #d9cfc3;
      font-weight: 650;
      letter-spacing: 0.18em;
      font-size: 13px;
      text-transform: lowercase;
    }
    header, [class*="bg-bg-secondary"] {
      background: #1a1714 !important;
      border-color: rgba(255, 236, 214, 0.08) !important;
      box-shadow: none !important;
    }
    [data-testid="tasks-panel"] {
      background: #161311 !important;
      box-shadow: inset -1px 0 0 rgba(255, 236, 214, 0.06);
    }
    [data-testid="task-card"],
    [data-testid="conversation-list-item"] {
      background: #221e1b !important;
      color: #ebe6df !important;
      border-radius: 12px !important;
      box-shadow: none !important;
      border: 1px solid rgba(255, 236, 214, 0.08) !important;
    }
    [data-testid="task-card"] {
      border-left: 3px solid #6f675f !important;
    }
    [data-testid="task-card"][data-hana-kind="mail"] { border-left-color: #8eb4d4 !important; }
    [data-testid="task-card"][data-hana-kind="message"] { border-left-color: #b7a6d6 !important; }
    [data-testid="task-card"][data-hana-kind="like"] { border-left-color: #d2b48a !important; }
    [data-testid="task-card"].hana-ping {
      animation: hanaPulse 1.1s ease-in-out 3;
      outline: 1px solid rgba(217, 207, 195, 0.35);
    }
    @keyframes hanaPulse {
      0%, 100% { transform: none; }
      50% { background: #2a2622 !important; }
    }
    [data-testid="conversation-list-item"]:hover,
    [data-testid="task-card"]:hover {
      background: #2a2622 !important;
    }
    [data-testid="dialogs-list"] {
      background: transparent !important;
    }
    [class*="bg-bg-user-chat"],
    [class*="bg-bg-comment"] {
      background: #2a2428 !important;
      color: #f3eee8 !important;
    }
    input, textarea, [role="combobox"], .cm-content {
      background: #1c1916 !important;
      color: #ebe6df !important;
      border-radius: 10px !important;
      border-color: rgba(255, 236, 214, 0.1) !important;
    }
    button, [role="button"] {
      border-radius: 10px !important;
      box-shadow: none !important;
    }
    header button,
    [data-testid="tasks-panel"] button,
    [data-testid="select-dialog-type-trigger"],
    [data-testid="select-dialog-state-trigger"] {
      background: #2a2622 !important;
      color: #f3eee8 !important;
      border: 1px solid rgba(255, 236, 214, 0.12) !important;
    }
    [data-testid="dialog-footer-form-send-btn"],
    [data-testid="mail-footer-send-btn"] {
      background: #8d6a52 !important;
      color: #fff8f2 !important;
      border: 0 !important;
      border-radius: 10px !important;
      font-weight: 650 !important;
    }
    #hana-dock {
      position: fixed;
      left: 12px;
      bottom: 12px;
      display: flex;
      gap: 6px;
      z-index: 2147483000;
    }
    #hana-dock button {
      border: 1px solid rgba(255, 236, 214, 0.14);
      background: #221e1b;
      color: #d9cfc3;
      border-radius: 999px;
      padding: 6px 10px;
      font: 600 11px "Segoe UI", sans-serif;
      cursor: pointer;
    }
    @media (prefers-reduced-motion: reduce) {
      [data-testid="task-card"].hana-ping { animation: none; }
    }
  `;

  const style = document.createElement('style');
  style.id = 'hana-skin';
  style.textContent = CSS;
  document.documentElement.appendChild(style);

  const petals = document.createElement('div');
  petals.id = 'hana-petals';
  petals.hidden = true;
  document.body.appendChild(petals);

  const dock = document.createElement('div');
  dock.id = 'hana-dock';
  dock.innerHTML = '<button type="button" id="hana-skin-toggle">вид</button><button type="button" id="hana-sound-toggle">звук</button>';
  dock.querySelectorAll('button').forEach((btn) => {
    btn.style.cssText = 'border:1px solid rgba(255,236,214,.14);background:#221e1b;color:#d9cfc3;border-radius:999px;padding:6px 10px;font:600 11px Segoe UI,sans-serif;cursor:pointer';
  });
  document.body.appendChild(dock);


  const skinOn = () => localStorage.getItem('hanaSkinOff') !== '1';
  const soundOn = () => localStorage.getItem('hanaSoundOff') !== '1';
  function paintToggles() {
    const on = skinOn();
    style.disabled = !on;
    petals.hidden = true;
    document.getElementById('hana-skin-toggle').textContent = on ? 'вид: ночь' : 'вид: как было';
    document.getElementById('hana-sound-toggle').textContent = soundOn() ? 'звук вкл' : 'звук выкл';
    clarify(on);
  }
  document.getElementById('hana-skin-toggle').onclick = () => {
    localStorage.setItem('hanaSkinOff', skinOn() ? '1' : '0');
    paintToggles();
  };
  document.getElementById('hana-sound-toggle').onclick = () => {
    localStorage.setItem('hanaSoundOff', soundOn() ? '1' : '0');
    paintToggles();
    if (soundOn()) unlock();
  };
  paintToggles();

  let audio;
  function unlock() {
    if (!audio) audio = new AudioContext();
    if (audio.state === 'suspended') audio.resume();
  }
  window.addEventListener('pointerdown', unlock, { once: false, passive: true });

  function chime(kind) {
    if (!soundOn()) return;
    unlock();
    if (!audio || audio.state !== 'running') return;
    const now = audio.currentTime;
    const notes = kind === 'mail' ? [523.25, 659.25, 783.99] : [739.99, 932.33, 1174.66];
    notes.forEach((freq, i) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = i === 2 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      const t = now + i * 0.07;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.06, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  }

  const LABEL = {
    'Reply to mail': 'Почта',
    'Reply to message': 'Сообщение',
    'Liked/Winked paid': 'Лайк платный',
    'Liked/Winked': 'Лайк',
    'Winked': 'Винк'
  };
  function kindOf(raw) {
    if (/mail/i.test(raw)) return 'mail';
    if (/message/i.test(raw)) return 'message';
    if (/like|wink/i.test(raw)) return 'like';
    return 'other';
  }
  function clarify(on) {
    document.querySelectorAll('[data-testid="task-card"]').forEach((card) => {
      const el = card.querySelector('[data-testid="task-label-block-label"]');
      if (!el) return;
      const raw = el.getAttribute('data-hana-raw') || el.textContent.trim();
      if (!el.getAttribute('data-hana-raw')) el.setAttribute('data-hana-raw', raw);
      const next = on ? (LABEL[raw] || raw) : raw;
      if (el.textContent !== next) el.textContent = next;
      card.dataset.hanaKind = kindOf(raw);
    });
  }

  const seen = new Set();
  let armed = false;
  function scan(play) {
    if (skinOn()) clarify(true);
    const cards = document.querySelectorAll('[data-testid="task-card"]');
    cards.forEach((card) => {
      const labelEl = card.querySelector('[data-testid="task-label-block-label"]');
      const label = (labelEl?.getAttribute('data-hana-raw') || labelEl?.textContent || '').trim();
      const names = [...card.querySelectorAll('[data-testid="user-badge-profile-name"]')].map((n) => n.textContent.trim()).join('|');
      const preview = (card.querySelector('[data-testid="task-card-preview"]')?.textContent || '').trim().slice(0, 80);
      const key = label + '|' + names + '|' + preview;
      if (seen.has(key)) return;
      seen.add(key);
      if (!play) return;
      if (/^reply to mail$/i.test(label)) {
        card.classList.add('hana-ping');
        chime('mail');
      } else if (/^reply to message$/i.test(label)) {
        card.classList.add('hana-ping');
        chime('message');
      }
    });
  }
  function boot() {
    scan(false);
    armed = true;
    const root = document.querySelector('[data-testid="tasks-panel"]') || document.body;
    const obs = new MutationObserver(() => {
      if (armed) scan(true);
    });
    obs.observe(root, { childList: true, subtree: true });
  }
  if (document.querySelector('[data-testid="tasks-panel"]')) boot();
  else {
    const wait = new MutationObserver(() => {
      if (document.querySelector('[data-testid="tasks-panel"]')) {
        wait.disconnect();
        boot();
      }
    });
    wait.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
