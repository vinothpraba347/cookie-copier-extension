# TokenHop

Hop cookies & storage across sites -- copy, paste, share, and debug with one click.

A Chrome extension for developers and QA teams to move auth tokens, localStorage, sessionStorage, IndexedDB, and Cache Storage between environments, clear site data, manage profiles, and track session expiry.

## Tabs

### Cookies

- **Copy / Paste** -- Transfer selected cookies + localStorage + sessionStorage + IndexedDB + Cache Storage between sites. Cookie operations work even on pages where Chrome blocks script injection (only storage types are skipped there, with a clear warning).
- **View Stored Data** -- Inspect the snapshot in 5 sub-tabs (Cookies / Local / Session / IndexedDB / Cache), with per-cookie domain + path metadata and record previews.
- **Select data** -- Per-site selection with toggle, copy, edit and delete per item, plus Select All. IndexedDB is selected per database (all object stores); Cache Storage is selected per cache.

### Dev Tools

- **Copy Shareable** -- Generate a `TH1:`/`TH1G:` string (gzipped) of selected data to share with teammates. A warning note reminds you the string contains raw tokens.
- **Feed Data** -- Paste a shared `TH1:` string and apply it to the current site.
- **Danger Zone** -- Clear Cookies / Local / Session / IndexedDB / Caches, Kill service workers, or **Nuke All** (full wipe incl. IndexedDB + caches + workers). Every destructive action requires confirmation.

### Session

- Auto-scans cookies + localStorage + sessionStorage for JWT tokens, including tokens nested one level inside JSON values.
- Shows live countdown timer with color-coded expiry (green / amber / red).
- Displays expiry date and issuer.
- Token values are masked by default -- reveal or copy intentionally with the eye/copy icons.

### Profiles

- Save named snapshots (Admin, QA, Dev) with full stored data.
- See item counts and **Preview** contents before loading.
- Load / Delete with confirmation; overwrite prompts when a name is reused.

### Mocks

- **API Response Override** -- fake `fetch`/`XMLHttpRequest` responses per site. Add rules with a URL match — **Contains** (substring), **Wildcard** (`*` = anything, e.g. `/api/items/*/details`) or **Regex** (e.g. `/api/items/[^/]+/details`) — plus method, status code, headers, response body and optional delay.
- **Fill from real response** -- paste a request URL, hit Fetch, and TokenHop calls it in-page (bypassing your mocks) to auto-fill status/headers/body — just edit what you need. GET endpoints only.
- Rules show color-coded status pills (2xx/3xx/4xx/5xx) + method chips; a live JSON-validity hint on the body.
- Rules persist per-domain, toggle individually or via the master switch, and are mirrored into the page's `localStorage` — a `document_start` MAIN-world agent (`mock-agent.js`) reads them on every intercepted call, so edits apply instantly and survive navigation.
- Reload the page once after first enabling so early requests are caught. WebSockets and worker-internal fetches are not intercepted.

## Design

TokenHop uses a single, mild professional design system defined entirely in `popup.css` — a neutral palette with one indigo accent, in **dark** (default) and **light** themes. Toggle via the moon/sun button in the header (before the Select-data button); the choice is persisted. No decorative layers.

## Keyboard Shortcuts

These work while the extension popup is open and focused:

| Shortcut           | Action                                        |
| ------------------ | --------------------------------------------- |
| `Ctrl+Shift+C`     | Copy selected data                            |
| `Ctrl+Shift+V`     | Paste stored data                             |
| `Ctrl+Shift+S`     | Copy shareable string                         |
| `Left/Right Arrow` | Navigate between tabs (when a tab is focused) |
| `Escape`           | Close dialog, stored-data view, or settings   |

## Cookie fidelity

Cookies are identified by `name|domain|path`, so same-named cookies on different paths stay distinct. Paste preserves `path`, `secure`, `httpOnly`, `sameSite` and `expirationDate`; domain cookies are only re-scoped when the target host actually belongs to that domain.

## IndexedDB & Cache Storage fidelity

- **IndexedDB** snapshots capture database schema (object stores, keyPaths, autoIncrement, indexes) plus every record. Values survive a tagged serialization covering Dates, Blobs, ArrayBuffers, typed arrays, Maps, Sets, RegExps and BigInts. On paste, missing object stores are recreated via a version bump and records are written into a `readwrite` transaction; auto-increment counters are not restored exactly.
- **Cache Storage** snapshots capture each cache's request→response entries (status, headers, base64 body) and restore them via `cache.put`. Opaque responses are listed but not restorable.
- **Nuke All** wipes IndexedDB and service workers at the browser level (`chrome.browsingData`) so it works even while other tabs hold the site open; caches are deleted in-page via `caches.delete`.

## Install

1. Open `chrome://extensions/`
2. Enable **Developer mode**
3. Click **Load unpacked** -- select the project folder
4. For updates: click the reload icon on the extension card

## Share Session with a Teammate

1. Select data via **Select data** -- click **Copy** on site A
2. Go to Dev Tools -- **Copy Shareable** -- `TH1:...` copied to clipboard
3. Paste in Slack/Teams/email (only over trusted channels)
4. Teammate opens TokenHop -- Dev Tools -- **Feed Data** -- paste -- **Apply Data**

## Tech

- Chrome Extension Manifest V3
- Vanilla JavaScript (async/await, no frameworks)
- Permissions: `cookies`, `storage`, `scripting`, `browsingData` (+ `<all_urls>` host permission)
- Content Security Policy locked to `self`
- Dark/light design system (CSS variables, `data-theme` on body); all values rendered via DOM text nodes (XSS-safe)

## Files

```
manifest.json      -- Extension config + CSP
popup.html         -- UI structure (ARIA-accessible)
popup.css          -- Design system + all styling
popup.js           -- All logic (async/await, modular sections)
mock-agent.js      -- MAIN-world fetch/XHR interceptor for Mocks
icon128.png        -- Extension icon
README.md          -- This file
```
