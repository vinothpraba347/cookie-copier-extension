# TokenHop

Hop cookies & storage across sites -- copy, paste, share, and debug with one click.

A Chrome extension for developers and QA teams to move auth tokens, localStorage, and sessionStorage between environments, clear site data, manage profiles, and track session expiry.

## Tabs

### Cookies

- **Copy / Paste** -- Transfer selected cookies + localStorage + sessionStorage between sites. Cookie operations work even on pages where Chrome blocks script injection (only storage types are skipped there, with a clear warning).
- **View Stored Data** -- Inspect the snapshot in 3 sub-tabs (Cookies / Local / Session), with per-cookie domain + path metadata.
- **Select data** -- Per-site selection with toggle, copy, edit and delete per item, plus Select All.

### Dev Tools

- **Copy Shareable** -- Generate a `TH1:`/`TH1G:` string (gzipped) of selected data to share with teammates. A warning note reminds you the string contains raw tokens.
- **Feed Data** -- Paste a shared `TH1:` string and apply it to the current site.
- **Danger Zone** -- Clear Cookies / Local / Session, or **Nuke All**. Every destructive action requires confirmation.

### Session

- Auto-scans cookies + localStorage + sessionStorage for JWT tokens, including tokens nested one level inside JSON values.
- Shows live countdown timer with color-coded expiry (green / amber / red).
- Displays expiry date and issuer.
- Token values are masked by default -- reveal or copy intentionally with the eye/copy icons.

### Profiles

- Save named snapshots (Admin, QA, Dev) with full stored data.
- See item counts and **Preview** contents before loading.
- Load / Delete with confirmation; overwrite prompts when a name is reused.

## Design

TokenHop uses a single, mild professional dark design system defined entirely in `popup.css` — a neutral charcoal palette with one indigo accent. No themes, no decorative layers, zero extra permissions.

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
- Permissions: `cookies`, `storage`, `scripting` (+ `<all_urls>` host permission)
- Content Security Policy locked to `self`
- Dark, single-accent design system; all values rendered via DOM text nodes (XSS-safe)

## Files

```
manifest.json      -- Extension config + CSP
popup.html         -- UI structure (ARIA-accessible)
popup.css          -- Design system + all styling
popup.js           -- All logic (async/await, modular sections)
icon128.png        -- Extension icon
README.md          -- This file
```
