// Messenger skin for helper-app.com. Does not click tasks.
// Does not rename Chat / Active — the radar still reads those labels.
(function () {
  if (window.__HANA_SKIN__) return;
  window.__HANA_SKIN__ = true;

  const CSS = `
    html, :root, body {
      --bg-primary: 262 32% 7% !important;
      --bg-secondary: 262 28% 9% !important;
      --bg-tertiary: 262 18% 14% !important;
      --bg-input: 262 20% 10% !important;
      --bg-card: 262 22% 11% !important;
      --bg-menu-item: 262 16% 16% !important;
      --bg-user-chat: 338 72% 62% !important;
      --bg-table-line: 262 14% 16% !important;
      --bg-dropdown-hover: 262 16% 18% !important;
      --bg-back: 262 32% 6% !important;
      --bg-comment-card: 262 18% 15% !important;
      --text-primary: 30 33% 96% !important;
      --text-secondary: 280 14% 78% !important;
      --text-tertiary: 276 10% 64% !important;
      --text-disabled: 270 8% 46% !important;
      --border-primary: 0 0% 100% / 0 !important;
      --border-secondary: 0 0% 100% / 0 !important;
      --border-tertiary: 0 0% 100% / 0 !important;
      --primary: 338 86% 72% !important;
      --secondary: 270 18% 78% !important;
      --tertiary: 30 30% 96% !important;
      --ring: 338 70% 70% !important;
      --violet: 268 40% 74% !important;
      --white-on-the-dark-bg: 30 33% 96% !important;
      --icon-color-primary: 30, 30%, 94%, 100% !important;
      --icon-color-secondary: 280, 12%, 74%, 100% !important;
      --icon-color-tertiary: 338 70% 74% !important;
      --icon-color-disabled: 270, 8%, 42%, 100% !important;
      --task-card-bg: transparent !important;
      --task-color-mail: #9ec0ea !important;
      --task-gradient-mail: transparent !important;
      --task-color-reply: #e7b4ff !important;
      --task-gradient-reply: transparent !important;
      --task-color-like-wink: #ffc4a8 !important;
      --task-gradient-like-wink: transparent !important;
      --task-color-vip: #ffb0c8 !important;
      --task-gradient-vip: transparent !important;
      --task-color-premium: #d7c4ff !important;
      --task-gradient-premium: transparent !important;
      --task-color-system: #b7e0c8 !important;
      --task-gradient-system: transparent !important;
      --task-color-resend: #c8e0a4 !important;
      --task-gradient-resend: transparent !important;
      --task-color-like-wink-paid: #ffb0c8 !important;
      --task-gradient-like-wink-paid: transparent !important;
      --task-accent-overdue: #ffb4b4 !important;
      --task-danger: #ffb4b4 !important;
      --task-danger-text: #fff1f1 !important;
      --gradients-danger: none !important;
      --gradients-successful: none !important;
      --gradients-attention: none !important;
      --gradients-info: none !important;
      --note-text-default: #f6efe8 !important;
      --bg-custom-disable-btn-color: 262, 12%, 22%, 40% !important;
    }
    html, body {
      background: #100c18 !important;
      color: #f6efe8 !important;
    }
    body {
      font-family: "Segoe UI", "Hiragino Maru Gothic ProN", "Yu Gothic UI", sans-serif !important;
      background:
        radial-gradient(900px 520px at 50% 42%, rgba(255,120,170,.28), transparent 58%),
        radial-gradient(700px 420px at 62% 38%, rgba(120,90,255,.22), transparent 60%),
        radial-gradient(500px 300px at 40% 55%, rgba(255,190,140,.16), transparent 62%),
        linear-gradient(180deg, #161022 0%, #24162e 42%, #120e1c 100%) !important;
    }
    [data-testid="navigation-logo-link"] {
      position: absolute !important;
      width: 0 !important;
      min-width: 0 !important;
      height: 0 !important;
      overflow: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }
    [data-testid="navigation-logo-link"]::after { content: none !important; }
    header, [class*="bg-bg-secondary"] {
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .hana-balance {
      border: 0 !important;
      background: transparent !important;
      box-shadow: none !important;
      color: #fff7fb !important;
      font-weight: 750 !important;
      font-size: 22px !important;
      letter-spacing: -0.03em !important;
      padding: 0 8px !important;
      animation: hanaBal 2.8s ease-in-out infinite;
    }
    @keyframes hanaBal {
      0%, 100% { text-shadow: 0 0 0 transparent; transform: translateY(0); }
      50% { text-shadow: 0 0 18px rgba(255,140,180,.85); transform: translateY(-1px); }
    }
    .hana-cal {
      border: 0 !important;
      background: transparent !important;
      box-shadow: none !important;
      color: #f3e7ff !important;
      font-weight: 650 !important;
      animation: hanaCal 3.6s ease-in-out infinite;
    }
    @keyframes hanaCal {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-2px); }
    }
    .hana-row { background: transparent !important; gap: 0 !important; }
    .hana-col, .hana-stage, .hana-nav {
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    [data-testid="tasks-panel"] {
      background: linear-gradient(180deg, rgba(12,9,20,.28), rgba(12,9,20,.08)) !important;
      box-shadow: none !important;
      border: 0 !important;
    }
    .hana-dialogs {
      background: linear-gradient(180deg, rgba(12,9,20,.22), rgba(12,9,20,.05)) !important;
    }
    [data-testid="task-card"],
    [data-testid="conversation-list-item"] {
      background: transparent !important;
      color: #f6efe8 !important;
      border: 0 !important;
      border-radius: 18px !important;
      box-shadow: none !important;
      outline: none !important;
      transition: background .22s ease, transform .22s ease !important;
    }
    [data-testid="task-card"] {
      margin: 4px 8px !important;
      background: rgba(255,255,255,.045) !important;
    }
    [data-testid="task-card"][data-hana-kind="mail"] { background: rgba(158,192,234,.12) !important; }
    [data-testid="task-card"][data-hana-kind="message"] { background: rgba(231,180,255,.12) !important; }
    [data-testid="task-card"][data-hana-kind="like"] { background: rgba(255,180,150,.12) !important; }
    [data-testid="task-card"].hana-ping { animation: hanaIn .7s ease both; }
    @keyframes hanaIn {
      from { opacity: 0; transform: translateY(10px) scale(.98); }
      to { opacity: 1; transform: none; }
    }
    [data-testid="conversation-list-item"] {
      margin: 1px 6px !important;
      animation: hanaIn .45s ease both;
    }
    [data-testid="conversation-list-item"]:hover,
    [data-testid="task-card"]:hover {
      background: rgba(255,140,180,.16) !important;
      transform: translateX(4px);
    }
    [data-testid="dialogs-list"] { background: transparent !important; }
    .hana-stage.hana-empty,
    .hana-stage.hana-empty * {
      background: transparent !important;
      background-image: none !important;
      box-shadow: none !important;
      border-color: transparent !important;
    }
    .hana-empty-label {
      color: #fff !important;
      font-weight: 650 !important;
      text-shadow: 0 8px 28px rgba(0,0,0,.55) !important;
      background: transparent !important;
    }
    [class*="bg-bg-user-chat"] {
      background: linear-gradient(180deg, #ff9cbc, #f06d98) !important;
      color: #2a1020 !important;
      border: 0 !important;
      border-radius: 18px 18px 6px 18px !important;
      box-shadow: 0 8px 24px rgba(240,109,152,.25) !important;
    }
    [class*="bg-bg-comment"] {
      background: rgba(255,255,255,.08) !important;
      color: #f6efe8 !important;
      border: 0 !important;
      border-radius: 18px 18px 18px 6px !important;
    }
    input, textarea, [role="combobox"], .cm-content {
      background: rgba(255,255,255,.06) !important;
      color: #f6efe8 !important;
      border: 0 !important;
      border-radius: 18px !important;
      box-shadow: none !important;
    }
    button, [role="button"] {
      border-radius: 999px !important;
      box-shadow: none !important;
      transition: transform .15s ease, background .2s ease !important;
    }
    button:active, [role="button"]:active { transform: scale(.96); }
    header button, header [role="button"], [data-testid="tasks-panel"] button {
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      color: #f6efe8 !important;
    }
    [data-testid="select-dialog-type-trigger"],
    [data-testid="select-dialog-state-trigger"] {
      background: transparent !important;
      color: #d9cfe6 !important;
      border: 0 !important;
      box-shadow: none !important;
      font-weight: 700 !important;
    }
    [data-testid="select-dialog-type-trigger"].hana-on,
    [data-testid="select-dialog-state-trigger"].hana-on {
      color: #fff !important;
      background: rgba(255,122,162,.28) !important;
      animation: hanaTab 2.6s ease-in-out infinite;
    }
    @keyframes hanaTab {
      0%, 100% { box-shadow: 0 0 0 0 rgba(255,122,162,0); }
      50% { box-shadow: 0 0 0 6px rgba(255,122,162,.12); }
    }
    [data-testid="dialog-footer-form-send-btn"],
    [data-testid="mail-footer-send-btn"] {
      background: linear-gradient(180deg, #ffb0c8, #f06d98) !important;
      color: #2a1020 !important;
      border: 0 !important;
      border-radius: 999px !important;
      font-weight: 750 !important;
    }
    aside, nav, aside a, nav a, aside button, nav button {
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    #hana-dock {
      position: fixed;
      left: 14px;
      bottom: 14px;
      display: flex;
      gap: 8px;
      z-index: 2147483000;
    }
    #hana-dock button {
      border: 0;
      background: rgba(16,12,24,.55);
      color: #f6efe8;
      backdrop-filter: blur(12px);
      border-radius: 999px;
      padding: 8px 12px;
      font: 650 12px "Segoe UI", sans-serif;
      cursor: pointer;
    }
    @media (prefers-reduced-motion: reduce) {
      .hana-balance, .hana-cal,
      [data-testid="task-card"].hana-ping,
      [data-testid="conversation-list-item"],
      .hana-on { animation: none; }
    }
  `;

  const style = document.createElement("style");
  style.id = "hana-skin";
  style.textContent = CSS;
  document.documentElement.appendChild(style);

  const dock = document.createElement("div");
  dock.id = "hana-dock";
  dock.innerHTML = '<button type="button" id="hana-skin-toggle">вид</button><button type="button" id="hana-sound-toggle">звук</button>';
  document.body.appendChild(dock);

  const skinOn = () => localStorage.getItem("hanaSkinOff") !== "1";
  const soundOn = () => localStorage.getItem("hanaSoundOff") !== "1";

  function paintToggles() {
    const on = skinOn();
    style.disabled = !on;
    document.getElementById("hana-skin-toggle").textContent = on ? "вид: мессенджер" : "вид: как было";
    document.getElementById("hana-sound-toggle").textContent = soundOn() ? "звук вкл" : "звук выкл";
    clarify(on);
    dress(on);
  }
  document.getElementById("hana-skin-toggle").onclick = () => {
    localStorage.setItem("hanaSkinOff", skinOn() ? "1" : "0");
    paintToggles();
  };
  document.getElementById("hana-sound-toggle").onclick = () => {
    localStorage.setItem("hanaSoundOff", soundOn() ? "1" : "0");
    paintToggles();
    if (soundOn()) playChime();
  };

  const clipUrl = self.HANA_SOUND || "";
  function playChime() {
    if (!soundOn() || !clipUrl) return;
    const clip = new Audio(clipUrl);
    clip.volume = 0.95;
    clip.play().catch(() => {});
  }
  window.addEventListener("pointerdown", () => {
    if (!clipUrl) return;
    const warm = new Audio(clipUrl);
    warm.volume = 0;
    warm.play().then(() => warm.pause()).catch(() => {});
  }, { once: true, passive: true });
  function chime() { playChime(); }

  const LABEL = {
    "Reply to mail": "Почта",
    "Reply to message": "Сообщение",
    "Liked/Winked paid": "Лайк платный",
    "Liked/Winked": "Лайк",
    Winked: "Винк"
  };
  function kindOf(raw) {
    if (/mail/i.test(raw)) return "mail";
    if (/message/i.test(raw)) return "message";
    if (/like|wink/i.test(raw)) return "like";
    return "other";
  }
  function clarify(on) {
    document.querySelectorAll('[data-testid="task-card"]').forEach((card) => {
      const el = card.querySelector('[data-testid="task-label-block-label"]');
      if (!el) return;
      const raw = el.getAttribute("data-hana-raw") || el.textContent.trim();
      if (!el.getAttribute("data-hana-raw")) el.setAttribute("data-hana-raw", raw);
      const next = on ? LABEL[raw] || raw : raw;
      if (el.textContent !== next) el.textContent = next;
      card.dataset.hanaKind = kindOf(raw);
    });
  }
  function dress(on) {
    if (!on) return;
    const header = document.querySelector("header");
    if (header) {
      header.querySelectorAll("button, [role='button']").forEach((el) => {
        const t = (el.innerText || "").replace(/\s+/g, " ").trim();
        el.classList.toggle("hana-balance", /\$\s*\d/.test(t));
        el.classList.toggle("hana-cal", /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/i.test(t) && /\d/.test(t));
      });
    }
    const state = document.querySelector('[data-testid="select-dialog-state-trigger"]');
    const type = document.querySelector('[data-testid="select-dialog-type-trigger"]');
    if (state) state.classList.toggle("hana-on", /\bActive\b/i.test(state.innerText || ""));
    if (type) type.classList.toggle("hana-on", /^Chat\b/i.test((type.innerText || "").trim()));
    const tasks = document.querySelector('[data-testid="tasks-panel"]');
    const list = document.querySelector('[data-testid="dialogs-list"]');
    if (tasks && list) {
      const row = tasks.parentElement;
      if (row) {
        row.classList.add("hana-row");
        let dialogsCol = list;
        while (dialogsCol.parentElement && dialogsCol.parentElement !== row) dialogsCol = dialogsCol.parentElement;
        dialogsCol.classList.add("hana-dialogs");
        [...row.children].forEach((child) => {
          if (child === tasks || child === dialogsCol) child.classList.add("hana-col");
          else child.classList.add("hana-stage");
        });
      }
    }
    document.querySelectorAll(".hana-stage").forEach((stage) => {
      const label = [...stage.querySelectorAll("p, span, div, h1, h2, h3")].find((el) => {
        const t = (el.textContent || "").trim();
        return /no selected dialogs/i.test(t) && t.length < 80;
      });
      stage.classList.toggle("hana-empty", !!label);
      if (label) label.classList.add("hana-empty-label");
    });
  }

  const seen = new Set();
  let armed = false;
  function scan(play) {
    if (skinOn()) {
      clarify(true);
      dress(true);
    }
    document.querySelectorAll('[data-testid="task-card"]').forEach((card) => {
      const labelEl = card.querySelector('[data-testid="task-label-block-label"]');
      const label = (labelEl?.getAttribute("data-hana-raw") || labelEl?.textContent || "").trim();
      const names = [...card.querySelectorAll('[data-testid="user-badge-profile-name"]')].map((n) => n.textContent.trim()).join("|");
      const preview = (card.querySelector('[data-testid="task-card-preview"]')?.textContent || "").trim().slice(0, 80);
      const key = label + "|" + names + "|" + preview;
      if (seen.has(key)) return;
      seen.add(key);
      if (!play) return;
      if (/^reply to mail$/i.test(label)) {
        card.classList.add("hana-ping");
        chime();
      } else if (/^reply to message$/i.test(label)) {
        card.classList.add("hana-ping");
        chime();
      }
    });
  }
  let dressQueued = false;
  function dressSoon() {
    if (dressQueued) return;
    dressQueued = true;
    requestAnimationFrame(() => {
      dressQueued = false;
      if (skinOn()) dress(true);
    });
  }
  function boot() {
    scan(false);
    armed = true;
    const root = document.querySelector('[data-testid="tasks-panel"]') || document.body;
    new MutationObserver(() => {
      if (armed) scan(true);
    }).observe(root, { childList: true, subtree: true });
    new MutationObserver(() => dressSoon()).observe(document.body, { childList: true, subtree: true });
  }
  paintToggles();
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
