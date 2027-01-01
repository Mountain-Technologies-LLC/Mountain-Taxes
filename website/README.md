# Mountain Taxes

A TypeScript-based web application for visualizing and comparing state earned income tax obligations across different income levels.

## Features

- Interactive Chart.js visualizations with a combobox-chips legend
- Bootstrap 6 (6.0.0-alpha.2) with Bootswatch Brite theme (local assets)
- TypeScript for type safety
- Comprehensive testing with Jest and fast-check
- Responsive design for all devices
- Accessible state combobox as the chart legend (color-coded chips)
- **Smart Location Detection**: Automatically selects your state or all states based on location
- **Filer Details Component**: Filing type selection (Single or Married) with real-time tax calculations
- **Advanced Income Range Controls**: Step-by functionality with configurable base income
- **States Navigation Dropdown**: Easy access to individual state tax information
- **Theme Mode Switching**: Light, Dark, and Auto themes with system preference detection
- **Responsive Navbar**: Mobile-friendly navigation with collapsible menu
- **State Detail Pages**: Comprehensive tax information for each state
- **SEO Optimized**: Comprehensive SEO meta tags, structured data, and accessibility features
- **PWA Ready**: Progressive Web App capabilities with manifest and service worker support
- Local asset hosting for improved reliability

## SEO & Accessibility Features

### Search Engine Optimization

- **Comprehensive Meta Tags**: Title, description, keywords, and author tags
- **Open Graph Protocol**: Facebook and social media sharing optimization
- **Twitter Cards**: Enhanced Twitter sharing with large image previews
- **Structured Data**: JSON-LD markup for Organization, WebApplication, and BreadcrumbList
- **Canonical URLs**: Proper canonical URL structure for search engines
- **Sitemap**: XML sitemap with all state pages for better crawling
- **Robots.txt**: Search engine crawler guidance and sitemap location

### Progressive Web App (PWA)

- **Web App Manifest**: Complete PWA manifest with icons and metadata
- **Theme Colors**: Consistent theming across browsers and OS
- **App Icons**: Multiple icon sizes for different devices and contexts
- **Standalone Mode**: Can be installed and run as a native-like app
- **Responsive Icons**: Adaptive icons for Android and iOS devices

### Accessibility Enhancements

- **Skip Navigation**: Skip to main content link for keyboard users
- **Semantic HTML**: Proper use of header, main, footer, article, and section elements
- **ARIA Labels**: Comprehensive ARIA attributes for screen readers
- **Keyboard Navigation**: Full keyboard accessibility for all interactive elements
- **Screen Reader Support**: Optimized for assistive technologies
- **Color Contrast**: Meets WCAG guidelines for color contrast ratios
- **Focus Management**: Visible focus indicators and logical tab order

### Technical SEO

- **Schema.org Markup**: Structured data for better search result display
- **Meta Robots**: Proper indexing directives for search engines
- **Language Declaration**: HTML lang attribute for internationalization
- **Viewport Configuration**: Mobile-friendly viewport settings
- **Security Headers**: Proper rel attributes for external links (noopener, noreferrer)

## Development Setup

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
npm install
```

### Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Type checking
npm run type-check

# Lint code
npm run lint
```

### Project Structure

