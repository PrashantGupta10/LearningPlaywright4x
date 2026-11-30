# LearningPlaywright4x

Playwright practice project with TypeScript examples and browser tests.

## Requirements

- Node.js
- npm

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

By default, Playwright discovers test files named `*.spec.ts` or `*.test.ts` under `tests`. A file with another name, such as `02_multiple_context.ts` or `03_normal_pw.ts`, is not automatically included. Those files currently launch a browser directly rather than declaring tests with `test(...)`, so renaming them alone will not make them runnable by the test runner.

## Project layout

| Path | Description |
| --- | --- |
| `playwright.config.ts` | Playwright configuration; currently runs tests in Chromium |
| `tests/01_example.spec.ts` | Example Playwright test |
| `tests/04_tta-verify.spec.ts` | Navigation practice test |
| `tests/example.spec.ts` | Example tests for the Playwright website |
| `tests/02_multiple_context.ts` | Standalone multiple-browser-context example |
| `tests/03_normal_pw.ts` | Standalone browser and page example |

Playwright HTML reports are written to `playwright-report/`; test results are written to `test-results/`.
