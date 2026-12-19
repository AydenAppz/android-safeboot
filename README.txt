ANDROID SAFEBOOT — CLASSIC MATERIAL EDITION
Version 0.1 prototype

WHAT THIS IS
A small, read-only web app designed with the visual style of Android 5/6.
It can be hosted on an HTTPS website and opened from the Nexus 5 browser.
If supported by the browser, use its menu and choose "Add to Home screen".

FILES
index.html          Main dashboard
styles.css          Classic Material-style appearance
app.js              Device/browser display and status-report download
manifest.webmanifest PWA metadata
service-worker.js   Offline app-shell cache
icons/              App icon

IMPORTANT LIMITATIONS
This is a website/PWA, not a native Android application.
It cannot make a complete Android backup or access protected app data,
messages, private app folders, system partitions, bootloader, or recovery.
The "Create Backup Report" button downloads a JSON status report only.
The OS Manager is informational and does not flash or modify the device.

HOSTING
For PWA installation and offline caching, host these files on an HTTPS
website. GitHub Pages is one possible free static hosting option.
Opening index.html directly as a local file may show the page, but PWA
installation and service-worker features generally require HTTPS or localhost.
