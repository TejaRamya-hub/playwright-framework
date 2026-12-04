<<<<<<< HEAD
Prerequisites
Node.js 18 or later
Git
Installation
bash
git clone https://github.com/TejaRamya-hub/playwright-framework.git
cd playwright-framework
npm install
npx playwright install
Running Tests
bash
# Run all tests
npx playwright test

# Run only UI tests
npx playwright test tests/ui

# Run only API tests
npx playwright test tests/api

# Run in a specific browser
npx playwright test --project=chromium

# Run in headed mode
npx playwright test --headed

# Debug a test
npx playwright test --debug
Reports

After a run, open the HTML report:

bash
npx playwright show-report

Screenshots, videos and traces are captured on failure to make debugging easier.

Continuous Integration

Tests run on every push and pull request through GitHub Actions (.github/workflows/). The HTML report is uploaded as a build artifact on each run.

What's Covered

UI (Greenfold Market)

Login and authentication flows
Product browsing, search and cart
Form and element interactions

API

GET / POST / PUT / DELETE requests
Status code, response body and schema validation
Request chaining and authentication handling
=======
# Playwright Test Automation Framework

[![Playwright Tests](https://github.com/TejaRamya-hub/playwright-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/TejaRamya-hub/playwright-framework/actions/workflows/playwright.yml)

UI and API test automation built with **Playwright** and **TypeScript**, running automatically on **GitHub Actions**.

## What it tests

- **UI:** [Greenfold Market](https://greenfold-market.netlify.app), a shopping web app I built (React and AngularJS views).
- **API:** [Restful-Booker](https://restful-booker.herokuapp.com), a public practice REST API.

## Tech stack

Playwright, TypeScript, Node.js, GitHub Actions, dotenv

## Framework features

- **Page Object Model:** `LoginPage`, `ShopPage` and `CartPage` keep locators and actions in one place, so tests read like user steps.
- **Custom fixtures:** reusable setup such as `loggedInShop` and `loggedInCart`, so tests don't repeat login or cart steps.
- **Session reuse:** a setup test logs in once and saves the session with `storageState`; every UI test starts already logged in.
- **Seeded test data:** a test writes the cart straight into browser storage instead of clicking through the UI.
- **API tests:** create, read, update and delete bookings, token authentication, and negative cases.
- **Independent tests:** each test creates its own data, so tests can run in any order.
- **Tags and scripts:** `@smoke` tag for a quick run, plus npm scripts for each test group.
- **Continuous integration:** GitHub Actions runs the suite on every push and uploads the HTML report as an artifact.
- **Failure evidence:** screenshots, videos and traces are captured when a test fails.

## Project structure

```
.github/workflows/   GitHub Actions workflow
pages/               page objects (LoginPage, ShopPage, CartPage)
fixtures/            custom Playwright fixtures
utils/               API helpers and test data builders
test-data/           shared constants (product names)
tests/
  auth.setup.ts      logs in once and saves the session
  ui/                browser tests
  api/               API tests
playwright.config.ts projects: setup, chromium, api
.env.example         environment variables the project needs
```

## Prerequisites

- Node.js 20 or later
- Git

## Getting started

1. Clone the repository and open the folder:
   ```bash
   git clone https://github.com/TejaRamya-hub/playwright-framework.git
   cd playwright-framework
   ```
2. Install dependencies and browsers:
   ```bash
   npm install
   npx playwright install
   ```
3. Create your environment file:
   - Copy `.env.example` to `.env`.
   - Fill in the values (see the table below).
4. Run the tests:
   ```bash
   npm test
   ```

### Environment variables

| Variable | What it is |
|---|---|
| `BASE_URL` | Address of the shop under test |
| `API_URL` | Address of the API under test |
| `SHOP_NAME` | Name used when registering the test account |
| `SHOP_EMAIL` | Email of the test account |
| `SHOP_PASSWORD` | Password of the test account |
| `API_USER` | API login user |
| `API_PASSWORD` | API login password |

The `.env` file is ignored by Git and never committed. On GitHub Actions, the secret values come from repository secrets.

## Commands

| Command | What it does |
|---|---|
| `npm test` | Run all tests |
| `npm run test:ui` | Run UI tests only |
| `npm run test:api` | Run API tests only |
| `npm run test:smoke` | Run tests tagged `@smoke` |
| `npm run report` | Open the HTML report |

To watch a test run in a visible browser:

```bash
npx playwright test --headed
```

## What's covered

**UI**
- Register and log in, and the error shown for a wrong password
- Product grid, add to cart, increase and decrease quantity
- Cart contents, free-delivery message, discount code, order placement
- A cart prepared through browser storage

**API**
- GET (list and single booking), POST, PUT and DELETE
- Token authentication
- Negative cases, such as a request without a valid token

## Reports and debugging

After a run, open the HTML report:

```bash
npm run report
```

On GitHub, open the **Actions** tab, choose a run, and download the `playwright-report` artifact. Failed tests include a screenshot, a video and a trace.

## Continuous integration

The workflow in `.github/workflows/playwright.yml` installs dependencies and browsers, runs the full suite, and uploads the HTML report. Credentials are passed in as GitHub repository secrets.
>>>>>>> 76b3a2a (rewrite README)
