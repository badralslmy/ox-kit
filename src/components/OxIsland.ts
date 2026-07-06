import { OxEmulatorBridge } from '../bridge';

export class OxIsland {
    static showNotification(text: string, icon?: string, durationMs: number = 3000) {
        OxEmulatorBridge.dispatchToHost('ISLAND_NOTIFY', { text, icon, durationMs });
    }

    static showProgressBar(title: string, progress: number) {
        OxEmulatorBridge.dispatchToHost('ISLAND_PROGRESS', { title, progress });
    }

    static showActionIsland(title: string, acceptLabel: string, rejectLabel: string, onAccept: () => void, onReject: () => void) {
        const acceptCbId = OxEmulatorBridge.registerCallback(onAccept);
        const rejectCbId = OxEmulatorBridge.registerCallback(onReject);
        
        OxEmulatorBridge.dispatchToHost('ISLAND_ACTION', {
            title,
            acceptLabel,
            rejectLabel,
            acceptCbId,
            rejectCbId
        });
    }
}
