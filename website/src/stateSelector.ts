/**
 * Mountain Taxes - State Selection Component
 * 
 * This component is the chart legend: a Bootstrap 6 combobox with multiple
 * selections shown as chips (type to filter, pick states, remove chips) plus the
 * bulk operations (All States, Remove All). It renders inside the chart card's
 * legend container. Each chip carries its dataset color (a swatch and border) so
 * it maps to its line on the chart; removing a chip removes the dataset, exactly
 * as clicking a selected legend item did. The selection is kept in sync both ways
 * with the tax chart.
 * When Bootstrap JavaScript is unavailable the combobox markup is still rendered
 * and the programmatic API (toggleState, setSelectedStates, ...) keeps working.
 */

import { getAllStateNames } from './stateData';
import { TaxChart } from './chartComponent';

/**
 * State selector component for managing state selection UI and interactions.
 * Provides bulk operations for state selection without individual state buttons.
 */
export class StateSelector {
    private container: HTMLElement;
    private chart: TaxChart;
    private selectedStates: Set<string> = new Set();
    private allStatesButton: HTMLButtonElement | null = null;
    private removeAllButton: HTMLButtonElement | null = null;
    private combobox: BootstrapCombobox | null = null;
    private comboboxElement: HTMLElement | null = null;
    /** True while this component is changing the combobox, so its change event is ignored */
    private syncingCombobox = false;

    constructor(containerId: string, chart: TaxChart) {
        const container = document.getElementById(containerId);
        if (!container) {
            throw new Error(`Container element with id '${containerId}' not found`);
        }
        this.container = container;
        this.chart = chart;
        this.render();
        // Keep the chips in sync when the chart changes elsewhere (legend toggles)
        this.chart.onLegendUpdate(() => this.syncWithChart());
    }

    /**
     * Render the complete state selection interface
     */
    private render(): void {
        this.container.innerHTML = `
            <div class="state-selector">
                <label for="state-combobox-input" class="form-label">Selected States</label>
                <div id="state-combobox" class="combobox-control" data-bs-toggle="combobox" data-bs-name="states" data-bs-multiple="true">
                    <input class="form-ghost combobox-input" id="state-combobox-input" placeholder="Type to filter states" autocomplete="off">
                </div>
                <div class="menu states-combobox-menu" aria-label="States">
                    ${getAllStateNames().map(name => `<button class="menu-item" type="button" data-bs-value="${name}">${name}</button>`).join('')}
                </div>
                <div class="bulk-controls mt-3">
                    <button id="all-states-btn" class="btn-solid theme-primary btn-sm me-3">All States</button>
                    <button id="remove-all-btn" class="btn-solid theme-secondary btn-sm">Remove All</button>
                </div>
            </div>
        `;

        this.attachEventListeners();
        this.initializeCombobox();
    }

    /**
     * Create the Bootstrap 6 combobox (chips) and listen for user selection changes
     */
    private initializeCombobox(): void {
        this.comboboxElement = this.container.querySelector('#state-combobox');
        const Combobox = window.bootstrap?.Combobox;
        if (!this.comboboxElement || !Combobox) {
            return;
        }

        this.combobox = Combobox.getOrCreateInstance(this.comboboxElement);
        this.comboboxElement.addEventListener('change.bs.combobox', () => this.handleComboboxChange());
    }

    /**
     * Apply a user change in the combobox (pick or remove a chip) to the chart
     */
    private handleComboboxChange(): void {
        if (this.syncingCombobox || !this.combobox) {
            return;
        }

        const values = new Set(this.combobox.getValues());
        Array.from(this.selectedStates).filter(name => !values.has(name)).forEach(name => this.toggleState(name));
        Array.from(values).filter(name => !this.selectedStates.has(name)).forEach(name => this.toggleState(name));
    }

    /**
     * Give each chip its dataset color (read by CSS as --state-color) so it maps to its chart line
     */
    private colorChips(): void {
        const colors = new Map<string, string>();
        try {
            this.chart.generateLegendItems().forEach(item => colors.set(item.label, item.color));
        } catch (error) {
            console.warn('Failed to read chart colors for chips:', error);
        }
        this.comboboxElement?.querySelectorAll<HTMLElement>('.chip').forEach(chip => {
            const color = colors.get(chip.firstElementChild?.textContent ?? '');
            if (color) {
                chip.style.setProperty('--state-color', color);
            } else {
                chip.style.removeProperty('--state-color');
            }
        });
    }

    /**
     * Make the combobox chips match the selected states
     */
    private syncCombobox(): void {
        if (!this.combobox) {
            return;
        }

        this.syncingCombobox = true;
        try {
            const current = new Set(this.combobox.getValues());
            current.forEach(name => {
                if (!this.selectedStates.has(name)) {
                    this.combobox!.remove(name);
                }
            });
            this.selectedStates.forEach(name => {
                if (!current.has(name)) {
                    this.combobox!.add(name);
                }
            });
            this.colorChips();
        } finally {
            this.syncingCombobox = false;
        }
    }



