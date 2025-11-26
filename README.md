# Advert Share App
A lightweight browser app for sharing adverts, images, and promotional media directly on WhatsApp, Facebook, and more.


## Features
- Share ads instantly
- Auto-load images from Imgur
- Offline-friendly viewer
- One-click social media sharing


## How to Use
Open **index.html** in any browser.


Upload your pictures to Imgur → copy the ID → call:


## Hosting on GitHub Pages
1. Upload all files to a repo
2. Go to Settings → Pages
3. Select "main" → "/root" → Save


Your app is now live!


https://USERNAME.github.io/advert-app/


# 📜 LICENSE (MIT)
```text
MIT License


Copyright (c) 2025


Permission is hereby granted, free of charge, to any person obtaining a copy
of this software ...


# Advert Share App

Lightweight browser app to display & share adverts (images + short clips). Ready to host on GitHub Pages.

## Files
- `index.html` – main page
- `style.css` – styles
- `app.js` – app logic (owner mode, Imgur loader, social sharing, QR, video)
- `manifest.json` & `service-worker.js` – PWA support
- `assets/` – add `logo.png`, `placeholder.jpg`
- `demo/` – sample media (optional)

## Owner mode
1. Click **Owner Login** and enter the password.
2. Add local files, paste URLs or Imgur IDs.
3. Items added by owner are visible to all viewers but only the owner can add/remove from the UI.

> Change the password in `app.js` by editing `OWNER_PASSWORD`.

## Imgur
- You can paste Imgur IDs (e.g. `ABC123`) or full Imgur direct links.
- Example: `ABC123, DEF456` => converts to `https://i.imgur.com/ABC123.jpg`, etc.

## Share
- Click **WhatsApp**, **Facebook** or **Copy Link** to share the currently displayed media.
- Click **QR** to show a QR that others can scan.

## Export
- Export PNG uses `html2canvas` CDN to snapshot the viewer.

## PWA
- App includes `manifest.json` and `service-worker.js` for offline caching and installability.
- For GitHub Pages ensure files are in the repository root or configure accordingly.

## Deploy on GitHub Pages
1. Create repository `advert-app`.
2. Upload files (or push).
3. Settings → Pages → Source → `main` branch / root.
4. Visit `https://<username>.github.io/advert-app/`

