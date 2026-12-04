# Spec: Settings, keyboard shortcuts, theater mode — V1.3

Status: implemented

## Objective

Make the tabs adjustable without touching code, faster to switch, and usable in theater mode.

1. **Settings page** (browser's extension options) with:
   - **Start tab:** "Last used" (today's behaviour) or a fixed tab (Recommended, Info, Comments).
   - **Hide tabs:** Recommended, Info and Comments can each be hidden. A hidden tab's content stays where YouTube puts it (e.g. comments below the video). At least one of the three stays visible.
   - **Order** of Recommended, Info and Comments (up/down buttons).
   - **Auto-open:** whether a playlist/queue or live chat jumps to the front when it appears (today: yes). Side panels (transcript, chapters) always open, because you opened them yourself.
   - **Theater mode:** show the tabs in theater mode too (see 3).
2. **Keyboard shortcuts:** Alt+Shift+1…9 selects the 1st…9th visible tab in the bar. Ignored while typing (inputs, comment box, contenteditable).
3. **Theater mode:** with the option on, the panel stays in the right column below the full-width player. Fullscreen and the narrow single-column layout still switch it off.

Changes apply to open YouTube tabs right away, without reload.

## Tech

Plain JS/CSS/HTML, no build step, no dependencies (CONTRIBUTING). Manifest V3, Chrome ≥ 102, Firefox ≥ 140.

- `options_ui` page: `src/options.html` + `src/options.js` (+ a few styles inline), texts from `_locales`.
- Settings stored in `chrome.storage.sync` under one key `ytsSettings`; the last used tab stays in `storage.local` as today. No new permission.
- `content.js` reads the settings at start and listens to `storage.onChanged`; on change it unmounts and syncs again.

Defaults (= today's behaviour, except theater):

```js
{ startTab: 'last', order: ['related', 'description', 'comments'], hidden: [], autoOpen: true, theater: true }
```

## Commands

```bash
npx --no-install web-ext lint --ignore-files 'dist/**' 'docs/**' 'scripts/**' 'spec/**' 'tests/**'
./scripts/package.sh
```

## Testing

No test framework exists (manual checklist in CONTRIBUTING.md). Extend that checklist with the new behaviour. Settings normalisation (unknown values, all tabs hidden, missing keys) gets a small assert-based self-check runnable with `node`.

## Boundaries

- Always: selectors only in `SELECTORS`, `yts-` prefix, keep `sync()` idempotent, new texts in `en` and `de`.
- Ask first: new permissions, a background script, dependencies.
- Never: tracking, remote code.

## Success criteria

- Options page opens from `chrome://extensions` / `about:addons`, shows current settings, saves on change.
- Each setting changes an open YouTube tab without reload.
- Hidden tab: no button, its content visible in YouTube's normal place; hiding all three is impossible.
- Order and start tab are respected after navigating to another video.
- Auto-open off: starting a playlist shows the Playlist tab but keeps the current one selected.
- Alt+Shift+2 selects the 2nd visible tab; typing "@" or similar in the comment box is not swallowed.
- Theater on: tabs in the right column below the player, sticky while scrolling; theater off: behaves like 1.2.1.
- `web-ext lint`: 0 errors, 0 warnings. Old settings-less installs behave exactly like today.

## Out of scope (deferred)

- Shortcuts configurable by the user (would need the `commands` API and a background script).
- Hiding or ordering the conditional tabs (playlist, chat, panels).
- Tabs below the video in theater mode (the right column is free there anyway).

## Open questions

- None after the decisions from 2026-12-04 (Alt+Shift+1…9, all four settings, theater in the right column).
