/* ============================================================
   TokenHop — Developer Toolkit
   Tabs: Cookies | Dev Tools | Session | Profiles
   ============================================================ */

/* ============================================================
   ELEMENT REFS
   ============================================================ */
const $ = (id) => document.getElementById(id);

const copyBtn = $("copyBtn");
const pasteBtn = $("pasteBtn");
const viewBtn = $("viewBtn");
const settingsBtn = $("settingsBtn");
const settingsPanel = $("settingsPanel");
const settingsDomain = $("settingsDomain");
const cookieList = $("cookieList");
const lsList = $("lsList");
const ssList = $("ssList");
const idbList = $("idbList");
const cacheList = $("cacheList");
const statusEl = $("status");
const tokenBox = $("tokenBox");
const tokenValue = $("tokenValue");

const autoRefreshToggle = $("autoRefreshToggle");
const clearCacheBtn = $("clearCacheBtn");
const cacheSizeEl = $("cacheSize");
const statusClose = $("statusClose");
const themeBtn = $("themeBtn");

const copyShareableBtn = $("copyShareableBtn");
const feedDataBtn = $("feedDataBtn");
const feedSection = $("feedSection");
const feedInput = $("feedInput");
const feedApplyBtn = $("feedApplyBtn");
const feedCancelBtn = $("feedCancelBtn");

const clearCookiesBtn = $("clearCookiesBtn");
const clearLocalBtn = $("clearLocalBtn");
const clearSessionBtn = $("clearSessionBtn");
const clearIdbBtn = $("clearIdbBtn");
const clearCachesBtn = $("clearCachesBtn");
const clearSwBtn = $("clearSwBtn");
const nukeBtn = $("nukeBtn");

const profileNameInput = $("profileNameInput");
const saveProfileBtn = $("saveProfileBtn");
const profileList = $("profileList");

const mockEnabledToggle = $("mockEnabledToggle");
const mockCount = $("mockCount");
const mockList = $("mockList");
const mockAddBtn = $("mockAddBtn");
const mockForm = $("mockForm");
const mockFormTitle = $("mockFormTitle");
const mockDomain = $("mockDomain");
const mkUrl = $("mkUrl");
const mkMatchType = $("mkMatchType");
const mkMatchHint = $("mkMatchHint");
const mkSmart = $("mkSmart");
const mkSmartUrl = $("mkSmartUrl");
const mkSmartBtn = $("mkSmartBtn");
const mkSegPicker = $("mkSegPicker");
const mkSegActions = $("mkSegActions");
const mkSegApply = $("mkSegApply");
const mkFetchUrl = $("mkFetchUrl");
const mkFetchBtn = $("mkFetchBtn");
const mkMethod = $("mkMethod");
const mkStatus = $("mkStatus");
const mkDelay = $("mkDelay");
const mkHeaders = $("mkHeaders");
const mkBody = $("mkBody");
const mkBodyHint = $("mkBodyHint");
const mkSave = $("mkSave");
const mkCancel = $("mkCancel");

const sessionContent = $("sessionContent");
const actRecBtn = $("actRecBtn");
const actClearBtn = $("actClearBtn");
const actList = $("actList");
const selectionSummary = $("selectionSummary");
const openSettingsBtn = $("openSettingsBtn");

const confirmOverlay = $("confirmOverlay");
const confirmTitle = $("confirmTitle");
const confirmMsg = $("confirmMsg");
const confirmCancel = $("confirmCancel");
const confirmOk = $("confirmOk");

/* ============================================================
   CONSTANTS + ICONS
   ============================================================ */
const DEFAULT_SELECTED = [];

const COPY_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 0 2 2v1"></path></svg>';
const CHECK_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
const TRASH_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>';
const EDIT_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path></svg>';
const EYE_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
const EYE_OFF_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path><path d="M6.61 6.61A13.526 13.526 0 0 0 1 12s4 8 11 8a9.74 9.74 0 0 0 5.39-1.61"></path><line x1="2" y1="2" x2="22" y2="22"></line></svg>';
const EXTERNAL_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>';

const VALID_SAME_SITE = new Set([
  "no_restriction",
  "lax",
  "strict",
  "unspecified",
]);

/* ============================================================
   THEME — dark (default) / light, persisted per profile
   ============================================================ */
const MOON_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
const SUN_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></svg>';

function applyTheme(theme) {
  const light = theme === "light";
  if (light) document.body.dataset.theme = "light";
  else delete document.body.dataset.theme;
  if (themeBtn) {
    themeBtn.innerHTML = light ? SUN_ICON_SVG : MOON_ICON_SVG;
    const label = light ? "Switch to dark theme" : "Switch to light theme";
    themeBtn.title = label;
    themeBtn.setAttribute("aria-label", label);
  }
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = document.body.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    setStorage({ theme: next }).catch(() => {});
  });
}

/* ============================================================
   PROMISIFIED CHROME API WRAPPERS
   ============================================================ */
/* Cache the active tab for the popup's lifetime; refreshed on
   tab activation / navigation events. */
let _cachedTab = null;

function getCurrentTab() {
  if (_cachedTab) return Promise.resolve(_cachedTab);
  return new Promise((resolve) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      _cachedTab = tabs[0] || null;
      resolve(_cachedTab);
    });
  });
}

chrome.tabs.onActivated.addListener(() => {
  _cachedTab = null;
});

function getCookiesForUrl(url) {
  return new Promise((resolve) => {
    chrome.cookies.getAll({ url }, (cookies) => resolve(cookies || []));
  });
}

function setCookie(details) {
  return new Promise((resolve) => {
    chrome.cookies.set(details, (cookie) => resolve(cookie));
  });
}

function removeCookie(details) {
  return new Promise((resolve) => {
    chrome.cookies.remove(details, (cookie) => resolve(cookie));
  });
}

function getStorage(keys) {
  return new Promise((resolve) => {
    chrome.storage.local.get(keys, (result) => resolve(result));
  });
}

/* Surfaces chrome.storage errors (e.g. QUOTA_BYTES) instead of
   silently resolving. */
function setStorage(obj) {
  return new Promise((resolve, reject) => {
    chrome.storage.local.set(obj, () => {
      const err = chrome.runtime.lastError;
      if (err) reject(new Error(err.message));
      else resolve();
    });
  });
}

function clearStorage() {
  return new Promise((resolve) => {
    chrome.storage.local.clear(() => resolve());
  });
}

/* Origin-scoped wipe via chrome.browsingData — reliable even when
   other tabs hold the data open (unlike in-page deleteDatabase). */
function removeBrowsingData(origins, dataToRemove) {
  return new Promise((resolve) => {
    if (!chrome.browsingData) {
      resolve({ _error: "browsingData API not available" });
      return;
    }
    chrome.browsingData.remove({ origins }, dataToRemove, () => {
      const err = chrome.runtime.lastError;
      resolve(err ? { _error: err.message } : { ok: true });
    });
  });
}

function executeScript(tabId, func, args = []) {
  return new Promise((resolve) => {
    chrome.scripting.executeScript(
      { target: { tabId }, func, args },
      (results) => {
        if (chrome.runtime.lastError) {
          resolve({ _error: chrome.runtime.lastError.message });
        } else if (!results || !results[0]) {
          resolve({ _error: "No results" });
        } else {
          resolve(results[0].result);
        }
      },
    );
  });
}

/* ============================================================
   HELPERS
   ============================================================ */
function getOriginFromUrl(url) {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

function getDomainFromUrl(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

async function getCurrentDomain() {
  const tab = await getCurrentTab();
  return tab && tab.url ? getDomainFromUrl(tab.url) : null;
}

/* Chrome blocks script injection on chrome://, the Web Store and
   some internal pages. Map raw API errors to an honest explanation. */
function friendlyScriptError(raw) {
  const msg = String(raw || "");
  if (
    /cannot access|chrome:\/\/|gallery|cannot be scripted|extensions gallery|permission|denied|about:|edge:\/\//i.test(
      msg,
    )
  ) {
    return "This page doesn't allow extensions to read storage (Chrome blocks script access on internal and restricted pages). Cookies still work.";
  }
  return `Storage access failed: ${msg}`;
}

/* ---------- Status / toast ---------- */
let _statusTimer = null;

function hideStatus() {
  clearTimeout(_statusTimer);
  _statusTimer = null;
  statusEl.className = "status";
  statusEl.textContent = "";
}

function showStatus(message, type = "info", { sticky = false } = {}) {
  clearTimeout(_statusTimer);
  statusEl.className = `status show ${type}`;
  statusEl.textContent = "";
  const msgNode = document.createElement("span");
  /* Safe text rendering: split on newlines, insert <br> between
     text nodes. Never innerHTML — cookie/storage names flow here. */
  String(message)
    .split("\n")
    .forEach((line, i) => {
      if (i > 0) msgNode.appendChild(document.createElement("br"));
      msgNode.appendChild(document.createTextNode(line));
    });
  statusEl.appendChild(msgNode);
  const closeBtn = statusClose.cloneNode(true);
  closeBtn.addEventListener("click", hideStatus);
  statusEl.appendChild(closeBtn);
  /* Errors stay until dismissed; everything else auto-dismisses. */
  if (!sticky && type !== "error") {
    _statusTimer = setTimeout(hideStatus, 4500);
  }
}

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard
      .writeText(text)
      .catch(() => execCommandCopy(text));
  }
  return execCommandCopy(text);
}

function execCommandCopy(text) {
  return new Promise((resolve, reject) => {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.left = "0";
      textarea.style.top = "0";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (ok) resolve();
      else reject(new Error("execCommand copy returned false"));
    } catch (err) {
      reject(err);
    }
  });
}

function hideTokenBox() {
  tokenBox.classList.remove("show");
  tokenValue.textContent = "";
}

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function formatCount(ms) {
  if (ms <= 0) return "EXPIRED";
  const s = Math.floor(ms / 1000);
  const days = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (days > 0) return days + "d " + h + "h " + m + "m";
  if (h > 0) return h + "h " + m + "m " + sec + "s";
  if (m > 0) return m + "m " + sec + "s";
  return sec + "s";
}

function summarizeCounts(ck, lk, sk, idb, cs) {
  const parts = [];
  if (ck > 0) parts.push(`${ck} cookie${ck > 1 ? "s" : ""}`);
  if (lk > 0) parts.push(`${lk} localStorage item${lk > 1 ? "s" : ""}`);
  if (sk > 0) parts.push(`${sk} sessionStorage item${sk > 1 ? "s" : ""}`);
  if (idb > 0) parts.push(`${idb} IndexedDB db${idb > 1 ? "s" : ""}`);
  if (cs > 0) parts.push(`${cs} cache${cs > 1 ? "s" : ""}`);
  return parts.join(", ") || "nothing";
}

/* ============================================================
   COOKIE IDENTITY + DESCRIPTORS
   Cookies are keyed by name|domain|path so same-named cookies on
   different paths/domains stay distinct through select/copy/paste.
   ============================================================ */
const cookieId = (c) => `${c.name}|${c.domain}|${c.path}`;

function descFromCookie(c) {
  return {
    name: c.name,
    value: c.value,
    domain: c.domain,
    path: c.path,
    secure: c.secure,
    httpOnly: c.httpOnly,
    sameSite: c.sameSite,
    expirationDate: c.expirationDate ?? null,
    hostOnly: c.hostOnly,
    storeId: c.storeId,
  };
}

/* Normalize both storage formats:
   new  -> [{ name, value, domain, path, ... }]
   old  -> { name: value }  (legacy storedCookies / old profiles) */
function normalizeCookies(cookies) {
  if (Array.isArray(cookies)) return cookies;
  return Object.entries(cookies || {}).map(([name, value]) => ({
    name,
    value,
  }));
}

/* Backwards-compatible selection check: new entries are full
   identities; legacy entries are bare names that match any cookie. */
function isCookieSelected(selected, desc) {
  return selected.includes(cookieId(desc)) || selected.includes(desc.name);
}

/* Details for chrome.cookies.set when transplanting a cookie onto
   the current site. Preserves path/secure/httpOnly/sameSite/expiry;
   domain is only re-applied when the original was a domain cookie
   that also covers the target host. */
function buildSetDetails(desc, origin, host) {
  const details = {
    url: origin,
    name: desc.name,
    value: desc.value ?? "",
    path: desc.path || "/",
  };
  if (desc.secure) details.secure = true;
  if (desc.httpOnly) details.httpOnly = true;
  if (desc.sameSite && VALID_SAME_SITE.has(desc.sameSite)) {
    details.sameSite = desc.sameSite;
  }
  if (desc.expirationDate && desc.expirationDate * 1000 > Date.now()) {
    details.expirationDate = Math.floor(desc.expirationDate);
  }
  if (desc.domain && desc.domain.startsWith(".")) {
    const bare = desc.domain.slice(1);
    if (host === bare || host.endsWith("." + bare)) {
      details.domain = desc.domain;
    }
  }
  return details;
}

/* URL used to edit/remove a specific cookie in place — built from
   its own domain and path so we hit the right cookie, not a sibling
   that happens to share the name. */
function cookieUrl(desc) {
  const host = (desc.domain || "").replace(/^\./, "");
  const scheme = desc.secure ? "https://" : "http://";
  return `${scheme}${host}${desc.path || "/"}`;
}

/* Details for in-place edit — preserves the cookie's original
   domain attribute exactly (only sent for domain cookies). */
function buildEditDetails(desc, newValue) {
  const details = {
    url: cookieUrl(desc),
    name: desc.name,
    value: newValue,
    path: desc.path || "/",
  };
  if (desc.domain && desc.domain.startsWith(".")) {
    details.domain = desc.domain;
  }
  if (desc.secure) details.secure = true;
  if (desc.httpOnly) details.httpOnly = true;
  if (desc.sameSite && VALID_SAME_SITE.has(desc.sameSite)) {
    details.sameSite = desc.sameSite;
  }
  if (desc.expirationDate && desc.expirationDate * 1000 > Date.now()) {
    details.expirationDate = Math.floor(desc.expirationDate);
  }
  return details;
}

/* ============================================================
   CONFIRMATION UI
   Modal for high-impact actions; two-step inline arm for small
   row deletes (click once to arm, again to confirm — cancels on
   timeout automatically).
   ============================================================ */
let _confirmResolve = null;

function confirmDialog({ title, message, confirmLabel = "Confirm" }) {
  return new Promise((resolve) => {
    _confirmResolve = resolve;
    confirmTitle.textContent = title;
    confirmMsg.textContent = message;
    confirmOk.textContent = confirmLabel;
    confirmOverlay.hidden = false;
    confirmCancel.focus();
  });
}

function _closeConfirm(result) {
  confirmOverlay.hidden = true;
  const resolve = _confirmResolve;
  _confirmResolve = null;
  if (resolve) resolve(result);
}

confirmOk.addEventListener("click", () => _closeConfirm(true));
confirmCancel.addEventListener("click", () => _closeConfirm(false));
confirmOverlay.addEventListener("click", (e) => {
  if (e.target === confirmOverlay) _closeConfirm(false);
});

/* Two-step delete: first click arms (red), second confirms. */
function armConfirm(btn, onConfirm) {
  if (btn.dataset.armed === "1") {
    clearTimeout(Number(btn.dataset.armTimer));
    btn.dataset.armed = "";
    btn.classList.remove("confirm");
    btn.title = btn.dataset.origTitle;
    onConfirm();
    return;
  }
  btn.dataset.origTitle = btn.title;
  btn.dataset.armed = "1";
  btn.classList.add("confirm");
  btn.title = "Click again to confirm";
  btn.dataset.armTimer = String(
    setTimeout(() => {
      btn.dataset.armed = "";
      btn.classList.remove("confirm");
      btn.title = btn.dataset.origTitle;
    }, 3000),
  );
}

/* ============================================================
   BUSY STATE — disable + spinner while an async op runs.
   ============================================================ */
async function withBusy(btn, task) {
  if (btn.disabled) return;
  btn.disabled = true;
  btn.classList.add("is-loading");
  try {
    await task();
  } catch (err) {
    showStatus(
      err && err.message ? err.message : "Something went wrong.",
      "error",
    );
  } finally {
    btn.disabled = false;
    btn.classList.remove("is-loading");
  }
}

/* ============================================================
   TAB GROUPS — shared click/keyboard/ARIA logic for the main
   tabs and both subtab groups (roving tabindex + arrow keys).
   ============================================================ */
function initTabGroup(selector, { onSwitch } = {}) {
  const tabs = Array.from(document.querySelectorAll(selector));
  let current = null;

  function activate(tab) {
    const name = tab.dataset.tab || tab.dataset.subtab;
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = $(t.getAttribute("aria-controls"));
      if (panel) panel.classList.toggle("active", on);
    });
    if (onSwitch && current !== name) onSwitch(name);
    current = name;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (e) => {
      /* Hidden tabs (e.g. Activity before unlock) are skipped in
         arrow-key navigation. */
      const visible = tabs.filter((t) => !t.hidden);
      const idx = visible.indexOf(tab);
      if (idx === -1) return;
      let target = null;
      if (e.key === "ArrowRight")
        target = visible[(idx + 1) % visible.length];
      else if (e.key === "ArrowLeft")
        target = visible[(idx - 1 + visible.length) % visible.length];
      else if (e.key === "Home") target = visible[0];
      else if (e.key === "End") target = visible[visible.length - 1];
      if (target) {
        e.preventDefault();
        target.focus();
        activate(target);
      }
    });
  });

  return { activate: (name) => activate(tabs.find((t) => (t.dataset.tab || t.dataset.subtab) === name)) };
}

let sessionTimerInterval = null;
let _sessionCountdownNodes = null;

const mainTabs = initTabGroup(".tab", {
  onSwitch: (name) => {
    if (name === "session") renderSession();
    if (name === "profiles") renderProfiles();
    if (name === "mocks") renderMocks();
    if (name === "activity") startActPoll();
    else stopActPoll();
    if (name !== "session" && sessionTimerInterval) {
      clearInterval(sessionTimerInterval);
      sessionTimerInterval = null;
    }
  },
});

initTabGroup(".subtab-bar .subtab[data-subtab]");

