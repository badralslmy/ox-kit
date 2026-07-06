import { OxEmulatorBridge } from '../bridge';

export class OxRaw {
    static injectOverlay(htmlString: string, cssString: string) {
        OxEmulatorBridge.dispatchToHost('RAW_INJECT_OVERLAY', { htmlString, cssString });
    }

    static registerCustomPage(id: string, url: string) {
        OxEmulatorBridge.dispatchToHost('RAW_CUSTOM_PAGE', { id, url });
    }
}
