export class OxEmulatorBridge {
    private static listeners = new Map<string, Function[]>();
    private static initialized = false;

    static init() {
        if (this.initialized) return;
        this.initialized = true;
        window.addEventListener('message', (e) => {
            const data = e.data;
            if (data && data.type === 'OX_HOST_TO_PLUGIN') {
                const cbs = this.listeners.get(data.action);
                if (cbs) cbs.forEach(cb => cb(data.payload));
            }
        });
    }

    static dispatchToHost(command: string, payload: any) {
        this.init();
        window.parent.postMessage({ type: 'OX_PLUGIN_TO_HOST', command, payload }, '*');
    }

    static sendEventToWasm(eventId: string, payload?: any) {
        this.dispatchToHost('SEND_WASM_EVENT', { eventId, payload });
    }

    static onMessageFromWasm(action: string, callback: Function) {
        this.init();
        if (!this.listeners.has(action)) {
            this.listeners.set(action, []);
        }
        this.listeners.get(action)!.push(callback);
    }

    // Used by UI components to register click callbacks, returning an ID that the host will use
    static registerCallback(callback: (payload?: any) => void): string {
        this.init();
        const callbackId = 'cb_' + Math.random().toString(36).substr(2, 9);
        this.onMessageFromWasm(callbackId, callback);
        return callbackId;
    }
}
