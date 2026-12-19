# Playwright Automation Framework

A web UI test automation framework built using Playwright and TypeScript.

This project demonstrates automated browser testing, Page Object Model (POM), cross-browser execution, reporting, and failure diagnostics.

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Git and GitHub

## Features

- Cross-browser testing using Chromium, Firefox and WebKit
- Page Object Model (POM) foundation
- Parallel test execution
- HTML test reporting
- Screenshots on test failures
- Video retention on test failures
- Trace collection on the first retry
- Configurable retry mechanism
- Git version control

## Project Structure

```text
playwright-automation-framework/
|
|-- pages/
|   |-- LoginPage.ts
|
|-- tests/
|   |-- login.spec.ts
|
|-- playwright.config.ts
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- LICENSE
|-- README.md
```

Additional folders created locally for future development:

- fixtures/
- utils/
- testData/

These folders will be added to GitHub when they contain implementation files.

## Prerequisites

Install:

- Node.js
- npm
- Git

Verify installation:

```bash
node -v
npm -v
git --version
```

## Installation

Clone the repository:

```bash
git clone https://github.com/Mayank-Joshi-abc/playwright-automation-framework.git
```

Navigate to the project:

```bash
cd playwright-automation-framework
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Test Execution

Run all tests:

```bash
npx playwright test
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run tests in Firefox:

```bash
npx playwright test --project=firefox
```

Run tests in WebKit:

```bash
npx playwright test --project=webkit
```

Run a specific test:

```bash
npx playwright test login.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

List available tests:

```bash
npx playwright test --list
```

## HTML Reporting

The framework uses Playwright's built-in HTML reporter.

After test execution, open the report:

```bash
npx playwright show-report
```

Reports are generated in:

```text
playwright-report/
```

## Screenshots and Videos

The framework uses the following configuration:

```typescript
use: {
  headless: true,
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'on-first-retry',
}
```

Screenshots and videos are retained for failed test executions.

Test artifacts are stored in the `test-results/` directory.

## Page Object Model

Page Object Model separates page-related functionality from test cases.

Current implementation:

```text
pages/LoginPage.ts
```

This class contains the browser navigation method used by the sample test.

Future enhancements will introduce reusable page locators and application-specific interactions.

## Current Test Coverage

The framework currently contains a sample test that:

1. Navigates to the Playwright website.
2. Validates the page title.
3. Executes across Chromium, Firefox and WebKit.

## CI/CD Integration

GitHub Actions integration is planned.

Future implementation will support:

- Automated execution on GitHub pushes
- Pull request validation
- Test reports as workflow artifacts
- Cross-browser execution in CI

## Planned Enhancements

- Complete Page Object Model implementation
- Custom Playwright fixtures
- Reusable utility functions
- External test data management
- Environment configuration
- GitHub Actions CI/CD
- API automation

## Author

**Mayank Joshi**

QA Automation Engineer

GitHub: https://github.com/Mayank-Joshi-abc

## License

This project is licensed under the MIT License.
See the LICENSE file for details.