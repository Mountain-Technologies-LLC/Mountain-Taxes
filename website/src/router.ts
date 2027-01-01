/**
 * Mountain Taxes - Client-Side Router
 * 
 * Handles SPA navigation between main chart view and state detail pages.
 * Manages browser history, deep linking, and URL updates.
 */

import { getStateTaxData } from './stateData';
import { State, TaxYear, LATEST_TAX_YEAR, SUPPORTED_TAX_YEARS } from './types';

export interface Route {
    path: string;
    handler: (params?: any) => void;
}

export class Router {
    private routes: Route[] = [];
    private currentPath: string = '';

    constructor() {
        this.init();
    }

    /**
     * Initialize the router with event listeners
     */
    private init(): void {
        // Handle browser back/forward navigation
        window.addEventListener('popstate', () => {
            this.handleRoute(window.location.pathname + window.location.hash);
        });

        // Don't handle initial route until routes are registered
        // This will be handled by the first navigate() call or by calling start()
    }

    /**
     * Start the router and handle the initial route
     */
    public start(): void {
        this.handleRoute(window.location.pathname + window.location.hash);
    }

    /**
     * Register a route with its handler
     */
    public addRoute(path: string, handler: (params?: any) => void): void {
        this.routes.push({ path, handler });
    }

    /**
     * Navigate to a specific path
     */
    public navigate(path: string): void {
        if (path !== this.currentPath) {
            this.currentPath = path;
            window.history.pushState({}, '', path);
        }
        this.handleRoute(path);
    }

