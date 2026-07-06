# Ox-kit API Documentation

Welcome to the comprehensive API documentation for `Ox-kit`.

## `OxEmulator`
Handles communication between your Web UI and your Rust WASM Plugin.

- **`OxEmulator.sendEvent(action: string, payload?: any)`**
  Sends an event to your `bi83-kit` Rust plugin.
  *Example:* `OxEmulator.sendEvent("SPAWN_ITEM", { itemId: 5 })`

- **`OxEmulator.onMessage(action: string, callback: (payload: any) => void)`**
  Listens for real-time telemetry or events coming from your Rust WASM Plugin.

---

## `OxIsland`
Controls the Bismuth Emulator's Dynamic Island (Top Center).

- **`OxIsland.showNotification(text: string, icon?: string, durationMs: number)`**
  Displays a quick toast notification.

- **`OxIsland.showProgressBar(title: string, progress: number)`**
  Displays a progress bar (0 to 100). Useful for loading ROMs or downloading mods.

- **`OxIsland.showActionIsland(title: string, acceptLabel: string, rejectLabel: string, onAccept: Function, onReject: Function)`**
  Shows an interactive island prompting the user to accept or reject an action.

---

## `OxModal`
A Builder class for creating centered popup dialogs.

- **`new OxModal(title: string)`**
- **`addTab(name: string)`**: Groups following elements under a tab.
- **`addTextInput(label: string, callback: (val: string) => void)`**
- **`addNumberInput(label: string, callback: (val: number) => void)`**
- **`addToggle(label: string, callback: (val: boolean) => void)`**
- **`addButton(label: string, callback: () => void)`**
- **`render()`**: Dispatches the Modal to the screen.

---

## `OxOverlay`
Pre-built Heads-Up Display (HUD) elements that float over the game canvas.

- **`OxOverlay.addHealthBar(x: number, y: number, value: number, max: number)`**
- **`OxOverlay.addText(text: string, x: number, y: number, size: number, color: string)`**

---

## `OxPage`
Integrate fully into the Emulator's navigation sidebar.

- **`OxPage.registerPage(id: string, title: string, icon: string, htmlContent: string)`**
  Adds a new tab to the emulator (e.g., "Mod Manager").

---

## `OxRaw` (Free System)
For power users who want to build their own UI components using frameworks like React or Vue.

- **`OxRaw.injectOverlay(htmlString: string, cssString: string)`**
  Injects absolute raw HTML/CSS over the game canvas.

- **`OxRaw.registerCustomPage(id: string, url: string)`**
  Loads an entire external URL or local `index.html` file into an isolated IFrame as a dedicated Emulator page.
