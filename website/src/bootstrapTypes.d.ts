/**
 * Mountain Taxes - Bootstrap 6 global typings
 *
 * Minimal typings for the parts of `window.bootstrap` (see bootstrapGlobal.ts)
 * that the application calls. Bootstrap 6 JavaScript methods return promises
 * that resolve when the transition ends.
 */

interface BootstrapComponent {
    show(): void | Promise<void>;
    hide(): void | Promise<void>;
}

interface BootstrapComponentStatic<TOptions = Record<string, unknown>> {
    new(element: Element, options?: TOptions): BootstrapComponent;
    getInstance(element: Element): BootstrapComponent | null;
}

interface BootstrapCombobox {
    getValues(): string[];
    add(value: string): HTMLElement | null;
    remove(value: string): boolean;
    clear(): void;
    dispose(): void;
}

interface BootstrapComboboxStatic {
    getOrCreateInstance(element: Element, options?: Record<string, unknown>): BootstrapCombobox;
    getInstance(element: Element): BootstrapCombobox | null;
}

interface Window {
    bootstrap?: {
        Toast: BootstrapComponentStatic<{ autohide?: boolean; delay?: number }>;
        Popover: BootstrapComponentStatic;
        Menu: BootstrapComponentStatic;
        Drawer: BootstrapComponentStatic;
        Combobox?: BootstrapComboboxStatic;
    };
}