    /**
     * Attach event listeners to bulk operation buttons
     */
    private attachEventListeners(): void {
        // Bulk operation buttons
        this.allStatesButton = document.getElementById('all-states-btn') as HTMLButtonElement;
        this.removeAllButton = document.getElementById('remove-all-btn') as HTMLButtonElement;

        if (this.allStatesButton) {
            this.allStatesButton.addEventListener('click', () => this.selectAllStates());
        }

        if (this.removeAllButton) {
            this.removeAllButton.addEventListener('click', () => this.removeAllStates());
        }

        // Initialize bulk button UI state
        this.updateBulkButtonsUI();
    }

    /**
     * Toggle selection of an individual state
     */
    public toggleState(stateName: string): void {
        try {
            if (this.selectedStates.has(stateName)) {
                // Remove state
                this.selectedStates.delete(stateName);
                this.chart.removeState(stateName);
                this.updateStateButtonUI();
            } else {
                // Add state
                this.selectedStates.add(stateName);
                this.chart.addState(stateName);
                this.updateStateButtonUI();
            }
            this.updateBulkButtonsUI();
        } catch (error) {
            console.error(`Error toggling state ${stateName}:`, error);
            // Revert UI state if chart operation failed
            if (this.selectedStates.has(stateName)) {
                this.selectedStates.delete(stateName);
                this.updateStateButtonUI();
            }
        }
    }

    /**
     * Select all states
     */
    public selectAllStates(): void {
        const allStates = getAllStateNames();
        
        try {
            // Add all states that aren't already selected
            allStates.forEach(stateName => {
                if (!this.selectedStates.has(stateName)) {
                    this.selectedStates.add(stateName);
                    this.chart.addState(stateName);
                    this.updateStateButtonUI();
                }
            });
            this.updateBulkButtonsUI();
        } catch (error) {
            console.error('Error selecting all states:', error);
            // Revert to previous state on error
            this.syncWithChart();
        }
    }

    /**
     * Remove all selected states
     */
    public removeAllStates(): void {
        try {
            // Remove all selected states
            const statesToRemove = Array.from(this.selectedStates);
            statesToRemove.forEach(stateName => {
                this.selectedStates.delete(stateName);
                this.chart.removeState(stateName);
                this.updateStateButtonUI();
            });
            this.updateBulkButtonsUI();
        } catch (error) {
            console.error('Error removing all states:', error);
            // Revert to previous state on error
            this.syncWithChart();
        }
    }

    /**
     * Update the visual state of a state (no longer used since individual buttons are removed)
     * Kept for backward compatibility with existing code
     */
    private updateStateButtonUI(): void {
        // No-op since individual state buttons have been removed
        // This method is kept to maintain compatibility with existing toggle logic
    }

    /**
     * Update the visual state of bulk operation buttons
     */
    private updateBulkButtonsUI(): void {
        this.syncCombobox();
        const allStates = getAllStateNames();
        const allSelected = allStates.length > 0 && allStates.every(state => this.selectedStates.has(state));
        const noneSelected = this.selectedStates.size === 0;

        // Update "All States" button
        if (this.allStatesButton) {
            if (allSelected) {
                this.allStatesButton.classList.remove('theme-primary');
                this.allStatesButton.classList.add('theme-success');
                this.allStatesButton.textContent = 'All Selected';
            } else {
                this.allStatesButton.classList.remove('theme-success');
                this.allStatesButton.classList.add('theme-primary');
                this.allStatesButton.textContent = 'All States';
            }
        }

        // Update "Remove All" button
        if (this.removeAllButton) {
            this.removeAllButton.disabled = noneSelected;
            if (noneSelected) {
                this.removeAllButton.classList.remove('btn-solid', 'theme-danger');
                this.removeAllButton.classList.add('btn-outline', 'theme-secondary');
            } else {
                this.removeAllButton.classList.remove('btn-solid', 'theme-secondary');
                this.removeAllButton.classList.add('btn-outline', 'theme-danger');
            }
        }
    }

    /**
     * Synchronize the UI state with the chart's actual state
     * (useful for error recovery)
     */
    private syncWithChart(): void {
        const chartSelectedStates = this.chart.getSelectedStates();
        
        // Update internal state
        this.selectedStates.clear();
        chartSelectedStates.forEach(state => this.selectedStates.add(state));

        // Update the chips and the bulk buttons
        this.updateBulkButtonsUI();
    }

    /**
     * Get currently selected states
     */
    public getSelectedStates(): string[] {
        return Array.from(this.selectedStates);
    }

    /**
     * Check if a state is currently selected
     */
    public isStateSelected(stateName: string): boolean {
        return this.selectedStates.has(stateName);
    }

    /**
     * Programmatically select specific states (useful for initialization)
     */
    public setSelectedStates(stateNames: string[]): void {
        // Clear current selection
        this.removeAllStates();

        // Add specified states
        stateNames.forEach(stateName => {
            if (getAllStateNames().includes(stateName)) {
                this.toggleState(stateName);
            }
        });
    }

    /**
     * Get the total number of available states
     */
    public getTotalStatesCount(): number {
        return getAllStateNames().length;
    }

    /**
     * Get the number of currently selected states
     */
    public getSelectedStatesCount(): number {
        return this.selectedStates.size;
    }
}