// Messenger skin for helper-app.com. Does not click tasks.
// Does not rename Chat / Active — the radar still reads those labels.
(function () {
  if (window.__HANA_SKIN__) return;
  window.__HANA_SKIN__ = true;

  const font500 = chrome.runtime.getURL("manrope-500.ttf");
  const font700 = chrome.runtime.getURL("manrope-700.ttf");

  const CSS = `
    @font-face {
      font-family: "Hana Sans";
      src: url("${font500}") format("truetype");
      font-weight: 500;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: "Hana Sans";
      src: url("${font700}") format("truetype");
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }
    html, :root, body {
      --bg-primary: 210 28% 8% !important;
      --bg-secondary: 210 24% 13% !important;
      --bg-tertiary: 210 22% 16% !important;
      --bg-input: 210 24% 11% !important;
      --bg-card: 210 28% 14% !important;
      --bg-menu-item: 210 18% 18% !important;
      --bg-user-chat: 209 47% 32% !important;
      --bg-table-line: 210 14% 18% !important;
      --bg-dropdown-hover: 210 20% 20% !important;
      --bg-back: 210 32% 7% !important;
      --bg-comment-card: 210 24% 15% !important;
      --text-primary: 210 20% 96% !important;
      --text-secondary: 207 14% 70% !important;
      --text-tertiary: 207 12% 58% !important;
      --text-disabled: 210 8% 42% !important;
      --border-primary: 0 0% 100% / 0 !important;
      --border-secondary: 0 0% 100% / 0 !important;
      --border-tertiary: 0 0% 100% / 0 !important;
      --primary: 211 55% 58% !important;
      --secondary: 207 16% 72% !important;
      --tertiary: 210 20% 96% !important;
      --ring: 211 55% 58% !important;
      --violet: 211 40% 62% !important;
      --white-on-the-dark-bg: 210 20% 96% !important;
      --icon-color-primary: 210, 20%, 94%, 100% !important;
      --icon-color-secondary: 207, 12%, 68%, 100% !important;
      --icon-color-tertiary: 211 55% 62% !important;
      --icon-color-disabled: 210, 8%, 40%, 100% !important;
      --task-card-bg: transparent !important;
      --task-color-mail: #8ec5ff !important;
      --task-gradient-mail: transparent !important;
      --task-color-reply: #9fd0ff !important;
      --task-gradient-reply: transparent !important;
      --task-color-like-wink: #7dbeff !important;
      --task-gradient-like-wink: transparent !important;
      --task-color-vip: #6ab2f2 !important;
      --task-gradient-vip: transparent !important;
      --task-color-premium: #b9d7f5 !important;
      --task-gradient-premium: transparent !important;
      --task-color-system: #8fbfa8 !important;
      --task-gradient-system: transparent !important;
      --task-color-resend: #9ec7e8 !important;
      --task-gradient-resend: transparent !important;
      --task-color-like-wink-paid: #6ab2f2 !important;
      --task-gradient-like-wink-paid: transparent !important;
      --task-accent-overdue: #ffb4b4 !important;
      --task-danger: #ffb4b4 !important;
      --task-danger-text: #fff1f1 !important;
      --gradients-danger: none !important;
      --gradients-successful: none !important;
      --gradients-attention: none !important;
      --gradients-info: none !important;
      --note-text-default: #e7eef6 !important;
      --bg-custom-disable-btn-color: 210, 12%, 22%, 40% !important;
    }

    html, body, button, input, textarea, select, [role="button"] {
      font-family: "Hana Sans", "Segoe UI", sans-serif !important;
    }
    html, body {
      background: #0e1621 !important;
      color: #e7eef6 !important;
    }
    body {
      background: #0e1621 !important;
      background-color: #0e1621 !important;
      font-size: 15px !important;
      line-height: 1.45 !important;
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
      background: #17212b !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    header {
      backdrop-filter: none !important;
    }

    .hana-balance {
      border: 0 !important;
      background: transparent !important;
      box-shadow: none !important;
      color: #e7eef6 !important;
      font-weight: 700 !important;
      font-size: 16px !important;
      letter-spacing: 0 !important;
      padding: 0 8px !important;
      animation: none !important;
    }
    @keyframes hanaBal {
      0%, 100% { text-shadow: 0 0 0 transparent; transform: translateY(0); }
      50% { text-shadow: 0 0 18px rgba(255,140,180,.85); transform: translateY(-1px); }
    }
    .hana-cal {
      border: 0 !important;
      background: transparent !important;
      box-shadow: none !important;
      color: #8ec5ff !important;
      font-weight: 650 !important;
      letter-spacing: 0 !important;
      animation: none !important;
    }
    @keyframes hanaCal {
      0%, 100% { transform: translateY(0); filter: saturate(1); }
      50% { transform: translateY(-2px); filter: saturate(1.25); }
    }

    .hana-row {
      background: #0e1621 !important;
      gap: 0 !important;
    }
    .hana-col {
      background: #17212b !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .hana-stage {
      background: #0e1621 !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .hana-nav {
      background: #17212b !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    [data-testid="tasks-panel"] {
      background: #17212b !important;
      box-shadow: none !important;
      border: 0 !important;
    }
    .hana-dialogs {
      background: #17212b !important;
      min-height: 0 !important;
      padding-bottom: 8px !important;
    }
    [data-testid="dialogs-list"] {
      background: transparent !important;
      overflow-y: auto !important;
      max-height: calc(100vh - 132px) !important;
      padding-bottom: 96px !important;
      scroll-padding-bottom: 96px !important;
    }

    [data-testid="task-card"],
    [data-testid="conversation-list-item"] {
      background: transparent !important;
      color: #e7eef6 !important;
      border: 0 !important;
      border-radius: 12px !important;
      box-shadow: none !important;
      outline: none !important;
    }
    [data-testid="task-card"] {
      margin: 6px 10px !important;
      background: #202b36 !important;
      padding: 10px 12px !important;
    }
    [data-testid="task-card"][data-hana-kind="mail"] { background: #243447 !important; }
    [data-testid="task-card"][data-hana-kind="message"] { background: #1e3344 !important; }
    [data-testid="task-card"][data-hana-kind="like"] { background: #20303c !important; }
    [data-testid="conversation-list-item"] {
      margin: 0 !important;
      border-radius: 0 !important;
      animation: none !important;
    }
    [data-testid="conversation-list-item-ru-name"] {
      font-weight: 700 !important;
      font-size: 15px !important;
      letter-spacing: -0.02em !important;
      color: #fff !important;
    }
    [data-testid="conversation-list-item-tu-name"] {
      color: #7f95a8 !important;
      font-size: 12px !important;
      font-weight: 500 !important;
    }
    [data-testid="conversation-list-item"]:hover,
    [data-testid="task-card"]:hover {
      background: #243140 !important;
    }
    [data-testid="conversation-list-item"][aria-selected="true"],
    [data-testid="conversation-list-item"][aria-current="true"] {
      background: #2b5278 !important;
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
      letter-spacing: .01em !important;
      text-shadow: 0 8px 28px rgba(0,0,0,.55) !important;
      background: transparent !important;
    }

    [class*="bg-bg-user-chat"] {
      background: #2b5278 !important;
      color: #fff !important;
      border: 0 !important;
      border-radius: 16px 16px 4px 16px !important;
      box-shadow: none !important;
    }
    [class*="bg-bg-comment"] {
      background: #182533 !important;
      color: #e7eef6 !important;
      border: 0 !important;
      border-radius: 16px 16px 16px 4px !important;
      max-width: min(680px, 82%) !important;
      margin-right: auto !important;
      padding: 8px 12px 4px !important;
      line-height: 1.45 !important;
      font-size: 15px !important;
    }

    input, textarea, [role="combobox"], .cm-content {
      background: #242f3d !important;
      color: #e7eef6 !important;
      border: 0 !important;
      border-radius: 20px !important;
      box-shadow: none !important;
      font-size: 15px !important;
    }
    button, [role="button"] {
      border-radius: 10px !important;
      box-shadow: none !important;
      font-weight: 600 !important;
    }

    header button,
    header [role="button"] {
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      color: #e7eef6 !important;
    }
    [data-testid="tasks-panel"] button {
      background: transparent !important;
      border: 0 !important;
      color: #e7eef6 !important;
    }
    [data-testid="select-dialog-type-trigger"],
    [data-testid="select-dialog-state-trigger"] {
      background: #242f3d !important;
      color: #c5d5e4 !important;
      border: 0 !important;
      box-shadow: none !important;
      font-weight: 700 !important;
      border-radius: 10px !important;
      margin-left: 6px !important;
    }
    [data-testid="select-dialog-type-trigger"].hana-on,
    [data-testid="select-dialog-state-trigger"].hana-on {
      color: #fff !important;
      background: #2b5278 !important;
      animation: none !important;
    }
    @keyframes hanaTab {
      0%, 100% { box-shadow: 0 0 0 0 rgba(255,122,162,0); }
      50% { box-shadow: 0 0 0 6px rgba(255,122,162,.12); }
    }

    [data-testid="dialog-footer-form-send-btn"],
    [data-testid="mail-footer-send-btn"] {
      background: #5288c1 !important;
      color: #fff !important;
      border: 0 !important;
      border-radius: 12px !important;
      font-weight: 700 !important;
      min-width: 72px !important;
      margin-left: 8px !important;
    }

    [data-testid="dialog-message"] {
      align-items: stretch !important;
    }
    [data-testid="dialog-message"] .bg-bg-card.dialog-font-size,
    [data-testid="dialog-message"] .bg-bg-user-chat.dialog-font-size,
    .break-words.bg-bg-card,
    .break-words.bg-bg-user-chat {
      width: fit-content !important;
      max-width: min(560px, 100%) !important;
      word-break: normal !important;
      overflow-wrap: break-word !important;
      white-space: pre-wrap !important;
      line-height: 1.45 !important;
      padding: 8px 12px !important;
      box-shadow: none !important;
    }
    [data-testid="dialog-message"] .bg-bg-card.dialog-font-size,
    .break-words.bg-bg-card {
      background: #182533 !important;
      color: #e7eef6 !important;
      border-radius: 16px 16px 16px 4px !important;
    }
    [data-testid="dialog-message"] .bg-bg-user-chat.dialog-font-size,
    .break-words.bg-bg-user-chat {
      background: #2b5278 !important;
      color: #fff !important;
      border-radius: 16px 16px 4px 16px !important;
    }
    [data-testid="dialogs-list"],
    [data-testid="dialogs-list"] *,
    .overflow-auto,
    .overflow-y-auto {
      scrollbar-width: thin;
      scrollbar-color: #3e5770 transparent;
    }
    [data-testid="dialogs-list"]::-webkit-scrollbar,
    .overflow-auto::-webkit-scrollbar,
    .overflow-y-auto::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    [data-testid="dialogs-list"]::-webkit-scrollbar-thumb,
    .overflow-auto::-webkit-scrollbar-thumb,
    .overflow-y-auto::-webkit-scrollbar-thumb {
      background: #3e5770;
      border-radius: 99px;
    }
    [data-testid="dialogs-list"]::-webkit-scrollbar-track,
    .overflow-auto::-webkit-scrollbar-track,
    .overflow-y-auto::-webkit-scrollbar-track {
      background: transparent;
    }

    #hana-dock { display: contents; }
    #hana-skin-toggle,
    #hana-sound-toggle {
      position: fixed;
      z-index: 2147483000;
      border: 0;
      background: #2b5278;
      color: #fff;
      border-radius: 10px;
      padding: 7px 12px;
      font: 700 12px "Hana Sans", "Segoe UI", sans-serif;
      cursor: pointer;
    }
    #hana-skin-toggle { top: 10px; left: 14px; }
    #hana-sound-toggle { top: 10px; right: 14px; background: #243140; }
    @media (prefers-reduced-motion: reduce) {
      .hana-balance, .hana-cal,
      [data-testid="task-card"].hana-ping,
      [data-testid="conversation-list-item"],
      [data-testid="select-dialog-type-trigger"].hana-on,
      [data-testid="select-dialog-state-trigger"].hana-on { animation: none; }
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
    document.body.classList.toggle("hana-skin-off", !on);
    document.getElementById("hana-skin-toggle").textContent = on ? "вид: Telegram" : "вид: как было";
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

  const clipUrl = chrome.runtime.getURL("hana.mp3");
  function playChime() {
    if (!soundOn()) return;
    const clip = new Audio(clipUrl);
    clip.volume = 0.95;
    clip.play().catch(() => {});
  }
  window.addEventListener("pointerdown", () => {
    const warm = new Audio(clipUrl);
    warm.volume = 0;
    warm.play().then(() => warm.pause()).catch(() => {});
  }, { once: true, passive: true });

  function chime() {
    playChime();
  }

  const LABEL = {
    "Reply to mail": "Почта",
    "Reply to message": "Сообщение",
    "Liked/Winked paid": "Лайк платный",
    "Liked/Winked": "Лайк",
    Winked: "Винк",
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
        chime("mail");
      } else if (/^reply to message$/i.test(label)) {
        card.classList.add("hana-ping");
        chime("message");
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
