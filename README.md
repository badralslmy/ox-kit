<p align="center">
  <img src="docs/banner.svg" alt="Ox-kit Banner" width="100%">
</p>

# Ox-kit 🐂

**The Ultimate UI Toolkit for Bismuth Emulator Plugins.**

[![NPM Version](https://img.shields.io/npm/v/ox-kit.svg)](https://npmjs.org/package/ox-kit)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)

Ox-kit is a zero-configuration, incredibly easy-to-use JavaScript/TypeScript library that allows you to build rich, native-looking User Interfaces for your Bismuth Emulator plugins. 

By separating the UI logic from the backend Rust WebAssembly (`bi83-kit`), Ox-kit empowers Web Developers to build powerful plugin interfaces using the tools they already know and love!

## 🌟 Features

- **Native Look & Feel**: Components generated via Ox-kit match the host Emulator's design system perfectly.
- **Two Development Modes**: 
  - **Ready-Made**: Use pre-built builders (`OxModal`, `OxIsland`) to generate UI instantly.
  - **Free System**: Inject raw HTML/CSS overlays or IFrames to build entirely custom UIs using React, Vue, or Tailwind.
- **Bi-directional Communication**: Easily send events from your JS UI to your Rust WASM backend using `OxEmulator.sendEvent()`.

## 📦 Installation

```bash
npm install ox-kit
```

Alternatively, if you want to include it directly via CDN or GitHub:
```html
<script type="module" src="https://raw.githubusercontent.com/badralslmy/ox-kit/main/dist/index.mjs"></script>
```

## 🚀 Quick Start (Ready-Made Components)

You don't need to write a single line of HTML or CSS. Just use the Javascript classes!

```javascript
import { OxModal, OxIsland, OxEmulator } from 'ox-kit';

// 1. Show a quick notification on the Dynamic Island
OxIsland.showNotification("Plugin Loaded!", "check", 3000);

// 2. Create a settings window
const settings = new OxModal("Cheat Settings");
settings.addTab("Player");

// Add a toggle that talks to your Rust WASM plugin!
settings.addToggle("Infinite Health", (isActive) => {
    OxEmulator.sendEvent("INFINITE_HEALTH", { enabled: isActive });
});

settings.render();
```

## 🧠 Documentation

For a comprehensive guide on all available features, please read the [API Documentation](docs/API.md).