/* ============================================================
   PER-SITE SELECTION (cookies + storage)
   Cookie selections store name|domain|path identities.
   ============================================================ */
async function loadSelectedCookies() {
  const domain = await getCurrentDomain();
  if (!domain) return DEFAULT_SELECTED;
  const result = await getStorage([`selectedCookies_${domain}`]);
  const key = `selectedCookies_${domain}`;
  return Array.isArray(result[key]) ? result[key] : DEFAULT_SELECTED;
}

async function saveSelectedCookies(selected) {
  const domain = await getCurrentDomain();
  if (!domain) return;
  await setStorage({ [`selectedCookies_${domain}`]: selected });
  updateSelectionSummary();
}

async function loadSelectedStorage(type) {
  const domain = await getCurrentDomain();
  if (!domain) return [];
  const key = `selected${type}_${domain}`;
  const result = await getStorage([key]);
  return Array.isArray(result[key]) ? result[key] : [];
}

async function saveSelectedStorage(type, selected) {
  const domain = await getCurrentDomain();
  if (!domain) return;
  await setStorage({ [`selected${type}_${domain}`]: selected });
  updateSelectionSummary();
}

async function updateSelectionSummary() {
  const domain = await getCurrentDomain();
  if (!domain) {
    selectionSummary.textContent = "No selectable data on this page";
    return;
  }
  const result = await getStorage([
    `selectedCookies_${domain}`,
    `selectedLS_${domain}`,
    `selectedSS_${domain}`,
    `selectedIDB_${domain}`,
    `selectedCaches_${domain}`,
  ]);
  const ck = (result[`selectedCookies_${domain}`] || []).length;
  const lk = (result[`selectedLS_${domain}`] || []).length;
  const sk = (result[`selectedSS_${domain}`] || []).length;
  const ik = (result[`selectedIDB_${domain}`] || []).length;
  const nk = (result[`selectedCaches_${domain}`] || []).length;
  selectionSummary.textContent =
    ck + lk + sk + ik + nk === 0
      ? "Nothing selected — Copy will have nothing to grab"
      : `Selected: ${summarizeCounts(ck, lk, sk, ik, nk)}`;
}

/* ============================================================
   STORAGE CAPTURE / INJECTION (with cache)
   ============================================================ */
let _storageCache = null;
let _storageCacheTabId = null;
const _STORAGE_CACHE_TTL = 5000;

function invalidateStorageCache() {
  _storageCache = null;
  _storageCacheTabId = null;
}

async function captureStorage(tab) {
  if (!tab || !tab.id) {
    return { localStorage: {}, sessionStorage: {}, _error: "No tab" };
  }

  const now = Date.now();
  if (
    _storageCache &&
    _storageCacheTabId === tab.id &&
    now - _storageCache._cacheTime < _STORAGE_CACHE_TTL
  ) {
    return _storageCache;
  }

  if (!chrome.scripting) {
    return {
      localStorage: {},
      sessionStorage: {},
      _error: "scripting API not available",
    };
  }

  /* Metadata only for IndexedDB / Cache Storage — names and record
     counts, never record payloads. Full reads happen on explicit
     copy via captureIDBData / captureCacheData, keeping this call cheap. */
  const result = await executeScript(tab.id, async () => {
    const ls = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k === "__thMocks") continue; // internal mock-agent config
      ls[k] = localStorage.getItem(k);
    }
    const ss = {};
    for (let i = 0; i < sessionStorage.length; i++) {
      const k = sessionStorage.key(i);
      ss[k] = sessionStorage.getItem(k);
    }

    const idb = [];
    try {
      if (typeof indexedDB !== "undefined" && indexedDB.databases) {
        const dbs = await indexedDB.databases();
        for (const d of dbs) {
          if (!d || !d.name) continue;
          try {
            const db = await new Promise((res, rej) => {
              const req = indexedDB.open(d.name);
              req.onsuccess = () => res(req.result);
              req.onerror = () => rej(req.error);
              req.onblocked = () => rej(new Error("blocked"));
            });
            const version = db.version;
            let stores = [...db.objectStoreNames].map((name) => ({
              name,
              count: -1,
            }));
            try {
              if (stores.length > 0) {
                const tx = db.transaction([...db.objectStoreNames]);
                stores = await Promise.all(
                  stores.map(
                    (s) =>
                      new Promise((res) => {
                        const c = tx.objectStore(s.name).count();
                        c.onsuccess = () =>
                          res({ name: s.name, count: c.result });
                        c.onerror = () => res({ name: s.name, count: -1 });
                      }),
                  ),
                );
              }
            } catch (_) {}
            db.close();
            idb.push({ name: d.name, version, stores });
          } catch (_) {
            idb.push({ name: d.name, version: d.version || 0, stores: [] });
          }
        }
      }
    } catch (_) {}

    const cs = [];
    try {
      if (typeof caches !== "undefined") {
        const names = await caches.keys();
        for (const n of names) {
          try {
            const cache = await caches.open(n);
            const reqs = await cache.keys();
            cs.push({ name: n, count: reqs.length });
          } catch (_) {
            cs.push({ name: n, count: -1 });
          }
        }
      }
    } catch (_) {}

    return {
      localStorage: ls,
      sessionStorage: ss,
      indexedDB: idb,
      cacheStorage: cs,
      idbUnsupported:
        typeof indexedDB === "undefined" || !indexedDB.databases,
    };
  });

  if (result._error) return result;

  result._cacheTime = Date.now();
  _storageCache = result;
  _storageCacheTabId = tab.id;
  return result;
}

async function injectStorage(tab, lsData, ssData) {
  if (!chrome.scripting) {
    return { lsCount: 0, ssCount: 0, _error: "scripting API not available" };
  }
  return executeScript(
    tab.id,
    (ls, ss) => {
      let lsCount = 0;
      let ssCount = 0;
      Object.entries(ls).forEach(([k, v]) => {
        try {
          localStorage.setItem(k, v);
          lsCount++;
        } catch (e) {}
      });
      Object.entries(ss).forEach(([k, v]) => {
        try {
          sessionStorage.setItem(k, v);
          ssCount++;
        } catch (e) {}
      });
      return { lsCount, ssCount };
    },
    [lsData || {}, ssData || {}],
  );
}

/* ---------- IndexedDB capture / restore ----------
   Injected functions are serialized to source — they cannot use
   popup-scope helpers, so ser/deser/base64 helpers are declared
   inside each function body. */

/* Reads every record in the named databases. Values and keys are
   tagged-serialized because executeScript results must be
   JSON-serializable while IDB holds structured-clone values. */
async function captureIDBData(tab, dbNames) {
  if (!chrome.scripting) {
    return { _error: "scripting API not available" };
  }
  return executeScript(
    tab.id,
    async (names) => {
      function u8ToB64(buf) {
        const bytes = new Uint8Array(buf);
        let bin = "";
        const CH = 0x8000;
        for (let i = 0; i < bytes.length; i += CH) {
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
        }
        return btoa(bin);
      }
      async function ser(v) {
        if (v === undefined) return { __t: "undef" };
        if (v === null) return null;
        const t = typeof v;
        if (t === "string" || t === "number" || t === "boolean") return v;
        if (t === "bigint") return { __t: "BigInt", v: v.toString() };
        if (v instanceof Date) return { __t: "Date", v: v.toISOString() };
        if (v instanceof RegExp)
          return { __t: "RegExp", v: [v.source, v.flags] };
        if (v instanceof ArrayBuffer)
          return { __t: "ArrayBuffer", v: u8ToB64(v) };
        if (ArrayBuffer.isView(v)) {
          return {
            __t: v.constructor.name,
            v: u8ToB64(
              v.buffer.slice(v.byteOffset, v.byteOffset + v.byteLength),
            ),
          };
        }
        if (typeof Blob !== "undefined" && v instanceof Blob) {
          return {
            __t: "Blob",
            type: v.type || "",
            v: u8ToB64(await v.arrayBuffer()),
          };
        }
        if (v instanceof Map) {
          const out = [];
          for (const [k, x] of v.entries()) {
            out.push([await ser(k), await ser(x)]);
          }
          return { __t: "Map", v: out };
        }
        if (v instanceof Set) {
          const out = [];
          for (const x of v.values()) out.push(await ser(x));
          return { __t: "Set", v: out };
        }
        if (Array.isArray(v)) {
          const out = [];
          for (const x of v) out.push(await ser(x));
          return out;
        }
        if (t === "object") {
          const out = {};
          for (const k of Object.keys(v)) out[k] = await ser(v[k]);
          return out;
        }
        return { __t: "Unsupported", v: String(v) };
      }
      function reqP(req) {
        return new Promise((res, rej) => {
          req.onsuccess = () => res(req.result);
          req.onerror = () => rej(req.error);
        });
      }
      function openDB(name) {
        return new Promise((res, rej) => {
          const req = indexedDB.open(name);
          req.onsuccess = () => res(req.result);
          req.onerror = () => rej(req.error);
          req.onblocked = () => rej(new Error("blocked"));
        });
      }

      const dbs = [];
      for (const name of names) {
        try {
          const db = await openDB(name);
          const info = { name, version: db.version, stores: [] };
          for (const sName of [...db.objectStoreNames]) {
            try {
              const tx = db.transaction(sName, "readonly");
              const os = tx.objectStore(sName);
              const storeInfo = {
                name: sName,
                keyPath: os.keyPath,
                autoIncrement: os.autoIncrement,
                indexes: [...os.indexNames].map((ixName) => {
                  const ix = os.index(ixName);
                  return {
                    name: ixName,
                    keyPath: ix.keyPath,
                    unique: ix.unique,
                    multiEntry: ix.multiEntry,
                  };
                }),
                records: [],
              };
              const [keys, vals] = await Promise.all([
                reqP(os.getAllKeys()),
                reqP(os.getAll()),
              ]);
              for (let i = 0; i < vals.length; i++) {
                storeInfo.records.push({
                  k: await ser(keys[i]),
                  v: await ser(vals[i]),
                });
              }
              info.stores.push(storeInfo);
            } catch (e) {
              info.stores.push({
                name: sName,
                error: String((e && e.message) || e),
              });
            }
          }
          db.close();
          dbs.push(info);
        } catch (e) {
          dbs.push({ name, error: String((e && e.message) || e) });
        }
      }
      return dbs;
    },
    [dbNames],
  );
}

/* Reads request->response entries for the named caches. Response
   bodies are base64'd; opaque / unreadable responses are marked and
   skipped on restore. */
async function captureCacheData(tab, cacheNames) {
  if (!chrome.scripting) {
    return { _error: "scripting API not available" };
  }
  return executeScript(
    tab.id,
    async (names) => {
      function u8ToB64(buf) {
        const bytes = new Uint8Array(buf);
        let bin = "";
        const CH = 0x8000;
        for (let i = 0; i < bytes.length; i += CH) {
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
        }
        return btoa(bin);
      }
      if (typeof caches === "undefined") {
        return { _error: "Cache API not available on this page" };
      }
      const out = [];
      for (const name of names) {
        try {
          const cache = await caches.open(name);
          const info = { name, entries: [] };
          const reqs = await cache.keys();
          for (const req of reqs) {
            try {
              const res = await cache.match(req);
              if (!res || res.type === "opaque" || res.status === 0) {
                info.entries.push({ url: req.url, opaque: true });
                continue;
              }
              info.entries.push({
                url: req.url,
                method: req.method,
                status: res.status,
                statusText: res.statusText,
                headers: [...res.headers.entries()],
                body: u8ToB64(await res.arrayBuffer()),
              });
            } catch (_) {
              info.entries.push({ url: req.url, opaque: true });
            }
          }
          out.push(info);
        } catch (e) {
          out.push({ name, error: String((e && e.message) || e) });
        }
      }
      return out;
    },
    [cacheNames],
  );
}

/* Restores captured databases. Recreates missing object stores and
   indexes via a version bump; existing stores keep their schema and
   get records written in. Returns per-record success/fail counts. */
async function injectIDB(tab, dbs) {
  if (!chrome.scripting) {
    return {
      idbRecords: 0,
      idbFailed: 0,
      _error: "scripting API not available",
    };
  }
  return executeScript(
    tab.id,
    async (dbList) => {
      function b64ToU8(b64) {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return bytes;
      }
      function deser(v) {
        if (v === null || typeof v !== "object") return v;
        if (Array.isArray(v)) return v.map(deser);
        if (v.__t) {
          switch (v.__t) {
            case "undef":
              return undefined;
            case "BigInt":
              return BigInt(v.v);
            case "Date":
              return new Date(v.v);
            case "RegExp":
              return new RegExp(v.v[0], v.v[1]);
            case "ArrayBuffer":
              return b64ToU8(v.v).buffer;
            case "Blob":
              return new Blob([b64ToU8(v.v)], { type: v.type || "" });
            case "Map":
              return new Map(v.v.map(([k, x]) => [deser(k), deser(x)]));
            case "Set":
              return new Set(v.v.map(deser));
            case "Unsupported":
              return v.v;
            default: {
              const buf = b64ToU8(v.v).buffer;
              if (v.__t === "DataView") return new DataView(buf);
              const Ctor = self[v.__t];
              if (typeof Ctor === "function" && Ctor.BYTES_PER_ELEMENT) {
                return new Ctor(buf);
              }
              return v.v;
            }
          }
        }
        const out = {};
        for (const k of Object.keys(v)) out[k] = deser(v[k]);
        return out;
      }
      function openReq(req) {
        return new Promise((res, rej) => {
          req.onsuccess = () => res(req.result);
          req.onerror = () => rej(req.error);
          req.onblocked = () =>
            rej(new Error("blocked — close other tabs using this database"));
        });
      }

      const counts = { idbRecords: 0, idbFailed: 0 };
      const errors = [];
      for (const d of dbList) {
        if (!d || d.error || !Array.isArray(d.stores)) continue;
        try {
          /* Phase 1: open (auto-creates an empty v1 DB if missing),
             then bump the version to create any missing stores. */
          let db = await openReq(indexedDB.open(d.name));
          const have = new Set([...db.objectStoreNames]);
          const missing = d.stores.filter(
            (s) => !s.error && !have.has(s.name),
          );
          if (missing.length > 0) {
            const targetVersion = db.version + 1;
            db.close();
            const req = indexedDB.open(d.name, targetVersion);
            req.onupgradeneeded = () => {
              const udb = req.result;
              for (const s of d.stores) {
                if (s.error || udb.objectStoreNames.contains(s.name)) {
                  continue;
                }
                try {
                  const opts = { autoIncrement: !!s.autoIncrement };
                  if (s.keyPath !== null && s.keyPath !== undefined) {
                    opts.keyPath = s.keyPath;
                  }
                  const os = udb.createObjectStore(s.name, opts);
                  for (const ix of s.indexes || []) {
                    try {
                      os.createIndex(ix.name, ix.keyPath, {
                        unique: !!ix.unique,
                        multiEntry: !!ix.multiEntry,
                      });
                    } catch (_) {}
                  }
                } catch (_) {}
              }
            };
            db = await openReq(req);
          }

          /* Phase 2: write records per store. preventDefault on
             request errors keeps the transaction alive. */
          for (const s of d.stores) {
            if (s.error || !Array.isArray(s.records)) continue;
            if (!db.objectStoreNames.contains(s.name)) {
              counts.idbFailed += s.records.length;
              continue;
            }
            const tx = db.transaction(s.name, "readwrite");
            const os = tx.objectStore(s.name);
            const inline = os.keyPath != null;
            for (const r of s.records) {
              try {
                const val = deser(r.v);
                const kreq = inline
                  ? os.put(val)
                  : os.put(val, deser(r.k));
                kreq.onsuccess = () => {
                  counts.idbRecords++;
                };
                kreq.onerror = (ev) => {
                  counts.idbFailed++;
                  ev.preventDefault();
                };
              } catch (_) {
                counts.idbFailed++;
              }
            }
            await new Promise((res) => {
              tx.oncomplete = res;
              tx.onabort = res;
              tx.onerror = res;
            });
          }
          db.close();
        } catch (e) {
          errors.push(`${d.name}: ${(e && e.message) || e}`);
        }
      }
      if (errors.length) counts._error = errors.join("; ");
      return counts;
    },
    [dbs],
  );
}

/* Restores captured cache entries via cache.put. Opaque entries and
   entries whose Response can't be reconstructed are counted failed. */
async function injectCaches(tab, cachesData) {
  if (!chrome.scripting) {
    return {
      csEntries: 0,
      csFailed: 0,
      _error: "scripting API not available",
    };
  }
  return executeScript(
    tab.id,
    async (cacheList) => {
      function b64ToU8(b64) {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return bytes;
      }
      const counts = { csEntries: 0, csFailed: 0 };
      if (typeof caches === "undefined") {
        counts._error = "Cache API not available on this page";
        return counts;
      }
      for (const c of cacheList) {
        if (!c || c.error) continue;
        try {
          const cache = await caches.open(c.name);
          for (const e of c.entries || []) {
            if (!e || e.opaque) continue;
            try {
              const res = new Response(b64ToU8(e.body).buffer, {
                status: e.status,
                statusText: e.statusText || "",
                headers: e.headers,
              });
              await cache.put(e.url, res);
              counts.csEntries++;
            } catch (_) {
              counts.csFailed++;
            }
          }
        } catch (_) {
          counts.csFailed += (c.entries || []).filter(
            (e) => e && !e.opaque,
          ).length;
        }
      }
      return counts;
    },
    [cachesData],
  );
}

/* Invalidate caches when tab navigates */
chrome.tabs.onUpdated.addListener((tabId, info) => {
  if (info.url) {
    _cachedTab = null;
    if (_storageCacheTabId === tabId) invalidateStorageCache();
  } else if (info.status === "loading") {
    if (_storageCacheTabId === tabId) invalidateStorageCache();
  }
});

/* ============================================================
   SHARED: Gather selected data + Apply data to site
   Cookie gathering is independent of storage capture so
   restricted pages (no scripting) still support cookie flows.
   ============================================================ */
