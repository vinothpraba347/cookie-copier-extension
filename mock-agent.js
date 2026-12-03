/* ============================================================
   TokenHop mock agent — runs in the page MAIN world at
   document_start (registered via chrome.scripting).
   Rules live in localStorage.__thMocks so this file stays fully
   static: every intercepted call re-reads the config, so popup
   edits take effect instantly with no re-injection and survive
   navigation while the popup is closed.
   Shape: { enabled: true, rules: [{ id, enabled, urlMatch,
            method, status, headers: {}, body, delay }] }
   ============================================================ */
(() => {
  if (window.__thMockAgentInstalled) return;
  window.__thMockAgentInstalled = true;

  const CONFIG_KEY = "__thMocks";

  function rulesConfig() {
    try {
      return JSON.parse(localStorage.getItem(CONFIG_KEY) || "null");
    } catch (_) {
      return null;
    }
  }

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  /* matchType: "contains" (default substring), "wildcard"
     (* = anything), "regex" (raw pattern). Legacy rules without
     matchType keep the old /slashes/-as-regex behaviour. */
  function ruleMatches(r, url) {
    const p = String(r.urlMatch || "");
    if (!p) return false;
    const t = r.matchType || "contains";
    try {
      if (t === "regex") return new RegExp(p).test(url);
      if (t === "wildcard") {
        return new RegExp(p.split("*").map(escapeRe).join(".*")).test(url);
      }
      if (p.length > 2 && p.startsWith("/") && p.endsWith("/")) {
        return new RegExp(p.slice(1, -1)).test(url);
      }
    } catch (_) {
      return false;
    }
    return url.includes(p);
  }

  function findRule(cfg, url, method) {
    if (!cfg || cfg.enabled !== true || !Array.isArray(cfg.rules)) {
      return null;
    }
    const m = String(method || "GET").toUpperCase();
    for (const r of cfg.rules) {
      if (!r || r.enabled === false) continue;
      if (r.method && r.method !== "ANY" && r.method !== m) continue;
      if (ruleMatches(r, url)) return r;
    }
    return null;
  }

  const clampStatus = (s) => Math.min(599, Math.max(200, s || 200));

  function headerEntries(headers) {
    if (!headers || typeof headers !== "object") return [];
    return Object.entries(headers).filter(
      ([k]) => typeof k === "string" && k,
    );
  }

  /* ---------- flight recorder ----------
     Passive ring buffer in localStorage.__thTraffic — read by the
     popup's Activity tab. __thRec === "1" arms it. All events are
     observational: requests pass through untouched, storage writes
     happen normally. Internal keys are never logged (the buffer
     itself writes to localStorage — guards prevent self-logging). */
  const REC_KEY = "__thRec";
  const LOG_KEY = "__thTraffic";
  const MAX_EVENTS = 100;
  const BODY_CAP = 50000;
  let _writing = false;

  function recOn() {
    try {
      return localStorage.getItem(REC_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function pushEvent(ev) {
    if (_writing) return;
    _writing = true;
    try {
      let arr = [];
      try {
        arr = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
        if (!Array.isArray(arr)) arr = [];
      } catch (_) {}
      arr.push(ev);
      if (arr.length > MAX_EVENTS) arr = arr.slice(arr.length - MAX_EVENTS);
      localStorage.setItem(LOG_KEY, JSON.stringify(arr));
    } catch (_) {}
    _writing = false;
  }

  const isTextish = (ct) =>
    /json|text|xml|html|javascript|urlencoded|svg|csv/i.test(ct || "");

  /* ---------- storage write hooks (prototype — covers LS + SS) ---------- */
  const oSetItem = Storage.prototype.setItem;
  const oRemoveItem = Storage.prototype.removeItem;
  const oClear = Storage.prototype.clear;
  const storeTag = (obj) =>
    obj === window.sessionStorage ? "ss" : "ls";

  Storage.prototype.setItem = function (k, v) {
    if (recOn() && !String(k).startsWith("__th")) {
      const old = this.getItem(k);
      pushEvent({
        t: storeTag(this),
        op: "set",
        k: String(k),
        v: String(v).slice(0, 400),
        old: old == null ? null : String(old).slice(0, 400),
        ts: Date.now(),
      });
    }
    return oSetItem.call(this, k, v);
  };

  Storage.prototype.removeItem = function (k) {
    if (recOn() && !String(k).startsWith("__th")) {
      pushEvent({
        t: storeTag(this),
        op: "del",
        k: String(k),
        ts: Date.now(),
      });
    }
    return oRemoveItem.call(this, k);
  };

  Storage.prototype.clear = function () {
    if (recOn()) {
      pushEvent({ t: storeTag(this), op: "clear", k: "(all keys)", ts: Date.now() });
    }
    return oClear.call(this);
  };

  /* JS-side cookie writes (document.cookie = ...) — server-set and
     httpOnly cookies can't be observed from here. */
  const cookieDesc =
    Object.getOwnPropertyDescriptor(Document.prototype, "cookie") ||
    Object.getOwnPropertyDescriptor(HTMLDocument.prototype, "cookie");
  if (cookieDesc && cookieDesc.set) {
    try {
      Object.defineProperty(document, "cookie", {
        configurable: true,
        get: cookieDesc.get,
        set(v) {
          if (recOn()) {
            pushEvent({
              t: "cookie",
              op: "set",
              k: String(v).split("=")[0].trim() || "(cookie)",
              v: String(v).slice(0, 300),
              ts: Date.now(),
            });
          }
          return cookieDesc.set.call(this, v);
        },
      });
    } catch (_) {}
  }

  /* ---------- fetch ---------- */
  const ofetch = window.fetch;
  if (ofetch) {
    window.fetch = function (input, init) {
      const url =
        typeof input === "string" ? input : (input && input.url) || "";
      const method =
        (init && init.method) || (input && input.method) || "GET";
      const rule = findRule(rulesConfig(), url, method);
      if (!rule) {
        if (!recOn()) return ofetch.apply(this, arguments);
        const t0 = Date.now();
        return ofetch.apply(this, arguments).then(
          (res) => {
            try {
              const rec = {
                t: "req",
                via: "fetch",
                m: String(method).toUpperCase(),
                u: String(url),
                s: res.status,
                ms: Date.now() - t0,
                ts: t0,
              };
              const ct = res.headers.get("content-type") || "";
              if (ct) rec.ct = ct.split(";")[0].trim();
              if (isTextish(ct)) {
                res
                  .clone()
                  .text()
                  .then((txt) => {
                    rec.body =
                      txt.length > BODY_CAP ? txt.slice(0, BODY_CAP) : txt;
                    if (txt.length > BODY_CAP) rec.trunc = true;
                    pushEvent(rec);
                  })
                  .catch(() => pushEvent(rec));
              } else {
                pushEvent(rec);
              }
            } catch (_) {}
            return res;
          },
          (err) => {
            pushEvent({
              t: "req",
              via: "fetch",
              m: String(method).toUpperCase(),
              u: String(url),
              s: 0,
              ms: Date.now() - t0,
              ts: t0,
            });
            throw err;
          },
        );
      }
      if (recOn()) {
        pushEvent({
          t: "req",
          via: "mock",
          m: String(method).toUpperCase(),
          u: String(url),
          s: clampStatus(rule.status),
          ms: rule.delay || 0,
          ts: Date.now(),
        });
      }
      const respond = () => {
        const isNullBody = rule.status === 204 || rule.status === 304;
        return new Response(
          isNullBody ? null : String(rule.body ?? ""),
          {
            status: clampStatus(rule.status),
            statusText: "",
            headers: rule.headers || {},
          },
        );
      };
      if (rule.delay > 0) {
        return new Promise((res) =>
          setTimeout(() => res(respond()), rule.delay),
        );
      }
      return Promise.resolve(respond());
    };
  }

  /* ---------- XMLHttpRequest ---------- */
  const oOpen = XMLHttpRequest.prototype.open;
  const oSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    this.__th = { method: String(method || "GET"), url: String(url || "") };
    return oOpen.call(this, method, url, ...rest);
  };

  XMLHttpRequest.prototype.send = function () {
    const meta = this.__th;
    const rule = meta && findRule(rulesConfig(), meta.url, meta.method);
    if (!rule) {
      if (recOn() && meta) {
        const t0 = Date.now();
        const xhr = this;
        xhr.addEventListener("loadend", () => {
          try {
            const rec = {
              t: "req",
              via: "xhr",
              m: meta.method.toUpperCase(),
              u: meta.url,
              s: xhr.status,
              ms: Date.now() - t0,
              ts: t0,
            };
            try {
              if (xhr.responseType === "" || xhr.responseType === "text") {
                const txt = String(xhr.responseText || "");
                if (txt) {
                  rec.body = txt.slice(0, BODY_CAP);
                  if (txt.length > BODY_CAP) rec.trunc = true;
                }
              }
            } catch (_) {}
            pushEvent(rec);
          } catch (_) {}
        });
      }
      return oSend.apply(this, arguments);
    }

    if (recOn() && meta) {
      pushEvent({
        t: "req",
        via: "mock",
        m: meta.method.toUpperCase(),
        u: meta.url,
        s: clampStatus(rule.status),
        ms: rule.delay || 0,
        ts: Date.now(),
      });
    }

    const xhr = this;
    const body = String(rule.body ?? "");
    const hdrStr = headerEntries(rule.headers)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\r\n");

    const finish = () => {
      try {
        const status = clampStatus(rule.status);
        let response = body;
        if (xhr.responseType === "json") {
          try {
            response = JSON.parse(body);
          } catch (_) {
            response = null;
          }
        } else if (xhr.responseType === "arraybuffer") {
          response = new TextEncoder().encode(body).buffer;
        } else if (xhr.responseType === "blob") {
          const ct = headerEntries(rule.headers).find(
            ([k]) => k.toLowerCase() === "content-type",
          );
          response = new Blob([body], { type: ct ? ct[1] : "" });
        } else if (xhr.responseType === "document") {
          response = new DOMParser().parseFromString(body, "text/xml");
        }
        Object.defineProperty(xhr, "readyState", {
          value: 4,
          configurable: true,
        });
        Object.defineProperty(xhr, "status", {
          value: status,
          configurable: true,
        });
        Object.defineProperty(xhr, "statusText", {
          value: "",
          configurable: true,
        });
        Object.defineProperty(xhr, "responseText", {
          value: xhr.responseType === "" || xhr.responseType === "text"
            ? body
            : undefined,
          configurable: true,
        });
        Object.defineProperty(xhr, "response", {
          value: response,
          configurable: true,
        });
        xhr.getAllResponseHeaders = () => hdrStr;
        xhr.getResponseHeader = (n) => {
          const hit = headerEntries(rule.headers).find(
            ([k]) => k.toLowerCase() === String(n).toLowerCase(),
          );
          return hit ? hit[1] : null;
        };
        xhr.dispatchEvent(new Event("readystatechange"));
        xhr.dispatchEvent(new Event("load"));
        xhr.dispatchEvent(new Event("loadend"));
      } catch (e) {
        xhr.dispatchEvent(new Event("error"));
      }
    };

    if (rule.delay > 0) setTimeout(finish, rule.delay);
    else finish();
    return undefined;
  };
})();
