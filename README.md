# End-to-End Test Automation Framework (Playwright + TypeScript)

An automated testing portfolio project built with **Playwright** and **TypeScript**, targeting the [Automation Exercise](https://automationexercise.com) e-commerce platform. The framework demonstrates scalable UI and API test automation using industry best practices.

## 🚀 Key Highlights & Engineering Solutions
* **Page Object Model (POM):** Clean separation between page locators/actions (`pages/`) and test assertions (`tests/`) for maximum maintainability.
* **Hybrid API + UI Testing:** Uses Playwright's `APIRequestContext` (`api/userApi.ts`) to create test users via REST API prior to UI execution and clean them up afterward (fast setup & teardown).
* **Network-Level Ad Blocking:** Custom Playwright fixture (`fixtures/baseTest.ts`) that intercepts and aborts third-party ad/tracker requests (`page.route`) to prevent flaky tests and pop-up overlays.
* **Stability & Performance Optimization:** Configured `domcontentloaded` navigation strategy and sequential execution (`workers: 1`) with automatic retries to prevent external demo server bottlenecks.
* **Dynamic Test Data:** Timestamp-based user data generator (`utils/dataGenerator.ts`) ensuring unique test data on every run without collisions.
* **CI/CD Integration:** Automated test execution on every push/PR to `main` via **GitHub Actions**, with automatic HTML report artifact uploads.

## 📁 Project Structure
```text
├── .github/workflows/   # GitHub Actions CI pipeline configuration
├── api/                 # API client classes for backend setup/teardown
├── fixtures/            # Custom Playwright fixtures (ad & tracker blocker)
├── pages/               # Page Object Model (POM) classes
├── tests/               # E2E UI and Hybrid API+UI test specs
├── utils/               # Helper utilities and dynamic data generators
└── playwright.config.ts # Global Playwright configuration
```

## 🧪 Covered Test Scenarios
1. **Negative Authentication:** Verifies proper error messaging when logging in with invalid credentials.
2. **User Registration (E2E):** Completes full account creation with dynamic user data and verifies logged-in state.
3. **Product Search:** Searches for items and validates matching catalog results.
4. **Full Purchase & Invoice Download (E2E):** Adds product to cart, completes checkout/payment flow, verifies order confirmation, and validates invoice file download.
5. **Hybrid API + UI Flow:** Creates a user via `POST /api/createAccount`, logs in through the browser UI, and deletes the user via `DELETE /api/deleteAccount`.

## 🛠️ Prerequisites & Local Setup
1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd Automation-exercise-playwright
   ```
2. **Install dependencies:**
   ```bash
   npm install
   npx playwright install chromium
   ```
3. **Run all tests:**
   ```bash
   npx playwright test
   ```
4. **Run tests in headed mode (visible browser):**
   ```bash
   npx playwright test --headed
   ```
5. **View the HTML test report:**
   ```bash
   npx playwright show-report
   ```