async function gatherSelectedData(tab) {
  const domain = getDomainFromUrl(tab.url);
  if (!domain) {
    return {
      error:
        "Cannot detect site domain. Open a normal http(s) page and try again.",
    };
  }
  const ckKey = `selectedCookies_${domain}`;
  const lsKey = `selectedLS_${domain}`;
  const ssKey = `selectedSS_${domain}`;
  const idbKey = `selectedIDB_${domain}`;
  const csKey = `selectedCaches_${domain}`;
  const result = await getStorage([ckKey, lsKey, ssKey, idbKey, csKey]);
  const selectedCookies = Array.isArray(result[ckKey]) ? result[ckKey] : [];
  const selectedLS = Array.isArray(result[lsKey]) ? result[lsKey] : [];
  const selectedSS = Array.isArray(result[ssKey]) ? result[ssKey] : [];
  const selectedIDB = Array.isArray(result[idbKey]) ? result[idbKey] : [];
  const selectedCaches = Array.isArray(result[csKey]) ? result[csKey] : [];

  if (
    selectedCookies.length === 0 &&
    selectedLS.length === 0 &&
    selectedSS.length === 0 &&
    selectedIDB.length === 0 &&
    selectedCaches.length === 0
  ) {
    return {
      error:
        "Nothing selected. Click “Select data” to choose cookies or storage items first.",
    };
  }

  /* Cookies — always gathered, independent of scripting */
  const pageCookies = await getCookiesForUrl(tab.url);
  const matched = [];
  const seen = new Set();
  selectedCookies.forEach((entry) => {
    if (entry.includes("|")) {
      const c = pageCookies.find((c) => cookieId(c) === entry);
      if (c && !seen.has(cookieId(c))) {
        seen.add(cookieId(c));
        matched.push(descFromCookie(c));
      }
    } else {
      /* Legacy bare-name selection: gather every cookie with that name */
      pageCookies
        .filter((c) => c.name === entry)
        .forEach((c) => {
          if (!seen.has(cookieId(c))) {
            seen.add(cookieId(c));
            matched.push(descFromCookie(c));
          }
        });
    }
  });

  /* Storage — only attempted when storage items were selected,
     and failure never discards cookies already gathered. */
  let storageError = null;
  const filteredLS = {};
  const filteredSS = {};
  if (selectedLS.length > 0 || selectedSS.length > 0) {
    const storage = await captureStorage(tab);
    if (storage._error) {
      storageError = friendlyScriptError(storage._error);
    } else {
      selectedLS.forEach((key) => {
        if (storage.localStorage[key] !== undefined)
          filteredLS[key] = storage.localStorage[key];
      });
      selectedSS.forEach((key) => {
        if (storage.sessionStorage[key] !== undefined)
          filteredSS[key] = storage.sessionStorage[key];
      });
    }
  }

  /* IndexedDB + Cache Storage — full record reads happen only here,
     on explicit copy/share. Failures degrade to a warning; they never
     discard data already gathered. */
  let capturedIDB = [];
  let capturedCaches = [];
  if (selectedIDB.length > 0) {
    const idbResult = await captureIDBData(tab, selectedIDB);
    if (idbResult._error) {
      storageError = storageError
        ? `${storageError}\n${friendlyScriptError(idbResult._error)}`
        : friendlyScriptError(idbResult._error);
    } else {
      capturedIDB = idbResult;
      const bad = idbResult.filter((d) => d.error).length;
      if (bad > 0) {
        storageError = storageError
          ? `${storageError}\n${bad} IndexedDB database${bad > 1 ? "s" : ""} could not be read`
          : `${bad} IndexedDB database${bad > 1 ? "s" : ""} could not be read`;
      }
    }
  }
  if (selectedCaches.length > 0) {
    const csResult = await captureCacheData(tab, selectedCaches);
    if (csResult._error) {
      storageError = storageError
        ? `${storageError}\n${friendlyScriptError(csResult._error)}`
        : friendlyScriptError(csResult._error);
    } else {
      capturedCaches = csResult;
      const bad = csResult.filter((c) => c.error).length;
      if (bad > 0) {
        storageError = storageError
          ? `${storageError}\n${bad} cache${bad > 1 ? "s" : ""} could not be read`
          : `${bad} cache${bad > 1 ? "s" : ""} could not be read`;
      }
    }
  }

  const ck = matched.length;
  const lk = Object.keys(filteredLS).length;
  const sk = Object.keys(filteredSS).length;
  const ik = capturedIDB.filter((d) => !d.error).length;
  const nk = capturedCaches.filter((c) => !c.error).length;

  if (ck === 0 && lk === 0 && sk === 0 && ik === 0 && nk === 0) {
    return {
      error: storageError
        ? `No matching data found, and ${storageError}`
        : "No matching data found on this site. Check your selection.",
    };
  }

  return {
    data: {
      cookies: matched,
      localStorage: filteredLS,
      sessionStorage: filteredSS,
      indexedDB: capturedIDB,
      cacheStorage: capturedCaches,
    },
    counts: { ck, lk, sk, idb: ik, cs: nk },
    storageError,
  };
}

async function applyDataToSite(tab, data) {
  const origin = getOriginFromUrl(tab.url);
  const host = getDomainFromUrl(tab.url);
  const descs = normalizeCookies(data.cookies);

  let cookieDone = 0;
  const failedNames = [];

  if (descs.length > 0) {
    const results = await Promise.all(
      descs.map((d) => setCookie(buildSetDetails(d, origin, host))),
    );
    results.forEach((cookie, i) => {
      if (cookie) cookieDone++;
      else failedNames.push(descs[i].name);
    });
  }

  /* Storage injection skipped entirely when there's nothing to inject —
     keeps cookie-only pastes working on script-restricted pages. */
  const lsData = data.localStorage || {};
  const ssData = data.sessionStorage || {};
  const idbData = (Array.isArray(data.indexedDB) ? data.indexedDB : []).filter(
    (d) => d && !d.error,
  );
  const csData = (
    Array.isArray(data.cacheStorage) ? data.cacheStorage : []
  ).filter((c) => c && !c.error);
  let counts = { lsCount: 0, ssCount: 0 };
  if (Object.keys(lsData).length > 0 || Object.keys(ssData).length > 0) {
    counts = await injectStorage(tab, lsData, ssData);
  }

  let idbCounts = { idbRecords: 0, idbFailed: 0 };
  let csCounts = { csEntries: 0, csFailed: 0 };
  if (idbData.length > 0) idbCounts = await injectIDB(tab, idbData);
  if (csData.length > 0) csCounts = await injectCaches(tab, csData);

  const errs = [counts._error, idbCounts._error, csCounts._error].filter(
    Boolean,
  );
  counts = {
    ...counts,
    idbRecords: idbCounts.idbRecords || 0,
    idbFailed: idbCounts.idbFailed || 0,
    csEntries: csCounts.csEntries || 0,
    csFailed: csCounts.csFailed || 0,
  };
  if (errs.length) counts._error = errs.join("\n");

  return {
    cookieDone,
    cookieFailed: failedNames.length,
    failedNames,
    counts,
    domain: host,
  };
}

async function maybeAutoReload(tab) {
  const r = await getStorage(["autoRefresh"]);
  if (r.autoRefresh === true) chrome.tabs.reload(tab.id);
}

/* ============================================================
   COOKIE SELECTOR LIST (edit + delete, identity-aware)
   ============================================================ */
function renderCookieList(cookies, selected) {
  cookieList.innerHTML = "";

  if (!cookies || cookies.length === 0) {
    cookieList.innerHTML =
      '<div class="settings-empty">No cookies found on this site.</div>';
    return;
  }

  const descs = cookies
    .map(descFromCookie)
    .sort((a, b) =>
      a.name === b.name
        ? a.path.localeCompare(b.path)
        : a.name.localeCompare(b.name),
    );

  const checkboxes = [];
  const selectAllBar = document.createElement("div");
  selectAllBar.className = "select-all-bar";
  const selectAllBtn = document.createElement("button");
  selectAllBtn.className = "btn btn-small btn-secondary select-all-btn";
  selectAllBtn.type = "button";

  function updateSelectAllLabel() {
    const allChecked =
      checkboxes.length > 0 && checkboxes.every((cb) => cb.checked);
    selectAllBtn.textContent = allChecked ? "Deselect all" : "Select all";
  }

  selectAllBtn.addEventListener("click", () => {
    const allChecked = checkboxes.every((cb) => cb.checked);
    const newState = !allChecked;
    checkboxes.forEach((cb) => (cb.checked = newState));
    saveSelectedCookies(newState ? descs.map(cookieId) : []);
    updateSelectAllLabel();
  });
  selectAllBar.appendChild(selectAllBtn);
  cookieList.appendChild(selectAllBar);

  const fragment = document.createDocumentFragment();
  descs.forEach((desc) => {
    const id = cookieId(desc);
    const isChecked = isCookieSelected(selected, desc);

    const row = document.createElement("div");
    row.className = "cookie-toggle";

    const nameWrap = document.createElement("div");
    nameWrap.className = "cookie-name-wrap";
    const nameEl = document.createElement("span");
    nameEl.className = "cookie-name";
    nameEl.textContent = desc.name;
    nameEl.title = desc.name;
    const metaEl = document.createElement("span");
    metaEl.className = "cookie-meta";
    metaEl.textContent = `${desc.domain} · ${desc.path}`;
    nameWrap.appendChild(nameEl);
    nameWrap.appendChild(metaEl);

    const actionsWrap = document.createElement("div");
    actionsWrap.className = "cookie-actions";

    /* Copy value */
    const copyIconBtn = document.createElement("button");
    copyIconBtn.className = "row-icon";
    copyIconBtn.type = "button";
    copyIconBtn.title = `Copy ${desc.name} value`;
    copyIconBtn.setAttribute("aria-label", `Copy ${desc.name} value`);
    copyIconBtn.innerHTML = COPY_ICON_SVG;
    copyIconBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!desc.value) {
        showStatus(`No value for ${desc.name}.`, "error");
        return;
      }
      copyToClipboard(desc.value)
        .then(() => {
          showStatus(`Copied ${desc.name}`, "success");
          copyIconBtn.classList.add("copied");
          copyIconBtn.innerHTML = CHECK_ICON_SVG;
          setTimeout(() => {
            copyIconBtn.classList.remove("copied");
            copyIconBtn.innerHTML = COPY_ICON_SVG;
          }, 1200);
        })
        .catch(() => showStatus(`Failed to copy ${desc.name}.`, "error"));
    });

    /* Edit value (in place, preserving attributes) */
    const editIconBtn = document.createElement("button");
    editIconBtn.className = "row-icon";
    editIconBtn.type = "button";
    editIconBtn.title = `Edit ${desc.name} value`;
    editIconBtn.setAttribute("aria-label", `Edit ${desc.name} value`);
    editIconBtn.innerHTML = EDIT_ICON_SVG;
    editIconBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const input = document.createElement("input");
      input.className = "cookie-edit-input";
      input.type = "text";
      input.value = desc.value || "";
      input.setAttribute("aria-label", `New value for ${desc.name}`);
      nameWrap.replaceWith(input);
      input.focus();
      input.select();

      let done = false;
      const revert = () => {
        if (done) return;
        done = true;
        input.replaceWith(nameWrap);
      };

      async function saveEdit() {
        if (done) return;
        done = true;
        const result = await setCookie(
          buildEditDetails(desc, input.value),
        );
        input.replaceWith(nameWrap);
        if (result) {
          desc.value = input.value;
          showStatus(`Updated ${desc.name}`, "success");
        } else {
          showStatus(`Failed to update ${desc.name}.`, "error");
        }
      }

      input.addEventListener("keydown", (e2) => {
        if (e2.key === "Enter") saveEdit();
        if (e2.key === "Escape") revert();
      });
      input.addEventListener("blur", revert);
    });

    /* Delete — two-step confirm */
    const deleteIconBtn = document.createElement("button");
    deleteIconBtn.className = "row-icon delete";
    deleteIconBtn.type = "button";
    deleteIconBtn.title = `Delete ${desc.name}`;
    deleteIconBtn.setAttribute("aria-label", `Delete ${desc.name}`);
    deleteIconBtn.innerHTML = TRASH_ICON_SVG;
    deleteIconBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      armConfirm(deleteIconBtn, () => {
        const details = { url: cookieUrl(desc), name: desc.name };
        if (desc.storeId) details.storeId = desc.storeId;
        removeCookie(details).then((result) => {
          if (result) {
            showStatus(`Deleted ${desc.name}`, "success");
            refreshCookieList();
          } else {
            showStatus(`Failed to delete ${desc.name}.`, "error");
          }
        });
      });
    });

    /* Select toggle */
    const switchLabel = document.createElement("label");
    switchLabel.className = "switch";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = isChecked;
    input.setAttribute("aria-label", `Select ${desc.name}`);
    input.addEventListener("change", () => {
      loadSelectedCookies().then((current) => {
        /* Remove both the identity and any legacy bare-name entry
           for this cookie, then add the identity if checked. */
        const updated = current.filter(
          (e2) => e2 !== id && e2 !== desc.name,
        );
        if (input.checked) updated.push(id);
        saveSelectedCookies(updated);
        updateSelectAllLabel();
      });
    });
    checkboxes.push(input);
    const slider = document.createElement("span");
    slider.className = "slider";
    switchLabel.appendChild(input);
    switchLabel.appendChild(slider);

    actionsWrap.appendChild(copyIconBtn);
    actionsWrap.appendChild(editIconBtn);
    actionsWrap.appendChild(deleteIconBtn);
    actionsWrap.appendChild(switchLabel);

    row.appendChild(nameWrap);
    row.appendChild(actionsWrap);
    fragment.appendChild(row);
  });
  cookieList.appendChild(fragment);
  updateSelectAllLabel();
}

async function refreshCookieList() {
  const tab = await getCurrentTab();
  if (!tab || !tab.url) {
    cookieList.innerHTML =
      '<div class="settings-empty">Could not detect the active tab.</div>';
    return;
  }
  const cookies = await getCookiesForUrl(tab.url);
  const selected = await loadSelectedCookies();
  renderCookieList(cookies, selected);
}

/* ============================================================
   LS / SS SELECTOR LISTS
   ============================================================ */
function renderStorageList(container, type, items, selected) {
  container.innerHTML = "";
  const entries = Object.entries(items || {});

  if (entries.length === 0) {
    container.innerHTML = `<div class="settings-empty">No ${type === "LS" ? "localStorage" : "sessionStorage"} items on this site.</div>`;
    return;
  }

  const checkboxes = [];
  const selectAllBar = document.createElement("div");
  selectAllBar.className = "select-all-bar";
  const selectAllBtn = document.createElement("button");
  selectAllBtn.className = "btn btn-small btn-secondary select-all-btn";
  selectAllBtn.type = "button";

  function updateSelectAllLabel() {
    const allChecked =
      checkboxes.length > 0 && checkboxes.every((cb) => cb.checked);
    selectAllBtn.textContent = allChecked ? "Deselect all" : "Select all";
  }

  selectAllBtn.addEventListener("click", () => {
    const allChecked = checkboxes.every((cb) => cb.checked);
    const newState = !allChecked;
    checkboxes.forEach((cb) => (cb.checked = newState));
    saveSelectedStorage(
      type,
      newState ? entries.map(([key]) => key) : [],
    );
    updateSelectAllLabel();
  });
  selectAllBar.appendChild(selectAllBtn);
  container.appendChild(selectAllBar);

  const fragment = document.createDocumentFragment();
  entries.forEach(([key, value]) => {
    const isChecked = selected.includes(key);
    const row = document.createElement("div");
    row.className = "cookie-toggle";

    const nameWrap = document.createElement("div");
    nameWrap.className = "cookie-name-wrap";
    const label = document.createElement("span");
    label.className = "cookie-name";
    label.textContent = key;
    label.title = key;
    nameWrap.appendChild(label);

    const actionsWrap = document.createElement("div");
    actionsWrap.className = "cookie-actions";

    const copyIconBtn = document.createElement("button");
    copyIconBtn.className = "row-icon";
    copyIconBtn.type = "button";
    copyIconBtn.title = `Copy ${key} value`;
    copyIconBtn.setAttribute("aria-label", `Copy ${key} value`);
    copyIconBtn.innerHTML = COPY_ICON_SVG;
    copyIconBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      copyToClipboard(value)
        .then(() => {
          showStatus(`Copied ${key}`, "success");
          copyIconBtn.classList.add("copied");
          copyIconBtn.innerHTML = CHECK_ICON_SVG;
          setTimeout(() => {
            copyIconBtn.classList.remove("copied");
            copyIconBtn.innerHTML = COPY_ICON_SVG;
          }, 1200);
        })
        .catch(() => showStatus(`Failed to copy ${key}.`, "error"));
    });

    const deleteIconBtn = document.createElement("button");
    deleteIconBtn.className = "row-icon delete";
    deleteIconBtn.type = "button";
    deleteIconBtn.title = `Delete ${key}`;
    deleteIconBtn.setAttribute("aria-label", `Delete ${key}`);
    deleteIconBtn.innerHTML = TRASH_ICON_SVG;
    deleteIconBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      armConfirm(deleteIconBtn, () => {
        const storageName = type === "LS" ? "localStorage" : "sessionStorage";
        getCurrentTab().then((tab) => {
          if (!tab || !tab.id) return;
          executeScript(
            tab.id,
            (storageType, itemKey) => {
              if (storageType === "LS") localStorage.removeItem(itemKey);
              else sessionStorage.removeItem(itemKey);
            },
            [type, key],
          ).then((result) => {
            if (result && result._error) {
              showStatus(friendlyScriptError(result._error), "error");
              return;
            }
            invalidateStorageCache();
            loadSelectedStorage(type).then((current) => {
              saveSelectedStorage(
                type,
                current.filter((n) => n !== key),
              );
              showStatus(`Deleted ${key} from ${storageName}`, "success");
              refreshStorageLists();
            });
          });
        });
      });
    });

    const switchLabel = document.createElement("label");
    switchLabel.className = "switch";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = isChecked;
    input.setAttribute("aria-label", `Select ${key}`);
    input.addEventListener("change", () => {
      loadSelectedStorage(type).then((current) => {
        const updated = input.checked
          ? [...new Set([...current, key])]
          : current.filter((n) => n !== key);
        saveSelectedStorage(type, updated);
        updateSelectAllLabel();
      });
    });
    checkboxes.push(input);
    const slider = document.createElement("span");
    slider.className = "slider";
    switchLabel.appendChild(input);
    switchLabel.appendChild(slider);

    actionsWrap.appendChild(copyIconBtn);
    actionsWrap.appendChild(deleteIconBtn);
    actionsWrap.appendChild(switchLabel);
    row.appendChild(nameWrap);
    row.appendChild(actionsWrap);
    fragment.appendChild(row);
  });
  container.appendChild(fragment);
  updateSelectAllLabel();
}