    /**
     * Handle route matching and execution
     */
    private handleRoute(path: string): void {
        // Remove leading slash and hash for consistent matching
        const cleanPath = path.replace(/^\/?(#\/)?/, '');
        
        // Try to match exact routes first
        const exactRoute = this.routes.find(route => {
            const cleanRoutePath = route.path.replace(/^\/?(#\/)?/, '');
            return cleanRoutePath === cleanPath;
        });

        if (exactRoute) {
            exactRoute.handler();
            return;
        }

        // Try to match parameterized routes (e.g., state/:stateName)
        for (const route of this.routes) {
            const cleanRoutePath = route.path.replace(/^\/?(#\/)?/, '');
            const routeParams = this.matchRoute(cleanRoutePath, cleanPath);
            if (routeParams !== null) {
                route.handler(routeParams);
                return;
            }
        }

        // Default to home route if no match found and path is empty or root
        if (cleanPath === '' || cleanPath === '/') {
            const homeRoute = this.routes.find(route => {
                const cleanRoutePath = route.path.replace(/^\/?(#\/)?/, '');
                return cleanRoutePath === '' || cleanRoutePath === 'home';
            });
            
            if (homeRoute) {
                homeRoute.handler();
                return;
            }
        }
        
        console.warn(`No route found for path: ${path}`);
    }

    /**
     * Match a route pattern against a path and extract parameters
     */
    private matchRoute(routePattern: string, path: string): any | null {
        const routeParts = routePattern.split('/');
        const pathParts = path.split('/');

        if (routeParts.length !== pathParts.length) {
            return null;
        }

        const params: any = {};
        
        for (let i = 0; i < routeParts.length; i++) {
            const routePart = routeParts[i];
            const pathPart = pathParts[i];

            if (routePart.startsWith(':')) {
                // This is a parameter
                const paramName = routePart.substring(1);
                params[paramName] = decodeURIComponent(pathPart);
            } else if (routePart !== pathPart) {
                // Static part doesn't match
                return null;
            }
        }

        return params;
    }

    /**
     * Get current path
     */
    public getCurrentPath(): string {
        return this.currentPath;
    }
}

/**
 * State Detail View Component
 * Displays comprehensive tax information for a specific state
 */
export class StateDetailView {
    private containerId: string;
    private currentYear: TaxYear = LATEST_TAX_YEAR;

    constructor(containerId: string) {
        this.containerId = containerId;
    }

    /**
     * Render state detail page
     */
    public render(stateName: string, year?: TaxYear): void {
        const container = document.getElementById(this.containerId);
        if (!container) {
            console.error(`Container with id '${this.containerId}' not found`);
            return;
        }

        // Use provided year or default to latest
        this.currentYear = year || LATEST_TAX_YEAR;

        // Get data for the specified year
        const stateTaxData = getStateTaxData(this.currentYear);

        // Find the state data
        const state = stateTaxData.find(s => 
            s.name.toLowerCase().replace(/\s+/g, '-') === stateName.toLowerCase()
        );

        if (!state) {
            this.renderNotFound(container, stateName);
            return;
        }

        this.renderStateDetail(container, state, stateName);
    }

    /**
     * Render state detail information
     */
    private renderStateDetail(container: HTMLElement, state: State, stateName: string): void {
        // Generate year list items for popover
        const yearListItems = SUPPORTED_TAX_YEARS.map(year => 
            `<li class="py-5"><a href="#" class="year-link" data-year="${year}">${year}</a></li>`
        ).join('');

        container.innerHTML = `
            <div class="row">
                <div class="col-12">
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb mb-5">
                            <li class="breadcrumb-item">
                                <a href="#/" class="breadcrumb-link router-link">Home</a>
                            </li>
                            <li class="breadcrumb-divider"></li>
                            <li class="breadcrumb-item" aria-current="page">
                                <span class="breadcrumb-link active">${state.name}</span>
                            </li>
                            <li class="breadcrumb-divider"></li>
                            <li class="breadcrumb-item">
                                <div
                                   id="yearSelectorLink" 
                                   class=""
                                   tabindex="0"
                                   role="button"
                                   data-bs-toggle="popover"
                                   data-bs-trigger="focus"
                                   data-bs-placement="bottom"
                                   data-bs-html="true"
                                   data-bs-content='<ul class="list-unstyled mb-0">${yearListItems}</ul>'
                                   style="white-space: nowrap;">
                                    <i class="fas fa-calendar"></i> <span class="text-decoration-underline">${this.currentYear}</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div class="row">
                <div class="col-12">
                    <h1 class="mb-7">${state.name} Tax Information (${this.currentYear})</h1>
                    <p class="fs-lg fw-light">Complete tax bracket and deduction information for ${state.name}</p>
                </div>
            </div>

            <div class="row mb-7">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="card-title mb-0">General Information</h5>
                        </div>
                        <div class="card-body">
                            <div class="row">
                                <div class="md:col-6">
                                    <strong>State:</strong> ${state.name}
                                </div>
                                <div class="md:col-6">
                                    <strong>Dependent Deduction:</strong> $${state.dependentDeduction.toLocaleString()}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            ${this.renderFilingTypes(state)}

            <div class="row m-7">
                <div class="col-12">
                    <a href="#/" class="btn-solid theme-primary router-link">
                        <i class="fas fa-arrow-left" aria-hidden="true"></i> Back to Chart
                    </a>
                </div>
            </div>
        `;

        // Add click handlers for router links
        this.addRouterLinkHandlers(container);

        // Initialize Bootstrap popover
        const yearSelectorLink = document.getElementById('yearSelectorLink');
        if (yearSelectorLink) {
            // Import Bootstrap dynamically if needed
            const bootstrap = (window as any).bootstrap;
            if (bootstrap && bootstrap.Popover) {
                const popover = new bootstrap.Popover(yearSelectorLink, {
                    sanitize: false // Allow HTML content
                });

                // Add event listener to handle year selection from popover
                yearSelectorLink.addEventListener('shown.bs.popover', () => {
                    // Find all year links in the popover and add click handlers
                    const yearLinks = document.querySelectorAll('.year-link');
                    yearLinks.forEach(link => {
                        link.addEventListener('click', (event) => {
                            event.preventDefault();
                            const selectedYear = parseInt((event.target as HTMLElement).closest('.year-link')?.getAttribute('data-year') || '') as TaxYear;
                            if (selectedYear) {
                                // Hide the popover
                                popover.hide();
                                
                                // Navigate to the new year
                                const newPath = `#/state/${stateName}/${selectedYear}`;
                                if (window.router) {
                                    window.router.navigate(newPath);
                                }
                            }
                        });
                    });
                });
            }
        }
    }

    /**
     * Render filing types and tax brackets
     */
    private renderFilingTypes(state: State): string {
        return state.filingType.map(filing => `
            <div class="row mb-7">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="card-title mb-0">${filing.type} Filing</h5>
                        </div>
                        <div class="card-body">
                            <div class="row mb-5">
                                <div class="md:col-6">
                                    <strong>Standard Deduction:</strong> $${filing.standardDeduction.toLocaleString()}
                                </div>
                                <div class="md:col-6">
                                    <strong>Personal Exemption:</strong> $${filing.personalExemption.toLocaleString()}
                                </div>
                            </div>
                            
                            <h6>Tax Brackets</h6>
                            ${this.renderTaxBrackets(filing.taxBrackets)}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    /**
     * Render tax brackets table
     */
    private renderTaxBrackets(brackets: Array<{bracket: number, rate: number}>): string {
        if (brackets.length === 0) {
            return '<p class="fg-2">No state income tax</p>';
        }

        const tableRows = brackets.map((bracket, index) => {
            const nextBracket = brackets[index + 1];
            const rangeEnd = nextBracket ? `$${nextBracket.bracket.toLocaleString()}` : 'and above';
            const rangeStart = `$${bracket.bracket.toLocaleString()}`;
            
            return `
                <tr>
                    <td>${rangeStart} - ${rangeEnd}</td>
                    <td>${(bracket.rate * 100).toFixed(2)}%</td>
                </tr>
            `;
        }).join('');

        return `
            <div class="table-responsive">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Income Range</th>
                            <th>Tax Rate</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRows}
                    </tbody>
                </table>
            </div>
        `;
    }

    /**
     * Render not found page
     */
    private renderNotFound(container: HTMLElement, stateName: string): void {
        container.innerHTML = `
            <div class="row">
                <div class="col-12">
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb mb-5">
                            <li class="breadcrumb-item">
                                <a href="#/" class="breadcrumb-link router-link">Home</a>
                            </li>
                            <li class="breadcrumb-divider"></li>
                            <li class="breadcrumb-item" aria-current="page">
                                <span class="breadcrumb-link active">State Not Found</span>
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div class="row">
                <div class="col-12">
                    <div class="alert theme-warning" role="alert">
                        <div>
                        <h4 class="alert-heading">State Not Found</h4>
                        <p>The state "${stateName}" was not found in our database.</p>
                        <hr>
                        <p class="mb-0">
                            <a href="#/" class="btn-solid theme-primary router-link">Return to Home</a>
                        </p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.addRouterLinkHandlers(container);
    }

    /**
     * Add click handlers for router links
     */
    private addRouterLinkHandlers(container: HTMLElement): void {
        const routerLinks = container.querySelectorAll('.router-link');
        routerLinks.forEach(link => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const href = (event.target as HTMLAnchorElement).getAttribute('href');
                if (href && window.router) {
                    window.router.navigate(href);
                }
            });
        });
    }
}

// Extend the Window interface to include router
declare global {
    interface Window {
        router: Router;
    }
}