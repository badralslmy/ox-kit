import { OxEmulatorBridge } from '../bridge';

export class OxPage {
    static registerPage(id: string, title: string, icon: string, htmlContent: string) {
        OxEmulatorBridge.dispatchToHost('REGISTER_PAGE', { id, title, icon, htmlContent });
    }
}