function renderSkeleton(container) {
  container.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const sk = document.createElement("div");
    sk.className = "skeleton-row";
    container.appendChild(sk);
  }
}

/* ============================================================
   INDEXEDDB / CACHE SELECTOR LISTS
   Selection stores names per domain (selectedIDB_ / selectedCaches_).
   Rows show metadata captured by captureStorage — never record data.
   ============================================================ */
function makeSelectRow({ title, meta, selected, onToggle, onCopy, onDelete }) {
  const row = document.createElement("div");
  row.className = "cookie-toggle";

  const nameWrap = document.createElement("div");
  nameWrap.className = "cookie-name-wrap";
  const nameEl = document.createElement("span");
  nameEl.className = "cookie-name";
  nameEl.textContent = title;
  nameEl.title = title;
  nameWrap.appendChild(nameEl);
  if (meta) {
    const metaEl = document.createElement("span");
    metaEl.className = "cookie-meta";
    metaEl.textContent = meta;
    nameWrap.appendChild(metaEl);
  }

  const actionsWrap = document.createElement("div");
  actionsWrap.className = "cookie-actions";

  if (onCopy) {
    const copyIconBtn = document.createElement("button");
    copyIconBtn.className = "row-icon";
    copyIconBtn.type = "button";
    copyIconBtn.title = `Copy ${title}`;
    copyIconBtn.setAttribute("aria-label", `Copy ${title}`);
    copyIconBtn.innerHTML = COPY_ICON_SVG;
    copyIconBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      Promise.resolve(onCopy())
        .then(() => {
          showStatus(`Copied ${title}`, "success");
          copyIconBtn.classList.add("copied");
          copyIconBtn.innerHTML = CHECK_ICON_SVG;
          setTimeout(() => {
            copyIconBtn.classList.remove("copied");
            copyIconBtn.innerHTML = COPY_ICON_SVG;
          }, 1200);
        })
        .catch((err) =>
          showStatus(err && err.message ? err.message : "Copy failed.", "error"),
        );
    });
    actionsWrap.appendChild(copyIconBtn);
  }

  const deleteIconBtn = document.createElement("button");
  deleteIconBtn.className = "row-icon delete";
  deleteIconBtn.type = "button";
  deleteIconBtn.title = `Delete ${title}`;
  deleteIconBtn.setAttribute("aria-label", `Delete ${title}`);
  deleteIconBtn.innerHTML = TRASH_ICON_SVG;
  deleteIconBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    armConfirm(deleteIconBtn, onDelete);
  });
  actionsWrap.appendChild(deleteIconBtn);

  const switchLabel = document.createElement("label");
  switchLabel.className = "switch";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = selected;
  input.setAttribute("aria-label", `Select ${title}`);
  input.addEventListener("change", () => onToggle(input.checked));
  const slider = document.createElement("span");
  slider.className = "slider";
  switchLabel.appendChild(input);
  switchLabel.appendChild(slider);
  actionsWrap.appendChild(switchLabel);

  row.appendChild(nameWrap);
  row.appendChild(actionsWrap);
  return row;
}

function renderNameList({ container, rows, selected, type, emptyMsg }) {
  container.innerHTML = "";
  if (rows.length === 0) {
    container.innerHTML = `<div class="settings-empty">${emptyMsg}</div>`;
    return;
  }

  const checkboxes = [];
  const selectAllBar = document.createElement("div");
  selectAllBar.className = "select-all-bar";
  const selectAllBtn = document.createElement("button");
  selectAllBtn.className = "btn btn-small btn-secondary select-all-btn";
  selectAllBtn.type = "button";

  function updateSelectAllLabel() {
    const allChecked =
      checkboxes.length > 0 && checkboxes.every((cb) => cb.checked);
    selectAllBtn.textContent = allChecked ? "Deselect all" : "Select all";
  }

  selectAllBtn.addEventListener("click", () => {
    const allChecked = checkboxes.every((cb) => cb.checked);
    const newState = !allChecked;
    checkboxes.forEach((cb) => (cb.checked = newState));
    saveSelectedStorage(type, newState ? rows.map((r) => r.title) : []);
    updateSelectAllLabel();
  });
  selectAllBar.appendChild(selectAllBtn);
  container.appendChild(selectAllBar);

  const fragment = document.createDocumentFragment();
  rows.forEach((r) => {
    let inputRef = null;
    const row = makeSelectRow({
      title: r.title,
      meta: r.meta,
      selected: selected.includes(r.title),
      onToggle: (checked) => {
        loadSelectedStorage(type).then((current) => {
          const updated = checked
            ? [...new Set([...current, r.title])]
            : current.filter((n) => n !== r.title);
          saveSelectedStorage(type, updated);
        });
      },
      onCopy: r.onCopy,
      onDelete: r.onDelete,
    });
    inputRef = row.querySelector('input[type="checkbox"]');
    if (inputRef) checkboxes.push(inputRef);
    fragment.appendChild(row);
  });
  container.appendChild(fragment);
  updateSelectAllLabel();
}

function renderIDBList(container, dbs, selected, idbUnsupported) {
  if (idbUnsupported) {
    container.innerHTML =
      '<div class="settings-empty">This browser can\'t enumerate IndexedDB databases.</div>';
    return;
  }
  const rows = (dbs || []).map((d) => {
    const storeCount = (d.stores || []).length;
    const recCount = (d.stores || []).reduce(
      (n, s) => n + (s.count > 0 ? s.count : 0),
      0,
    );
    const meta = d.stores
      ? `v${d.version} · ${storeCount} store${storeCount !== 1 ? "s" : ""} · ${recCount} record${recCount !== 1 ? "s" : ""}`
      : "unreadable";
    return {
      title: d.name,
      meta,
      onCopy: async () => {
        const tab = await getCurrentTab();
        const data = await captureIDBData(tab, [d.name]);
        if (data._error) throw new Error(friendlyScriptError(data._error));
        await copyToClipboard(JSON.stringify(data[0] || {}, null, 2));
      },
      onDelete: async () => {
        const tab = await getCurrentTab();
        if (!tab || !tab.id) return;
        const res = await executeScript(tab.id, (dbName) => {
          return new Promise((resolve) => {
            const req = indexedDB.deleteDatabase(dbName);
            req.onsuccess = () => resolve({ ok: true });
            req.onblocked = () =>
              resolve({
                _error:
                  "Delete blocked — close other tabs using this database, then retry.",
              });
            req.onerror = () =>
              resolve({ _error: String((req.error && req.error.message) || "delete failed") });
          });
        }, [d.name]);
        if (res && res._error) {
          showStatus(res._error, "error");
          return;
        }
        invalidateStorageCache();
        loadSelectedStorage("IDB").then((current) =>
          saveSelectedStorage(
            "IDB",
            current.filter((n) => n !== d.name),
          ),
        );
        showStatus(`Deleted database ${d.name}`, "success");
        refreshStorageLists();
      },
    };
  });
  renderNameList({
    container,
    rows,
    selected,
    type: "IDB",
    emptyMsg: "No IndexedDB databases on this site.",
  });
}

function renderCacheList(container, caches, selected) {
  const rows = (caches || []).map((c) => {
    const meta =
      c.count >= 0
        ? `${c.count} entr${c.count !== 1 ? "ies" : "y"}`
        : "unreadable";
    return {
      title: c.name,
      meta,
      onCopy: async () => {
        const tab = await getCurrentTab();
        const res = await executeScript(tab.id, async (cName) => {
          if (typeof caches === "undefined") return { _error: "no Cache API" };
          try {
            const cache = await caches.open(cName);
            const reqs = await cache.keys();
            return reqs.map((r) => r.url).join("\n");
          } catch (e) {
            return { _error: String((e && e.message) || e) };
          }
        }, [c.name]);
        if (res && res._error) throw new Error(res._error);
        if (!res) throw new Error("Cache is empty");
        await copyToClipboard(res);
      },
      onDelete: async () => {
        const tab = await getCurrentTab();
        if (!tab || !tab.id) return;
        const res = await executeScript(tab.id, async (cName) => {
          if (typeof caches === "undefined") return { _error: "no Cache API" };
          try {
            const ok = await caches.delete(cName);
            return ok ? { ok: true } : { _error: "cache not found" };
          } catch (e) {
            return { _error: String((e && e.message) || e) };
          }
        }, [c.name]);
        if (res && res._error) {
          showStatus(res._error, "error");
          return;
        }
        invalidateStorageCache();
        loadSelectedStorage("Caches").then((current) =>
          saveSelectedStorage(
            "Caches",
            current.filter((n) => n !== c.name),
          ),
        );
        showStatus(`Deleted cache ${c.name}`, "success");
        refreshStorageLists();
      },
    };
  });
  renderNameList({
    container,
    rows,
    selected,
    type: "Caches",
    emptyMsg: "No Cache Storage entries on this site.",
  });
}

async function refreshStorageLists() {
  const tab = await getCurrentTab();
  const allLists = [lsList, ssList, idbList, cacheList];
  const fillAll = (msg) => {
    allLists.forEach((c) => {
      if (!c) return;
      const el = document.createElement("div");
      el.className = "settings-empty";
      el.textContent = msg;
      c.innerHTML = "";
      c.appendChild(el);
    });
  };

  if (!tab || !tab.id) {
    fillAll("Could not detect the active tab.");
    return;
  }

  allLists.forEach((c) => c && renderSkeleton(c));

  if (!chrome.scripting) {
    fillAll("Storage inspection isn’t supported in this browser.");
    return;
  }

  const storage = await captureStorage(tab);
  if (storage._error) {
    fillAll(friendlyScriptError(storage._error));
    return;
  }

  const lsData = storage.localStorage || {};
  const ssData = storage.sessionStorage || {};

  const domain = getDomainFromUrl(tab.url);
  const lsKey = `selectedLS_${domain}`;
  const ssKey = `selectedSS_${domain}`;
  const idbKey = `selectedIDB_${domain}`;
  const csKey = `selectedCaches_${domain}`;
  const sel = await getStorage([lsKey, ssKey, idbKey, csKey]);
  const selLS = Array.isArray(sel[lsKey]) ? sel[lsKey] : [];
  const selSS = Array.isArray(sel[ssKey]) ? sel[ssKey] : [];
  const selIDB = Array.isArray(sel[idbKey]) ? sel[idbKey] : [];
  const selCS = Array.isArray(sel[csKey]) ? sel[csKey] : [];
  renderStorageList(lsList, "LS", lsData, selLS);
  renderStorageList(ssList, "SS", ssData, selSS);
  if (idbList)
    renderIDBList(
      idbList,
      storage.indexedDB,
      selIDB,
      storage.idbUnsupported,
    );
  if (cacheList) renderCacheList(cacheList, storage.cacheStorage, selCS);
}

/* ============================================================
   CACHE SIZE
   ============================================================ */
async function updateCacheSize() {
  try {
    const bytes = await chrome.storage.local.getBytesInUse();
    cacheSizeEl.textContent = formatBytes(bytes);
  } catch {
    const items = await getStorage(null);
    cacheSizeEl.textContent = formatBytes(
      new Blob([JSON.stringify(items)]).size,
    );
  }
}

/* ============================================================
   SETTINGS PANEL
   ============================================================ */
async function toggleSettingsPanel(force) {
  const willOpen =
    typeof force === "boolean"
      ? force
      : !settingsPanel.classList.contains("show");
  settingsPanel.classList.toggle("show", willOpen);
  document.body.classList.toggle("settings-open", willOpen);
  settingsBtn.setAttribute("aria-expanded", String(willOpen));
  if (willOpen) {
    const domain = await getCurrentDomain();
    settingsDomain.textContent = domain ? `for ${domain}` : "";
    refreshCookieList();
    refreshStorageLists();
    updateCacheSize();
    const result = await getStorage(["autoRefresh"]);
    autoRefreshToggle.checked = result.autoRefresh === true;
  } else {
    updateSelectionSummary();
  }
}

settingsBtn.addEventListener("click", () => toggleSettingsPanel());
openSettingsBtn.addEventListener("click", () => toggleSettingsPanel(true));

autoRefreshToggle.addEventListener("change", () => {
  setStorage({ autoRefresh: autoRefreshToggle.checked }).catch((err) =>
    showStatus(err.message, "error"),
  );
});

clearCacheBtn.addEventListener("click", async () => {
  const ok = await confirmDialog({
    title: "Reset TokenHop?",
    message:
      "This deletes all saved selections, the stored snapshot and every profile on this extension. This cannot be undone.",
    confirmLabel: "Reset extension",
  });
  if (!ok) return;
  await clearStorage();
  showStatus("Extension reset — all data cleared.", "success");
  hideTokenBox();
  updateCacheSize();
  autoRefreshToggle.checked = false;
  refreshCookieList();
  refreshStorageLists();
  renderProfiles();
  updateSelectionSummary();
});

/* ============================================================
   COOKIES TAB — Copy / Paste / View
   ============================================================ */
function buildClipboardText(data) {
  /* Full readable export of everything captured — clipboard contents
     always match what the status message claims. */
  const lines = [];
  normalizeCookies(data.cookies).forEach((c) =>
    lines.push(`${c.name}=${c.value}`),
  );
  Object.entries(data.localStorage || {}).forEach(([k, v]) =>
    lines.push(`localStorage:${k}=${v}`),
  );
  Object.entries(data.sessionStorage || {}).forEach(([k, v]) =>
    lines.push(`sessionStorage:${k}=${v}`),
  );
  (data.indexedDB || []).forEach((d) => {
    if (!d) return;
    if (d.error) {
      lines.push(`indexedDB:${d.name} [unreadable]`);
      return;
    }
    (d.stores || []).forEach((s) =>
      lines.push(
        `indexedDB:${d.name}.${s.name} (${(s.records || []).length} records)`,
      ),
    );
  });
  (data.cacheStorage || []).forEach((c) => {
    if (!c) return;
    lines.push(`cache:${c.name} (${(c.entries || []).length} entries)`);
  });
  return lines.join("\n");
}

/* Legacy map kept alongside storedData for backward compatibility
   with anything reading `storedCookies`. */
function cookieMap(descs) {
  const map = {};
  normalizeCookies(descs).forEach((c) => {
    map[c.name] = c.value;
  });
  return map;
}

copyBtn.addEventListener("click", () =>
  withBusy(copyBtn, async () => {
    hideTokenBox();
    const tab = await getCurrentTab();
    if (!tab || !tab.url) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }

    const result = await gatherSelectedData(tab);
    if (result.error) {
      showStatus(result.error, "error");
      return;
    }

    const { data, counts, storageError } = result;
    try {
      await setStorage({
        storedData: data,
        storedCookies: cookieMap(data.cookies),
      });
    } catch (err) {
      showStatus(`Could not save snapshot: ${err.message}`, "error");
      return;
    }

    const clipText = buildClipboardText(data);
    const clipOk = clipText
      ? await copyToClipboard(clipText).then(
          () => true,
          () => false,
        )
      : false;

    const summary = summarizeCounts(
      counts.ck,
      counts.lk,
      counts.sk,
      counts.idb,
      counts.cs,
    );
    let msg = clipOk
      ? `Copied to clipboard + snapshot saved: ${summary}`
      : `Snapshot saved (clipboard copy failed): ${summary}`;
    if (storageError) msg += `\n${storageError}`;
    showStatus(msg, clipOk && !storageError ? "success" : "warning");
  }),
);

pasteBtn.addEventListener("click", () =>
  withBusy(pasteBtn, async () => {
    hideTokenBox();
    const result = await getStorage(["storedData", "storedCookies"]);
    const storedData = result.storedData || {
      cookies: result.storedCookies || {},
    };
    const storedCookies = normalizeCookies(storedData.cookies);
    const storedLS = storedData.localStorage || {};
    const storedSS = storedData.sessionStorage || {};
    const storedIDB = storedData.indexedDB || [];
    const storedCS = storedData.cacheStorage || [];

    if (
      storedCookies.length === 0 &&
      Object.keys(storedLS).length === 0 &&
      Object.keys(storedSS).length === 0 &&
      storedIDB.length === 0 &&
      storedCS.length === 0
    ) {
      showStatus("No stored data found. Copy from a site first.", "error");
      return;
    }

    const tab = await getCurrentTab();
    if (!tab || !tab.url) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }

    const outcome = await applyDataToSite(tab, {
      cookies: storedCookies,
      localStorage: storedLS,
      sessionStorage: storedSS,
      indexedDB: storedIDB,
      cacheStorage: storedCS,
    });
    const parts = [];
    if (storedCookies.length > 0)
      parts.push(
        `${outcome.cookieDone} cookie${outcome.cookieDone !== 1 ? "s" : ""}`,
      );
    if (outcome.counts.lsCount > 0)
      parts.push(`${outcome.counts.lsCount} localStorage`);
    if (outcome.counts.ssCount > 0)
      parts.push(`${outcome.counts.ssCount} sessionStorage`);
    if (outcome.counts.idbRecords > 0)
      parts.push(`${outcome.counts.idbRecords} IndexedDB records`);
    if (outcome.counts.csEntries > 0)
      parts.push(`${outcome.counts.csEntries} cache entries`);

    if (outcome.counts._error) {
      showStatus(
        `Pasted ${parts.join(", ")}. ${friendlyScriptError(outcome.counts._error)}`,
        "warning",
      );
    } else if (outcome.cookieFailed > 0) {
      showStatus(
        `Pasted ${parts.join(", ")}. Failed: ${outcome.failedNames.join(", ")}`,
        "warning",
      );
    } else {
      showStatus(`Pasted to ${outcome.domain}: ${parts.join(", ")}`, "success");
    }
    maybeAutoReload(tab);
  }),
);

