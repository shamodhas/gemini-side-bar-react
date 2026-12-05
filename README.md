<div align="center">

<img src="public/icon/128.png" alt="Gemini Side Bar Chat AI Logo" width="110" height="110" />

# Gemini Side Bar Chat AI

**A fast, modular Chrome Side Panel extension built with WXT, React 19, TypeScript, and Tailwind CSS — bringing Google Gemini seamlessly beside every webpage.**

[![WXT](https://img.shields.io/badge/WXT-0.21.5-10B981?style=for-the-badge&logo=googlechrome&logoColor=white)](https://wxt.dev)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest_V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/)

[Features](#-features) • [Architecture](#-architecture) • [Quick Start](#-quick-start) • [Scripts](#-available-scripts) • [Build & Package](#-build--packaging)

</div>

---

## ✨ Features

| Feature | Description |
| :--- | :--- |
| 🧭 **Persistent Side Panel** | Opens natively inside Chrome's Side Panel API (`sidePanel`) so Gemini stays open while you browse and switch tabs. |
| 📄 **Page Context Extraction** | Captures active tab content, metadata, and structured form fields on demand via `usePageContext`. |
| ⚡ **Quick Action Chips** | One-click prompt presets (`ActionChip`) and customizable prompt templates (`CustomPromptEditor`). |
| 🔍 **Zoom & Viewport Controls** | Dedicated `ZoomControls` and `Toolbar` for comfortable reading inside compact side panel widths. |
| 🔔 **Non-Intrusive Feedback** | Lightweight toast notifications (`useToast` & `ToastBanner`) for copy, capture, and action states. |
| 🛡️ **Declarative Net Request Rules** | Configured with `declarativeNetRequestWithHostAccess` and `public/rules.json` for smooth Gemini iframe embedding. |

---

## 🏗️ Architecture

The side panel follows a strict **Separation of Concerns (SOC)** layout—isolating state, browser APIs, and domain contracts into dedicated hooks and types while keeping UI components purely presentational.

```text
gemini-side-bar-react/
├── entrypoints/
│   ├── background.ts                  # Service worker & side panel lifecycle / context menus
│   ├── content.ts                     # Page DOM & form-field extraction content script
│   └── sidepanel/
│       ├── App.tsx                    # Top-level side panel container
│       ├── main.tsx                   # React root mount
│       ├── index.html                 # Side panel HTML entry
│       ├── style.css                  # Tailwind CSS v4 styles
│       ├── types.ts                   # Shared domain contracts & TypeScript interfaces
│       ├── promptBuilder.ts           # Structured prompt assembly utilities
│       ├── components/                # Stateless / presentational UI components
│       │   ├── ActionChip.tsx
│       │   ├── CustomPromptEditor.tsx
│       │   ├── GeminiFrame.tsx
│       │   ├── PromptBar.tsx
│       │   ├── ToastBanner.tsx
│       │   ├── Toolbar.tsx
│       │   └── ZoomControls.tsx
│       └── hooks/                     # Isolated state & extension API hooks
│           ├── index.ts               # Barrel export
│           ├── useExtensionSettings.ts
│           ├── usePageContext.ts
│           ├── useSidePanelActions.ts
│           └── useToast.ts
├── public/
│   ├── icon/                          # Extension icons (16, 32, 48, 96, 128 px)
│   └── rules.json                     # Declarative Net Request iframe header rules
├── wxt.config.ts                      # WXT build & Manifest V3 configuration
├── tsconfig.json                      # Strict TypeScript compiler configuration
└── package.json
```

---

## 🚀 Quick Start

### 1. Prerequisites

* **Node.js** `v20+` (tested on `v22.23.2`)
* **Google Chrome** (or any Chromium-based browser supporting Manifest V3 Side Panel)

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

### 4. Load Unpacked Extension in Chrome

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select `.output/chrome-mv3-dev` (for dev) or `.output/chrome-mv3` (for production).
4. Pin **Gemini Side Bar Chat AI** from the Chrome Extensions puzzle menu and click its icon to open the side panel.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts WXT in watch mode with hot reload for Chrome MV3. |
| `npm run build` | Builds the optimized production bundle into `.output/chrome-mv3/`. |
| `npm run zip` | Builds and packages a distributable `.zip` archive in `.output/`. |
| `npx tsc --noEmit` | Runs strict TypeScript type-checking across the codebase. |

---

## 📦 Build & Packaging

To generate a clean production build and distributable Chrome Web Store archive:

```bash
npx tsc --noEmit
npm run build
npm run zip
```

The packaged extension archive is output to `.output/wxt-react-starter-0.0.0-chrome.zip`.

---

## 🔐 Permissions Used

* `sidePanel` — Renders the Gemini assistant inside Chrome's native side panel.
* `activeTab` & `scripting` — Reads page context and form inputs only when triggered by user actions.
* `storage` — Persists custom prompts, zoom preferences, and extension settings.
* `contextMenus` — Enables right-click context actions on selected text or pages.
* `declarativeNetRequestWithHostAccess` — Applies `public/rules.json` for `https://gemini.google.com/*`.

---

<div align="center">
Built with ❤️ using <strong>WXT</strong> & <strong>React</strong>
</div>