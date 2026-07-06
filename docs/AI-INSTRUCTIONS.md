# AI Instructions for `ox-kit`

**Objective**: Provide AI agents with strict rules on how to generate Web UIs for Bismuth Emulator plugins using the `ox-kit` library.

## 1. Zero Backend Modification
- The AI **must never** attempt to modify `bi83-kit` (the Rust WASM backend) to handle UI rendering. 
- All UI must be written in JavaScript/TypeScript using `ox-kit`.

## 2. Using High-Level Components
- Whenever a plugin needs a UI element, always default to the Ready-Made components (`OxModal`, `OxIsland`, `OxOverlay`, `OxPage`) instead of raw HTML.
- **Example for Settings**: Use `OxModal` with tabs and toggles.
- **Example for Status**: Use `OxIsland.showNotification()` or `OxIsland.showProgressBar()`.

## 3. Communication Bridge
- **JS -> Rust**: Use `OxEmulator.sendEvent("EVENT_NAME", payload)`. The Rust WASM backend must implement a handler for `EVENT_NAME`.
- **Rust -> JS**: Use `OxEmulator.onMessage("ACTION", callback)`. 

## 4. Free System (Raw Inject)
- Use `OxRaw.injectOverlay(html, css)` ONLY when building completely custom Heads-Up Displays (HUDs) that require frameworks (e.g., React/Tailwind) or complex DOM manipulations that `OxOverlay` cannot handle.

## 5. File Structure
- Plugins should provide their UI inside a `ui.js` or `ui.html` file alongside the `.wasm` file.
- The entry point MUST initialize any `OxModal` or `OxIsland` logic immediately upon script execution.

## 6. Tone and Aesthetic
- Ensure all generated UIs respect modern, sleek aesthetics (Dark mode, glassmorphism). The `ox-kit` classes handle this automatically, but if you inject Raw CSS, you must follow the Bismuth aesthetic guidelines.
