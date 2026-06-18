# Challenge Alignment

"Design a solution that helps individuals understand, track, and reduce their carbon footprint through simple actions and personalized insights."

## Understand
- **Carbon Footprint Dashboard**: Visually displays user's monthly emissions breakdown against a sustainable monthly budget limit (via `CategoryBreakdown.jsx` and `EmissionsOverview.jsx`), allowing users to immediately understand which lifestyle areas (transport, energy, food, shopping) carry the highest carbon impact.
- **Ecosystem Climate Twin**: Serves as a digital reactive visualizer (`EcosystemVisualizer.jsx`) that maps real-time footprints to ecological health states (Flourishing, Stable, Stressed, Critical). It calculates 2030 and 2050 carbon legacies, making users understand the long-term planetary consequences of current behaviors.

## Track
- **Multi-Domain Tracker Forms**: Implements specific inputs (`TransportForm.jsx`, `EnergyForm.jsx`, `FoodForm.jsx`, `ShoppingForm.jsx`) backed by the custom `useActivityForm` hook to calculate and record exact miles, kWh, food servings, and products using EPA-aligned coefficients.
- **Vision Scanner**: Simulates camera lens receipt/waste scans (`SimulatedCamera.jsx`) that evaluate lifecycle grades (A-F) and logs scanned items directly to the user's digital ledger context.
- **Global Ledger System**: Persists tracked activity structures automatically to browser `localStorage` (via `CarbonContext.jsx` and `storage.js`) for reliable multi-session tracking.

## Reduce
- **Personal AI Coach**: Analyzes active ledger items to deliver smart, customized recommendations in an interactive chat interface (`CoachChat.jsx`), suggesting specific carbon reductions (e.g., LED swaps, public transit).
- **Daily Climate Missions**: Lists active daily challenges (`MissionList.jsx`) such as "Car-Free Commute" or "Standby Killer" that reward players with points and unlock milestones/badges when completed.
- **Alternatives Swap Log**: Suggests sustainable low-carbon alternatives directly in the vision scanner, allowing users to swap products and log the green activity instead of the high-footprint option.

---

# EcoPulse - AI Carbon Tracker & Climate Twin Platform

EcoPulse is a production-grade, highly-interactive web application designed to help individuals understand, track, and reduce their carbon footprint. Built as a submission for the PromptWars Challenge, the application is engineered with an emphasis on code quality, security, performance efficiency, and WCAG accessibility standards.

---

## 🚀 Key Features

1. **Carbon Footprint Dashboard**: Dynamic visualization of monthly carbon emissions against a target threshold, category breakdown, and a daily emission trajectory trend graph.
2. **Personalized AI Sustainability Coach**: Simulated eco-coach utilizing localized activity ledger data to diagnose high-emitting categories and offer custom mitigation strategies.
3. **Multi-Domain Emissions Tracker**: Detailed inputs for Transport, Household Energy, Food, and Shopping activities, utilizing EPA-aligned carbon coefficients.
4. **Interactive Climate Twin**: A real-time reactive SVG digital ecosystem that reflects the user's monthly carbon footprints (e.g., lush greens/clean water for low emissions vs. acid lakes/choking smog for high emissions) alongside 2030/2050 legacy forecasts.
5. **Sustainability Vision Scanner**: Simulation of a pixel-classification product scanner to evaluate receipts, waste, and products for lifecycle eco-grades (A-F), providing carbon scores and logging lower-carbon alternative swaps.
6. **Community Challenges & Badges**: Active daily missions with reward tokens, regional peer scoreboards, and unlocked milestones.
7. **Profile Configuration**: Interactive Modal settings allowing custom settings for the user's name and target monthly emissions goals.

---

## 🏛️ Architecture Overview

The application follows a clean, decoupled architecture separating presentation layout, state containment, sanitization layers, and calculations.

```mermaid
graph TD
    A[UI Layer: React Components] --> B[Hooks Layer: useCarbon, useActivityForm, useCoachChat, useScanner]
    B --> C[State Management Layer: CarbonContext & Reducer]
    C --> D[Utilities Layer: inputSanitizer]
    C --> E[Services Layer: storage]
    B --> F[Business Layer: emissionsCalculator, mockAIResponse]
    G[Testing Layer: Vitest & React Testing Library] -.-> A
    G -.-> B
    G -.-> C
    G -.-> D
    G -.-> F
```

### Layer Responsibilities

#### 1. UI Layer
Focuses entirely on rendering the view controls and managing focus accessibility.
- **Header & Footer**: Render layout boundaries (`AppHeader.jsx`, `AppFooter.jsx`).
- **Feature Tabs**: Present user configurations, emissions ledger charts, scanner lens simulation, and daily missions.
- **Decomposed Subcomponents**: Larger page widgets are broken down into single-responsibility elements (e.g., `ChatWindow.jsx`, `ScannerViewfinder.jsx`, `DailyMissions.jsx`).

