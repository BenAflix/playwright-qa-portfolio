
# Test Plan — Playwright QA Automation Portfolio

## 1. Project Overview

This project demonstrates UI and API test automation using Playwright and TypeScript.

The project covers an e-commerce application (SauceDemo) and a public REST API (JSONPlaceholder).

## 2. Objectives

- Validate critical e-commerce user journeys.
- Verify login functionality and input validation.
- Test product listing, sorting and shopping cart operations.
- Validate the checkout process.
- Verify REST API responses and HTTP status codes.
- Demonstrate maintainable test automation using Page Object Model.
- Demonstrate automated test execution and reporting.

## 3. Test Scope

### UI Testing — SauceDemo

Application: https://www.saucedemo.com/

Features in scope:
- User authentication
- Product listing
- Product sorting
- Shopping cart
- Adding and removing products
- Checkout
- Checkout validation
- Order confirmation

### API Testing — JSONPlaceholder

API: https://jsonplaceholder.typicode.com/

Features in scope:
- GET all posts
- GET a single post
- GET a non-existing post
- POST a new post
- PUT an existing post
- DELETE a post

## 4. Out of Scope

- Security and penetration testing
- Real payment processing
- Load and performance testing
- Cross-browser execution in the current validated baseline
- Testing production customer data
- Persistent data verification on JSONPlaceholder

## 5. Test Environment

| Component | Technology |
|---|---|
| Operating System | Ubuntu 26.04 LTS (WSL2) |
| Runtime | Node.js |
| Package Manager | npm |
| Language | TypeScript |
| Automation | Playwright Test |
| Browser | Chromium |
| UI Test Application | SauceDemo |
| API Test Application | JSONPlaceholder |
| Version Control | Git |
| CI/CD | GitHub Actions (planned) |

## 6. Test Approach

- Automated UI testing using Playwright.
- API testing using Playwright APIRequestContext.
- Positive and negative test scenarios.
- Assertions for page URLs, visible elements, response status codes and response data.
- Page Object Model for reusable UI interactions.
- Independent test execution with isolated browser contexts.

## 7. Entry Criteria

- Application is accessible.
- Test environment is configured.
- Dependencies are installed.
- Test data is available.

## 8. Exit Criteria

- All planned automated tests execute.
- Test failures are investigated and documented.
- Test results are recorded.
- Project documentation is updated.

## 9. Risks and Limitations

- External demo applications may become unavailable.
- External API behaviour may change.
- Network connectivity may affect test execution.
- JSONPlaceholder simulates write operations; POST, PUT and DELETE do not provide persistent database changes.
- The current verified test baseline uses Chromium only.

## 10. Deliverables

- Playwright UI test suite
- Playwright API test suite
- Page Object Model classes
- Test Plan
- Test Cases
- Bug Reports
- HTML test report
- GitHub Actions workflow
- Project README