/* ---------- View Stored Data ---------- */
function buildStorageCards(data, meta) {
  const entries = Object.entries(data || {});
  const container = document.createElement("div");
  container.className = "token-value";

  if (entries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "storage-subempty";
    empty.textContent = "No items stored";
    container.appendChild(empty);
    return container;
  }

  const fragment = document.createDocumentFragment();
  entries.forEach(([name, value]) => {
    const card = document.createElement("div");
    card.className = "stored-card";
    const nameEl = document.createElement("div");
    nameEl.className = "stored-card-name";
    nameEl.textContent = name;
    card.appendChild(nameEl);
    if (meta && meta[name]) {
      const metaEl = document.createElement("div");
      metaEl.className = "stored-card-meta";
      metaEl.textContent = meta[name];
      card.appendChild(metaEl);
    }
    const valueEl = document.createElement("div");
    valueEl.className = "stored-card-value";
    valueEl.textContent = value;
    card.appendChild(valueEl);
    fragment.appendChild(card);
  });
  container.appendChild(fragment);
  return container;
}

/* Readable one-line preview of a tagged-serialized IDB value/key —
   used only for display in the stored-data view. */
function previewSer(v, depth = 0) {
  if (v === null) return "null";
  if (typeof v !== "object") {
    const s = JSON.stringify(v);
    return s && s.length > 120 ? s.slice(0, 120) + "…" : s;
  }
  if (Array.isArray(v)) {
    if (v.length === 0) return "[]";
    return `[${v
      .slice(0, 3)
      .map((x) => previewSer(x, depth + 1))
      .join(", ")}${v.length > 3 ? ", …" : ""}]`;
  }
  if (v.__t) {
    const bytes = Math.round(((v.v || "").length * 3) / 4);
    switch (v.__t) {
      case "Date":
        return new Date(v.v).toLocaleString();
      case "ArrayBuffer":
        return `[ArrayBuffer ${formatBytes(bytes)}]`;
      case "Blob":
        return `[Blob ${formatBytes(bytes)}${v.type ? " " + v.type : ""}]`;
      case "Map":
        return `Map(${v.v.length} entries)`;
      case "Set":
        return `Set(${v.v.length} items)`;
      case "RegExp":
        return `/${v.v[0]}/${v.v[1]}`;
      case "BigInt":
        return v.v + "n";
      case "undef":
        return "undefined";
      case "Unsupported":
        return `[unsupported: ${String(v.v).slice(0, 60)}]`;
      default:
        if (
          /Array$/.test(v.__t) ||
          v.__t === "DataView" ||
          v.__t === "SharedArrayBuffer"
        ) {
          return `[${v.__t} ${formatBytes(bytes)}]`;
        }
        return `[${v.__t}]`;
    }
  }
  const keys = Object.keys(v);
  if (keys.length === 0) return "{}";
  return `{${keys
    .slice(0, 4)
    .map((k) => `${k}: ${previewSer(v[k], depth + 1)}`)
    .join(", ")}${keys.length > 4 ? ", …" : ""}}`;
}

function makeStoredCard(name, meta, value) {
  const card = document.createElement("div");
  card.className = "stored-card";
  const nameEl = document.createElement("div");
  nameEl.className = "stored-card-name";
  nameEl.textContent = name;
  card.appendChild(nameEl);
  if (meta) {
    const metaEl = document.createElement("div");
    metaEl.className = "stored-card-meta";
    metaEl.textContent = meta;
    card.appendChild(metaEl);
  }
  const valueEl = document.createElement("div");
  valueEl.className = "stored-card-value";
  valueEl.textContent = value;
  card.appendChild(valueEl);
  return card;
}

function buildIDBCards(dbs) {
  const container = document.createElement("div");
  container.className = "token-value";
  const list = (dbs || []).filter(Boolean);
  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "storage-subempty";
    empty.textContent = "No IndexedDB data stored";
    container.appendChild(empty);
    return container;
  }
  const fragment = document.createDocumentFragment();
  list.forEach((d) => {
    if (d.error) {
      fragment.appendChild(
        makeStoredCard(d.name, "database", `unreadable: ${d.error}`),
      );
      return;
    }
    (d.stores || []).forEach((s) => {
      const recs = s.records || [];
      const kp =
        s.keyPath === null || s.keyPath === undefined
          ? "out-of-line keys"
          : `keyPath ${JSON.stringify(s.keyPath)}`;
      const meta = `${recs.length} record${recs.length !== 1 ? "s" : ""} · ${kp}${s.autoIncrement ? " · autoIncrement" : ""}`;
      const value = s.error
        ? `unreadable: ${s.error}`
        : recs.length === 0
          ? "(empty store)"
          : recs
              .slice(0, 5)
              .map((r) => `${previewSer(r.k)}: ${previewSer(r.v)}`)
              .join("\n") +
            (recs.length > 5 ? `\n… +${recs.length - 5} more` : "");
      fragment.appendChild(
        makeStoredCard(`${d.name} › ${s.name}`, meta, value),
      );
    });
  });
  container.appendChild(fragment);
  return container;
}

function buildCacheCards(caches) {
  const container = document.createElement("div");
  container.className = "token-value";
  const list = (caches || []).filter(Boolean);
  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "storage-subempty";
    empty.textContent = "No Cache Storage data stored";
    container.appendChild(empty);
    return container;
  }
  const fragment = document.createDocumentFragment();
  list.forEach((c) => {
    if (c.error) {
      fragment.appendChild(
        makeStoredCard(c.name, "cache", `unreadable: ${c.error}`),
      );
      return;
    }
    (c.entries || []).forEach((e) => {
      const meta = e.opaque
        ? `${c.name} · opaque`
        : `${c.name} · ${e.status} ${e.statusText || ""}`.trimEnd();
      const value = e.opaque
        ? "[opaque — captured but not restorable]"
        : formatBytes(Math.round(((e.body || "").length * 3) / 4));
      fragment.appendChild(makeStoredCard(e.url, meta, value));
    });
  });
  container.appendChild(fragment);
  return container;
}

viewBtn.addEventListener("click", async () => {
  if (tokenBox.classList.contains("show")) {
    hideTokenBox();
    return;
  }
  hideStatus();

  const result = await getStorage(["storedData", "storedCookies"]);
  const storedData = result.storedData || {
    cookies: result.storedCookies || {},
  };
  const cookieDescs = normalizeCookies(storedData.cookies);
  const lsData = storedData.localStorage || {};
  const ssData = storedData.sessionStorage || {};
  const idbData = storedData.indexedDB || [];
  const csData = storedData.cacheStorage || [];
  const ck = cookieDescs.length;
  const lk = Object.keys(lsData).length;
  const sk = Object.keys(ssData).length;
  const ik = idbData.length;
  const nk = csData.length;

  if (ck === 0 && lk === 0 && sk === 0 && ik === 0 && nk === 0) {
    showStatus("No stored data found. Copy from a site first.", "info");
    return;
  }

  /* Cookies render as a name->value map for the card builder, with
     a domain/path meta line preserved per card. */
  const cookieMapForView = {};
  const cookieMeta = {};
  cookieDescs.forEach((c, i) => {
    const key = cookieDescs.some(
      (o, j) => j !== i && o.name === c.name,
    )
      ? `${c.name}  [${c.domain || ""}${c.path || ""}]`
      : c.name;
    cookieMapForView[key] = c.value;
    if (c.domain || c.path) {
      cookieMeta[key] = `${c.domain || ""} · ${c.path || "/"}`;
    }
  });

  tokenValue.innerHTML = "";
  const subBar = document.createElement("div");
  subBar.className = "subtab-bar";
  subBar.setAttribute("role", "tablist");
  subBar.setAttribute("aria-label", "Stored data type");

  const tabDefs = [
    { name: "cookies", label: `Cookies (${ck})`, content: buildStorageCards(cookieMapForView, cookieMeta) },
    { name: "local", label: `Local (${lk})`, content: buildStorageCards(lsData) },
    { name: "session", label: `Session (${sk})`, content: buildStorageCards(ssData) },
    { name: "indexeddb", label: `IndexedDB (${ik})`, content: buildIDBCards(idbData) },
    { name: "cache", label: `Cache (${nk})`, content: buildCacheCards(csData) },
  ];

  const tabEls = [];
  const panels = tabDefs.map((t, i) => {
    const panel = document.createElement("div");
    panel.className = "subtab-panel" + (i === 0 ? " active" : "");
    panel.id = `viewpanel-${t.name}`;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", `viewtab-${t.name}`);
    panel.appendChild(t.content);
    return panel;
  });

  function activateViewTab(tabEl) {
    tabEls.forEach((t) => {
      const on = t === tabEl;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    const idx = tabEls.indexOf(tabEl);
    panels.forEach((p, i) => p.classList.toggle("active", i === idx));
  }

  tabDefs.forEach((t, i) => {
    const tabEl = document.createElement("button");
    tabEl.type = "button";
    tabEl.id = `viewtab-${t.name}`;
    tabEl.className = "subtab" + (i === 0 ? " active" : "");
    tabEl.textContent = t.label;
    tabEl.setAttribute("role", "tab");
    tabEl.setAttribute("aria-selected", String(i === 0));
    tabEl.setAttribute("aria-controls", `viewpanel-${t.name}`);
    tabEl.tabIndex = i === 0 ? 0 : -1;
    tabEl.addEventListener("click", () => activateViewTab(tabEl));
    tabEl.addEventListener("keydown", (e) => {
      const idx = tabEls.indexOf(tabEl);
      let target = null;
      if (e.key === "ArrowRight") target = tabEls[(idx + 1) % tabEls.length];
      else if (e.key === "ArrowLeft")
        target = tabEls[(idx - 1 + tabEls.length) % tabEls.length];
      if (target) {
        e.preventDefault();
        target.focus();
        activateViewTab(target);
      }
    });
    tabEls.push(tabEl);
    subBar.appendChild(tabEl);
  });

  tokenValue.appendChild(subBar);
  panels.forEach((p) => tokenValue.appendChild(p));
  tokenBox.classList.add("show");
});

/* ============================================================
   SHAREABLE ENCODE / DECODE (with gzip)
   ============================================================ */
function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToBytes(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function gzipBytes(bytes) {
  const cs = new CompressionStream("gzip");
  const writer = cs.writable.getWriter();
  writer.write(bytes);
  writer.close();
  const reader = cs.readable.getReader();
  const chunks = [];
  let totalLen = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    totalLen += value.length;
  }
  const result = new Uint8Array(totalLen);
  let offset = 0;
  chunks.forEach((c) => {
    result.set(c, offset);
    offset += c.length;
  });
  return result;
}

async function gunzipBytes(bytes) {
  const ds = new DecompressionStream("gzip");
  const writer = ds.writable.getWriter();
  writer.write(bytes);
  writer.close();
  const reader = ds.readable.getReader();
  const chunks = [];
  let totalLen = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    totalLen += value.length;
  }
  const result = new Uint8Array(totalLen);
  let offset = 0;
  chunks.forEach((c) => {
    result.set(c, offset);
    offset += c.length;
  });
  return result;
}

async function encodeShareable(data) {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);

  if (typeof CompressionStream !== "undefined") {
    try {
      const gzipped = await gzipBytes(bytes);
      const b64 = bytesToBase64(gzipped);
      const uncompressedB64 = bytesToBase64(bytes);
      if (b64.length < uncompressedB64.length) {
        return { text: "TH1G:" + b64, size: b64.length + 5 };
      }
      return {
        text: "TH1:" + uncompressedB64,
        size: uncompressedB64.length + 4,
      };
    } catch (e) {
      /* fall through */
    }
  }

  const b64 = bytesToBase64(bytes);
  return { text: "TH1:" + b64, size: b64.length + 4 };
}

async function decodeShareable(text) {
  const trimmed = text.trim();
  if (!trimmed.startsWith("TH1G:") && !trimmed.startsWith("TH1:")) {
    throw new Error("Invalid format — must start with TH1: or TH1G:");
  }

  let bytes;
  if (trimmed.startsWith("TH1G:")) {
    const b64 = trimmed.slice(5);
    const gzBytes = base64ToBytes(b64);
    if (typeof DecompressionStream === "undefined") {
      throw new Error("Gzipped data but DecompressionStream not supported");
    }
    bytes = await gunzipBytes(gzBytes);
  } else {
    const b64 = trimmed.slice(4);
    bytes = base64ToBytes(b64);
  }

  const json = new TextDecoder().decode(bytes);
  const data = JSON.parse(json);
  if (!data || typeof data !== "object") {
    throw new Error("Invalid data structure");
  }
  return {
    cookies: data.cookies || {},
    localStorage: data.localStorage || {},
    sessionStorage: data.sessionStorage || {},
    indexedDB: Array.isArray(data.indexedDB) ? data.indexedDB : [],
    cacheStorage: Array.isArray(data.cacheStorage) ? data.cacheStorage : [],
  };
}

/* ============================================================
   COPY SHAREABLE + FEED DATA
   ============================================================ */
copyShareableBtn.addEventListener("click", () =>
  withBusy(copyShareableBtn, async () => {
    hideTokenBox();
    const tab = await getCurrentTab();
    if (!tab || !tab.url) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }

    const result = await gatherSelectedData(tab);
    if (result.error) {
      showStatus(result.error, "error");
      return;
    }

    const { data, counts, storageError } = result;
    const shareable = await encodeShareable(data);

    const clipOk = await copyToClipboard(shareable.text).then(
      () => true,
      () => false,
    );
    if (!clipOk) {
      showStatus("Failed to copy shareable string.", "error");
      return;
    }
    const sizeStr =
      shareable.size > 1000
        ? `${(shareable.size / 1000).toFixed(1)}K chars`
        : `${shareable.size} chars`;
    const prefix = shareable.text.startsWith("TH1G:") ? " (gzipped)" : "";
    let msg = `Shareable copied (${summarizeCounts(counts.ck, counts.lk, counts.sk, counts.idb, counts.cs)}) — ${sizeStr}${prefix}`;
    if (storageError) msg += `\n${storageError}`;
    showStatus(msg, storageError ? "warning" : "success");
  }),
);

feedDataBtn.addEventListener("click", () => {
  hideTokenBox();
  feedSection.classList.add("show");
  feedInput.value = "";
  feedInput.focus();
});

feedCancelBtn.addEventListener("click", () => {
  feedSection.classList.remove("show");
  feedInput.value = "";
});

feedApplyBtn.addEventListener("click", () =>
  withBusy(feedApplyBtn, async () => {
    const text = feedInput.value.trim();
    if (!text) {
      showStatus("Paste shared data first.", "error");
      return;
    }

    let data;
    try {
      data = await decodeShareable(text);
    } catch (err) {
      showStatus(err.message, "error");
      return;
    }

    const storedCookies = normalizeCookies(data.cookies);
    const ck = storedCookies.length;
    const lk = Object.keys(data.localStorage).length;
    const sk = Object.keys(data.sessionStorage).length;
    const ik = (data.indexedDB || []).length;
    const nk = (data.cacheStorage || []).length;

    if (ck === 0 && lk === 0 && sk === 0 && ik === 0 && nk === 0) {
      showStatus("Shared data is empty.", "error");
      return;
    }

    showStatus(
      `Decoded: ${summarizeCounts(ck, lk, sk, ik, nk)}. Applying…`,
      "info",
    );

    try {
      await setStorage({ storedData: data, storedCookies: cookieMap(storedCookies) });
    } catch (err) {
      showStatus(`Could not save snapshot: ${err.message}`, "error");
      return;
    }
    feedSection.classList.remove("show");
    feedInput.value = "";

    const tab = await getCurrentTab();
    if (!tab || !tab.url) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }

    const outcome = await applyDataToSite(tab, {
      cookies: storedCookies,
      localStorage: data.localStorage,
      sessionStorage: data.sessionStorage,
      indexedDB: data.indexedDB,
      cacheStorage: data.cacheStorage,
    });
    const parts = [];
    if (ck > 0)
      parts.push(
        `${outcome.cookieDone} cookie${outcome.cookieDone !== 1 ? "s" : ""}`,
      );
    if (outcome.counts.lsCount > 0)
      parts.push(`${outcome.counts.lsCount} localStorage`);
    if (outcome.counts.ssCount > 0)
      parts.push(`${outcome.counts.ssCount} sessionStorage`);
    if (outcome.counts.idbRecords > 0)
      parts.push(`${outcome.counts.idbRecords} IndexedDB records`);
    if (outcome.counts.csEntries > 0)
      parts.push(`${outcome.counts.csEntries} cache entries`);

    if (outcome.counts._error) {
      showStatus(
        `Cookies fed, but ${friendlyScriptError(outcome.counts._error)}`,
        "warning",
      );
    } else if (outcome.cookieFailed > 0) {
      showStatus(
        `Fed ${parts.join(", ")}. Failed: ${outcome.failedNames.join(", ")}`,
        "warning",
      );
    } else {
      showStatus(`Fed ${parts.join(", ")} to ${outcome.domain}`, "success");
    }
    maybeAutoReload(tab);
  }),
);

/* ============================================================
   DEV TOOLS TAB — Clear / Nuke (all confirmed)
   ============================================================ */
clearCookiesBtn.addEventListener("click", () =>
  withBusy(clearCookiesBtn, async () => {
    const tab = await getCurrentTab();
    if (!tab || !tab.url) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }
    const cookies = await getCookiesForUrl(tab.url);
    if (cookies.length === 0) {
      showStatus("No cookies to clear.", "info");
      return;
    }
    const host = getDomainFromUrl(tab.url);
    const ok = await confirmDialog({
      title: "Clear cookies?",
      message: `This permanently deletes all ${cookies.length} cookie${cookies.length > 1 ? "s" : ""} for ${host}, including login sessions.`,
      confirmLabel: "Clear cookies",
    });
    if (!ok) return;
    await Promise.all(
      cookies.map((c) => {
        const details = { url: cookieUrl(descFromCookie(c)), name: c.name };
        if (c.storeId) details.storeId = c.storeId;
        return removeCookie(details);
      }),
    );
    showStatus(`Cleared ${cookies.length} cookies`, "success");
    refreshCookieList();
  }),
);