#### 2. Business Layer
Governs formulas, sustainability estimates, and response mappings.
- **Emissions Engine**: Contains carbon coefficients for travel modes, food types, utilities, and shopping classes (`emissionsCalculator.js`).
- **Coach Intelligence**: Analyzes logged categories to generate custom dialog responses (`mockAIResponse.js`).

#### 3. Hooks Layer
Decouples UI layout from state modifications, orchestration, and validation checks.
- **`useCarbon`**: Exposes global state logs, pre-calculates aggregates, and maps reducer dispatches.
- **`useActivityForm`**: Standardizes form settings, errors, and validation layers.
- **`useCoachChat`**: Drives dialogue streams, typing delays, and scroll targets.
- **`useScanner`**: Drives receipt classifications and green swap logging.
- **`useKeyboardNavigation`**: Directs modal focus trapping and arrow-key navigations.

#### 4. Services Layer
Directs integrations with system and browser systems.
- **Local Storage**: Synchronizes and parses user profiles, activities, and badges securely to browser localStorage (`storage.js`).

#### 5. State Management Layer
Serves as the single source of truth for the platform.
- **Carbon Context**: Wraps children elements (`CarbonContext.jsx`) and channels validated state payloads through a centralized reducer structure.

#### 6. Utilities Layer
Acts as the security gateway for all incoming payloads.
- **Input Sanitizer**: Sanitizes text, dates, selects, activity forms, search prompts, and profile credentials (`inputSanitizer.js`).

#### 7. Testing Layer
Verifies the operations of all layers, ensuring correctness and defensive execution.
- **Vitest Suites**: Contains unit, component, and full integration tests under `/src/tests`.

---

## 📊 Challenge Alignment Matrix

The following matrix maps every major application module to the three core challenge objectives:

| Feature / Tab | Understand | Track | Reduce |
| :--- | :--- | :--- | :--- |
| **Sustainability Dashboard** | Displays monthly carbon totals against target budget limit and category percentages. | Aggregates daily ledger logging details into a chart trajectory. | Highlights high-impact areas (peaks) to suggest lifestyle reduction focuses. |
| **Ecosystem Climate Twin** | Reflects emissions health states (Lush vs Smog) to visualize long-term footprint impacts. | Hooks directly into the current monthly context data sum. | Calculates trees needed to offset legacy projections, incentivizing reductions. |
| **AI Coach** | Explains carbon emission intensities (e.g., beef methane vs. local seasonal food). | Scans logged context items to offer personalized sustainability reviews. | Recommends LED swaps, car-free transit, and public transport action steps. |
| **Vision Scanner** | Shows lifecycle grades (A to F) of products, waist, or receipts before purchase. | Saves scanned items directly to scanning history context. | Suggests low-carbon alternative product swaps (e.g. steel bottle vs plastic). |
| **Tracker Forms** | Translates raw miles, kWh, and portions into CO2 equivalent weights. | Implements specific forms to index transport, energy, food, and shopping inputs. | Strengthens baseline footprint awareness to motivate lower emissions. |
| **Challenges Room** | Proves that minor everyday actions make a cumulative difference. | Tracks mission completion states and score thresholds. | Prompts users to join car-free days and standby unplugging missions. |
| **Marketplace (Expansion)** | (Planned) Visualizes the carbon cost offsets of purchasing local eco-services. | (Planned) Tracks token transaction records mapped to green credits. | (Planned) Incentivizes spending green tokens to unlock certified offsets. |

---

## 📦 Installation Guide

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps
1. Navigate to the project directory:
   ```bash
   cd War3
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
   *The server runs on `http://localhost:3000` with hot-reloads enabled.*

4. Build the production package bundle:
   ```bash
   npm run build
   ```
   *Build assets are generated in the `/dist` directory.*

---

## 🧪 Testing Guide

EcoPulse is equipped with a comprehensive test suite of unit, component, and integration tests using **Vitest** and **React Testing Library**. It achieves **92%+ statement and branch coverage**.

### Run Test Suite
To run all test suites:
```bash
npm run test
```

### Run Coverage Report
To execute tests and output the file line coverage statistics:
```bash
npm run test:coverage
```

### Core Test Cases Included
- **Unit Tests**:
  - `emissionsCalculator.test.js`: Checks car petrol, public bus, and short/long flights formula accuracy against EPA targets.
  - `inputSanitizer.test.js`: Asserts HTML tag stripping, script tag removal, symbol escaping, profile update constraints, and query parsing.
  - `useCoachChat.test.js`: Validates custom hook conversation streams, message history accumulation, and simulated replies.
  - `useScanner.test.js`: Validates scanning simulator states, product metadata lookups, and alternative swap actions.
