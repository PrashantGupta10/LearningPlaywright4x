# LearningPlaywright4x

Playwright practice project with TypeScript examples and browser tests.

## Requirements

- Node.js
- npm
- Chromium installed for Playwright

## Setup

Install the project dependencies and the Chromium browser:

```powershell
npm install
npx playwright install chromium
```

## Run tests

Run the Playwright test suite:

```powershell
npx playwright test
```

List the test cases Playwright discovers:

```powershell
npx playwright test --list
```

Run a specific test file:

```powershell
npx playwright test tests/05_Locator_Commands/12_Project_VWO_Freetrial.spec.ts
npx playwright test tests/05_Locator_Commands/14_Project_TTA_Student_Login.spec.ts
```

Open the HTML report after a test run:

```powershell
npx playwright show-report
```

## Project layout

| Path | Description |
| --- | --- |
| `playwright.config.ts` | Playwright configuration; runs tests in Chromium |
| `tests/01_Playwright_Basics/` | Basic Playwright tests and browser examples |
| `tests/02_Test_Annotations/` | Test annotations and describe block examples |
| `tests/03_Playwright_Codegen/` | Tests created with Playwright Codegen |
| `tests/04_BCP_Browser_BrowserContext_Page/` | Browser, BrowserContext, and Page examples |
| `tests/05_Locator_Commands/` | Locator commands and VWO, Katalon Cura, and Testing Academy project scenarios |

The project scenarios in `tests/05_Locator_Commands/` demonstrate element locating, form input, checkbox selection, button clicks, login flows, and error or success message assertions.

## Test discovery

Playwright discovers files named `*.spec.ts` or `*.test.ts` under `tests/`. Run `npx playwright test --list` to view the tests detected for the current project.

Playwright HTML reports are written to `playwright-report/`; test results are written to `test-results/`.
