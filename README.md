# Ecommerce JavaScript Automation

A learning and portfolio project built with Playwright Test, JavaScript, and the Page Object Model (POM). Tests run against a separate local ecommerce practice application.

## Current status

The Login module has 14 automated tests, with a reported full-suite result of **14 passed in Chromium**. The wider application has a planned baseline of 55 scenarios; Search, Cart, Delivery, and Order coverage are not yet implemented in this automation suite.

## Technology

- JavaScript with ES module imports/exports and regular async functions
- Playwright Test (lockfile version: 1.65.1)
- Page Object Model
- HTML reports, traces, and videos
- Git and GitHub

## Project structure

| Path | Purpose |
| --- | --- |
| `pages/LoginPage.js` | Login locators and reusable navigation/login actions |
| `tests/login1.spec.js` | Login scenarios and assertions |
| `playwright.config.js` | Test directory, browser, base URL, reporting, and execution settings |
| `package.json` | Project metadata and dependencies |
| `package-lock.json` | Locked dependency versions |
| `.gitignore` | Excludes dependencies and generated artifacts from version control |

## Prerequisites

- Node.js 20 or newer, matching the installed Playwright package's minimum requirement
- npm
- Git
- The separate ecommerce practice website running at `http://localhost:3000`

The application source is separate from this automation repository. Cloning this repository alone does not provide the website or start its server.

## Set up on a new computer

```bash
git clone https://github.com/girija617/Ecommerce-JS-Automation.git
cd Ecommerce-JS-Automation
npm ci
npx playwright install chromium
```

Use the branch containing the automation work. The training checkout currently uses `ecommerce-practice`; if necessary, select it before installing dependencies:

```bash
git switch ecommerce-practice
```

These installation steps are for a fresh checkout; an existing working installation does not need to be recreated.

## Start the practice website

In a separate terminal, open the website folder containing `server.cjs` and run:

```bash
node server.cjs
```

Open `http://localhost:3000` and keep that terminal running during tests. The automation configuration's `webServer` section is currently commented out, so Playwright does not start the website automatically.

Practice credentials (for this demo only):

| Field | Value |
| --- | --- |
| Email | `admin@local.com` |
| Password | `Admin123#` |

## Run tests

Run commands from the automation project root.

```bash
# All tests configured for Chromium
npx playwright test

# Login suite
npx playwright test tests/login1.spec.js

# Login suite with a visible browser
npx playwright test tests/login1.spec.js --headed

# One test selected by its ID
npx playwright test tests/login1.spec.js -g "TC-LOGIN-003"

# Debug the login suite
npx playwright test tests/login1.spec.js --debug
```

Firefox and WebKit project definitions are commented out. They are not part of the currently verified browser coverage.

## Login coverage

| ID | Scenario |
| --- | --- |
| TC-LOGIN-001 | Successful login and Products/Search visibility |
| TC-LOGIN-002 | Registered email with incorrect password |
| TC-LOGIN-003 | Unregistered email with the demo account password |
| TC-LOGIN-004 | Both credentials incorrect; email error takes priority |
| TC-LOGIN-005 | Empty email |
| TC-LOGIN-006 | Empty password |
| TC-LOGIN-007 | Both fields empty |
| TC-LOGIN-008 | Password input uses `type="password"` |
| TC-LOGIN-009A | Logged-out access to Cart redirects to Login |
| TC-LOGIN-009B | Logged-out access to Products redirects to Login |
| TC-LOGIN-009C | Logged-out access to Checkout redirects to Login |
| TC-LOGIN-009D | Logged-out access to Order Review redirects to Login |
| TC-LOGIN-010 | Successful logout |
| TC-LOGIN-011 | Browser Back cannot restore protected access after logout |

The four route variations expand one baseline scenario into four executable tests. Therefore, 11 baseline Login scenarios correspond to 14 automated tests.

## Framework decisions

- Page objects hold locators and reusable actions; specs define scenarios and assert results.
- `beforeEach` opens Login before each test. Each test receives its own isolated browser context and page.
- `baseURL` allows relative navigation such as `page.goto('/#/cart')`.
- Native JavaScript alerts use dialog handlers registered before the triggering action. Inline validation messages use page locators.
- Password masking is checked through the input's HTML type, rather than the exact masking glyph shown by the browser.
- Tests use awaited actions and locator assertions instead of fixed sleeps.

## Execution settings

| Setting | Current configuration |
| --- | --- |
| Test directory | `./tests` |
| Base URL | `http://localhost:3000` |
| Browser project | Chromium / Desktop Chrome profile |
| Parallel execution | `fullyParallel: true` |
| Retries | 0 locally; 2 when `CI` is set |
| Workers | Playwright default locally; 1 when `CI` is set |
| Focused tests on CI | Rejected through `forbidOnly` |
| Reporter | HTML |
| Traces | Every test (`on`) |
| Videos | Every test (`on`) |

## Configuration correction required

The supplied configuration contains `screenshot: "only"` with `@ts-ignore`. `"only"` is not a supported screenshot mode. Before relying on automatic screenshots, replace that setting with:

```javascript
screenshot: "only-on-failure",
```

Remove the corresponding `@ts-ignore`. This README documents the correction; it does not modify the project configuration. Screenshots should not be considered verified until the corrected setting is run.

## Reports and failure investigation

```bash
npx playwright show-report
```

This opens the last HTML report. It does not rerun tests. Press Control+C in the report terminal to stop serving it.

Reports are generated in `playwright-report/`; execution artifacts are normally written under `test-results/`. Traces and videos can be accessed through report attachments where available.

To open a trace directly, substitute the actual trace path:

```bash
npx playwright show-trace "test-results/<test-folder>/trace.zip"
```

Keep these generated directories out of commits:

```gitignore
node_modules/
playwright-report/
test-results/
```

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Connection refused at localhost | Start the website server and confirm port 3000 is available. |
| No tests found | Run from the automation root; verify `testDir` and the `.spec.js` filename. |
| Browser executable missing | Run `npx playwright install chromium` in the project. |
| Import syntax error | Confirm `package.json` contains `"type": "module"`. |
| Dialog test hangs | Register its handler before login and accept or dismiss the dialog. |
| Screenshot setting rejected | Replace `"only"` with `"only-on-failure"`. |

## Next milestones

- Complete Search, Cart, Delivery, Order Review, Confirmation, and end-to-end coverage
- Organize reusable test data when repetition warrants it
- Extend page objects as new flows are automated
- Review failure artifacts and practise debugging
- Review and configure GitHub Actions with an available application server
- Expand browser coverage after validating Chromium

GitHub Actions execution has not been verified. A workflow must provide the separate practice application before this localhost-based suite can run successfully in CI.