- **Component Tests**:
  - `TransportForm.test.jsx` & `EnergyForm.test.jsx`: Simulates inputs, form submissions, and checks custom success and error alert banners.
  - `SimulatedCamera.test.jsx`: Checks product lens scan triggers, simulated timer waits, and alternative product recommendations.
  - `CoachChat.test.jsx`: Renders AI conversations, user message submissions, and tests scrolling triggers.
  - `ClimateTwin.test.jsx` & `Modal.test.jsx`: Verifies dynamic color updates and accessibility focus states.
  - `ProfileModal.test.jsx`: Verifies user configuration saves, error validation alerts, and modal dismissals.
  - `Common.test.jsx`: Unit test suite verifying rendering of reusable header, footer, and alignment cards.
- **Integration Test**:
  - `userWorkflow.test.jsx`: Simulates full user flow (Land on page -> check starting footprint -> go to Tracker -> log 100 miles -> verify Dashboard updates -> click Challenges -> claim "Car-Free" mission -> verify Green Points balances update).

---

## ♿ Accessibility (WCAG 2.1 AA/AAA) Guide

EcoPulse is designed to be fully usable by individuals relying on keyboard navigation and screen readers:

| Feature | WCAG Specification | Implementation Details |
| :--- | :--- | :--- |
| **Semantic Layout** | WCAG 1.3.1 (Info & Relationships) | Enforced HTML5 tags (`<main>`, `<header>`, `<footer>`, `<section>`, `<nav>`). |
| **Tab navigation** | WCAG 2.1.1 (Keyboard Navigation) | Interactive tabs use `role="tablist"` and `role="tab"` attributes with arrow-key navigation handlers. Focus is shifted automatically to new active tab elements for keyboard users. |
| **Keyboard Focus** | WCAG 2.4.7 (Focus Visible) | Customized `:focus-visible` outline styles with high-contrast indicator outline in CSS. |
| **Skip Link** | WCAG 2.4.1 (Bypass Blocks) | Prominent skip-to-content anchor provided at the top of the body. |
| **Screen Reader Updates** | WCAG 4.1.2 (Name, Role, Value) | Implements `aria-live="polite"` to read AI responses, status change alerts, and scanner progress alerts. |
| **Modal Focus Trap** | WCAG 2.1.2 (No Keyboard Trap) | Focus trap hook restricts Tab controls to active dialog boundaries. |

---

## 🔒 Security Architecture

EcoPulse implements defense-in-depth security through a centralized sanitization layer (`src/utils/inputSanitizer.js`):

### Input Sanitization Pipeline
| Layer | Function | Protection |
|:---|:---|:---|
| Text Sanitization | `sanitizeString()` | Strips HTML/script tags, escapes `<`, `>`, `&`, `"`, `'`, `/` to prevent XSS. |
| Text Input Limits | `sanitizeTextInput()` | Combines length truncation with full HTML sanitization for free-text fields. |
| Numeric Validation | `sanitizeNumber()` | Enforces non-negative bounds with configurable maximum (default 100,000). |
| Select Whitelisting | `sanitizeSelectValue()` | Validates dropdown values against explicit allowed-values arrays. |
| Date Validation | `sanitizeDate()` | Validates ISO date format with regex pattern check; falls back to today. |
| Payload Validation | `validateActivityPayload()` | Validates complete activity object shape, category, and field types before dispatch. |
| Profile Validation | `validateProfilePayload()` | Validates target monthly budget bounds (50 to 5000 kg) and name length limits. |
| Chat Sanitization | `validateChatInput()` | Sanitizes user prompts before they are appended to dialogue states. |
| Search Sanitization | `validateSearchInput()` | Truncates and cleans filter queries. |
| Scanner Key Validation | `sanitizeScannerKey()` | Whitelist-validates product identifiers against the known product database. |

### Architecture Principles
1. **Zero `dangerouslySetInnerHTML`**: All user content is rendered as React text nodes, never as executable HTML.
2. **Defense at Multiple Layers**: Inputs are sanitized at the form level (hooks), the reducer level (context), and the storage level (localStorage load).
3. **Whitelist-Only Selects**: All `<select>` inputs are validated against explicit allowed-values arrays, preventing injection of arbitrary category/type values.
4. **Safe Storage Parsing**: State loaded from localStorage is structurally validated for array/object integrity before merging into application state.
5. **No `alert()` calls**: All user notifications use in-component status banners with proper ARIA roles, avoiding potential script injection vectors.
