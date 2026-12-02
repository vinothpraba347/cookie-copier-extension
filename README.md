# TokenHop

Move login sessions and site data between environments — copy, paste, share, mock, and debug with one click.

A Chrome extension for developers and QA. Works on cookies, localStorage, sessionStorage, IndexedDB and Cache Storage.

## Install

1. Open `chrome://extensions/`
2. Enable **Developer mode**
3. **Load unpacked** → select this folder
4. After code changes, click the reload icon on the extension card

## Tabs

### Cookies

Copy and paste a site's data between environments.

- **Select data** (header icon) — choose exactly what to copy: cookies, local/session storage keys, IndexedDB databases (per database), Cache Storage (per cache). Toggle, copy, edit or delete individual items.
- **Copy / Paste** — transfers your selection between sites. Cookies still work on pages where Chrome blocks script access (storage types are skipped there with a warning).
- **View Stored Data** — inspect the snapshot in 5 sub-tabs before pasting, with per-cookie domain/path metadata and record previews.

### Dev Tools

Share sessions and wipe site data.

- **Copy Shareable** — packs your selection into a `TH1:` string (or `TH1G:` gzipped) for teammates. It contains raw tokens — share over trusted channels only.
- **Feed Data** — paste a `TH1:` string to apply it to the current site.
- **Danger Zone** — clear cookies / local / session / IndexedDB / caches, kill service workers, or **Nuke All** for a full wipe. All destructive actions ask for confirmation.

### Session

JWT expiry tracker.

- Auto-scans cookies + both storages for JWTs (including one level inside JSON values).
- Live countdown, color-coded green → amber → red, plus expiry date and issuer.
- Tokens are masked; reveal or copy them deliberately via the icons.

### Profiles

Named snapshots for quick account switching.

- Save the current site's full data under a name (e.g. Admin, QA).
- See item counts and **Preview** contents before loading.
- Load / delete with confirmation; saving over an existing name prompts.

### Mocks

Fake API responses without touching the backend.

- **Add a rule**: URL match + HTTP method + status code + headers + body + optional delay. The page's `fetch`/`XHR` calls get your response instead of the server's.
- **URL match types** — `Contains` (substring), `Wildcard` (`*` = anything, e.g. `/api/items/*/details`), `Regex` (e.g. `/api/items/[^/]+/details`).
- **Fill from real response** — paste a request URL → **Fetch** captures the live status/headers/body into the form (works while mocks are active; GET only). Just edit what you need.
- Toggle rules individually or all at once with the master switch. Rules are saved per domain.
- **Reload the page once** after enabling so early requests are caught. WebSockets and worker-internal requests aren't intercepted.

## Common workflows

**Move your login to another environment**
1. On site A: Select data → Copy
2. On site B: Paste → reload → you're logged in

**Share your session with a teammate**
1. Copy → Dev Tools → Copy Shareable → send the `TH1:` string
2. Teammate: Dev Tools → Feed Data → paste → Apply Data

**Test an error state**
1. Mocks → Add rule → URL `/api/items`, status `500`, body `{"error":"fail"}`
2. Enable mocking → reload → the app sees a 500

**Simulate a slow or future API**
- Add a delay (ms) to a rule for loading states, or write the body for an endpoint that doesn't exist yet.

## Keyboard shortcuts

| Shortcut           | Action                                        |
| ------------------ | --------------------------------------------- |
| `Ctrl+Shift+C`     | Copy selected data                            |
| `Ctrl+Shift+V`     | Paste stored data                             |
| `Ctrl+Shift+S`     | Copy shareable string                         |
| `Left/Right Arrow` | Navigate between tabs (when a tab is focused) |
| `Escape`           | Close dialog, stored-data view, or settings   |

## How it works

- **Fidelity** — cookies keep `path`, `secure`, `httpOnly`, `sameSite` and `expirationDate`. IndexedDB captures schema (stores, keyPaths, indexes) + every record through a serializer that survives Dates, Blobs, ArrayBuffers, Maps, Sets and BigInts; missing stores are recreated via version bump. Cache entries restore via `cache.put` (opaque responses can't be).
- **Nuke All** — wipes at the browser level (`chrome.browsingData`), so it works even while other tabs hold the site open.
- **Mocks** — a `document_start` MAIN-world script (`mock-agent.js`) patches `fetch`/`XMLHttpRequest` and reads rules from the page's `localStorage` on every call, so edits apply instantly and survive navigation.
- **Design** — one tokenized design system (`popup.css`), dark + light themes toggled from the header moon/sun button.

## Tech

- Manifest V3, vanilla JS (no frameworks)
- Permissions: `cookies`, `storage`, `scripting`, `browsingData` + `<all_urls>`
- CSP locked to `self`; all values rendered via DOM text nodes (XSS-safe)

## Files

```
manifest.json      -- Extension config + CSP
popup.html         -- UI structure (ARIA-accessible)
popup.css          -- Design tokens + all styling
popup.js           -- All logic (async/await, modular sections)
mock-agent.js      -- MAIN-world fetch/XHR interceptor for Mocks
icon128.png        -- Extension icon
README.md          -- This file
```
