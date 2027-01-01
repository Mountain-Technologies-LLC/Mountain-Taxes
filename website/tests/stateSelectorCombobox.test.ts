/**
 * Mountain Taxes - State Selector Combobox Tests
 *
 * Tests for the Bootstrap 6 combobox (multiple selections as chips) used by the
 * state selector, with a fake Combobox that mimics the parts of the API in use.
 */

import { StateSelector } from '../src/stateSelector';
import { TaxChart } from '../src/chartComponent';
import { getAllStateNames } from '../src/stateData';

jest.mock('chart.js', () => ({
    Chart: jest.fn().mockImplementation((_ctx, config) => ({
        destroy: jest.fn(),
        update: jest.fn(),
        data: { datasets: [], labels: [] },
        options: config?.options || {}
    })),
    registerables: []
}));

/** Minimal stand-in for Bootstrap's Combobox (multiple mode): add/remove fire change.bs.combobox */
class FakeCombobox {
    static instances = new Map<Element, FakeCombobox>();
    private values: string[] = [];

    constructor(private element: Element) {}

    static getOrCreateInstance(element: Element): FakeCombobox {
        if (!FakeCombobox.instances.has(element)) {
            FakeCombobox.instances.set(element, new FakeCombobox(element));
        }
        return FakeCombobox.instances.get(element)!;
    }

    static getInstance(element: Element): FakeCombobox | null {
        return FakeCombobox.instances.get(element) ?? null;
    }

    getValues(): string[] { return [...this.values]; }

    add(value: string): HTMLElement | null {
        if (this.values.includes(value)) { return null; }
        this.values.push(value);
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.append(document.createElement('span'));
        chip.firstElementChild!.textContent = value;
        this.element.append(chip);
        this.element.dispatchEvent(new Event('change.bs.combobox'));
        return document.createElement('span');
    }

    remove(value: string): boolean {
        if (!this.values.includes(value)) { return false; }
        this.values = this.values.filter(v => v !== value);
        this.element.querySelectorAll('.chip').forEach(chip => {
            if (chip.firstElementChild?.textContent === value) { chip.remove(); }
        });
        this.element.dispatchEvent(new Event('change.bs.combobox'));
        return true;
    }

    clear(): void { this.values = []; }
    dispose(): void { FakeCombobox.instances.delete(this.element); }
}

describe('StateSelector combobox (chips)', () => {
    let taxChart: TaxChart;
    let stateSelector: StateSelector;
    let combobox: FakeCombobox;

    beforeEach(() => {
        FakeCombobox.instances.clear();
        (window as any).bootstrap = { Combobox: FakeCombobox };

        const canvas = document.createElement('canvas');
        canvas.id = 'test-chart';
        jest.spyOn(canvas, 'getContext').mockReturnValue({} as any);
        const container = document.createElement('div');
        container.id = 'test-state-selector';
        document.body.append(canvas, container);

        taxChart = new TaxChart('test-chart');
        stateSelector = new StateSelector('test-state-selector', taxChart);
        combobox = FakeCombobox.getInstance(document.getElementById('state-combobox')!)!;
    });

    afterEach(() => {
        taxChart.destroy();
        document.body.innerHTML = '';
        delete (window as any).bootstrap;
    });

    test('renders an accessible multiple-selection combobox with one option per state', () => {
        const control = document.getElementById('state-combobox')!;
        expect(control.classList.contains('combobox-control')).toBe(true);
        expect(control.getAttribute('data-bs-toggle')).toBe('combobox');
        expect(control.getAttribute('data-bs-multiple')).toBe('true');

        const input = document.getElementById('state-combobox-input')!;
        expect(input.classList.contains('combobox-input')).toBe(true);
        expect(document.querySelector('label[for="state-combobox-input"]')).toBeTruthy();

        const options = document.querySelectorAll('.states-combobox-menu .menu-item');
        expect(options).toHaveLength(getAllStateNames().length);
        expect(document.querySelector('.states-combobox-menu')?.getAttribute('aria-label')).toBe('States');
    });

    test('picking a chip adds the state to the chart', () => {
        combobox.add('Texas');

        expect(stateSelector.isStateSelected('Texas')).toBe(true);
        expect(taxChart.getSelectedStates()).toEqual(['Texas']);
    });

    test('removing a chip removes the state from the chart', () => {
        combobox.add('Texas');
        combobox.remove('Texas');

        expect(stateSelector.isStateSelected('Texas')).toBe(false);
        expect(taxChart.getSelectedStates()).toEqual([]);
    });

    test('programmatic selection updates the chips', () => {
        stateSelector.setSelectedStates(['Ohio', 'Utah']);

        expect(combobox.getValues().sort()).toEqual(['Ohio', 'Utah']);
    });

    test('All States and Remove All update the chips', () => {
        (document.getElementById('all-states-btn') as HTMLButtonElement).click();
        expect(combobox.getValues()).toHaveLength(getAllStateNames().length);
        expect(taxChart.getSelectedStates()).toHaveLength(getAllStateNames().length);

        (document.getElementById('remove-all-btn') as HTMLButtonElement).click();
        expect(combobox.getValues()).toEqual([]);
        expect(taxChart.getSelectedStates()).toEqual([]);
    });

    test('legend toggles (chart changes) update the chips', async () => {
        const legendTick = () => new Promise(resolve => setTimeout(resolve, 5));

        taxChart.addState('Florida');
        await legendTick();
        expect(combobox.getValues()).toEqual(['Florida']);
        expect(stateSelector.getSelectedStates()).toEqual(['Florida']);

        taxChart.removeState('Florida');
        await legendTick();
        expect(combobox.getValues()).toEqual([]);
        expect(stateSelector.getSelectedStates()).toEqual([]);
    });

    test('each chip carries its chart dataset color', () => {
        (document.getElementById('all-states-btn') as HTMLButtonElement).click();

        const chip = Array.from(document.querySelectorAll<HTMLElement>('#state-combobox .chip'))
            .find(c => c.firstElementChild?.textContent === 'Texas')!;
        const texas = taxChart.generateLegendItems().find(item => item.label === 'Texas')!;
        expect(texas.color).toBeTruthy();
        expect(chip.style.getPropertyValue('--state-color')).toBe(texas.color);
    });

    test('renders no separate legend item list or state selection heading', () => {
        expect(document.querySelector('.legend-items, #legend-items, #state-selection-heading')).toBeNull();
    });

    test('still works without Bootstrap JavaScript', () => {
        delete (window as any).bootstrap;
        document.body.innerHTML += '<div id="plain"></div>';
        const plain = new StateSelector('plain', taxChart);

        expect(() => plain.toggleState('Iowa')).not.toThrow();
        expect(plain.isStateSelected('Iowa')).toBe(true);
    });
});
