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

Playwright discovers `*.spec.ts` and `*.test.ts` files under `tests/`. Some
examples use external demo sites, and the session-storage test requires a local
`user-session.json` created by `tests/07_Session_Storage/SessionStorage.ts`.
That helper reads `VWO_USER` and `VWO_PASS` from a local `.env` file; neither
the credentials nor the session file should be committed.

List the test cases Playwright discovers:

```powershell
npx playwright test --list
```

Run a specific test file:

```powershell
npx playwright test tests/05_Locator_Commands/12_Project_VWO_Freetrial.spec.ts
npx playwright test tests/06_Playwright_Locators/15_TTA_Cart.login.spec.ts
npx playwright test tests/10_Webtables/25_WT_Pagination.spec.ts
npx playwright test tests/11_Web_Select_DropDown/28_L2_DropDown.spec.ts
```

Open the HTML report after a test run:

```powershell
npx playwright show-report
```

Serve the Allure report after running tests:

```powershell
npm exec -- allure serve .\allure-results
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
| `tests/06_Playwright_Locators/` | Playwright locator practice and Testing Academy cart scenarios |
| `tests/07_Session_Storage/` | Saving and reusing an authenticated browser session |
| `tests/08_CustomReporter/` | Custom reporter and step-attachment examples |
| `tests/09_Multiple_Element_Filter/` | Filtering and interacting with multiple matching elements |
| `tests/10_Webtables/` | Reading, filtering, selecting, and navigating web-table rows |
| `tests/11_Web_Select_DropDown/` | Native and custom dropdown selection examples |
| `tests/12_iframe_Windows/` | Working with iframes, nested frames, framesets, and popup windows |
| `tests/13_JS_Alerts/` | Handling JavaScript alert and prompt dialogs |
| `tests/Practice/` | Additional practice tests |
| `utils/CustomReporter.ts` | Custom reporter that prints test progress and a run summary |

The project scenarios in `tests/05_Locator_Commands/` and `tests/06_Playwright_Locators/` demonstrate element locating, form input, checkbox selection, button clicks, login flows, and error or success message assertions.

The web-table examples include single-row filtering, checkbox selection, row
iteration, and pagination loops. The dropdown examples demonstrate native
`<select>` options, searchable dropdowns, multi-select dropdowns, creatable
options, and asynchronous option loading.

The iframe and window examples practice locating content in frames, navigating
nested frames and framesets, and handling popup pages. The JavaScript dialog
examples demonstrate accepting alerts and prompts and checking the resulting
page content.

Playwright generates an HTML report in `playwright-report/`, Allure results in
`allure-results/`, and a custom HTML report with supporting artifacts in
`tta-report/`. These are generated output folders and are not intended for
version control.

## Test discovery

Playwright discovers files named `*.spec.ts` or `*.test.ts` under `tests/`. Run `npx playwright test --list` to view the tests detected for the current project.

Playwright HTML reports are written to `playwright-report/`; test results are
written to `test-results/`.
