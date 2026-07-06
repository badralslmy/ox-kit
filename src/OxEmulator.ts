import { OxEmulatorBridge } from './bridge';

export class OxEmulator {
    static sendEvent(action: string, payload?: any) {
        OxEmulatorBridge.sendEventToWasm(action, payload);
    }

    static onMessage(action: string, callback: (payload?: any) => void) {
        OxEmulatorBridge.onMessageFromWasm(action, callback);
    }
}
