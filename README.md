[![Playwright Tests](https://github.com/BenAflix/playwright-qa-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/BenAflix/playwright-qa-portfolio/actions/workflows/playwright.yml)

# Playwright QA Automation Portfolio

A UI and API test automation project built with Playwright and TypeScript. The project demonstrates practical QA automation skills through automated testing of an e-commerce demo application and a REST API.

## Tech Stack

- Playwright Test
- TypeScript
- Node.js
- npm
- Git and GitHub
- GitHub Actions
- JSONPlaceholder REST API

## Test Applications

**UI:** [SauceDemo](https://www.saucedemo.com/)

**API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

Both applications are used as demonstration environments. No production systems or real customer data are involved.

## Project Structure

```text
playwright-qa-portfolio/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── docs/
│   ├── bug-reports.md
│   ├── test-cases.md
│   └── test-plan.md
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── api/
│   │   └── api.spec.ts
│   └── ui/
│       ├── login.spec.ts
│       ├── products.spec.ts
│       ├── cart.spec.ts
│       └── checkout.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts
```

## Automated Test Coverage

### UI Tests

| Module | Scenarios | Tests |
|---|---|---:|
| Login | Valid login, invalid password, empty credentials | 3 |
| Products | Product listing and sorting | 3 |
| Shopping Cart | Add, remove and display products | 3 |
| Checkout | Complete order, validation, cancel checkout | 3 |
| **Total** | | **12** |

### API Tests

| Method | Scenario | Tests |
|---|---|---:|
| GET | Retrieve all posts | 1 |
| GET | Retrieve a single post | 1 |
| GET | Retrieve a non-existing post | 1 |
| POST | Create a post | 1 |
| PUT | Update a post | 1 |
| DELETE | Delete a post | 1 |
| **Total** | | **6** |

## Design and Testing Approach

- Page Object Model (POM) for UI test maintainability.
- Positive and negative test scenarios.
- Role-based and placeholder-based locators.
- Assertions for URLs, visibility, content and API responses.
- Independent test execution using Playwright fixtures.
- HTML test reporting.
- CI workflow using GitHub Actions.

## Installation

### Prerequisites

- Node.js 24
- npm
- Git

### Setup

Clone the repository:

```bash
git clone https://github.com/BenAflix/playwright-qa-portfolio.git
cd playwright-qa-portfolio
```

Install dependencies:

```bash
npm ci
```

Install Chromium:

```bash
npx playwright install chromium
```

## Running Tests

Run all tests:

```bash
npm test
```

Run Chromium tests:

```bash
npm run test:chromium
```

Run UI tests:

```bash
npm run test:ui
```

Run API tests:

```bash
npm run test:api
```

Open the HTML report:

```bash
npm run report
```

## Test Execution Results

Latest local execution:

- UI tests: 12 passed
- API tests: 6 passed
- Total: 18 passed
- Browser: Chromium

## Continuous Integration

A GitHub Actions workflow is configured to run the Chromium test suite on pushes and pull requests targeting the `main` or `master` branches.

The workflow installs dependencies, installs Chromium, executes the tests and uploads the Playwright HTML report as an artifact.

## Documentation

Additional project documentation is available in the `docs/` directory:

- Test Plan
- Test Cases
- Bug Reports

## Limitations

- SauceDemo and JSONPlaceholder are demonstration environments.
- JSONPlaceholder simulates write operations; POST, PUT and DELETE changes are not persisted.
- The current verified test baseline uses Chromium.
- This project does not perform penetration testing, load testing or real payment processing.

## Author

QA Automation Portfolio Project

Built as a practical demonstration of UI and API test automation using Playwright and TypeScript.
