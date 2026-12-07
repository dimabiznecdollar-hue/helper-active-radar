// Light full-width skin. One Dialogs row. Two soft message colors.
(function () {
  if (window.__HANA_SKIN__) return;
  window.__HANA_SKIN__ = true;

  const CSS = `
    html, :root {
      --bg-primary: 330 24% 97% !important;
      --bg-secondary: 330 22% 96% !important;
      --bg-tertiary: 330 18% 94% !important;
      --bg-input: 0 0% 100% !important;
      --bg-card: 0 0% 100% !important;
      --bg-menu-item: 330 18% 94% !important;
      --bg-back: 330 24% 97% !important;
      --bg-comment-card: 0 0% 100% !important;
      --bg-table-line: 330 16% 92% !important;
      --bg-dropdown-hover: 330 18% 93% !important;
      --bg-user-chat: 346 48% 78% !important;
      --text-primary: 270 16% 18% !important;
      --text-secondary: 270 8% 38% !important;
      --text-tertiary: 270 6% 48% !important;
      --text-disabled: 270 5% 62% !important;
      --border-primary: 330 14% 90% !important;
      --border-secondary: 330 14% 90% !important;
      --border-tertiary: 330 14% 90% !important;
      --primary: 346 42% 62% !important;
      --secondary: 270 8% 40% !important;
      --tertiary: 330 16% 90% !important;
      --ring: 346 30% 70% !important;
      --violet: 330 18% 94% !important;
      --white-on-the-dark-bg: 270 16% 18% !important;
      --icon-color-primary: 270, 14%, 22%, 100% !important;
      --icon-color-secondary: 270, 8%, 40%, 100% !important;
      --icon-color-tertiary: 346, 32%, 48%, 100% !important;
      --icon-color-disabled: 270, 5%, 62%, 100% !important;
      --task-card-bg: #f7f3f5 !important;
      --task-gradient-mail: none !important;
      --task-gradient-reply: none !important;
      --task-gradient-like-wink: none !important;
      --task-gradient-vip: none !important;
      --task-gradient-premium: none !important;
      --task-gradient-system: none !important;
      --task-gradient-resend: none !important;
      --task-gradient-like-wink-paid: none !important;
      --task-gradient-management: none !important;
      --task-light-gradient: none !important;
      --gradients-danger: none !important;
      --gradients-successful: none !important;
      --gradients-attention: none !important;
      --gradients-info: none !important;
      --bg-custom-disable-btn-color: 330, 16%, 94%, 100% !important;
    }
    html, body, #root, #__next {
      background: #f7f3f5 !important;
      background-image: none !important;
      color: #2b2430 !important;
      width: 100% !important;
      max-width: 100% !important;
    }
    body.hana-tg [data-hana-row="1"],
    body.hana-tg [data-hana-row="1"] ~ *,
    body.hana-tg .content-body {
      width: 100% !important;
      max-width: none !important;
    }
    body.hana-tg,
    body.hana-tg * ,
    body.hana-tg *::before,
    body.hana-tg *::after {
      border-width: 0 !important;
      border-style: none !important;
      outline: none !important;
      box-shadow: none !important;
    }
    body.hana-tg header,
    body.hana-tg header > div,
    body.hana-tg [data-hana-row="1"],
    body.hana-tg [data-hana-col="dialogs"],
    body.hana-tg [data-hana-col="dialogs"] > div,
    body.hana-tg [data-hana-col="chat"],
    body.hana-tg [data-hana-col="chat"] section,
    body.hana-tg [data-hana-col="chat"] section > div,
    body.hana-tg [data-hana-col="tasks"],
    body.hana-tg [data-testid="tasks-panel"],
    body.hana-tg [data-testid="task-card"],
    body.hana-tg [data-testid="dialog-footer-block"],
    body.hana-tg .content-body {
      background: #f7f3f5 !important;
      background-image: none !important;
    }
    [data-testid="navigation-logo-link"] { display: none !important; }
    body.hana-tg [data-hana-lift] {
      margin: 0 !important;
      width: auto !important;
      max-width: 270px !important;
      align-items: center !important;
      flex: 0 0 auto !important;
    }
    body.hana-tg header,
    body.hana-tg header > div {
      height: 52px !important;
      min-height: 52px !important;
    }
    body.hana-tg header h4 {
      margin: 0 !important;
      font-size: 15px !important;
      color: #2b2430 !important;
    }
    body.hana-tg [data-testid="operator-navigation-chat"],
    body.hana-tg [data-testid="operator-navigation-sendings"],
    body.hana-tg [data-testid="operator-navigation-whats-new"],
    body.hana-tg [data-testid="operator-navigation-more-dropdown-trigger"],
    body.hana-tg [data-testid="profile-user-live-balance-trigger"],
    body.hana-tg header button {
      background: transparent !important;
      color: #4a4250 !important;
      height: 32px !important;
      border-radius: 0 !important;
    }
    body.hana-tg [data-testid="operator-navigation-chat"] { color: #2b2430 !important; }
    body.hana-tg [data-hana-row="1"] { display: flex !important; flex-direction: row !important; }
    body.hana-tg [data-hana-row="1"] {
      width: 100% !important;
      max-width: none !important;
      min-height: calc(100vh - 52px) !important;
    }
    body.hana-tg [data-hana-col="dialogs"] {
      order: 1 !important;
      width: 300px !important;
      min-width: 280px !important;
      max-width: 320px !important;
      flex: 0 0 300px !important;
    }
    body.hana-tg [data-hana-col="dialogs"] > div { width: 100% !important; }
    body.hana-tg [data-hana-col="chat"] {
      order: 2 !important;
      flex: 1 1 auto !important;
      min-width: 0 !important;
    }
    body.hana-tg [data-hana-col="tasks"] {
      order: 3 !important;
      width: 280px !important;
      min-width: 250px !important;
      max-width: 300px !important;
      flex: 0 0 280px !important;
    }
    body.hana-tg [data-testid="tasks-panel"] { width: 280px !important; }
    body.hana-tg [data-hana-col="chat"] section > div:first-child {
      height: 48px !important;
      min-height: 48px !important;
      padding-top: 0 !important;
      padding-bottom: 0 !important;
    }
    body.hana-tg [data-hana-col="chat"] section > div:nth-child(2) {
      height: 36px !important;
      min-height: 36px !important;
      padding-top: 0 !important;
      padding-bottom: 0 !important;
    }
    body.hana-tg [data-testid="profile-ru-modal-trigger"],
    body.hana-tg [data-testid="profile-tu-modal-trigger"] {
      height: 40px !important;
      background: transparent !important;
      border-radius: 0 !important;
    }
    body.hana-tg [data-testid="emails-number-color-box"],
    body.hana-tg [data-testid="messages-number-color-box"] {
      width: auto !important;
      height: 28px !important;
      background: transparent !important;
      color: #2b2430 !important;
      flex-direction: row !important;
      gap: 4px !important;
    }
    body.hana-tg [data-testid="select-dialog-type-trigger"],
    body.hana-tg [data-testid="select-dialog-state-trigger"],
    body.hana-tg [data-testid="select-multichat-trigger"] {
      background: transparent !important;
      color: #5c5462 !important;
      height: 32px !important;
      border-radius: 0 !important;
    }
    body.hana-tg [data-testid="select-dialog-type-trigger"].hana-on,
    body.hana-tg [data-testid="select-dialog-state-trigger"].hana-on { color: #2b2430 !important; }
    body.hana-tg [data-testid="dialogs-search-filter-field"] {
      background: #ffffff !important;
      color: #2b2430 !important;
      height: 34px !important;
      border-radius: 10px !important;
    }
    body.hana-tg [data-testid="conversation-list-item"] {
      background: transparent !important;
      margin: 0 !important;
      border-radius: 10px !important;
    }
    body.hana-tg [data-testid="conversation-list-item"]:hover { background: #efe6ea !important; }
    body.hana-tg [data-testid="conversation-list-item"].hana-current { background: #e7dde3 !important; }
    body.hana-tg [data-testid^="conversation-avatar"] {
      background: #eadfe6 !important;
      color: #2b2430 !important;
    }
    body.hana-tg .bg-green-500 { background-color: #8fbfa8 !important; }
    body.hana-tg [data-testid="task-card"] {
      background: #f7f3f5 !important;
      background-image: none !important;
      border-radius: 0 !important;
      margin: 0 !important;
    }
    body.hana-tg [data-testid="task-card"] > span { display: none !important; }
    body.hana-tg [data-testid="dialog-message"] .break-all {
      word-break: normal !important;
      overflow-wrap: break-word !important;
      width: fit-content !important;
      max-width: min(520px, 100%) !important;
    }
    body.hana-tg [data-testid="dialog-message"] .h-px,
    body.hana-tg [data-testid="dialog-message"] .bg-border-secondary {
      background: transparent !important;
      width: 12px !important;
    }
    body.hana-tg [data-testid="dialog-message"] .bg-bg-user-chat {
      background: #e7a8b8 !important;
      background-color: #e7a8b8 !important;
      color: #3a2430 !important;
      border-radius: 16px 16px 6px 16px !important;
    }
    body.hana-tg [data-testid="dialog-message"] .bg-bg-card {
      background: #d5e2f4 !important;
      background-color: #d5e2f4 !important;
      color: #1d2838 !important;
      border-radius: 16px 16px 16px 6px !important;
    }
    body.hana-tg .message-composer-editor,
    body.hana-tg .text-editor,
    body.hana-tg .cm-content {
      background: #ffffff !important;
      color: #2b2430 !important;
      border-radius: 12px !important;
      min-height: 40px !important;
    }
    body.hana-tg [data-testid="dialog-footer-form"] {
      display: flex !important;
      align-items: flex-end !important;
      gap: 6px !important;
      width: 100% !important;
    }
    body.hana-tg [data-testid="emoji-btn"],
    body.hana-tg [data-testid="sticker-btn"],
    body.hana-tg [data-testid="media-btn"],
    body.hana-tg [data-testid="gift-btn"],
    body.hana-tg [data-testid="post-btn"],
    body.hana-tg [data-testid="message-composer-translate"] {
      background: transparent !important;
      color: #5c5462 !important;
    }
    body.hana-tg [data-testid="dialog-footer-form-send-btn"] {
      background: transparent !important;
      color: #2b2430 !important;
      min-width: 64px !important;
      height: 40px !important;
      border-radius: 0 !important;
    }
    body.hana-tg .sticker-msg__size { background: transparent !important; }
    #hana-dock {
      position: static !important;
      display: flex;
      gap: 10px;
      padding: 4px 12px 8px;
      background: transparent;
    }
    #hana-dock button {
      border: 0;
      background: transparent;
      color: #5c5462;
      padding: 0;
      font: 600 11px "Segoe UI", sans-serif;
      cursor: pointer;
    }
    body.hana-tg [data-hana-col="tasks"],
    body.hana-tg [data-hana-col="tasks"] div,
    body.hana-tg [data-hana-col="tasks"] section,
    body.hana-tg [data-hana-col="tasks"] button,
    body.hana-tg [data-testid="task-card"] {
      background-color: #f7f3f5 !important;
      background-image: none !important;
      color: #2b2430 !important;
    }
    body.hana-tg [data-testid="task-label-block-timer"] {
      background: #f6d5df !important;
      color: #7a3b4d !important;
    }
    body.hana-tg header div,
    body.hana-tg header button,
    body.hana-tg header a {
      background-color: transparent !important;
      background-image: none !important;
      color: #2b2430 !important;
    }
    body.hana-tg [data-hana-col="chat"] button {
      background: #efe7eb !important;
      color: #2b2430 !important;
    }
    @media (prefers-reduced-motion: reduce) {
      [data-testid="task-card"].hana-ping,
      .hana-enter-msg, .hana-enter-row, .hana-enter-task, .hana-enter-bar { animation: none; }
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

  function dialogsColumn() {
    const tasks = document.querySelector('[data-testid="tasks-panel"]');
    const dialogs = document.querySelector('[data-testid="dialogs-list"]');
    const row = tasks && tasks.closest("div.w-full.h-full.flex");
    if (!row || !dialogs) return null;
    let col = dialogs;
    while (col && col.parentElement !== row) col = col.parentElement;
    return col;
  }
  function liftDialogsTitle(on) {
    const grid = document.querySelector("header > div");
    const left = grid && grid.children[0];
    const col = dialogsColumn();
    const title = col && col.querySelector("h4");
    const titleRow = document.querySelector("[data-hana-lift]") || (title && title.parentElement);
    if (!titleRow || !left) return;
    if (!titleRow._hanaHome) {
      titleRow._hanaHome = titleRow.parentElement;
      titleRow._hanaNext = titleRow.nextSibling;
    }
    titleRow.dataset.hanaLift = "1";
    if (titleRow._hanaHome && titleRow.parentElement !== titleRow._hanaHome) {
      titleRow._hanaHome.insertBefore(titleRow, titleRow._hanaNext);
    }
  }
  function parkDock() {
    const col = dialogsColumn();
    const dock = document.getElementById("hana-dock");
    const host = col && col.querySelector(":scope > div");
    if (host && dock && dock.parentElement !== host) host.appendChild(dock);
  }
  function undress() {
    liftDialogsTitle(false);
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
      liftDialogsTitle(false);
      parkDock();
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
