// Restyles helper-app.com. Does not click tasks. Chimes only on new
// "Reply to mail" and "Reply to message" cards.
(function () {
  if (window.__HANA_SKIN__) return;
  window.__HANA_SKIN__ = true;

  const CSS = `
    html, :root, body {
      --bg-primary: 34 46% 96% !important;
      --bg-secondary: 30 38% 93% !important;
      --bg-tertiary: 28 32% 90% !important;
      --bg-input: 32 40% 95% !important;
      --bg-card: 36 55% 98% !important;
      --bg-menu-item: 32 34% 92% !important;
      --bg-user-chat: 350 42% 92% !important;
      --bg-table-line: 30 24% 88% !important;
      --bg-dropdown-hover: 350 36% 90% !important;
      --bg-back: 34 46% 96% !important;
      --bg-comment-card: 350 62% 90% !important;
      --text-primary: 18 28% 16% !important;
      --text-secondary: 16 14% 32% !important;
      --text-tertiary: 18 12% 28% !important;
      --text-disabled: 20 8% 48% !important;
      --border-primary: 22 18% 74% !important;
      --border-secondary: 24 16% 82% !important;
      --border-tertiary: 20 12% 62% !important;
      --primary: 352 32% 42% !important;
      --secondary: 18 28% 38% !important;
      --tertiary: 18 22% 16% !important;
      --ring: 352 28% 48% !important;
      --violet: 352 22% 40% !important;
      --white-on-the-dark-bg: 22 24% 16% !important;
      --icon-color-primary: 22, 22%, 18%, 100% !important;
      --icon-color-secondary: 22, 16%, 28%, 100% !important;
      --icon-color-tertiary: 352 28% 42% !important;
      --icon-color-disabled: 20, 8%, 52%, 100% !important;
      --task-card-bg: #fffaf4 !important;
      --task-color-mail: #3f86b0 !important;
      --task-gradient-mail: #c5dff0 !important;
      --task-color-reply: #6a62b0 !important;
      --task-gradient-reply: #ddd6f3 !important;
      --task-color-like-wink: #e08a6a !important;
      --task-gradient-like-wink: #f8d8cc !important;
      --task-color-vip: #c45b62 !important;
      --task-gradient-vip: #f3c9cc !important;
      --task-color-premium: #a15b98 !important;
      --task-gradient-premium: #f0d0ea !important;
      --task-color-system: #3f8f78 !important;
      --task-gradient-system: #d5efe6 !important;
      --task-color-resend: #6a8f4e !important;
      --task-gradient-resend: #e3efd4 !important;
      --task-color-like-wink-paid: #c46b8a !important;
      --task-gradient-like-wink-paid: #f8d5e2 !important;
      --task-accent-overdue: #c45b62 !important;
      --task-danger: #c45b62 !important;
      --task-danger-text: #3a2a24 !important;
      --gradients-danger: linear-gradient(90deg, #f6d9d6 0%, #fffaf4 72%) !important;
      --gradients-successful: linear-gradient(90deg, #dcead8 0%, #fffaf4 72%) !important;
      --gradients-attention: linear-gradient(90deg, #f3e4c4 0%, #fffaf4 72%) !important;
      --gradients-info: linear-gradient(90deg, #d5e4f0 0%, #fffaf4 72%) !important;
      --note-text-default: #2c241e !important;
      --bg-custom-disable-btn-color: 30, 20%, 88%, 100% !important;
    }
    html, body {
      background: #f6f0e8 !important;
      color: #2c241e !important;
    }
    body {
      font-family: "Yu Gothic", "Hiragino Sans", "Segoe UI", sans-serif !important;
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
      color: #8d3f4e;
      font-weight: 700;
      letter-spacing: 0.22em;
      font-size: 15px;
      text-transform: lowercase;
    }
    header, [class*="bg-bg-secondary"] {
      background: linear-gradient(180deg, #fffaf6, #f3e7dc) !important;
      border-color: rgba(120, 78, 62, 0.16) !important;
    }
    [data-testid="tasks-panel"] {
      background:
        linear-gradient(180deg, rgba(255,250,246,0.4), rgba(243,231,220,0.55)),
        #f7f1ea !important;
      box-shadow: inset -1px 0 0 rgba(120, 78, 62, 0.12);
    }
    [data-testid="task-card"],
    [data-testid="conversation-list-item"] {
      border-radius: 16px !important;
      box-shadow: 0 8px 18px rgba(70, 40, 28, 0.05) !important;
      border: 1px solid rgba(120, 78, 62, 0.1) !important;
    }
    [data-testid="task-card"].hana-ping {
      animation: hanaPulse 1.1s ease-in-out 3;
      outline: 1px solid rgba(141, 63, 78, 0.45);
    }
    @keyframes hanaPulse {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-1px); background: #fff5f6 !important; }
    }
    [data-testid="dialogs-list"] {
      background: transparent !important;
    }
    input, textarea, [role="combobox"], .cm-content {
      background: #fffaf6 !important;
      color: #2c241e !important;
      border-radius: 12px !important;
    }
    [data-testid="dialog-footer-form-send-btn"],
    [data-testid="mail-footer-send-btn"] {
      background: #8d3f4e !important;
      color: #fffaf6 !important;
      border-radius: 12px !important;
    }
    #hana-petals, #hana-dock {
      position: fixed;
      pointer-events: none;
      z-index: 2147483000;
    }
    #hana-petals { inset: 0; overflow: hidden; }
    .hana-petal {
      position: absolute;
      top: -12px;
      width: 9px;
      height: 12px;
      border-radius: 80% 0 80% 0;
      background: rgba(196, 112, 128, 0.55);
      animation: hanaFall linear infinite;
    }
    @keyframes hanaFall {
      0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
      12% { opacity: 0.85; }
      100% { transform: translateY(105vh) rotate(220deg); opacity: 0.15; }
    }
    #hana-dock {
      left: 14px;
      bottom: 14px;
      display: flex;
      gap: 6px;
      pointer-events: auto;
    }
    #hana-dock button {
      border: 1px solid rgba(120, 78, 62, 0.25);
      background: rgba(255, 250, 246, 0.92);
      color: #5c3a34;
      border-radius: 999px;
      padding: 6px 10px;
      font: 600 11px "Segoe UI", sans-serif;
      cursor: pointer;
      box-shadow: 0 6px 16px rgba(70, 40, 28, 0.12);
    }
    body.hana-off #hana-petals { display: none; }
    @media (prefers-reduced-motion: reduce) {
      .hana-petal, [data-testid="task-card"].hana-ping { animation: none; }
    }
  `;

  const style = document.createElement('style');
  style.id = 'hana-skin';
  style.textContent = CSS;
  document.documentElement.appendChild(style);

  const petals = document.createElement('div');
  petals.id = 'hana-petals';
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('span');
    p.className = 'hana-petal';
    p.style.left = (i * 7 + (i % 3) * 4) + '%';
    p.style.animationDuration = (11 + (i % 5) * 2.2) + 's';
    p.style.animationDelay = (-i * 1.3) + 's';
    p.style.opacity = String(0.35 + (i % 4) * 0.12);
    if (i % 2) p.style.background = 'rgba(232, 176, 160, 0.7)';
    petals.appendChild(p);
  }
  document.body.appendChild(petals);

  const dock = document.createElement('div');
  dock.id = 'hana-dock';
  dock.innerHTML = '<button type="button" id="hana-skin-toggle">вид</button><button type="button" id="hana-sound-toggle">звук</button>';
  dock.querySelectorAll('button').forEach((btn) => {
    btn.style.cssText = 'border:1px solid rgba(120,78,62,.3);background:#fffaf6;color:#5c3a34;border-radius:999px;padding:6px 10px;font:600 11px Segoe UI,sans-serif;cursor:pointer;box-shadow:0 6px 16px rgba(70,40,28,.12)';
  });
  document.body.appendChild(dock);


  const skinOn = () => localStorage.getItem('hanaSkinOff') !== '1';
  const soundOn = () => localStorage.getItem('hanaSoundOff') !== '1';
  function paintToggles() {
    const on = skinOn();
    style.disabled = !on;
    petals.style.display = on ? '' : 'none';
    document.getElementById('hana-skin-toggle').textContent = on ? 'вид: hana' : 'вид: как было';
    document.getElementById('hana-sound-toggle').textContent = soundOn() ? 'звук вкл' : 'звук выкл';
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

  const seen = new Set();
  let armed = false;
  function scan(play) {
    const cards = document.querySelectorAll('[data-testid="task-card"]');
    cards.forEach((card) => {
      const label = (card.querySelector('[data-testid="task-label-block-label"]')?.textContent || '').trim();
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
