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

  /* ---------- fetch ---------- */
  const ofetch = window.fetch;
  if (ofetch) {
    window.fetch = function (input, init) {
      const url =
        typeof input === "string" ? input : (input && input.url) || "";
      const method =
        (init && init.method) || (input && input.method) || "GET";
      const rule = findRule(rulesConfig(), url, method);
      if (!rule) return ofetch.apply(this, arguments);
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
    if (!rule) return oSend.apply(this, arguments);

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
