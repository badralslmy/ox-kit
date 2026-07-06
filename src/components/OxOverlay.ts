import { OxEmulatorBridge } from '../bridge';

export class OxOverlay {
    static addHealthBar(x: number, y: number, value: number, max: number) {
        OxEmulatorBridge.dispatchToHost('OVERLAY_HEALTH', { x, y, value, max });
    }

    static addText(text: string, x: number, y: number, size: number, color: string) {
        OxEmulatorBridge.dispatchToHost('OVERLAY_TEXT', { text, x, y, size, color });
    }
}