```
website/
├── src/                 # TypeScript source files
│   ├── main.ts         # Application entry point
│   ├── navbar.ts       # Navigation bar component
│   ├── router.ts       # Client-side routing
│   ├── chartComponent.ts # Chart visualization
│   ├── filerDetails.ts # Filing type selection component
│   ├── incomeRangeControls.ts # Income range step controls
│   ├── stateSelector.ts # Chart legend: state combobox (chips) and bulk selection controls
│   ├── locationService.ts # Location detection service
│   ├── toastService.ts # Toast notification service
│   ├── themeService.ts # Theme switching service
│   ├── stateData.ts    # State tax data
│   ├── types.ts        # TypeScript interfaces
│   └── ...             # Other components
├── tests/              # Test files
│   ├── navbar.test.ts  # Navbar component tests
│   ├── seo.test.ts     # SEO and accessibility tests
│   └── ...             # Other test files
├── public/             # Static assets and SEO files
│   ├── assets/         # Local CSS and JS files
│   │   ├── css/        # Bootstrap/Bootswatch CSS
│   │   └── js/         # Bootstrap JavaScript
│   ├── manifest.json   # PWA manifest file
│   ├── robots.txt      # Search engine crawler directives
│   └── sitemap.xml     # XML sitemap for search engines
├── dist/               # Built output (generated)
├── index.html          # Main HTML file with SEO optimization
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── jest.config.js      # Jest testing configuration
├── vite.config.ts      # Vite build configuration
└── .eslintrc.json      # ESLint configuration
```

## Technology Stack

- **TypeScript**: Type-safe JavaScript development
- **Bootstrap 6 (6.0.0-alpha.2)**: Responsive CSS framework (local assets)
- **Bootswatch Brite**: Modern theme for Bootstrap (local assets)
- **Chart.js**: Interactive charts and visualizations
- **Vite**: Fast build tool and development server
- **Jest**: Testing framework
- **fast-check**: Property-based testing library
- **ESLint**: Code linting and quality
- **Toast Notifications**: Bootstrap-based toast system for user feedback

## Testing

The project uses a dual testing approach:

- **Unit Tests**: Specific examples and edge cases
- **Property-Based Tests**: Universal properties using fast-check

Tests are located in the `tests/` directory and use the `.test.ts` extension.

## Navigation Features

### States Dropdown Menu

The application includes a responsive states dropdown in the navigation bar that provides:

- **Alphabetical State Listing**: All 50 US states sorted alphabetically
- **Tax Status Indicators**: Visual indicators for states without income tax
- **Direct State Navigation**: Click any state to view detailed tax information
- **Mobile-Responsive Design**: Optimized layout for small screens
- **Keyboard Accessibility**: Full keyboard navigation support

### External Links

The navbar includes external links for additional resources:

- **GitHub Icon Link**: Direct link to Mountain Technologies LLC website (https://taxes.anthonyjamespearson.com) that opens in a new tab
- **Accessible Design**: Includes proper ARIA attributes and security attributes (rel="noopener noreferrer")
- **Font Awesome Integration**: Uses GitHub icon from Font Awesome 6.4.0 for consistent styling

### Legal Disclaimer

The application includes a comprehensive legal disclaimer footer that provides important information about the limitations of the tax information provided:

- **Bootstrap Alert Styling**: Uses Bootstrap's secondary alert component for clear visibility
- **Accessibility**: Includes proper ARIA attributes and semantic HTML structure
- **Professional Language**: Clear disclaimer about the informational nature of the content
- **Responsive Design**: Adapts to all screen sizes and maintains readability

### Theme Mode Switching

The application includes a comprehensive theme system with Bootstrap Color Mode support:

#### Available Themes

- **Light Theme**: Clean, bright interface optimized for daylight use
- **Dark Theme**: Dark interface that reduces eye strain in low-light conditions
- **Auto Theme**: Automatically switches between light and dark based on system preferences

#### Theme Features

- **Persistent Selection**: Theme choice is saved in localStorage and restored on page reload
- **System Integration**: Auto mode respects the user's OS-level dark/light mode preference
- **Real-time Switching**: Instant theme changes without page refresh
- **Accessible Icons**: Font Awesome icons clearly indicate each theme option
- **Dropdown Interface**: Clean dropdown menu in the navbar for easy theme selection

#### Theme Dropdown

The theme selector is located in the navbar and includes:

- **Sun Icon**: Light theme option
- **Moon Icon**: Dark theme option  
- **Half-Circle Icon**: Auto theme option (follows system preference)
- **Split Button**: A Bootstrap 6 button group (`.btn-group` + `.menu-toggle-split`): the primary button cycles light, dark, auto; the chevron toggle opens the theme menu
- **Active State**: Currently selected theme is highlighted with `.menu-item.active`
- **Responsive Design**: Works seamlessly on all device sizes

#### Technical Implementation

- **Bootstrap Color Mode**: Uses Bootstrap 6's native color mode system
- **CSS Custom Properties**: Leverages CSS variables for smooth theme transitions
- **Event-Driven**: Theme changes trigger events for component updates
- **Error Handling**: Graceful fallback to auto mode if localStorage is unavailable
- **Performance Optimized**: Minimal overhead with efficient theme switching
- **Component Theming**: All UI components including chart legend adapt to selected theme
- **System Preference Detection**: Auto theme properly resolves to system preference on page load
- **Flash Prevention**: Theme applied immediately during page load to prevent visual flash

### Responsive Design

The navbar adapts to different screen sizes:

- **Desktop**: Horizontal dropdown with two-column state layout
- **Tablet**: Single-column dropdown with full-width menu
- **Mobile**: Collapsible hamburger menu with touch-friendly state selection

## Income Range Controls

The application features advanced income range controls that allow users to customize the chart display:

### Step-by Configuration

- **Step Size Selection**: Choose from 1k, 10k, 100k, 1m, 10m, or 100m increments
- **Step Count Adjustment**: Use +/- buttons or direct input to set the number of steps (1-100)
- **Base Income Setting**: Configure the starting income level (default: $0)

### Default Configuration

- **Step Size**: 10k (10,000)
- **Step Count**: 10 steps
- **Base Income**: $0
- **Default Range**: $0 - $100,000 with $10,000 increments

### Interactive Features

- **Real-time Updates**: Chart updates immediately when controls are changed
- **Range Display**: Shows current income range (e.g., "$0 - $100K")
- **Responsive Design**: Controls adapt to different screen sizes
- **Accessibility**: Full keyboard navigation and screen reader support

## Chart Layout

The Tax Comparison Chart section (`aria-labelledby="chart-heading"`) breaks out of the centered Bootstrap `.container` and spans the full width of `#app`. `#app` is an inline-size container and the section uses the `.chart-section-full` class (`width: 100cqw`), defined in `index.html`.

## Filer Details Component

The application includes a dedicated Filer Details component positioned above the Tax Comparison Chart that allows users to select their filing type:

### Filing Type Selection

- **Single Filing**: Default option for individual tax filers
- **Married Filing**: Option for married couples filing jointly
- **Real-time Updates**: Chart automatically recalculates when filing type changes
- **State Preservation**: Selected states remain active when switching filing types

### Features

- **Radio Button Interface**: Clean, accessible toggle between Single and Married
- **Bootstrap Styling**: Consistent with application theme using button groups
- **Responsive Design**: Adapts to all screen sizes
- **Accessibility**: Full keyboard navigation and screen reader support
- **Integration**: Seamlessly integrates with TaxChart component for automatic updates

### Default Behavior

- **Default Filing Type**: Single
- **Automatic Chart Updates**: Changes immediately trigger tax recalculations
- **Visual Feedback**: Selected option is clearly highlighted
- **Error Handling**: Graceful handling of edge cases and missing components

## Local Assets

The application uses local copies of Bootstrap and Bootswatch assets for improved reliability and offline functionality:

- **Bootstrap CSS**: `public/assets/css/bootstrap.min.css` (Bootswatch Brite theme)
- **Bootstrap JS**: installed from npm and bundled by Vite (`src/bootstrapGlobal.ts`). Bootstrap 6 is ES-module only and no longer creates `window.bootstrap`, so that module re-creates the global used by `toastService.ts` and `router.ts`.

### State Selection (combobox with chips)

There is no separate State Selection card: the chart legend (below the Tax Comparison Chart, `#chart-legend-container`) is the Bootstrap 6 [combobox with multiple selections as chips](https://getbootstrap.com/docs/6.0/forms/combobox/#multiple-selections-as-chips) (`.combobox-control`, `data-bs-multiple="true"`, one `.menu-item` per state). Type to filter, pick states to add chips, and remove a chip to drop the state. The "All States" and "Remove All" buttons remain. `StateSelector` keeps its public API; the chips stay in sync with the chart in both directions (the chart supports several `onLegendUpdate` listeners, so chart changes update the chips). Each chip shows its dataset color (swatch and border via `--state-color`) so it maps to its line; removing a chip removes the dataset, as clicking a selected legend item did. The former `HtmlLegend` component and `.legend-items` markup were removed. Without Bootstrap JavaScript the component still works programmatically.

### Bootstrap 6 upgrade notes

- **Alpha software**: Bootstrap and Bootswatch are pinned to exactly `6.0.0-alpha.2` (npm `next` dist-tag; `latest` is still 5.3.x). The API may change before a stable 6.0 release.
- The CSS file is Bootswatch 6 Brite: `cp node_modules/bootswatch/dist/brite/bootstrap.min.css public/assets/css/bootstrap.min.css`. Repeat after bumping `bootswatch`.
- Dropdowns are now Menus (`data-bs-toggle="menu"`, `.menu`, `.menu-item`); the collapsed navbar is a Drawer (`<dialog class="drawer">`); buttons use `btn-solid`/`btn-outline` + `theme-*`; alerts/toasts/badges use `theme-*`; responsive classes use prefixes (`md:col-6`); `text-muted` is `fg-2`; the spacing scale was renumbered (`me-2` is now `me-3`).
- Dark mode: Brite's border color is black in both modes, so `index.html` overrides `--bs-border-color` to `var(--bs-gray-500)` under `[data-bs-theme="dark"]` for visible card/alert/input borders.
- Menus: the theme and Tax Year menus are split button menus (the Tax Year main button only shows the year and does nothing; its chevron toggle opens the menu); the States menu is a button toggle (`<button data-bs-toggle="menu">`) because it has no separate primary action. Selected `.btn-outline` buttons (`btn-check` toggles, `.active`, open menu toggles) keep Brite's elevated look through a rule in `index.html`, because Brite only elevates on `:hover`. Step by and Filing Type are flush `.btn-group`s with no custom margins.
- Browser support is raised to Chrome/Edge 138, Firefox 147, Safari 26.

These assets are served locally instead of relying on CDN links, ensuring the application works reliably in all environments.

## Smart Location Detection

The application automatically detects the user's location to provide intelligent default state selection:

### Location Detection Methods

- **Browser Geolocation API**: Primary method using GPS/WiFi positioning
- **IP-based Fallback**: Secondary method using IP geolocation services
- **Privacy-Conscious**: Requests permission and handles denials gracefully

### Default Selection Logic

- **US Users**: If location is detected within a specific US state, that state is pre-selected
- **Non-US Users**: All states are selected for comprehensive comparison
- **Detection Failure**: Falls back to selecting all states

### User Experience

- **Toast Notifications**: Friendly toast notifications positioned below the navbar about location detection and selection
- **Auto-Dismissing Messages**: Toast messages automatically disappear after 5-6 seconds
- **Loading Indicators**: Shows progress while detecting location
- **Manual Override**: Users can always add/remove states using the chart legend chips
- **No Tracking**: Location data is used only for initial selection and not stored

### Privacy & Security

- **Permission-Based**: Only activates with user consent for geolocation
- **No Data Storage**: Location information is not saved or transmitted
- **Graceful Degradation**: Full functionality available even if location is denied
- **HTTPS Compatible**: Works with secure connections and modern browsers

### Technical Implementation

- **Coordinate Mapping**: Uses state boundary coordinates for accurate detection
- **Error Handling**: Comprehensive error handling for all failure scenarios
- **Performance Optimized**: Fast detection with configurable timeouts
- **Cross-Platform**: Works on desktop, tablet, and mobile devices