<div align="center">

<img src=".github/assets/LootDrop_logo.png" alt="LootDrop" width="520">

### `> claim_free_games --auto --all-stores`

**Set it once. Never miss a free game again.**

[![Version](https://img.shields.io/badge/version-0.1.0-8b7cff?style=for-the-badge&labelColor=0b0c12)](../../releases)
[![License](https://img.shields.io/badge/license-GPL--3.0-4cc9f0?style=for-the-badge&labelColor=0b0c12)](LICENSE)
[![Firefox](https://img.shields.io/badge/Firefox-140%2B-ff7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white&labelColor=0b0c12)](#-firefox)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=white&labelColor=0b0c12)](https://react.dev)
![Made by](https://img.shields.io/badge/made%20by-aalap--d-8b7cff?style=for-the-badge&labelColor=0b0c12)

[**Features**](#-features) · [**Stores**](#-supported-stores) · [**Install**](#-install) · [**How it works**](#-how-it-works) · [**Build**](#-build-from-source) · [**Support**](#-support)

</div>

---

## ⚡ What is LootDrop?

LootDrop is a browser extension that quietly **claims free games for you** on Epic Games, Steam, GOG, IndieGala and Prime Gaming. Stay signed in to your stores, and it checks on a schedule, grabs whatever is free, and keeps a running count of everything you've claimed.

No accounts to create. No passwords stored. Nothing leaves your browser.

## ✨ Features

| | |
|---|---|
| 🤖 **Auto-claim** | Runs on browser start, hourly, every 6 h, every 12 h, or once a day at the hour you pick |
| 🖱️ **Claim now** | One click to run a full check instantly |
| 🎛️ **Per-store control** | Switch each store on or off on its own |
| 🎁 **Extra Epic freebies** | Publisher 100%-off sales, plus Epic's free mobile games (Android, and iOS in the EU) |
| 🗂️ **Free games list** | Everything that is free right now, plus a "Coming next" preview |
| 📊 **Live counter** | Tracks how many games you've claimed |
| 🩺 **Health checks** | Tells you when a store changed, needs a captcha or needs you to sign in |
| 🔒 **Private by design** | Declares **zero data collection**. Your sessions stay in your browser |

## 🎮 Supported stores

| Store | Claims | Notes |
|---|:---:|---|
| **Epic Games** | ✅ | Weekly free games, 100%-off sales, free mobile games |
| **Steam** | ✅ | Free-to-keep promotions, with an optional minimum review score |
| **GOG** | ✅ | Current giveaway |
| **IndieGala** | ✅ | Freebies and the daily wheel |
| **Prime Gaming** | ✅ | Checked in the background; codes redeemed on GOG, Microsoft and Legacy Games |

## 🚀 Install

Grab the latest build from the [**Releases**](../../releases) page, or [build it yourself](#-build-from-source).

### 🧭 Chrome & Chromium browsers (manual install)

Works the same on **Chrome, Brave, Opera, Vivaldi and Arc**. Use the `LootDrop-0.1.0-chrome.zip` build.

<table>
<tr><td width="56" align="center"><h3>1</h3></td><td><b>Unzip the build</b><br>Extract <code>LootDrop-0.1.0-chrome.zip</code> into a folder you'll keep, such as <code>Documents/LootDrop</code>. <i>Don't delete it later: the browser loads the extension from there.</i></td></tr>
<tr><td align="center"><h3>2</h3></td><td><b>Open the extensions page</b><br>Go to <code>chrome://extensions</code> in the address bar (use <code>brave://extensions</code>, <code>opera://extensions</code> or <code>vivaldi://extensions</code> in those browsers).</td></tr>
<tr><td align="center"><h3>3</h3></td><td><b>Turn on Developer mode</b><br>Flip the <b>Developer mode</b> switch in the top-right corner.</td></tr>
<tr><td align="center"><h3>4</h3></td><td><b>Load the extension</b><br>Click <b>Load unpacked</b> and pick the folder you extracted in step 1, the one that contains <code>manifest.json</code>.</td></tr>
<tr><td align="center"><h3>5</h3></td><td><b>Pin it</b><br>Click the puzzle-piece icon in the toolbar and pin <b>LootDrop</b>. Open it, switch on your stores, and you're done.</td></tr>
</table>

> [!TIP]
> **Updating:** unzip the new build over the same folder, then press the ↻ reload button on the LootDrop card in `chrome://extensions`. Your settings and claimed count are kept.

> [!NOTE]
> Chrome may show a "Disable developer mode extensions" prompt on startup. Dismiss it; it appears for every extension loaded this way.

### 🦊 Firefox

Use the `LootDrop-0.1.0-firefox.zip` build (Firefox 140 or newer).

1. Open `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on…**
3. Select the downloaded `LootDrop-0.1.0-firefox.zip` (or the `manifest.json` inside the unzipped folder)

Temporary add-ons are removed when Firefox closes, so load it again after a restart, or install a signed build once one is published.

## 🧠 How it works

```mermaid
flowchart LR
    A([⏰ Schedule or Claim now]) --> B[Fetch free games<br/>from each store]
    B --> C{Already<br/>owned?}
    C -- yes --> D[Skip]
    C -- no --> E[Open claim tab<br/>in your signed-in session]
    E --> F[Click through checkout]
    F --> G([✅ Added to library<br/>+1 on the counter])
```

LootDrop never sees your password. It works inside the sessions you are already signed in to, the same way you would click "Get" yourself.

## 🕹️ Usage

1. Open the LootDrop popup.
2. Switch the stores you want on, and **sign in** to them in your browser.
3. Pick how often to check:

   | Option | Checks |
   |---|---|
   | On browser start | Only when the browser restarts |
   | Every hour | Hourly |
   | Every 6 / 12 hours | Twice or four times a day |
   | Once a day | At the hour you pick, or any time (default) |

4. Press **Claim now** for an instant run, or leave **Auto-claim** on and forget about it.
5. Open the **Free Games** tab to see what's free now and what's coming next.

> [!IMPORTANT]
> A fresh install waits **30 minutes** before its first automatic claim, so you have time to sign in to your stores first.

## 🛠️ Build from source

Requires **Node.js 18+** and npm.

```bash
git clone https://github.com/aalap-d/LootDrop.git
cd LootDrop/wxt-dev-wxt
npm install

npm run build:firefox   # dist/firefox-mv2
npm run zip:firefox     # dist/*-firefox.zip
npm run build           # Chromium build in dist/chrome-mv3 (for manual install above)
npm run zip             # dist/*-chrome.zip
```

For development with live reload: `npm run dev` (Chromium) or `npm run dev:firefox`.

**Checks:** `npm run compile` (types) · `npm test` (1152 tests)

### Tech stack

![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61dafb)
![WXT](https://img.shields.io/badge/WXT-67d55e?style=flat-square&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6e9f18?style=flat-square&logo=vitest&logoColor=white)

## 🐛 Found a problem?

A store changes its page now and then. Use **Report a problem** inside the popup, or [open an issue](https://github.com/aalap-d/LootDrop/issues/new). The report fills in the diagnostics for you and never includes account names or codes.

## 💜 Support

If LootDrop saves you some free games, a star ⭐ on the repo helps keep it working when stores change.

## 📜 License

Released under the [GNU GPL v3.0](LICENSE).

<div align="center">

<sub>Built by <a href="https://github.com/aalap-d"><b>@aalap-d</b></a></sub>

</div>
