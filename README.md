npm install
npx playwright test

# Playwright Page Object Model Project

This project demonstrates the Playwright testing framework using the Page Object Model (POM) pattern with TypeScript. It covers end-to-end, smoke, priority, positive, and negative scenarios for saucedemo.com.

## Getting Started

1. Install dependencies:
   ```sh
   npm install
   ```
2. Run all tests in Chromium (headless):
   ```sh
   npx playwright test --project=chromium
   ```
3. Run all tests in Chromium (headed):
   ```sh
   npx playwright test --project=chromium --headed
   ```
4. Run only smoke tests:
   ```sh
   npx playwright test --grep @smoke --project=chromium
   ```
5. Run only priority 1 tests:
   ```sh
   npx playwright test --grep @priority1 --project=chromium
   ```

## Project Structure
- `pages/` - Page Object classes (Login, Inventory, Cart, Checkout, etc.)
- `tests/` - Test files (login, inventory, cart, checkout, e2e, etc.)
- `utils/` - Utility functions

## Test Types & Tags
- **Smoke tests**: Marked with `@smoke` for quick health checks
- **Priority 1 tests**: Marked with `@priority1` for critical flows
- **End-to-end**: See `tests/e2e-checkout.spec.ts`
- **Negative/Edge cases**: Included in each relevant spec file

## Example
See `pages/examplePage.ts` and `tests/example.spec.ts` for a sample POM and test.

## How to Contribute
1. Fork the repository and clone it locally.
2. Create a new branch for your feature or bugfix.
3. Add or update tests as needed.
4. Open a pull request with a clear description of your changes.

---
This project is for demonstration and learning purposes using [saucedemo.com](https://www.saucedemo.com/).

---
**Automation & Tooling Credits**

This project was created and automated using:
- [Playwright](https://playwright.dev/) for browser automation and testing
- [Model Context Protocol (MCP)](https://github.com/microsoft/playwright-mcp) for advanced Playwright workflows
- [GitHub Copilot](https://github.com/features/copilot) for AI-powered code generation and productivity