clearLocalBtn.addEventListener("click", () =>
  withBusy(clearLocalBtn, async () => {
    const tab = await getCurrentTab();
    if (!tab || !tab.id) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }
    const host = getDomainFromUrl(tab.url);
    const ok = await confirmDialog({
      title: "Clear localStorage?",
      message: `This permanently deletes all localStorage items for ${host}.`,
      confirmLabel: "Clear local",
    });
    if (!ok) return;
    const result = await executeScript(tab.id, () => localStorage.clear());
    invalidateStorageCache();
    if (result._error) showStatus(friendlyScriptError(result._error), "error");
    else {
      showStatus("Cleared localStorage", "success");
      refreshStorageLists();
    }
  }),
);

clearSessionBtn.addEventListener("click", () =>
  withBusy(clearSessionBtn, async () => {
    const tab = await getCurrentTab();
    if (!tab || !tab.id) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }
    const host = getDomainFromUrl(tab.url);
    const ok = await confirmDialog({
      title: "Clear sessionStorage?",
      message: `This permanently deletes all sessionStorage items for ${host}.`,
      confirmLabel: "Clear session",
    });
    if (!ok) return;
    const result = await executeScript(tab.id, () => sessionStorage.clear());
    invalidateStorageCache();
    if (result._error) showStatus(friendlyScriptError(result._error), "error");
    else {
      showStatus("Cleared sessionStorage", "success");
      refreshStorageLists();
    }
  }),
);

clearIdbBtn.addEventListener("click", () =>
  withBusy(clearIdbBtn, async () => {
    const tab = await getCurrentTab();
    if (!tab || !tab.url) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }
    const host = getDomainFromUrl(tab.url);
    const origin = getOriginFromUrl(tab.url);
    const ok = await confirmDialog({
      title: "Clear IndexedDB?",
      message: `This permanently deletes every IndexedDB database for ${host}. Any stored auth or offline data will be gone.`,
      confirmLabel: "Clear IndexedDB",
    });
    if (!ok) return;
    const result = await removeBrowsingData([origin], { indexedDB: true });
    invalidateStorageCache();
    if (result._error) {
      showStatus(`IndexedDB clear failed: ${result._error}`, "error");
    } else {
      showStatus("Cleared IndexedDB", "success");
      refreshStorageLists();
    }
  }),
);

clearCachesBtn.addEventListener("click", () =>
  withBusy(clearCachesBtn, async () => {
    const tab = await getCurrentTab();
    if (!tab || !tab.id) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }
    const host = getDomainFromUrl(tab.url);
    const ok = await confirmDialog({
      title: "Clear Cache Storage?",
      message: `This permanently deletes every Cache Storage entry for ${host}. Offline-cached assets will be re-fetched.`,
      confirmLabel: "Clear caches",
    });
    if (!ok) return;
    const result = await executeScript(tab.id, async () => {
      if (typeof caches === "undefined") {
        return { _error: "Cache API not available" };
      }
      const names = await caches.keys();
      await Promise.all(names.map((n) => caches.delete(n)));
      return names.length;
    });
    invalidateStorageCache();
    if (result._error) {
      showStatus(friendlyScriptError(result._error), "error");
    } else {
      showStatus(
        `Cleared ${result} cache${result !== 1 ? "s" : ""}`,
        "success",
      );
      refreshStorageLists();
    }
  }),
);

clearSwBtn.addEventListener("click", () =>
  withBusy(clearSwBtn, async () => {
    const tab = await getCurrentTab();
    if (!tab || !tab.url) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }
    const host = getDomainFromUrl(tab.url);
    const origin = getOriginFromUrl(tab.url);
    const ok = await confirmDialog({
      title: "Kill service workers?",
      message: `This unregisters every service worker for ${host}. The page may need a reload to pick up network changes.`,
      confirmLabel: "Kill workers",
    });
    if (!ok) return;
    const result = await removeBrowsingData([origin], {
      serviceWorkers: true,
    });
    invalidateStorageCache();
    if (result._error) {
      showStatus(`Service worker removal failed: ${result._error}`, "error");
    } else {
      showStatus("Service workers unregistered", "success");
      refreshStorageLists();
    }
  }),
);

nukeBtn.addEventListener("click", () =>
  withBusy(nukeBtn, async () => {
    const tab = await getCurrentTab();
    if (!tab || !tab.url) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }
    const host = getDomainFromUrl(tab.url);
    const origin = getOriginFromUrl(tab.url);
    const ok = await confirmDialog({
      title: "Nuke all site data?",
      message: `This permanently deletes every cookie, localStorage, sessionStorage, IndexedDB database, cache entry and service worker for ${host}. You will be logged out. This cannot be undone.`,
      confirmLabel: "Nuke everything",
    });
    if (!ok) return;

    const cookies = await getCookiesForUrl(tab.url);
    await Promise.all(
      cookies.map((c) => {
        const details = { url: cookieUrl(descFromCookie(c)), name: c.name };
        if (c.storeId) details.storeId = c.storeId;
        return removeCookie(details);
      }),
    );

    /* Script-side wipe: LS/SS plus Cache Storage (per-origin
       browsingData can't remove cacheStorage, but caches.delete
       isn't subject to the blocked-database problem). */
    const result = await executeScript(tab.id, async () => {
      localStorage.clear();
      sessionStorage.clear();
      if (typeof caches !== "undefined") {
        const names = await caches.keys();
        await Promise.all(names.map((n) => caches.delete(n)));
      }
    });

    /* Browser-level wipe: works even while other tabs hold the
       databases/workers open. */
    const bdResult = origin
      ? await removeBrowsingData([origin], {
          indexedDB: true,
          serviceWorkers: true,
        })
      : { _error: "no origin" };

    invalidateStorageCache();

    const errs = [result._error, bdResult._error].filter(Boolean);
    if (errs.length > 0) {
      showStatus(
        `Nuke partially complete — ${errs
          .map((e) => friendlyScriptError(e))
          .join(" ")}`,
        "warning",
      );
    } else {
      showStatus(`Nuked all site data for ${host}`, "success");
    }
    refreshCookieList();
    refreshStorageLists();
  }),
);

/* ============================================================
   PROFILES TAB — Save / Preview / Load / Delete
   ============================================================ */
/* Legacy profiles are bare {name: value} cookie maps; new profiles are
   {cookies: [...], localStorage: {...}, sessionStorage: {...}}. The
   object check guards a cookie literally named "cookies" in old data. */
function profileCookies(profile) {
  if (profile.cookies !== undefined && typeof profile.cookies === "object") {
    return normalizeCookies(profile.cookies);
  }
  return normalizeCookies(profile);
}

function profileCounts(profile) {
  const cookies = profileCookies(profile);
  const lk = Object.keys(profile.localStorage || {}).length;
  const sk = Object.keys(profile.sessionStorage || {}).length;
  const ik = (profile.indexedDB || []).length;
  const nk = (profile.cacheStorage || []).length;
  return { ck: cookies.length, lk, sk, ik, nk };
}

function normalizeProfile(profile) {
  return {
    cookies: profileCookies(profile),
    localStorage: profile.localStorage || {},
    sessionStorage: profile.sessionStorage || {},
    indexedDB: Array.isArray(profile.indexedDB) ? profile.indexedDB : [],
    cacheStorage: Array.isArray(profile.cacheStorage)
      ? profile.cacheStorage
      : [],
  };
}

async function renderProfiles() {
  const result = await getStorage(["profiles"]);
  const profiles = result.profiles || {};
  const names = Object.keys(profiles).sort();

  profileList.innerHTML = "";
  if (names.length === 0) {
    profileList.innerHTML =
      '<div class="empty-state">No saved profiles. Copy data from a site, then save it here.</div>';
    return;
  }

  const fragment = document.createDocumentFragment();
  names.forEach((name) => {
    const data = normalizeProfile(profiles[name]);
    const { ck, lk, sk, ik, nk } = profileCounts(profiles[name]);

    const item = document.createElement("div");
    item.className = "profile-item";

    const main = document.createElement("div");
    main.className = "profile-item-main";

    const nameEl = document.createElement("div");
    nameEl.className = "profile-item-name";
    nameEl.textContent = name;
    const countsEl = document.createElement("span");
    countsEl.className = "profile-item-counts";
    countsEl.textContent = summarizeCounts(ck, lk, sk, ik, nk);
    nameEl.appendChild(countsEl);

    const actions = document.createElement("div");
    actions.className = "profile-item-actions";

    /* Preview — expand to list cookie/storage keys before loading */
    const preview = document.createElement("div");
    preview.className = "profile-preview";

    const previewBtn = document.createElement("button");
    previewBtn.className = "btn btn-secondary btn-small";
    previewBtn.type = "button";
    previewBtn.textContent = "Preview";
    previewBtn.setAttribute("aria-expanded", "false");
    previewBtn.addEventListener("click", () => {
      const open = preview.classList.toggle("show");
      previewBtn.setAttribute("aria-expanded", String(open));
      if (open && !preview.dataset.built) {
        preview.dataset.built = "1";
        const ul = document.createElement("ul");
        data.cookies.forEach((c) => {
          const li = document.createElement("li");
          li.textContent = `cookie: ${c.name} (${c.domain || "?"})`;
          ul.appendChild(li);
        });
        Object.keys(data.localStorage).forEach((k) => {
          const li = document.createElement("li");
          li.textContent = `local: ${k}`;
          ul.appendChild(li);
        });
        Object.keys(data.sessionStorage).forEach((k) => {
          const li = document.createElement("li");
          li.textContent = `session: ${k}`;
          ul.appendChild(li);
        });
        (data.indexedDB || []).forEach((d) => {
          const li = document.createElement("li");
          li.textContent = `indexedDB: ${d.name}`;
          ul.appendChild(li);
        });
        (data.cacheStorage || []).forEach((c) => {
          const li = document.createElement("li");
          li.textContent = `cache: ${c.name}`;
          ul.appendChild(li);
        });
        if (ul.children.length === 0) {
          const li = document.createElement("li");
          li.textContent = "Empty profile";
          ul.appendChild(li);
        }
        preview.appendChild(ul);
      }
    });

    const loadBtn = document.createElement("button");
    loadBtn.className = "btn btn-primary btn-small";
    loadBtn.type = "button";
    loadBtn.textContent = "Load";
    loadBtn.addEventListener("click", () =>
      withBusy(loadBtn, async () => {
        const tab = await getCurrentTab();
        if (!tab || !tab.url) {
          showStatus("Could not detect the active tab.", "error");
          return;
        }
        const outcome = await applyDataToSite(tab, data);
        const parts = [];
        if (ck > 0) parts.push(`${outcome.cookieDone} cookies`);
        if (outcome.counts.lsCount > 0)
          parts.push(`${outcome.counts.lsCount} localStorage`);
        if (outcome.counts.ssCount > 0)
          parts.push(`${outcome.counts.ssCount} sessionStorage`);
        if (outcome.counts.idbRecords > 0)
          parts.push(`${outcome.counts.idbRecords} IndexedDB records`);
        if (outcome.counts.csEntries > 0)
          parts.push(`${outcome.counts.csEntries} cache entries`);
        const failed =
          outcome.cookieFailed > 0 || outcome.counts._error;
        let msg = `Loaded profile "${name}" (${parts.join(", ") || "nothing"})`;
        if (outcome.counts._error)
          msg += `\n${friendlyScriptError(outcome.counts._error)}`;
        showStatus(msg, failed ? "warning" : "success");
        maybeAutoReload(tab);
      }),
    );

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-danger-ghost btn-small";
    delBtn.type = "button";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", async () => {
      const ok = await confirmDialog({
        title: `Delete profile "${name}"?`,
        message: `This permanently deletes the saved snapshot (${summarizeCounts(ck, lk, sk, ik, nk)}). This cannot be undone.`,
        confirmLabel: "Delete profile",
      });
      if (!ok) return;
      delete profiles[name];
      try {
        await setStorage({ profiles });
      } catch (err) {
        showStatus(err.message, "error");
        return;
      }
      showStatus(`Deleted profile "${name}"`, "success");
      renderProfiles();
    });

    actions.appendChild(previewBtn);
    actions.appendChild(loadBtn);
    actions.appendChild(delBtn);
    main.appendChild(nameEl);
    main.appendChild(actions);
    item.appendChild(main);
    item.appendChild(preview);
    fragment.appendChild(item);
  });
  profileList.appendChild(fragment);
}

saveProfileBtn.addEventListener("click", () =>
  withBusy(saveProfileBtn, async () => {
    const name = profileNameInput.value.trim();
    if (!name) {
      showStatus("Enter a profile name.", "error");
      return;
    }
    const result = await getStorage(["storedData", "storedCookies", "profiles"]);
    const storedData = result.storedData || {
      cookies: result.storedCookies || {},
    };
    const storedCookies = normalizeCookies(storedData.cookies);
    const ck = storedCookies.length;
    const lk = Object.keys(storedData.localStorage || {}).length;
    const sk = Object.keys(storedData.sessionStorage || {}).length;
    const ik = (storedData.indexedDB || []).length;
    const nk = (storedData.cacheStorage || []).length;
    if (ck === 0 && lk === 0 && sk === 0 && ik === 0 && nk === 0) {
      showStatus("No stored data. Copy from a site first.", "error");
      return;
    }
    const profiles = result.profiles || {};
    if (profiles[name] !== undefined) {
      const ok = await confirmDialog({
        title: `Overwrite "${name}"?`,
        message: "A profile with this name already exists. Replace it with the latest copied snapshot?",
        confirmLabel: "Overwrite",
      });
      if (!ok) return;
    }
    profiles[name] = storedData;
    try {
      await setStorage({ profiles });
    } catch (err) {
      showStatus(`Could not save profile: ${err.message}`, "error");
      return;
    }
    showStatus(
      `Saved profile "${name}" (${summarizeCounts(ck, lk, sk, ik, nk)})`,
      "success",
    );
    profileNameInput.value = "";
    renderProfiles();
  }),
);

profileNameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") saveProfileBtn.click();
});

/* ============================================================
   MOCKS TAB — API response overrides
   Rules persist per-domain in chrome.storage (apiMocks_<domain>)
   and are mirrored into the page's localStorage.__thMocks, where
   the registered mock-agent.js (MAIN world, document_start) reads
   them on every intercepted call — no re-injection needed.
   ============================================================ */
const MOCK_LS_KEY = "__thMocks";

async function registerMockAgent() {
  if (!chrome.scripting || !chrome.scripting.registerContentScripts) {
    return;
  }
  const script = {
    id: "th-mock-agent",
    js: ["mock-agent.js"],
    matches: ["http://*/*", "https://*/*"],
    runAt: "document_start",
    world: "MAIN",
    persistAcrossSessions: true,
  };
  try {
    await chrome.scripting.registerContentScripts([script]);
  } catch (_) {
    /* Already registered (older Chrome arg mismatch or dupe) —
       reconcile via update. */
    try {
      await chrome.scripting.updateContentScripts([script]);
    } catch (_) {}
  }
}

function mockKey(domain) {
  return `apiMocks_${domain}`;
}

/* Shared rule library: all rules live once in `mockRules`, each
   carrying enabledSites: [domain, ...]. apiMocks_<domain> keeps only
   the per-site master switch. A rule's effective enabled state on the
   current site = enabledSites.includes(domain) — off by default on
   sites it has never been toggled for. */
const GLOBAL_RULES_KEY = "mockRules";

let _mocksMigrated = false;

/* One-time hoist: merges legacy per-domain apiMocks_<d>.rules into
   the global list, tagging each rule with the domains where it was
   enabled. Idempotent — skips entirely once mockRules exists. */
async function migrateMockRules() {
  if (_mocksMigrated) return;
  _mocksMigrated = true;
  const all = await getStorage(null);
  if (Array.isArray(all[GLOBAL_RULES_KEY])) return;
  const merged = new Map();
  const order = [];
  const masters = {};
  Object.entries(all).forEach(([k, v]) => {
    if (!k.startsWith("apiMocks_") || !v || typeof v !== "object") return;
    const domain = k.slice("apiMocks_".length);
    /* Rewrite every legacy key as master-switch-only — drops the
       now-global rules copies so they can't linger as dead data. */
    masters[k] = { enabled: v.enabled === true };
    (Array.isArray(v.rules) ? v.rules : []).forEach((r) => {
      if (!r || !r.id) return;
      if (!merged.has(r.id)) {
        const { enabled, ...rest } = r;
        merged.set(r.id, { ...rest, enabledSites: [] });
        order.push(r.id);
      }
      if (r.enabled !== false)
        merged.get(r.id).enabledSites.push(domain);
    });
  });
  await setStorage({
    [GLOBAL_RULES_KEY]: order.map((id) => merged.get(id)),
    ...masters,
  });
}

/* Resolve a global rule's enabled flag for a specific domain. */
function siteEnabled(rule, domain) {
  return Array.isArray(rule.enabledSites) && rule.enabledSites.includes(domain);
}

async function loadMockConfig() {
  const domain = await getCurrentDomain();
  if (!domain) return { domain: null, enabled: false, rules: [] };
  await migrateMockRules();
  const result = await getStorage([mockKey(domain), GLOBAL_RULES_KEY]);
  const dc = result[mockKey(domain)] || {};
  const gRules = Array.isArray(result[GLOBAL_RULES_KEY])
    ? result[GLOBAL_RULES_KEY]
    : [];
  return {
    domain,
    enabled: dc.enabled === true,
    rules: gRules.map((r) => ({ ...r, enabled: siteEnabled(r, domain) })),
  };
}

/* Mirror config into the page's localStorage. The MAIN-world agent
   re-reads it on every call, so toggling/editing takes effect
   immediately — no re-injection, survives navigation. */
