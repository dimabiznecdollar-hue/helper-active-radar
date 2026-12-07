// Soft flat skin over one anime picture. Messages keep two colors. Does not rename Chat / Active.
(function () {
  if (window.__HANA_SKIN__) return;
  window.__HANA_SKIN__ = true;

  const CSS = `
    html, :root {
      --bg-primary: 270 16% 10% !important;
      --bg-secondary: 270 16% 10% !important;
      --bg-tertiary: 270 16% 10% !important;
      --bg-input: 270 16% 10% !important;
      --bg-card: 270 16% 10% !important;
      --bg-menu-item: 270 16% 10% !important;
      --bg-back: 270 16% 10% !important;
      --bg-comment-card: 270 16% 10% !important;
      --bg-table-line: 270 16% 10% !important;
      --bg-dropdown-hover: 270 14% 16% !important;
      --bg-user-chat: 345 24% 46% !important;
      --text-primary: 330 30% 96% !important;
      --text-secondary: 320 12% 74% !important;
      --text-tertiary: 320 8% 62% !important;
      --text-disabled: 320 6% 46% !important;
      --border-primary: 270 16% 10% !important;
      --border-secondary: 270 16% 10% !important;
      --border-tertiary: 270 16% 10% !important;
      --primary: 340 22% 72% !important;
      --secondary: 270 10% 70% !important;
      --tertiary: 0 0% 100% !important;
      --ring: 340 18% 70% !important;
      --violet: 270 16% 10% !important;
      --white-on-the-dark-bg: 330 30% 96% !important;
      --icon-color-primary: 330, 20%, 94%, 100% !important;
      --icon-color-secondary: 320, 10%, 74%, 100% !important;
      --icon-color-tertiary: 340, 18%, 78%, 100% !important;
      --icon-color-disabled: 320, 6%, 46%, 100% !important;
      --task-card-bg: transparent !important;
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
      --bg-custom-disable-btn-color: 270, 16%, 10%, 0% !important;
      --hana-ink: #16121c;
      --hana-rose: #8d6674;
      --hana-slate: #3e4a60;
    }
    html {
      background-color: var(--hana-ink) !important;
      background-image: linear-gradient(180deg, rgba(22,18,28,.58), rgba(22,18,28,.72)), var(--hana-art) !important;
      background-size: cover !important;
      background-position: center 18% !important;
      background-attachment: fixed !important;
      background-repeat: no-repeat !important;
    }
    html, body { background-color: transparent !important; color: #f6eef3 !important; }
    body.hana-tg,
    body.hana-tg *,
    body.hana-tg *::before,
    body.hana-tg *::after {
      border-width: 0 !important;
      border-style: none !important;
      outline: none !important;
      box-shadow: none !important;
    }
    body.hana-tg hr,
    body.hana-tg [class*="divide-"] > * { border-color: transparent !important; }
    body.hana-tg header,
    body.hana-tg header > *,
    body.hana-tg [data-hana-row="1"],
    body.hana-tg [data-hana-col="dialogs"],
    body.hana-tg [data-hana-col="dialogs"] > div,
    body.hana-tg [data-hana-col="chat"],
    body.hana-tg [data-hana-col="tasks"],
    body.hana-tg [data-testid="tasks-panel"],
    body.hana-tg [data-testid="task-card"],
    body.hana-tg [data-testid="dialog-footer-block"],
    body.hana-tg [data-testid="dialogs-list"],
    body.hana-tg .content-body,
    body.hana-tg main,
    body.hana-tg [class*="bg-"]:not(.bg-green-500):not(.bg-bg-user-chat) {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
      box-shadow: none !important;
    }
    body.hana-tg .bg-green-500,
    body.hana-tg [class*="bg-green"] {
      background-color: #9dc7b2 !important;
      background-image: none !important;
    }
    [data-testid="navigation-logo-link"] { font-size: 0 !important; color: transparent !important; width: 28px !important; min-width: 28px !important; overflow: hidden !important; }
    [data-testid="navigation-logo-link"] img, [data-testid="navigation-logo-link"] svg { opacity: 0 !important; }
    body.hana-tg [data-testid="operator-navigation-chat"],
    body.hana-tg [data-testid="operator-navigation-sendings"],
    body.hana-tg [data-testid="operator-navigation-whats-new"],
    body.hana-tg [data-testid="operator-navigation-more-dropdown-trigger"] {
      background: transparent !important;
      color: #cbbcc6 !important;
      border-radius: 0 !important;
      height: 32px !important;
    }
    body.hana-tg [data-testid="operator-navigation-chat"] {
      background: transparent !important;
      color: #fff7f4 !important;
    }
    body.hana-tg [data-testid="profile-user-live-balance-trigger"],
    body.hana-tg .hana-money,
    body.hana-tg .hana-balance,
    body.hana-tg [data-testid="assigned-profiles-counter"],
    body.hana-tg [data-testid="assigned-profiles-counter"] * {
      background: transparent !important;
      background-color: transparent !important;
      color: #f6eef3 !important;
      height: auto !important;
      padding: 0 !important;
      box-shadow: none !important;
    }
    body.hana-tg header svg { opacity: 1 !important; }
    body.hana-tg .hana-spacer { display: none !important; flex: 1 1 auto; min-width: 12px; }
    body.hana-tg .hana-counts {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-right: 8px;
    }
    body.hana-tg .hana-counts [data-testid="emails-number-color-box"],
    body.hana-tg .hana-counts [data-testid="messages-number-color-box"] {
      width: auto !important;
      min-width: 0 !important;
      height: 28px !important;
      background: transparent !important;
      color: #f6eef3 !important;
      border-radius: 0 !important;
      flex-direction: row !important;
      gap: 6px !important;
      padding: 0 10px !important;
    }
    body.hana-tg .sticker-msg__size,
    body.hana-tg .sticker-msg__size.bg-bg-user-chat {
      background: transparent !important;
      background-color: transparent !important;
      border-radius: 0 !important;
      padding: 0 !important;
    }
    body.hana-tg [data-hana-row="1"] { display: flex !important; flex-direction: row !important; }
    body.hana-tg [data-hana-col="dialogs"] {
      order: 1 !important;
      width: 340px !important;
      min-width: 320px !important;
      max-width: 360px !important;
      flex: 0 0 340px !important;
    }
    body.hana-tg [data-hana-col="dialogs"] > div { width: 100% !important; }
    body.hana-tg [data-hana-col="chat"] {
      order: 2 !important;
      flex: 1 1 auto !important;
      min-width: 0 !important;
      position: relative !important;
    }
    body.hana-tg [data-hana-col="tasks"] {
      order: 3 !important;
      width: 250px !important;
      min-width: 230px !important;
      max-width: 260px !important;
      flex: 0 0 250px !important;
    }
    body.hana-tg [data-testid="tasks-panel"] { width: 250px !important; }
    body.hana-tg .content-body { position: relative !important; background-image: none !important; }
    body.hana-tg .content-body > * { position: relative; z-index: 1; }
    body.hana-tg .bg-bg-user-chat,
    body.hana-tg .hana-out .bg-bg-user-chat,
    body.hana-tg .hana-out [class*="bg-"] {
      background: #8d6674 !important;
      background-color: #8d6674 !important;
      background-image: none !important;
      color: #fff8f6 !important;
      border-radius: 16px 16px 4px 16px !important;
    }
    body.hana-tg .hana-in .self-start > div,
    body.hana-tg .hana-in .items-start > div,
    body.hana-tg .hana-in [class*="bg-"] {
      background: #3e4a60 !important;
      background-color: #3e4a60 !important;
      background-image: none !important;
      color: #f4f7fb !important;
      border-radius: 16px 16px 16px 4px !important;
    }
    body.hana-tg .hana-out .sticker-msg__size,
    body.hana-tg .hana-in .sticker-msg__size,
    body.hana-tg .hana-out img,
    body.hana-tg .hana-in img {
      background: transparent !important;
      background-color: transparent !important;
    }
    body.hana-tg [data-testid="emails-number-color-box"],
    body.hana-tg [data-testid="messages-number-color-box"],
    body.hana-tg [data-hana-col="chat"] button,
    body.hana-tg [data-testid="profile-ru-modal-trigger"],
    body.hana-tg [data-testid="profile-tu-modal-trigger"] {
      background: transparent !important;
      border-radius: 0 !important;
    }
    body.hana-tg .hana-tools {
      position: static;
      display: flex;
      gap: 0;
      align-items: center;
      background: transparent;
      padding: 0;
      width: max-content;
      max-width: 340px;
      flex: 0 0 auto;
    }
    body.hana-tg .hana-flat {
      background: transparent !important;
      background-color: transparent !important;
      border-color: transparent !important;
      box-shadow: none !important;
    }
    body.hana-tg .hana-enter-msg { animation: hanaRise .32s cubic-bezier(.16,.84,.32,1) both; }
    body.hana-tg .hana-enter-row { animation: hanaFade .26s ease both; }
    body.hana-tg .hana-enter-task { animation: hanaPop .3s cubic-bezier(.16,.84,.32,1) both; }
    body.hana-tg .hana-enter-bar { animation: hanaLift .28s cubic-bezier(.16,.84,.32,1) both; }
    @keyframes hanaRise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    @keyframes hanaFade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes hanaPop { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: none; } }
    @keyframes hanaLift { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    body.hana-tg .hana-tools button,
    body.hana-tg .hana-tools [data-testid] {
      width: 32px !important;
      height: 32px !important;
      min-width: 32px !important;
      border-radius: 0 !important;
      background: transparent !important;
    }
    body.hana-tg [data-testid="select-dialog-type-trigger"],
    body.hana-tg [data-testid="select-dialog-state-trigger"],
    body.hana-tg [data-testid="select-multichat-trigger"] {
      background: transparent !important;
      color: #d9c9d1 !important;
      border-radius: 0 !important;
      height: 32px !important;
    }
    body.hana-tg [data-testid="select-dialog-type-trigger"].hana-on,
    body.hana-tg [data-testid="select-dialog-state-trigger"].hana-on {
      background: transparent !important;
      color: #fff7f4 !important;
    }
    body.hana-tg [data-testid="dialogs-search-filter-field"] {
      background: transparent !important;
      border-radius: 0 !important;
      height: 36px !important;
      color: #f6eef3 !important;
    }
    body.hana-tg [data-testid="conversation-list-item"] {
      background: transparent !important;
      border-radius: 0 !important;
      margin: 0 !important;
    }
    body.hana-tg [data-testid="conversation-list-item"]:hover,
    body.hana-tg [data-testid="conversation-list-item"].hana-current {
      background: transparent !important;
    }
    body.hana-tg [data-testid="conversation-list-item"].hana-current [data-testid="conversation-list-item-ru-name"] {
      color: #fff7f4 !important;
    }
    body.hana-tg [data-testid="task-card"] {
      background: transparent !important;
      background-image: none !important;
      border-radius: 0 !important;
      margin: 0 !important;
      padding-left: 8px !important;
      padding-right: 8px !important;
    }
    body.hana-tg [data-testid="task-card"].hana-ping { animation: hanaIn .35s ease both; }
    @keyframes hanaIn { from { opacity: .35; transform: translateY(4px); } to { opacity: 1; transform: none; } }
    body.hana-tg [data-testid="dialog-footer-block"] { padding: 8px 12px 12px !important; }
    body.hana-tg [data-testid="dialog-footer-form"] {
      display: flex !important;
      align-items: center !important;
      gap: 4px !important;
      width: 100% !important;
    }
    body.hana-tg [data-testid="dialog-footer-form"] > div,
    body.hana-tg [data-testid="dialog-footer-form-textarea"],
    body.hana-tg [data-testid="dialog-footer-form-textarea"] > div:not(.text-editor),
    body.hana-tg [data-testid="dialog-footer-form-textarea"] > div:not(.text-editor) > div {
      display: contents !important;
    }
    body.hana-tg [data-testid="message-composer-diagnostic"] {
      position: absolute !important;
      width: 1px !important;
      height: 1px !important;
      overflow: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }
    body.hana-tg [data-testid="emoji-btn"],
    body.hana-tg [data-testid="sticker-btn"],
    body.hana-tg [data-testid="media-btn"],
    body.hana-tg [data-testid="gift-btn"],
    body.hana-tg [data-testid="post-btn"] {
      order: 1 !important;
      display: inline-flex !important;
      visibility: visible !important;
      width: 34px !important;
      height: 34px !important;
      min-width: 34px !important;
      border-radius: 0 !important;
      background: transparent !important;
      color: #f0e4ea !important;
      pointer-events: auto !important;
    }
    body.hana-tg [data-testid="message-composer-translate"] {
      order: 1 !important;
      display: inline-flex !important;
      visibility: visible !important;
      width: auto !important;
      height: 34px !important;
      min-width: 0 !important;
      padding: 0 8px !important;
      border-radius: 0 !important;
      background: transparent !important;
      color: #f0e4ea !important;
      pointer-events: auto !important;
    }
    body.hana-tg .message-composer-editor,
    body.hana-tg .text-editor {
      order: 2 !important;
      flex: 1 1 auto !important;
      min-width: 120px !important;
      min-height: 42px !important;
      background: transparent !important;
      color: #fff8f6 !important;
      border-radius: 0 !important;
    }
    body.hana-tg [data-testid="dialog-footer-form-send-btn"] {
      order: 3 !important;
      display: inline-flex !important;
      visibility: visible !important;
      pointer-events: auto !important;
      min-width: 76px !important;
      height: 40px !important;
      margin-left: 6px !important;
      border-radius: 0 !important;
      background: transparent !important;
      color: #fff7f4 !important;
      font-size: 14px !important;
    }
    body.hana-tg [data-testid="dialog-footer-form-send-btn"]:active { transform: scale(.96); }
    #hana-dock {
      position: fixed;
      right: 16px;
      bottom: 16px;
      display: flex;
      gap: 10px;
      z-index: 2147483000;
      background: transparent;
    }
    #hana-fx {
      position: fixed;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 2147482000;
    }
    .hana-bit {
      position: absolute;
      top: -20px;
      width: 8px;
      height: 12px;
      border-radius: 2px;
      animation: hanaRain 1.35s ease-in forwards;
    }
    .hana-bit.is-coin {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font: 700 10px "Segoe UI", sans-serif;
      color: #3d2d08;
    }
    .hana-bit.is-coin::after { content: "$"; }
    @keyframes hanaRain {
      to { transform: translateY(105vh) rotate(280deg); opacity: .15; }
    }
    body.hana-tg .hana-cashflash { animation: hanaCash .7s ease; }
    @keyframes hanaCash {
      0% { color: #f0d0dc !important; }
      100% { color: #fff7f4; }
    }
    #hana-dock button {
      border: 0;
      background: transparent;
      color: #f6eef3;
      border-radius: 0;
      padding: 4px 0;
      font: 600 11px "Segoe UI", sans-serif;
      cursor: pointer;
    }
    @media (prefers-reduced-motion: reduce) {
      [data-testid="task-card"].hana-ping,
      [data-testid="dialog-message"],
      [data-testid="conversation-list-item"],
      .hana-enter-msg,
      .hana-enter-row,
      .hana-enter-task,
      .hana-enter-bar,
      .hana-tools,
      .hana-bar,
      [data-testid="task-card"],
      .hana-bit,
      .hana-cashflash { animation: none; }
    }
`;

  try {
    document.documentElement.style.setProperty("--hana-art", `url("${chrome.runtime.getURL("hana-girl.jpg")}")`);
  } catch (err) {}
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
  const TOOLS = ["handle-bookmark-btn","handle-premium-status-btn","handle-vip-status-btn","handle-pin-btn","show-notes-btn","open-starred-messages-btn","open-prior-connection-btn","actions-trigger","navigate-to-email-chat-btn"];
  const BAR = ["emoji-btn","sticker-btn","media-btn","gift-btn","post-btn","message-composer-translate","dialog-footer-form-send-btn"];
  const COUNTS = ["emails-number-color-box","messages-number-color-box"];

  function remember(el) {
    if (el.dataset.hanaHome) return;
    el.dataset.hanaHome = "1";
    el._hanaParent = el.parentElement;
    el._hanaNext = el.nextSibling;
  }
  function park(el, box) {
    if (!el || !box) return;
    const id = el.getAttribute("data-testid");
    if (id) {
      box.querySelectorAll(`[data-testid="${id}"]`).forEach((old) => {
        if (old !== el) old.remove();
      });
    }
    remember(el);
    if (el.parentElement !== box) box.appendChild(el);
  }
  function trimBox(box, allow) {
    if (!box) return;
    const seen = new Set();
    [...box.children].forEach((el) => {
      const id = el.getAttribute("data-testid") || "";
      if (!allow.includes(id) || seen.has(id)) el.remove();
      else seen.add(id);
    });
  }
  function unpark(el) {
    if (!el || !el._hanaParent) return;
    if (el.parentElement !== el._hanaParent) el._hanaParent.insertBefore(el, el._hanaNext);
  }

  function columnOf(el, row) {
    let n = el;
    while (n && n.parentElement !== row) n = n.parentElement;
    return n;
  }

  function dressColumns() {
    const tasks = document.querySelector('[data-testid="tasks-panel"]');
    const dialogs = document.querySelector('[data-testid="dialogs-list"]');
    const row = tasks && tasks.closest("div.w-full.h-full.flex");
    if (!row || !dialogs) return;
    const t = columnOf(tasks, row);
    const d = columnOf(dialogs, row);
    const c = [...row.children].find((ch) => ch !== t && ch !== d);
    if (t) t.dataset.hanaCol = "tasks";
    if (d) d.dataset.hanaCol = "dialogs";
    if (c) c.dataset.hanaCol = "chat";
    row.dataset.hanaRow = "1";
  }

  function release(ids) {
    ids.forEach((id) => {
      document.querySelectorAll(`[data-testid="${id}"]`).forEach(unpark);
    });
  }
  function dressTools() {
    release(TOOLS);
    document.querySelectorAll(".hana-tools").forEach((el) => el.remove());
  }

  function dressTop() {
    release(COUNTS);
    document.querySelectorAll(".hana-counts, .hana-spacer").forEach((el) => el.remove());
  }

  function flattenChips() {
    const chat = document.querySelector('[data-hana-col="chat"]');
    if (!chat) return;
    chat.querySelectorAll("div, button").forEach((el) => {
      if (el.classList.contains("hana-tools") || el.closest(".hana-tools") || el.closest(".hana-bar")) return;
      const r = el.getBoundingClientRect();
      if (r.top > 120 || r.top < 48 || r.height < 20 || r.height > 56 || r.width < 28 || r.width > 220) return;
      const cs = getComputedStyle(el);
      const boxed = parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0 || (cs.boxShadow && cs.boxShadow !== "none");
      if (boxed) el.classList.add("hana-flat");
    });
  }

  function fxLayer() {
    let layer = document.getElementById("hana-fx");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "hana-fx";
      document.body.appendChild(layer);
    }
    return layer;
  }
  function burst(kind, from) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = fxLayer();
    const colors = kind === "money"
      ? ["#f6d36b", "#ffe9a8", "#c6a15b", "#fff4cc"]
      : ["#8eb8ff", "#f2a3c7", "#ffe08a", "#9ad7c2", "#ffffff"];
    const count = kind === "money" ? 26 : 40;
    const rect = from && from.getBoundingClientRect ? from.getBoundingClientRect() : null;
    for (let i = 0; i < count; i++) {
      const bit = document.createElement("i");
      bit.className = "hana-bit" + (kind === "money" ? " is-coin" : "");
      const x = rect ? rect.left + Math.random() * Math.max(rect.width, 40) : Math.random() * window.innerWidth;
      bit.style.left = Math.max(0, x) + "px";
      bit.style.top = (rect ? rect.top : -12) + "px";
      if (kind !== "money") bit.style.background = colors[i % colors.length];
      else bit.style.background = colors[i % colors.length];
      bit.style.animationDelay = (Math.random() * 0.18) + "s";
      layer.appendChild(bit);
      setTimeout(() => bit.remove(), 1600);
    }
  }
  document.addEventListener("click", (event) => {
    if (!skinOn()) return;
    const gift = event.target.closest && event.target.closest('[data-testid="gift-btn"]');
    const open = event.target.closest && event.target.closest("button");
    const cash = event.target.closest && event.target.closest('[data-testid="profile-user-live-balance-trigger"], .hana-money');
    if (gift) burst("pop", gift);
    else if (open && /^open$/i.test((open.innerText || "").trim())) burst("pop", open);
    if (cash) {
      cash.classList.remove("hana-cashflash");
      void cash.offsetWidth;
      cash.classList.add("hana-cashflash");
      burst("money", cash);
    }
  }, true);

  function dressGift() {}

  function dressComposer() {
    [...BAR, "dialog-footer-form-textarea"].forEach((id) => {
      document.querySelectorAll(`[data-testid="${id}"]`).forEach(unpark);
    });
    document.querySelectorAll(".hana-bar").forEach((el) => el.remove());
  }

  function undress() {
    [...TOOLS, ...BAR, ...COUNTS, "dialog-footer-form-textarea"].forEach((id) => unpark(document.querySelector(`[data-testid="${id}"]`)));
    document.querySelectorAll(".hana-hide").forEach((el) => el.classList.remove("hana-hide"));
  }

  function paintToggles() {
    const on = skinOn();
    style.disabled = !on;
    document.body.classList.toggle("hana-tg", on);
    document.getElementById("hana-skin-toggle").textContent = on ? "вид: вкл" : "вид: выкл";
    document.getElementById("hana-sound-toggle").textContent = soundOn() ? "звук вкл" : "звук выкл";
    if (!on) undress();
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
    if (!skinOn()) return;
    try {
      dressColumns();
      dressTools();
      dressTop();
      dressComposer();
      dressGift();
      flattenChips();
    } catch (err) {
      console.error(err);
    }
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
    document.querySelectorAll('[data-testid="dialog-message"]').forEach((el) => {
      const out = !!el.querySelector(".self-end");
      el.classList.toggle("hana-out", out);
      el.classList.toggle("hana-in", !out);
    });
    enterFresh('[data-testid="dialog-message"]', "hana-enter-msg");
    enterFresh('[data-testid="conversation-list-item"]', "hana-enter-row");
    enterFresh('[data-testid="task-card"]', "hana-enter-task");
    enterFresh(".hana-bar", "hana-enter-bar");
    uiReady = true;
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
  let uiReady = false;
  function enterFresh(sel, cls) {
    document.querySelectorAll(sel).forEach((el) => {
      if (el.dataset.hanaEntered) return;
      el.dataset.hanaEntered = "1";
      if (uiReady) el.classList.add(cls);
    });
  }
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
