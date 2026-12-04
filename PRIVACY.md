# Privacy Policy

*Last updated: 4 December 2026*

**Side Tabs for YouTube does not collect, transmit, sell or share any personal data.**

## What the extension does

It runs only on `https://www.youtube.com/*` and rearranges elements that are already on the page into tabs in the right sidebar. It does not read your account, your watch history or the content of the videos.

## Data stored

The extension stores two things in your browser, and nothing else:

- The name of the last tab you selected (for example `comments`), with the `chrome.storage.local` API. It never leaves your device.
- Your settings from the options page (start tab, hidden tabs, tab order, two on/off switches), with the `chrome.storage.sync` API. If you have turned on your browser's own sync (Chrome or Firefox account), the browser copies them to your other devices; the extension itself sends nothing anywhere.

Both are deleted when you remove the extension.

## Network requests

The extension makes no network requests of its own. It contains no analytics, no tracking and no remotely loaded code.

## Permissions

| Permission | Why |
|---|---|
| `storage` | Remember which tab you selected last, and your settings. |
| Content script on `www.youtube.com` | Show the tabs on YouTube watch pages. |

## Contact

Questions about this policy: open an issue in the project's GitHub repository.