/* Reads the STORED config at sync time — callers can pass a stale
   cfg and the latest saved state still wins (kills init-vs-toggle
   write races where an old enabled:true payload landed last). */
async function syncMocksToPage(tab, domain) {
  if (!tab || !tab.id || !chrome.scripting || !domain) return;
  const result = await getStorage([mockKey(domain), GLOBAL_RULES_KEY]);
  const dc = result[mockKey(domain)] || {};
  const gRules = Array.isArray(result[GLOBAL_RULES_KEY])
    ? result[GLOBAL_RULES_KEY]
    : [];
  const rules = gRules.map((r) => ({
    ...r,
    enabled: siteEnabled(r, domain),
  }));
  const payload =
    dc.enabled === true && rules.length > 0
      ? { enabled: true, rules }
      : null;
  /* Race a timeout — a hung/busy renderer can hold the injection
     callback forever, which used to freeze delete/toggle actions. */
  await Promise.race([
    executeScript(
      tab.id,
      (key, data) => {
        try {
          if (data) localStorage.setItem(key, JSON.stringify(data));
          else localStorage.removeItem(key);
        } catch (_) {}
      },
      [MOCK_LS_KEY, payload],
    ),
    new Promise((r) => setTimeout(r, 5000)),
  ]);
}

async function saveMockConfig(cfg) {
  /* Translate each rule's resolved `enabled` flag into enabledSites
     membership for the current domain, then persist globally. */
  const rules = (cfg.rules || []).map((r) => {
    const sites = new Set(
      Array.isArray(r.enabledSites) ? r.enabledSites : [],
    );
    if (r.enabled !== false) sites.add(cfg.domain);
    else sites.delete(cfg.domain);
    const { enabled, ...rest } = r;
    return { ...rest, enabledSites: [...sites] };
  });
  await setStorage({
    [mockKey(cfg.domain)]: { enabled: cfg.enabled === true },
    [GLOBAL_RULES_KEY]: rules,
  });
  /* Page mirror is best-effort — never block the UI on it. */
  getCurrentTab()
    .then((tab) => syncMocksToPage(tab, cfg.domain))
    .catch(() => {});
}

let _editingMockId = null;

const MATCH_HINTS = {
  contains: {
    placeholder: "e.g. /api/items",
    hint: "Matches any URL containing this text",
  },
  wildcard: {
    placeholder: "/api/items/*/details",
    hint: "* matches any part — e.g. /api/items/*/details",
  },
  regex: {
    placeholder: "/api/items/[^/]+/details",
    hint: "Full regex — e.g. /api/items/[^/]+/details",
  },
};

function updateUrlPlaceholder() {
  const cfg = MATCH_HINTS[mkMatchType.value];
  mkUrl.placeholder = cfg ? cfg.placeholder : "";
  if (mkMatchHint) mkMatchHint.textContent = cfg ? cfg.hint : "";
  /* Contains can't express wildcards — hide the builder there. */
  if (mkSmart) mkSmart.hidden = mkMatchType.value === "contains";
}

/* Segments that look like IDs/keys → pre-marked as wildcards.
   Heuristic: contains a digit, or is a long hex/uuid-like token. */
function isDynamicSegment(seg) {
  if (/\d/.test(seg)) return true;
  if (/^[0-9a-f]{8}-[0-9a-f-]{8,}$/i.test(seg)) return true;
  if (seg.length > 20) return true;
  return false;
}

/* Smarter tokens: keep the stable prefix of an ID-like segment.
   REF-6136 → REF-* (wildcard) or REF-\d+ (regex); pure digits
   → \d+; uuid → hex class; anything else → * / [^/]+. */
function segmentToken(text, matchType) {
  const tailDigits = text.match(/^(.*?)(\d+)$/);
  if (matchType === "regex") {
    if (/^\d+$/.test(text)) return "\\d+";
    if (
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        text,
      )
    ) {
      return "[0-9a-fA-F-]+";
    }
    if (tailDigits && tailDigits[1]) {
      return tailDigits[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\d+";
    }
    return "[^/]+";
  }
  if (tailDigits && tailDigits[1]) return `${tailDigits[1]}*`;
  return "*";
}

let _segState = [];

function renderSegPicker() {
  mkSegPicker.innerHTML = "";
  const frag = document.createDocumentFragment();
  _segState.forEach((seg, i) => {
    if (i > 0) {
      const sep = document.createElement("span");
      sep.className = "mock-seg-sep";
      sep.textContent = "/";
      frag.appendChild(sep);
    }
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "mock-seg" + (seg.wild ? " wild" : "");
    chip.textContent = seg.wild
      ? segmentToken(seg.text, mkMatchType.value)
      : seg.text;
    chip.title = seg.wild
      ? "Dynamic — click to make literal"
      : "Literal — click to make dynamic";
    chip.addEventListener("click", () => {
      seg.wild = !seg.wild;
      renderSegPicker();
    });
    frag.appendChild(chip);
  });
  mkSegPicker.appendChild(frag);
}

mkSmartBtn.addEventListener("click", () => {
  const raw = mkSmartUrl.value.trim();
  let pathname;
  try {
    pathname = new URL(raw).pathname;
  } catch (_) {
    showStatus("Paste a full http(s) URL.", "error");
    return;
  }
  const segs = pathname.split("/").filter(Boolean);
  if (segs.length === 0) {
    showStatus("That URL has no path to pattern-match.", "error");
    return;
  }
  _segState = segs.map((text) => ({ text, wild: isDynamicSegment(text) }));
  renderSegPicker();
  mkSegPicker.hidden = false;
  mkSegActions.hidden = false;
});

mkSegApply.addEventListener("click", () => {
  if (_segState.length === 0) return;
  /* Emit per-segment tokens for the active match type. */
  mkUrl.value =
    "/" +
    _segState
      .map((s) => (s.wild ? segmentToken(s.text, mkMatchType.value) : s.text))
      .join("/");
  if (mkMatchType.value === "contains") mkMatchType.value = "wildcard";
  updateUrlPlaceholder();
  mkSegPicker.hidden = true;
  mkSegActions.hidden = true;
  showStatus("Pattern built — adjust segments anytime by rebuilding.", "success");
});

async function suggestFetchUrl(rule) {
  if (!rule || (rule.matchType && rule.matchType !== "contains")) return "";
  const p = String(rule.urlMatch || "");
  if (/^https?:\/\//i.test(p)) return p;
  if (!p.startsWith("/") || p.includes("*") || p.includes("[")) return "";
  const tab = await getCurrentTab();
  try {
    return new URL(tab.url).origin + p;
  } catch (_) {
    return "";
  }
}

function updateBodyHint() {
  const text = mkBody.value.trim();
  mkBodyHint.className = "mock-hint hint-text";
  if (!text) {
    mkBodyHint.textContent = "";
    return;
  }
  try {
    JSON.parse(text);
    mkBodyHint.classList.add("ok");
    mkBodyHint.textContent = "Valid JSON";
  } catch (_) {
    mkBodyHint.textContent = "Plain text — sent as-is";
  }
}

async function openMockForm(rule) {
  _editingMockId = rule ? rule.id : null;
  mockFormTitle.textContent = rule ? "Edit rule" : "New rule";
  let matchType = rule ? rule.matchType || "contains" : "contains";
  let urlMatch = rule ? rule.urlMatch || "" : "";
  /* Legacy /slashes/ patterns become explicit regex rules on edit. */
  if (
    !rule?.matchType &&
    urlMatch.length > 2 &&
    urlMatch.startsWith("/") &&
    urlMatch.endsWith("/")
  ) {
    matchType = "regex";
    urlMatch = urlMatch.slice(1, -1);
  }
  mkMatchType.value = matchType;
  updateUrlPlaceholder();
  mkUrl.value = urlMatch;
  mkFetchUrl.value = await suggestFetchUrl(rule);
  mkMethod.value = rule ? rule.method || "ANY" : "ANY";
  mkStatus.value = rule ? rule.status || 200 : 200;
  mkDelay.value = rule ? rule.delay || 0 : 0;
  mkHeaders.value =
    rule && rule.headers && Object.keys(rule.headers).length > 0
      ? Object.entries(rule.headers)
          .map(([k, v]) => `${k}: ${v}`)
          .join("\n")
      : "content-type: application/json";
  mkBody.value = rule ? rule.body ?? "" : "";
  updateBodyHint();
  mkSmartUrl.value = "";
  mkSegPicker.hidden = true;
  mkSegActions.hidden = true;
  _segState = [];
  mockForm.hidden = false;
  mkUrl.focus();
}

function closeMockForm() {
  mockForm.hidden = true;
  _editingMockId = null;
}

function parseMockHeaders(text) {
  const headers = {};
  String(text || "")
    .split("\n")
    .forEach((line) => {
      const i = line.indexOf(":");
      if (i <= 0) return;
      const k = line.slice(0, i).trim();
      const v = line.slice(i + 1).trim();
      if (k) headers[k] = v;
    });
  return headers;
}

function statusClass(status) {
  const s = Math.floor((status || 200) / 100);
  return `st-${Math.min(5, Math.max(2, s))}xx`;
}

async function renderMocks() {
  const cfg = await loadMockConfig();
  if (mockDomain) mockDomain.textContent = cfg.domain || "this site";
  mockEnabledToggle.checked = cfg.enabled;

  const total = cfg.rules.length;
  const active = cfg.rules.filter((r) => r.enabled !== false).length;
  mockCount.textContent =
    total > 0 ? `· ${total} rule${total === 1 ? "" : "s"} · ${active} active` : "";

  mockList.innerHTML = "";
  if (!cfg.domain) {
    mockList.innerHTML =
      '<div class="settings-empty">Open a normal http(s) page to manage mocks.</div>';
    mockEnabledToggle.disabled = true;
    return;
  }
  mockEnabledToggle.disabled = false;
  mockList.classList.toggle("mock-off", !cfg.enabled);

  if (cfg.rules.length === 0) {
    mockList.innerHTML =
      '<div class="mock-empty">No mock rules yet.<br />Fake any API response — errors, delays, or data that doesn\'t exist yet.<br /><strong>+ Add rule</strong> to start.</div>';
    return;
  }

  const fragment = document.createDocumentFragment();
  cfg.rules.forEach((rule) => {
    const row = document.createElement("div");
    row.className =
      "cookie-toggle" + (rule.enabled === false ? " mock-rule-off" : "");

    const nameWrap = document.createElement("div");
    nameWrap.className = "cookie-name-wrap";
    const nameEl = document.createElement("span");
    nameEl.className = "cookie-name";
    nameEl.textContent = rule.urlMatch;
    nameEl.title = rule.urlMatch;
    nameWrap.appendChild(nameEl);

    const pills = document.createElement("div");
    pills.className = "mock-pills";
    if (rule.matchType && rule.matchType !== "contains") {
      const mtypeChip = document.createElement("span");
      mtypeChip.className = "mock-method mtype";
      mtypeChip.textContent =
        rule.matchType === "wildcard" ? "WILD" : "REGEX";
      pills.appendChild(mtypeChip);
    }
    const methodChip = document.createElement("span");
    methodChip.className = "mock-method";
    methodChip.textContent = rule.method || "ANY";
    pills.appendChild(methodChip);
    const statusPill = document.createElement("span");
    statusPill.className = `mock-status ${statusClass(rule.status)}`;
    statusPill.textContent = rule.status || 200;
    pills.appendChild(statusPill);
    if (rule.delay > 0) {
      const delayEl = document.createElement("span");
      delayEl.className = "mock-delay";
      delayEl.textContent = `${rule.delay}ms`;
      pills.appendChild(delayEl);
    }
    /* Shared-library hint: shows when a rule is live on other sites too */
    if (Array.isArray(rule.enabledSites) && rule.enabledSites.length > 1) {
      const sitesEl = document.createElement("span");
      sitesEl.className = "mock-sites";
      sitesEl.textContent = `${rule.enabledSites.length} sites`;
      sitesEl.title = "On: " + rule.enabledSites.join(", ");
      pills.appendChild(sitesEl);
    }
    nameWrap.appendChild(pills);

    const actionsWrap = document.createElement("div");
    actionsWrap.className = "cookie-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "row-icon";
    editBtn.type = "button";
    editBtn.title = "Edit rule";
    editBtn.setAttribute("aria-label", `Edit rule ${rule.urlMatch}`);
    editBtn.innerHTML = EDIT_ICON_SVG;
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openMockForm(rule);
    });

    const delBtn = document.createElement("button");
    delBtn.className = "row-icon delete";
    delBtn.type = "button";
    delBtn.title = "Delete rule";
    delBtn.setAttribute("aria-label", `Delete rule ${rule.urlMatch}`);
    delBtn.innerHTML = TRASH_ICON_SVG;
    delBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      try {
        const c = await loadMockConfig();
        c.rules = c.rules.filter((r) => r.id !== rule.id);
        await saveMockConfig(c);
        showStatus(`Deleted rule ${rule.urlMatch}`, "success");
      } catch (err) {
        showStatus((err && err.message) || "Delete failed", "error");
      } finally {
        renderMocks();
      }
    });

    const switchLabel = document.createElement("label");
    switchLabel.className = "switch";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = rule.enabled !== false;
    input.setAttribute("aria-label", `Enable rule ${rule.urlMatch}`);
    input.addEventListener("change", async () => {
      const c = await loadMockConfig();
      const r = c.rules.find((x) => x.id === rule.id);
      if (r) {
        r.enabled = input.checked;
        await saveMockConfig(c);
        renderMocks();
      }
    });
    const slider = document.createElement("span");
    slider.className = "slider";
    switchLabel.appendChild(input);
    switchLabel.appendChild(slider);

    actionsWrap.appendChild(editBtn);
    actionsWrap.appendChild(delBtn);
    actionsWrap.appendChild(switchLabel);
    row.appendChild(nameWrap);
    row.appendChild(actionsWrap);
    fragment.appendChild(row);
  });
  mockList.appendChild(fragment);
}

mockAddBtn.addEventListener("click", () => openMockForm(null));
mkCancel.addEventListener("click", closeMockForm);
mkSave.addEventListener("click", () =>
  withBusy(mkSave, async () => {
    const cfg = await loadMockConfig();
    if (!cfg.domain) {
      showStatus("No site detected.", "error");
      return;
    }
    const urlMatch = mkUrl.value.trim();
    if (!urlMatch) {
      showStatus("Enter a URL match pattern.", "error");
      return;
    }
    const rule = {
      id: _editingMockId || "r" + Date.now().toString(36),
      enabled: true,
      urlMatch,
      matchType: mkMatchType.value || "contains",
      method: mkMethod.value || "ANY",
      status: Math.min(599, Math.max(200, parseInt(mkStatus.value, 10) || 200)),
      delay: Math.max(0, parseInt(mkDelay.value, 10) || 0),
      headers: parseMockHeaders(mkHeaders.value),
      body: mkBody.value,
    };
    if (_editingMockId) {
      const i = cfg.rules.findIndex((r) => r.id === _editingMockId);
      if (i >= 0) {
        rule.enabled = cfg.rules[i].enabled !== false;
        rule.enabledSites = Array.isArray(cfg.rules[i].enabledSites)
          ? cfg.rules[i].enabledSites
          : [];
        cfg.rules[i] = rule;
      } else {
        cfg.rules.push(rule);
      }
    } else {
      cfg.rules.push(rule);
    }
    await saveMockConfig(cfg);
    closeMockForm();
    renderMocks();
    showStatus(
      cfg.enabled
        ? "Mock rule saved"
        : "Mock rule saved — enable mocking to activate",
      "success",
    );
  }),
);

mockEnabledToggle.addEventListener("change", async () => {
  const cfg = await loadMockConfig();
  cfg.enabled = mockEnabledToggle.checked;
  await saveMockConfig(cfg);
  renderMocks();
  showStatus(
    cfg.enabled
      ? "Mocking enabled — reload the page once so early requests are caught"
      : "Mocking disabled",
    "info",
  );
});

/* Accepts a plain URL or a pasted curl command —
   extracts url/method/-H headers/--data body. */
function parseCurl(input) {
  const s = String(input || "").trim();
  if (!/^curl\b/i.test(s)) return { url: s, method: "GET" };
  const tokens = s.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) || [];
  const out = { url: "", method: "GET", headers: {}, body: undefined };
  const unquote = (t) => String(t || "").replace(/^['"]|['"]$/g, "");
  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === "-X" || t === "--request") {
      out.method = unquote(tokens[++i]).toUpperCase();
    } else if (t === "-H" || t === "--header") {
      const h = unquote(tokens[++i]);
      const ci = h.indexOf(":");
      if (ci > 0) out.headers[h.slice(0, ci).trim()] = h.slice(ci + 1).trim();
    } else if (/^--?data/.test(t) || t === "-d" || t === "-F") {
      out.body = unquote(tokens[++i]);
      if (out.method === "GET") out.method = "POST";
    } else if (t === "--url") {
      out.url = unquote(tokens[++i]);
    } else if (/^https?:\/\//i.test(unquote(t))) {
      out.url = unquote(t);
    }
  }
  return out;
}

/* Fetch the real response in-page and auto-fill the form. The
   injected func temporarily removes __thMocks so the request
   bypasses the agent and hits the actual server, then restores it. */
