/**
 * Mountain Taxes - Bootstrap global
 *
 * Bootstrap 6 ships ES modules only and no longer creates `window.bootstrap`.
 * Importing it here bundles the JavaScript with Vite (Floating UI included),
 * registers the data-bs-* API (menu, drawer, dismiss, ...) and re-creates the
 * global used by the services that call the JavaScript API (Toast, Popover).
 */
import * as bootstrap from 'bootstrap';

(window as unknown as { bootstrap: typeof bootstrap }).bootstrap = bootstrap;
