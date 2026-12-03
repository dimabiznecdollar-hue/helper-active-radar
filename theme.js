// Telegram shell. Moves the chat list left, tasks right, and rebuilds the composer bar.
// Does not rename Chat / Active.
(function () {
  if (window.__HANA_SKIN__) return;
  window.__HANA_SKIN__ = true;

  const CSS = `
    html, :root {
      --bg-primary: 213 40% 9% !important;
      --bg-secondary: 210 28% 14% !important;
      --bg-tertiary: 210 24% 18% !important;
      --bg-input: 214 22% 18% !important;
      --bg-card: 210 28% 16% !important;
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
      --border-primary: 210 16% 22% !important;
      --border-secondary: 213 24% 12% !important;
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
    html, body { background: #0e1621 !important; color: #fff !important; }
    body.hana-tg header {
      background: #17212b !important;
      border: 0 !important;
      box-shadow: none !important;
      height: 52px !important;
    }
    body.hana-tg header > div {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 6px !important;
      height: 52px !important;
      padding: 0 14px !important;
      grid-template-columns: none !important;
      width: 100% !important;
    }
    body.hana-tg header > div > * { flex-shrink: 0 !important; }
    body.hana-tg [data-hana-col="chat"] button {
      border-color: transparent !important;
      box-shadow: none !important;
    }
    [data-testid="navigation-logo-link"] { font-size: 0 !important; color: transparent !important; width: 28px !important; min-width: 28px !important; overflow: hidden !important; }
    [data-testid="navigation-logo-link"] img, [data-testid="navigation-logo-link"] svg { opacity: 0 !important; }
    body.hana-tg [data-testid="operator-navigation-chat"],
    body.hana-tg [data-testid="operator-navigation-sendings"],
    body.hana-tg [data-testid="operator-navigation-whats-new"],
    body.hana-tg [data-testid="operator-navigation-more-dropdown-trigger"] {
      background: transparent !important;
      border: 0 !important;
      color: #8ea4b8 !important;
      border-radius: 999px !important;
      height: 32px !important;
      box-shadow: none !important;
    }
    body.hana-tg [data-testid="operator-navigation-chat"] {
      background: #2b5278 !important;
      color: #fff !important;
    }
    body.hana-tg [data-testid="profile-user-live-balance-trigger"],
    body.hana-tg .hana-money,
    body.hana-tg .hana-balance {
      background: transparent !important;
      background-color: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      color: #ffffff !important;
      height: auto !important;
      padding: 0 !important;
      font-size: 14px !important;
      font-weight: 700 !important;
      letter-spacing: .01em !important;
      line-height: 1.2 !important;
      opacity: 1 !important;
    }
    body.hana-tg [data-testid="assigned-profiles-counter"],
    body.hana-tg [data-testid="assigned-profiles-counter"] * {
      background: transparent !important;
      background-color: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      color: #d7e3ef !important;
      font-size: 13px !important;
      font-weight: 650 !important;
    }
    body.hana-tg header svg {
      opacity: 1 !important;
    }
    body.hana-tg .hana-spacer { display: none !important; }
    body.hana-tg .hana-spacer { flex: 1 1 auto; min-width: 12px; }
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
      border: 0 !important;
      background: transparent !important;
      color: #d7e3ef !important;
      border-radius: 999px !important;
      flex-direction: row !important;
      gap: 6px !important;
      padding: 0 10px !important;
      box-shadow: none !important;
    }
    body.hana-tg .sticker-msg__size,
    body.hana-tg .sticker-msg__size.bg-bg-user-chat {
      background: transparent !important;
      background-color: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      border-radius: 0 !important;
      padding: 0 !important;
    }
    body.hana-tg [data-hana-row="1"] {
      display: flex !important;
      flex-direction: row !important;
      background: #0e1621 !important;
    }
    body.hana-tg [data-hana-col="dialogs"] {
      order: 1 !important;
      width: 340px !important;
      min-width: 320px !important;
      max-width: 360px !important;
      flex: 0 0 340px !important;
      background: #17212b !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    body.hana-tg [data-hana-col="dialogs"] > div {
      border-left: 0 !important;
      background: #17212b !important;
      width: 100% !important;
    }
    body.hana-tg [data-hana-col="chat"] {
      order: 2 !important;
      flex: 1 1 auto !important;
      min-width: 0 !important;
      position: relative !important;
      background: #0e1621 !important;
    }
    body.hana-tg [data-hana-col="tasks"] {
      order: 3 !important;
      width: 250px !important;
      min-width: 230px !important;
      max-width: 260px !important;
      flex: 0 0 250px !important;
      border: 0 !important;
      box-shadow: none !important;
      background: #17212b !important;
    }
    body.hana-tg [data-testid="tasks-panel"] {
      width: 250px !important;
      border-right: 0 !important;
      border-left: 0 !important;
      background: #17212b !important;
    }
    .content-body {
      position: relative !important;
      background-color: #0e1621 !important;
      background-image: none !important;
    }
    body.hana-tg .content-body::after {
      content: "";
      position: absolute;
      right: 18px;
      bottom: 12px;
      width: 210px;
      height: 300px;
      background: var(--hana-art) center bottom / contain no-repeat;
      opacity: .2;
      pointer-events: none;
      z-index: 0;
    }
    body.hana-tg .content-body > * { position: relative; z-index: 1; }
    body.hana-tg [data-hana-col="chat"] > div,
    body.hana-tg [data-testid="tasks-panel"],
    body.hana-tg header * {
      border-color: transparent !important;
    }
    .bg-bg-user-chat {
      background-color: #2b5278 !important;
      color: #fff !important;
      border-radius: 16px 16px 4px 16px !important;
    }
    body.hana-tg .hana-in .self-start > div,
    body.hana-tg .hana-in .items-start > div {
      background: #182533 !important;
      border-radius: 16px 16px 16px 4px !important;
    }
    [data-testid="profile-ru-modal-trigger"],
    [data-testid="profile-tu-modal-trigger"] {
      background: transparent !important;
      border-color: transparent !important;
      box-shadow: none !important;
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
      border-radius: 50% !important;
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    body.hana-tg [data-testid="select-dialog-type-trigger"],
    body.hana-tg [data-testid="select-dialog-state-trigger"],
    body.hana-tg [data-testid="select-multichat-trigger"] {
      background: #242f3d !important;
      border: 0 !important;
      color: #d7e3ef !important;
      border-radius: 999px !important;
      height: 32px !important;
    }
    body.hana-tg [data-testid="select-dialog-type-trigger"].hana-on,
    body.hana-tg [data-testid="select-dialog-state-trigger"].hana-on {
      background: #2b5278 !important;
      color: #fff !important;
    }
    body.hana-tg [data-testid="dialogs-search-filter-field"] {
      background: #242f3d !important;
      border: 0 !important;
      border-radius: 20px !important;
      height: 36px !important;
    }
    body.hana-tg [data-testid="conversation-list-item"] {
      background: transparent !important;
      box-shadow: none !important;
      border-radius: 12px !important;
      margin: 1px 6px !important;
    }
    body.hana-tg [data-testid="conversation-list-item"]:hover { background: #202b36 !important; }
    body.hana-tg [data-testid="conversation-list-item"].hana-current { background: #2b5278 !important; }
    body.hana-tg [data-testid="task-card"] {
      background: #202b36 !important;
      background-image: none !important;
      box-shadow: none !important;
      border: 0 !important;
      border-radius: 12px !important;
      margin: 6px !important;
    }
    body.hana-tg [data-testid="task-card"].hana-ping { animation: hanaIn .35s ease both; }
    @keyframes hanaIn { from { opacity: .35; transform: translateY(4px); } to { opacity: 1; transform: none; } }
    body.hana-tg [data-testid="dialog-footer-block"] {
      background: #17212b !important;
      padding: 8px 10px 12px !important;
    }
    body.hana-tg .hana-bar {
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
      width: 100% !important;
    }
    body.hana-tg [data-testid="dialog-footer-form-textarea"] > div:not(.text-editor) {
      display: none !important;
    }
    body.hana-tg .hana-bar [data-testid="dialog-footer-form-textarea"] {
      flex: 1 1 auto !important;
      width: auto !important;
      max-width: none !important;
      min-width: 120px !important;
      order: 2;
    }
    body.hana-tg [data-testid="dialog-footer-form"] > div:not(.hana-bar) {
      display: none !important;
    }
    body.hana-tg .hana-bar [data-testid="emoji-btn"],
    body.hana-tg .hana-bar [data-testid="sticker-btn"],
    body.hana-tg .hana-bar [data-testid="media-btn"],
    body.hana-tg .hana-bar [data-testid="gift-btn"],
    body.hana-tg .hana-bar [data-testid="post-btn"],
    body.hana-tg .hana-bar [data-testid="message-composer-translate"] {
      order: 1;
      width: 36px !important;
      height: 36px !important;
      min-width: 36px !important;
      border-radius: 50% !important;
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      color: #8ea4b8 !important;
    }
    body.hana-tg .hana-bar [data-testid="message-composer-translate"] {
      font-size: 0 !important;
      position: relative !important;
    }
    body.hana-tg .hana-bar [data-testid="message-composer-translate"]::after {
      content: "Aa";
      font-size: 13px;
      color: #8ea4b8;
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    body.hana-tg .hana-bar [data-testid="dialog-footer-form-send-btn"] {
      order: 3;
      margin-left: auto !important;
      width: 42px !important;
      height: 42px !important;
      min-width: 42px !important;
      border-radius: 50% !important;
      background: #5288c1 !important;
      color: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      position: relative !important;
      font-size: 0 !important;
    }
    body.hana-tg .hana-bar [data-testid="dialog-footer-form-send-btn"]:active {
      transform: scale(.92);
    }
    body.hana-tg .hana-bar [data-testid="dialog-footer-form-send-btn"]::after {
      content: "➤";
      color: #fff;
      font-size: 16px;
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    body.hana-tg .hana-hide { display: none !important; }
    .message-composer-editor, .text-editor,
    [data-testid="dialog-footer-form"] textarea,
    [data-testid="dialog-footer-block"] textarea {
      background: #242f3d !important;
      color: #fff !important;
      border: 0 !important;
      border-radius: 18px !important;
      box-shadow: none !important;
    }
    #hana-dock {
      position: fixed;
      right: 16px;
      bottom: 16px;
      display: flex;
      gap: 6px;
      z-index: 2147483000;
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
      0% { color: #ffe08a !important; }
      100% { color: #fff; }
    }
    #hana-dock button {
      border: 0;
      background: #202b36;
      color: #d7e3ef;
      border-radius: 999px;
      padding: 4px 8px;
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

  document.documentElement.style.setProperty("--hana-art", `url("${chrome.runtime.getURL("hana-girl.jpg")}")`);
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

  function dressTools() {
    const header = document.querySelector("header > div");
    if (!header) return;
    let box = header.querySelector(":scope > .hana-tools");
    if (!box) {
      box = document.createElement("div");
      box.className = "hana-tools";
      const bal = header.querySelector('[data-testid="profile-user-live-balance-trigger"]');
      const holder = bal ? [...header.children].find((child) => child.contains(bal)) : null;
      if (holder) header.insertBefore(box, holder);
      else header.appendChild(box);
    }
    TOOLS.forEach((id) => park(document.querySelector(`[data-testid="${id}"]`), box));
    trimBox(box, TOOLS);
  }

  function dressTop() {
    const header = document.querySelector("header > div");
    if (!header) return;
    if (!header.querySelector(":scope > .hana-spacer")) {
      const spacer = document.createElement("div");
      spacer.className = "hana-spacer";
      const bal = header.querySelector('[data-testid="profile-user-live-balance-trigger"]');
      const holder = bal ? [...header.children].find((child) => child.contains(bal)) : null;
      if (holder) header.insertBefore(spacer, holder);
      else header.appendChild(spacer);
    }
    let slot = header.querySelector(":scope > .hana-counts");
    if (!slot) {
      slot = document.createElement("div");
      slot.className = "hana-counts";
      const avatar = header.querySelector('[data-testid="profile-user-info-dropdown-trigger"]');
      const holder = avatar ? [...header.children].find((child) => child.contains(avatar)) : null;
      if (holder) header.insertBefore(slot, holder);
      else header.appendChild(slot);
    }
    COUNTS.forEach((id) => park(document.querySelector(`[data-testid="${id}"]`), slot));
    trimBox(slot, COUNTS);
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

  function dressGift() {
    const btn = document.querySelector('[data-testid="gift-btn"]');
    if (!btn || btn.querySelector(".hana-gift")) return;
    btn.innerHTML = '<svg class="hana-gift" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#e7eef6" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="10" width="18" height="10" rx="1.6"></rect><path d="M3 14.5h18M12 10v10"></path><path d="M12 10c-2 0-3.6-1.4-3.6-2.8S10 4.6 12 7.2C14 4.6 15.6 5.6 15.6 7.2S14 10 12 10z"></path></svg>';
  }

  function dressComposer() {
    const form = document.querySelector('[data-testid="dialog-footer-form"]');
    if (!form) return;
    let bar = form.querySelector(":scope > .hana-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "hana-bar";
      form.appendChild(bar);
    }
    BAR.forEach((id) => park(form.querySelector(`[data-testid="${id}"]`), bar));
    const area = form.querySelector('[data-testid="dialog-footer-form-textarea"]');
    const send = bar.querySelector('[data-testid="dialog-footer-form-send-btn"]');
    if (area) {
      remember(area);
      if (area.parentElement !== bar) bar.insertBefore(area, send);
    }
    const diag = form.querySelector('[data-testid="message-composer-diagnostic"]');
    if (diag) diag.classList.add("hana-hide");
  }

  function undress() {
    [...TOOLS, ...BAR, ...COUNTS, "dialog-footer-form-textarea"].forEach((id) => unpark(document.querySelector(`[data-testid="${id}"]`)));
    document.querySelectorAll(".hana-hide").forEach((el) => el.classList.remove("hana-hide"));
  }

  function paintToggles() {
    const on = skinOn();
    style.disabled = !on;
    document.body.classList.toggle("hana-tg", on);
    document.getElementById("hana-skin-toggle").textContent = on ? "вид: тг" : "вид: как было";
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