mkFetchBtn.addEventListener("click", () =>
  withBusy(mkFetchBtn, async () => {
    const parsed = parseCurl(mkFetchUrl.value);
    if (!parsed.url) {
      showStatus("Enter a URL or paste a curl command.", "error");
      return;
    }
    const tab = await getCurrentTab();
    const res = await executeScript(
      tab.id,
      async (key, target, opts) => {
        let saved = null;
        try {
          saved = localStorage.getItem(key);
          localStorage.removeItem(key);
        } catch (_) {}
        try {
          const init = { credentials: "include", method: opts.method || "GET" };
          if (opts.headers && Object.keys(opts.headers).length) {
            init.headers = opts.headers;
          }
          if (opts.body != null) init.body = opts.body;
          const r = await fetch(target, init);
          const headers = {};
          r.headers.forEach((v, k) => {
            headers[k] = v;
          });
          let body = await r.text();
          let truncated = false;
          if (body.length > 100000) {
            body = body.slice(0, 100000);
            truncated = true;
          }
          return { status: r.status, headers, body, truncated };
        } catch (e) {
          return { _error: String(e) };
        } finally {
          try {
            if (saved != null) localStorage.setItem(key, saved);
          } catch (_) {}
        }
      },
      [MOCK_LS_KEY, parsed.url, parsed],
    );
    if (!res || res._error) {
      showStatus(`Fetch failed: ${(res && res._error) || "no result"}`, "error");
      return;
    }
    if (
      parsed.method &&
      Array.from(mkMethod.options).some((o) => o.value === parsed.method)
    ) {
      mkMethod.value = parsed.method;
    }
    mkStatus.value = res.status;
    mkHeaders.value = Object.entries(res.headers)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    try {
      mkBody.value = JSON.stringify(JSON.parse(res.body), null, 2);
    } catch (_) {
      mkBody.value = res.body;
    }
    updateBodyHint();
    showStatus(
      `Captured ${res.status} response${res.truncated ? " (body truncated at 100KB)" : ""}`,
      "success",
    );
  }),
);

mkBody.addEventListener("input", updateBodyHint);
mkMatchType.addEventListener("change", () => {
  updateUrlPlaceholder();
  if (!mkSegPicker.hidden) renderSegPicker();
});

/* ============================================================
   SESSION TAB — JWT Expiry Timer
   Detects bare JWT values AND JWTs nested one level inside
   JSON objects/arrays stored in local/sessionStorage.
   ============================================================ */
function decodeJWTPayload(token) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    let payloadB64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    while (payloadB64.length % 4) payloadB64 += "=";
    const json = atob(payloadB64);
    const bytes = new Uint8Array(json.length);
    for (let i = 0; i < json.length; i++) bytes[i] = json.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch (e) {
    return null;
  }
}

function isJWT(val) {
  return (
    typeof val === "string" &&
    val.startsWith("eyJ") &&
    val.split(".").length === 3
  );
}

/* Returns all JWT strings found in a value — the value itself or
   one level inside a JSON object/array. */
function extractJWTs(val) {
  const out = [];
  if (typeof val !== "string") return out;
  if (isJWT(val)) {
    out.push(val);
    return out;
  }
  const t = val.trim();
  if (t.startsWith("{") || t.startsWith("[")) {
    try {
      const parsed = JSON.parse(t);
      const vals = Array.isArray(parsed) ? parsed : Object.values(parsed);
      vals.forEach((v) => {
        if (isJWT(v)) out.push(v);
      });
    } catch {}
  }
  return out;
}

async function findJWTs() {
  const tab = await getCurrentTab();
  if (!tab || !tab.url) return [];

  const cookies = await getCookiesForUrl(tab.url);
  const jwts = [];
  const seen = new Set();

  cookies.forEach((c) => {
    extractJWTs(c.value).forEach((token) => {
      const payload = decodeJWTPayload(token);
      if (payload && payload.exp) {
        const key = `${c.name}|cookie|${token.slice(0, 24)}`;
        if (!seen.has(key)) {
          seen.add(key);
          jwts.push({
            name: c.name,
            value: token,
            exp: payload.exp,
            source: "cookie",
            payload,
          });
        }
      }
    });
  });

  const storage = await captureStorage(tab);
  if (!storage._error) {
    [
      ["localStorage", storage.localStorage],
      ["sessionStorage", storage.sessionStorage],
    ].forEach(([source, store]) => {
      Object.entries(store || {}).forEach(([k, v]) => {
        extractJWTs(String(v)).forEach((token) => {
          const payload = decodeJWTPayload(token);
          if (payload && payload.exp) {
            const key = `${k}|${source}|${token.slice(0, 24)}`;
            if (!seen.has(key)) {
              seen.add(key);
              jwts.push({
                name: k,
                value: token,
                exp: payload.exp,
                source,
                payload,
              });
            }
          }
        });
      });
    });
  }

  return jwts;
}

function maskToken(token) {
  if (token.length <= 16) return "••••••••";
  return token.slice(0, 12) + "••••••" + token.slice(-4);
}

async function renderSession() {
  const jwts = await findJWTs();

  if (jwts.length === 0) {
    sessionContent.innerHTML =
      '<div class="session-empty">No JWT tokens with an expiry found in cookies or storage on this page.</div>';
    _sessionCountdownNodes = null;
    return;
  }

  sessionContent.innerHTML = "";
  const fragment = document.createDocumentFragment();
  const countdownNodes = [];

  jwts.forEach((jwt) => {
    const card = document.createElement("div");
    card.className = "session-card";

    const header = document.createElement("div");
    header.className = "session-card-header";

    const name = document.createElement("div");
    name.className = "session-card-name";
    name.textContent = jwt.name;
    name.title = jwt.name;

    const source = document.createElement("div");
    source.className = "session-card-source";
    source.textContent = jwt.source;

    header.appendChild(name);
    header.appendChild(source);

    const countdown = document.createElement("div");
    countdown.className = "session-countdown";
    countdown.dataset.exp = jwt.exp;
    countdownNodes.push(countdown);

    const meta = document.createElement("div");
    meta.className = "session-meta";

    const expiryDate = document.createElement("span");
    expiryDate.textContent =
      "Expires: " + new Date(jwt.exp * 1000).toLocaleString();
    expiryDate.title = expiryDate.textContent;

    const issuer = document.createElement("span");
    if (jwt.payload.iss) issuer.textContent = "Iss: " + jwt.payload.iss;
    else if (jwt.payload.sub) issuer.textContent = "Sub: " + jwt.payload.sub;
    else issuer.textContent = "";
    issuer.title = issuer.textContent;

    meta.appendChild(expiryDate);
    meta.appendChild(issuer);

    /* Masked token row with intentional reveal + copy */
    const tokenRow = document.createElement("div");
    tokenRow.className = "session-token-row";

    const tokenEl = document.createElement("span");
    tokenEl.className = "session-token-value";
    tokenEl.textContent = maskToken(jwt.value);

    const revealBtn = document.createElement("button");
    revealBtn.className = "row-icon";
    revealBtn.type = "button";
    revealBtn.title = "Reveal token";
    revealBtn.setAttribute("aria-label", `Reveal ${jwt.name} token`);
    revealBtn.setAttribute("aria-pressed", "false");
    revealBtn.innerHTML = EYE_ICON_SVG;
    revealBtn.addEventListener("click", () => {
      const revealed = tokenEl.classList.toggle("revealed");
      tokenEl.textContent = revealed ? jwt.value : maskToken(jwt.value);
      revealBtn.innerHTML = revealed ? EYE_OFF_ICON_SVG : EYE_ICON_SVG;
      revealBtn.title = revealed ? "Hide token" : "Reveal token";
      revealBtn.setAttribute("aria-pressed", String(revealed));
    });

    const copyBtn2 = document.createElement("button");
    copyBtn2.className = "row-icon";
    copyBtn2.type = "button";
    copyBtn2.title = "Copy token";
    copyBtn2.setAttribute("aria-label", `Copy ${jwt.name} token`);
    copyBtn2.innerHTML = COPY_ICON_SVG;
    copyBtn2.addEventListener("click", () => {
      copyToClipboard(jwt.value)
        .then(() => {
          showStatus(`Copied token ${jwt.name}`, "success");
          copyBtn2.classList.add("copied");
          copyBtn2.innerHTML = CHECK_ICON_SVG;
          setTimeout(() => {
            copyBtn2.classList.remove("copied");
            copyBtn2.innerHTML = COPY_ICON_SVG;
          }, 1200);
        })
        .catch(() => showStatus("Failed to copy token.", "error"));
    });

    const jwtIoBtn = document.createElement("button");
    jwtIoBtn.className = "row-icon";
    jwtIoBtn.type = "button";
    jwtIoBtn.title = "Open in jwt.io";
    jwtIoBtn.setAttribute("aria-label", `Open ${jwt.name} in jwt.io`);
    jwtIoBtn.innerHTML = EXTERNAL_ICON_SVG;
    jwtIoBtn.addEventListener("click", () => {
      /* Token travels in the URL fragment — jwt.io decodes it
         client-side; nothing is sent to their server. */
      chrome.tabs.create({
        url:
          "https://jwt.io/#debugger-io?token=" +
          encodeURIComponent(jwt.value),
      });
    });

    tokenRow.appendChild(tokenEl);
    tokenRow.appendChild(jwtIoBtn);
    tokenRow.appendChild(revealBtn);
    tokenRow.appendChild(copyBtn2);

    card.appendChild(header);
    card.appendChild(countdown);
    card.appendChild(meta);
    card.appendChild(tokenRow);
    fragment.appendChild(card);
  });
  sessionContent.appendChild(fragment);

  _sessionCountdownNodes = countdownNodes;
  if (sessionTimerInterval) clearInterval(sessionTimerInterval);
  updateSessionCountdowns();
  sessionTimerInterval = setInterval(updateSessionCountdowns, 1000);
}

function updateSessionCountdowns() {
  if (!_sessionCountdownNodes || _sessionCountdownNodes.length === 0) {
    if (sessionTimerInterval) {
      clearInterval(sessionTimerInterval);
      sessionTimerInterval = null;
    }
    return;
  }
  const now = Date.now();
  _sessionCountdownNodes.forEach((card) => {
    const exp = parseInt(card.dataset.exp, 10) * 1000;
    const remaining = exp - now;
    card.textContent = formatCount(remaining);
    card.classList.remove("safe", "warning", "danger", "expired");
    if (remaining <= 0) card.classList.add("expired");
    else if (remaining < 60000) card.classList.add("danger");
    else if (remaining < 600000) card.classList.add("warning");
    else card.classList.add("safe");
  });
}

/* ============================================================
   ACTIVITY — flight recorder timeline. The agent writes events to
   localStorage.__thTraffic while __thRec === "1"; this tab polls
   and renders them. Purely local — nothing is transmitted.
   ============================================================ */
let _actPoll = null;
let _actOn = false;

function readActState(tabId) {
  return executeScript(tabId, () => {
    let log = [];
    try {
      const a = JSON.parse(localStorage.getItem("__thTraffic") || "[]");
      if (Array.isArray(a)) log = a;
    } catch (_) {}
    return { on: localStorage.getItem("__thRec") === "1", log };
  });
}

function actStatusClass(s) {
  if (!s || s >= 400) return "s-err";
  if (s >= 300) return "s-warn";
  return "s-ok";
}

/* Shortens a full URL to path+query for display; relative or
   unparseable inputs pass through unchanged. */
function actPath(u) {
  try {
    const url = new URL(u);
    return url.pathname + url.search;
  } catch (_) {
    return String(u || "");
  }
}

async function renderActivity() {
  const tab = await getCurrentTab();
  let state = { on: false, log: [] };
  let err = null;
  if (tab && tab.id) {
    const r = await readActState(tab.id);
    if (r && !r._error) state = r;
    else err = (r && r._error) || "read failed";
  } else {
    err = "No active tab";
  }

  _actOn = state.on;
  actRecBtn.textContent = _actOn ? "Stop" : "Start";
  actRecBtn.classList.toggle("btn-danger-ghost", _actOn);
  actRecBtn.classList.toggle("btn-primary", !_actOn);

  actList.innerHTML = "";
  if (err) {
    actList.innerHTML =
      '<div class="act-empty">Cannot read this page — restricted or not loaded yet.</div>';
    return;
  }
  if (!state.log.length) {
    actList.innerHTML = `<div class="act-empty">${
      _actOn
        ? "Recording — use the app; events appear here."
        : "No events yet. Press Start, then use the app."
    }</div>`;
    return;
  }

  const frag = document.createDocumentFragment();
  state.log
    .slice()
    .reverse()
    .forEach((ev) => {
      const row = document.createElement("div");
      row.className = "act-row";
      const kind = document.createElement("span");
      const main = document.createElement("span");
      main.className = "act-main";
      const sub = document.createElement("span");
      sub.className = "act-sub";
      const time = ev.ts ? new Date(ev.ts).toLocaleTimeString() : "";

      if (ev.t === "req") {
        const isMock = ev.via === "mock";
        kind.className = "act-kind" + (isMock ? " mock" : "");
        kind.textContent = isMock ? "MOCK" : ev.m || "REQ";
        main.textContent = actPath(ev.u);
        main.title = `${ev.m || ""} ${ev.u}\n${time} · ${ev.s} · ${ev.ms}ms${
          ev.via ? " · " + ev.via : ""
        }`;
        sub.classList.add(actStatusClass(ev.s));
        sub.textContent = `${ev.s} · ${ev.ms}ms`;
        row.appendChild(kind);
        row.appendChild(main);
        row.appendChild(sub);
        if (!isMock) {
          const mb = document.createElement("button");
          mb.className = "btn btn-small btn-secondary act-mock-btn";
          mb.type = "button";
          mb.textContent = "Mock";
          mb.title = "Create a mock rule from this response";
          mb.addEventListener("click", () => mockFromEvent(ev));
          row.appendChild(mb);
        }
      } else {
        kind.className = "act-kind " + (ev.t || "");
        kind.textContent = { ls: "LS", ss: "SS", cookie: "COOKIE" }[ev.t] || "EVT";
        main.textContent = ev.k || "";
        main.title =
          ev.op === "set"
            ? `set ${ev.k}\n${
                ev.old != null ? "old: " + ev.old + "\n" : ""
              }new: ${ev.v}\n${time}`
            : `${ev.op || ""} ${ev.k}\n${time}`;
        sub.textContent = ev.op || "";
        row.appendChild(kind);
        row.appendChild(main);
        row.appendChild(sub);
      }
      frag.appendChild(row);
    });
  actList.appendChild(frag);
}

/* Pre-fills the mock form from a captured response, then hands off
   to the Mocks tab for review + save. */
async function mockFromEvent(ev) {
  mainTabs.activate("mocks");
  await openMockForm(null);
  mkMatchType.value = "contains";
  updateUrlPlaceholder();
  mkUrl.value = actPath(ev.u);
  mkMethod.value = ev.m || "ANY";
  mkStatus.value = Math.min(599, Math.max(200, ev.s || 200));
  mkHeaders.value = "content-type: " + (ev.ct || "application/json");
  mkBody.value = ev.body || "";
  updateBodyHint();
  showStatus("Rule pre-filled from captured response — edit + Save.", "info");
}

actRecBtn.addEventListener("click", () =>
  withBusy(actRecBtn, async () => {
    const tab = await getCurrentTab();
    if (!tab || !tab.id) {
      showStatus("Could not detect the active tab.", "error");
      return;
    }
    const next = !_actOn;
    const r = await executeScript(
      tab.id,
      (v) => {
        if (v) localStorage.setItem("__thRec", "1");
        else localStorage.removeItem("__thRec");
      },
      [next],
    );
    if (r && r._error) {
      showStatus(friendlyScriptError(r._error), "error");
      return;
    }
    _actOn = next;
    showStatus(
      next
        ? "Recording — use the app; events appear here."
        : "Recording stopped.",
      next ? "success" : "info",
    );
    renderActivity();
  }),
);

actClearBtn.addEventListener("click", () =>
  withBusy(actClearBtn, async () => {
    const tab = await getCurrentTab();
    if (!tab || !tab.id) return;
    await executeScript(tab.id, () =>
      localStorage.removeItem("__thTraffic"),
    );
    renderActivity();
    showStatus("Timeline cleared.", "info");
  }),
);

function startActPoll() {
  renderActivity();
  if (_actPoll) clearInterval(_actPoll);
  _actPoll = setInterval(renderActivity, 1500);
}

function stopActPoll() {
  if (_actPoll) {
    clearInterval(_actPoll);
    _actPoll = null;
  }
}

/* Activity tab stays hidden until unlocked — triple-tap the logo
   to reveal it for the popup session. */
const logoMark = $("logoMark");
const activityTab = $("tab-activity");
let _logoClicks = 0;
let _logoTimer = null;
if (logoMark && activityTab) {
  logoMark.addEventListener("click", () => {
    _logoClicks++;
    clearTimeout(_logoTimer);
    _logoTimer = setTimeout(() => {
      _logoClicks = 0;
    }, 600);
    if (_logoClicks >= 3) {
      _logoClicks = 0;
      /* The tab button stays hidden — only the panel opens, so the
         nav keeps showing the same five tabs. */
      const already = $("panel-activity").classList.contains("active");
      mainTabs.activate("activity");
      if (!already) showStatus("Activity unlocked.", "success");
    }
  });
}

/* Long names/keys render as one-line ellipsis — clicking toggles
   full wrap so they can be read in place. */
document.addEventListener("click", (e) => {
  const name = e.target.closest(".cookie-name, .act-main");
  if (name) name.classList.toggle("expanded");
});

/* ============================================================
   KEYBOARD SHORTCUTS (active while the popup is focused)
   ============================================================ */
document.addEventListener("keydown", (e) => {
  /* Escape closes the confirm dialog / settings / token box first */
  if (e.key === "Escape") {
    if (!confirmOverlay.hidden) {
      _closeConfirm(false);
      return;
    }
    if (tokenBox.classList.contains("show")) {
      hideTokenBox();
      return;
    }
    if (settingsPanel.classList.contains("show")) {
      toggleSettingsPanel(false);
      return;
    }
    return;
  }

  if (!confirmOverlay.hidden) return;
  if (!(e.ctrlKey || e.metaKey) || !e.shiftKey) return;

  const key = e.key.toLowerCase();
  if (key === "c") {
    e.preventDefault();
    copyBtn.click();
  } else if (key === "v") {
    e.preventDefault();
    pasteBtn.click();
  } else if (key === "s") {
    e.preventDefault();
    copyShareableBtn.click();
  }
});

/* ============================================================
   INIT
   ============================================================ */
getStorage(["theme"]).then((r) => applyTheme(r.theme));
registerMockAgent();
/* Reconcile the page-local mock mirror with stored config —
   covers nukes / local clears that wiped it since last visit. */
loadMockConfig().then((cfg) => {
  if (cfg.domain) {
    getCurrentTab().then((tab) => syncMocksToPage(tab, cfg.domain));
  }
});
updateSelectionSummary();
