# Substack Focus Browser Extension

Substack Focus is a lightweight content script that hides the social “Notes” experience on substack.com so you can concentrate on the long-form essays you subscribed for.

## Features
- Removes Substack Notes cards, carousels, and other note-related modules from the home feed.
- Hides navigation links that lead to the Notes surface.
- Continuously watches for dynamically loaded content and hides it automatically.

## Installation (Chrome / Edge / Arc / Brave)
1. Download or clone this repository.
2. Open your browser’s extensions page (`chrome://extensions` in Chromium-based browsers).
3. Enable **Developer mode**.
4. Choose **Load unpacked** and select the `extension` directory in this project.
5. Visit any Substack publication (`https://*.substack.com`) and enjoy a distraction-free feed.

## Installation (Firefox)
1. Download or clone this repository.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on…** and select the `manifest.json` file inside the `extension` directory.
4. Visit Substack and confirm that Notes no longer appear. To keep the extension permanently you’ll need to package and sign it via Mozilla’s Add-on Developer Hub.

## Customisation
If Substack introduces new Notes layouts, update the selectors inside `content.js`. Look for `NOTE_SELECTORS`, `NOTE_LINK_SELECTORS`, or the `TEXT_KEYWORDS` arrays and extend them to match any new DOM patterns.
