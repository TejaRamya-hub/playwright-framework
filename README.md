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
