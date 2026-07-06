import { OxEmulatorBridge } from '../bridge';

export class OxModal {
    private title: string;
    private elements: any[] = [];
    private currentTab: string | null = null;
    
    constructor(title: string) {
        this.title = title;
    }

    addTab(name: string): this {
        this.currentTab = name;
        return this;
    }

    addTextInput(label: string, callback: (val: string) => void): this {
        const cbId = OxEmulatorBridge.registerCallback(callback);
        this.elements.push({ type: 'text_input', label, cbId, tab: this.currentTab });
        return this;
    }

    addNumberInput(label: string, callback: (val: number) => void): this {
        const cbId = OxEmulatorBridge.registerCallback(callback);
        this.elements.push({ type: 'number_input', label, cbId, tab: this.currentTab });
        return this;
    }

    addToggle(label: string, callback: (val: boolean) => void): this {
        const cbId = OxEmulatorBridge.registerCallback(callback);
        this.elements.push({ type: 'toggle', label, cbId, tab: this.currentTab });
        return this;
    }

    addButton(label: string, callback: () => void): this {
        const cbId = OxEmulatorBridge.registerCallback(callback);
        this.elements.push({ type: 'button', label, cbId, tab: this.currentTab });
        return this;
    }

    render() {
        OxEmulatorBridge.dispatchToHost('RENDER_MODAL', {
            title: this.title,
            elements: this.elements
        });
    }
}
