// Telegram-dark skin. Colors only. Does not move panels or rename Chat / Active.
(function () {
  if (window.__HANA_SKIN__) return;
  window.__HANA_SKIN__ = true;

  const CSS = `
    html, :root {
      --bg-primary: 213 40% 9% !important;
      --bg-secondary: 210 30% 13% !important;
      --bg-tertiary: 210 26% 17% !important;
      --bg-input: 214 22% 18% !important;
      --bg-card: 210 28% 20% !important;
      --bg-menu-item: 211 24% 18% !important;
      --bg-user-chat: 210 47% 32% !important;
      --bg-table-line: 213 28% 12% !important;
      --bg-dropdown-hover: 210 47% 32% !important;
      --bg-back: 213 40% 9% !important;
      --bg-comment-card: 211 32% 16% !important;
      --text-primary: 0 0% 100% !important;
      --text-secondary: 207 16% 72% !important;
      --text-tertiary: 207 12% 56% !important;
      --text-disabled: 207 8% 42% !important;
      --border-primary: 210 16% 28% !important;
      --border-secondary: 213 24% 16% !important;
      --border-tertiary: 207 14% 70% !important;
      --primary: 211 46% 54% !important;
      --secondary: 211 28% 64% !important;
      --tertiary: 0 0% 100% !important;
      --ring: 211 46% 54% !important;
      --violet: 210 47% 32% !important;
      --white-on-the-dark-bg: 0 0% 100% !important;
      --icon-color-primary: 0, 0%, 100%, 100% !important;
      --icon-color-secondary: 207, 16%, 76%, 100% !important;
      --icon-color-tertiary: 211 46% 54% !important;
      --icon-color-disabled: 207, 8%, 42%, 100% !important;
      --task-card-bg: #202b36 !important;
      --task-gradient-mail: none !important;
      --task-gradient-reply: none !important;
      --task-gradient-like-wink: none !important;
      --task-gradient-vip: none !important;
      --task-gradient-premium: none !important;
      --task-gradient-system: none !important;
      --task-gradient-resend: none !important;
      --task-gradient-like-wink-paid: none !important;
      --task-gradient-management: none !important;
      --gradients-danger: none !important;
      --gradients-successful: none !important;
      --gradients-attention: none !important;
      --gradients-info: none !important;
      --bg-custom-disable-btn-color: 211, 18%, 24%, 70% !important;
    }
    html, body {
      background: #0e1621 !important;
      color: #fff !important;
    }
    [data-testid="navigation-logo-link"] {
      font-size: 0 !important;
      color: transparent !important;
    }
    [data-testid="navigation-logo-link"] img,
    [data-testid="navigation-logo-link"] svg {
      opacity: 0 !important;
    }
    .content-body {
      background-color: #0e1621 !important;
      background-image: radial-gradient(rgba(255,255,255,.02) 1px, transparent 1px) !important;
      background-size: 18px 18px !important;
    }
    .bg-bg-user-chat {
      background-color: #2b5278 !important;
      color: #fff !important;
      border-radius: 16px 16px 4px 16px !important;
    }
    [data-testid="profile-ru-modal-trigger"],
    [data-testid="profile-tu-modal-trigger"] {
      background: transparent !important;
      border-color: transparent !important;
      box-shadow: none !important;
    }
    .hana-money, .hana-balance {
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .hana-money {
      width: auto !important;
      min-width: 0 !important;
      color: #fff !important;
      font-size: 13px !important;
      font-weight: 650 !important;
    }
    .hana-balance { color: #d5e4f2 !important; }
    [data-testid="operator-navigation-chat"] {
      background: #2b5278 !important;
      color: #fff !important;
      border-color: transparent !important;
    }
    [data-testid="operator-navigation-sendings"],
    [data-testid="operator-navigation-whats-new"],
    [data-testid="operator-navigation-more-dropdown-trigger"] {
      background: transparent !important;
      border-color: transparent !important;
      color: #8aa0b4 !important;
    }
    [data-testid="select-dialog-type-trigger"],
    [data-testid="select-dialog-state-trigger"],
    [data-testid="select-multichat-trigger"] {
      background: #242f3d !important;
      border-color: transparent !important;
      color: #d7e3ef !important;
      border-radius: 8px !important;
    }
    [data-testid="select-dialog-type-trigger"].hana-on,
    [data-testid="select-dialog-state-trigger"].hana-on {
      background: #2b5278 !important;
      color: #fff !important;
    }
    [data-testid="dialogs-search-filter-field"] {
      background: #242f3d !important;
      border-color: transparent !important;
      border-radius: 10px !important;
    }
    [data-testid="conversation-list-item"] {
      background: transparent !important;
      box-shadow: none !important;
    }
    [data-testid="conversation-list-item"]:hover {
      background: #202b36 !important;
    }
    [data-testid="conversation-list-item"].hana-current {
      background: #2b5278 !important;
    }
    [data-testid="task-card"] {
      background-color: #202b36 !important;
      background-image: none !important;
      box-shadow: none !important;
      border: 0 !important;
    }
    [data-testid="task-card"]:hover { background-color: #243244 !important; }
    [data-testid="task-card"].hana-ping { animation: hanaIn .35s ease both; }
    @keyframes hanaIn { from { opacity: .35; } to { opacity: 1; } }
    [data-testid="dialog-footer-form-send-btn"],
    [data-testid="mail-footer-send-btn"] {
      background: #5288c1 !important;
      color: #fff !important;
      border: 0 !important;
      border-radius: 8px !important;
      box-shadow: none !important;
    }
    [data-testid="dialog-footer-form-send-btn"]:hover,
    [data-testid="mail-footer-send-btn"]:hover { background: #5d96d1 !important; }
    [data-testid="emoji-btn"],
    [data-testid="sticker-btn"],
    [data-testid="media-btn"],
    [data-testid="gift-btn"],
    [data-testid="post-btn"],
    [data-testid="message-composer-translate"],
    [data-testid="handle-bookmark-btn"],
    [data-testid="handle-premium-status-btn"],
    [data-testid="handle-vip-status-btn"],
    [data-testid="handle-pin-btn"],
    [data-testid="show-notes-btn"],
    [data-testid="open-starred-messages-btn"],
    [data-testid="open-prior-connection-btn"],
    [data-testid="actions-trigger"],
    [data-testid="navigate-to-email-chat-btn"] {
      background: transparent !important;
      border-color: transparent !important;
      box-shadow: none !important;
    }
    [data-testid="emoji-btn"]:hover,
    [data-testid="sticker-btn"]:hover,
    [data-testid="media-btn"]:hover,
    [data-testid="gift-btn"]:hover,
    [data-testid="post-btn"]:hover,
    [data-testid="message-composer-translate"]:hover,
    [data-testid="handle-bookmark-btn"]:hover,
    [data-testid="handle-premium-status-btn"]:hover,
    [data-testid="handle-vip-status-btn"]:hover,
    [data-testid="handle-pin-btn"]:hover,
    [data-testid="show-notes-btn"]:hover,
    [data-testid="navigate-to-email-chat-btn"]:hover {
      background: rgba(255,255,255,.06) !important;
    }
    .message-composer-editor,
    .text-editor,
    [data-testid="dialog-footer-block"] textarea,
    [data-testid="dialog-footer-form"] textarea {
      background: #242f3d !important;
      color: #fff !important;
      border: 0 !important;
      border-radius: 12px !important;
      box-shadow: none !important;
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
      border: 0;
      background: #202b36;
      color: #d7e3ef;
      border-radius: 8px;
      padding: 6px 8px;
      font: 600 11px "Segoe UI", sans-serif;
      cursor: pointer;
    }
    @media (prefers-reduced-motion: reduce) {
      [data-testid="task-card"].hana-ping { animation: none; }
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
    document.getElementById("hana-skin-toggle").textContent = on ? "вид: тг" : "вид: как было";
    document.getElementById("hana-sound-toggle").textContent = soundOn() ? "звук вкл" : "звук выкл";
    clarify(on);
    dress();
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
  function dress() {
    const header = document.querySelector("header");
    if (header) {
      header.querySelectorAll("div, button").forEach((el) => {
        const t = (el.innerText || "").replace(/\s+/g, " ").trim();
        if (el.clientHeight > 70 || el.clientWidth > 280) return;
        el.classList.toggle("hana-money", /^Month\b/.test(t) && /Shift/.test(t));
        el.classList.toggle("hana-balance", el.getAttribute("data-testid") === "profile-user-live-balance-trigger");
      });
    }
    const state = document.querySelector('[data-testid="select-dialog-state-trigger"]');
    const type = document.querySelector('[data-testid="select-dialog-type-trigger"]');
    if (state) state.classList.toggle("hana-on", /\bActive\b/i.test(state.innerText || ""));
    if (type) type.classList.toggle("hana-on", /^Chat\b/i.test((type.innerText || "").trim()));
    const open = (location.pathname.match(/dialog_[0-9_]+/) || [""])[0];
    document.querySelectorAll('[data-testid="conversation-list-item"]').forEach((el) => {
      const uid = el.getAttribute("data-dialoguid") || el.getAttribute("data-item-id") || "";
      el.classList.toggle("hana-current", !!open && uid.indexOf(open) !== -1);
    });
  }

  const seen = new Set();
  let armed = false;
  function scan(play) {
    if (skinOn()) clarify(true);
    dress();
    document.querySelectorAll('[data-testid="task-card"]').forEach((card) => {
      const labelEl = card.querySelector('[data-testid="task-label-block-label"]');
      const label = (labelEl?.getAttribute("data-hana-raw") || labelEl?.textContent || "").trim();
      const names = [...card.querySelectorAll('[data-testid="user-badge-profile-name"]')].map((n) => n.textContent.trim()).join("|");
      const preview = (card.querySelector('[data-testid="task-card-preview"]')?.textContent || "").trim().slice(0, 80);
      const key = label + "|" + names + "|" + preview;
      if (seen.has(key)) return;
      seen.add(key);
      if (!play) return;
      if (/^reply to mail$/i.test(label) || /^reply to message$/i.test(label)) {
        card.classList.add("hana-ping");
        playChime();
      }
    });
  }
  let dressQueued = false;
  function dressSoon() {
    if (dressQueued) return;
    dressQueued = true;
    requestAnimationFrame(() => {
      dressQueued = false;
      if (skinOn()) dress();
    });
  }
  function boot() {
    scan(false);
    armed = true;
    const root = document.querySelector('[data-testid="tasks-panel"]') || document.body;
    new MutationObserver(() => { if (armed) scan(true); }).observe(root, { childList: true, subtree: true });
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
