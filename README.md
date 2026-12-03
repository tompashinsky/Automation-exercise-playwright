# End-to-End Test Automation Framework (Playwright + TypeScript)

An automated testing portfolio project built with **Playwright** and **TypeScript**, targeting the [Automation Exercise](https://automationexercise.com) e-commerce platform. The framework demonstrates scalable UI and API test automation using industry best practices.

## 🚀 Key Highlights & Engineering Solutions
* **Page Object Model (POM):** Clean separation between page locators/actions (`pages/`) and test assertions (`tests/`) for maximum maintainability.
* **Hybrid API + UI Testing:** Uses Playwright's `APIRequestContext` (`api/UserApi.ts`) to create test users via REST API prior to UI execution and clean them up afterward (fast setup & teardown).
* **Network-Level Ad & Tracker Blocking:** Custom Playwright fixture (`fixtures/baseTest.ts`) that intercepts and aborts third-party ad/tracker requests (`page.route`) to prevent flaky tests and pop-up overlays.
* **Stability & Performance Optimization:** Configured `domcontentloaded` navigation strategy, sequential execution (`workers: 1`), and automatic retries to handle external demo server spikes.
* **Dynamic Test Data:** Timestamp-based user data generator (`utils/dataGenerator.ts`) ensuring unique test data on every run without collisions.
* **CI/CD Integration:** Automated test execution on every push/PR to `main` via **GitHub Actions**, with automatic HTML report and screenshot artifact uploads.

## 📁 Project Structure
```text
├── .github/workflows/   # GitHub Actions CI pipeline configuration
├── api/                 # API client classes for backend setup/teardown & REST tests
├── fixtures/            # Custom Playwright fixtures (ad & tracker blocker)
├── pages/               # Page Object Model (POM) classes
├── tests/               # E2E UI, Hybrid API+UI, and REST API test specs
├── utils/               # Helper utilities, sample files, and dynamic data generators
├── playwright.config.ts # Global Playwright configuration
└── tsconfig.json        # TypeScript compiler configuration
```

## 🧪 Covered Test Scenarios (16 E2E & API Tests)

### UI & End-to-End Flows
1. **Negative Authentication:** Verifies proper error messaging when logging in with invalid credentials.
2. **User Registration (E2E):** Completes full account creation with dynamic user data and verifies logged-in state.
3. **Duplicate Email Validation (Negative Signup):** Ensures proper error alert when registering with an already existing email address.
4. **User Logout:** Verifies full session termination and redirection back to the login screen.
5. **Product Search:** Searches for catalog items and validates matching results.
6. **Category Filtering:** Filters catalog by category hierarchy (`Women -> Dress`) and validates filtered results.
7. **Brand Filtering:** Filters catalog by brand (`Polo`) and validates brand-specific product listings.
8. **Product Review Submission:** Navigates to product details page and validates customer review submission.
9. **Full Purchase & Invoice Download (E2E):** Adds product to cart, completes checkout/payment flow, verifies order confirmation, and validates invoice file download.
10. **Contact Us & File Upload:** Submits inquiry form with local file attachment (`setInputFiles`) and handles native browser confirmation dialogs.
11. **Cart Management (Multiple Items):** Adds multiple distinct products to the cart and verifies accurate item counts.
12. **Cart Clearing:** Dynamically removes all items from the cart and validates empty state messaging.

### Hybrid & REST API Flows
13. **Hybrid API + UI Lifecycle:** Creates a user via `POST /api/createAccount`, logs in through the browser UI, and deletes the user via `DELETE /api/deleteAccount`.
14. **API Product Catalog (`GET`):** Validates `200 OK` status and JSON object schema (`id`, `name`, `price`, `category`) for all products.
15. **API Product Search (`POST`):** Queries products directly via REST endpoint and validates matching results.
16. **API Negative Validation (`POST`):** Verifies `400 Bad Request` error response when required search parameters are omitted.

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
