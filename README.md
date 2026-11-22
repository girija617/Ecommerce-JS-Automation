# Ecommerce JavaScript Automation

A learning and portfolio project built with Playwright Test, JavaScript, and the Page Object Model (POM). Tests run against a separate local ecommerce practice application.

## Current status

- **Login and authentication:** 14 automated tests; full suite previously passed in Chromium.
- **Search:** 7 automated tests; all 7 passed together in Chromium.
- **Total implemented:** 21 automated tests.
- **Pending:** Cart, Delivery, Order Review, Confirmation, and end-to-end coverage.

The planned application baseline contains 55 scenarios. Login route variations expand one baseline scenario into four executable tests.

## Technology

- JavaScript with ES modules and regular async functions
- Playwright Test (supplied lockfile version: 1.65.1)
- Page Object Model
- HTML reports, screenshots, traces, and videos
- Git and GitHub

## Project structure

| Path                   | Purpose                                                   |
| ---------------------- | --------------------------------------------------------- |
| `pages/LoginPage.js`   | Login locators and reusable navigation/login actions      |
| `pages/ProductPage.js` | Product search locator and reusable search action         |
| `tests/login1.spec.js` | Login, authentication, protected routes, and logout tests |
| `tests/search.spec.js` | Seven product search tests                                |
| `playwright.config.js` | Browser, base URL, reporting, and execution settings      |
| `package.json`         | Project metadata and dependencies                         |
| `package-lock.json`    | Locked dependency versions                                |
| `.gitignore`           | Excludes dependencies and generated artifacts             |
| `README.md`            | Setup, execution, coverage, and framework documentation   |

## Prerequisites

- Node.js 20 or newer, as required by the supplied Playwright package
- npm
- Git
- The separate ecommerce practice application running at http://localhost:3000

The application source is separate from this automation repository. Cloning this repository does not provide the website or start its server.

## Set up on a new computer

```bash
git clone https://github.com/girija617/Ecommerce-JS-Automation.git
cd Ecommerce-JS-Automation
git switch ecommerce-practice
npm ci
npx playwright install chromium
```

These installation steps are for a fresh checkout. An existing working installation does not need to be recreated.

## Start the practice website

In a separate terminal, open the website folder containing `server.cjs` and run:

```bash
node server.cjs
```

Open http://localhost:3000 and keep that terminal running during tests.

The configuration's `webServer` section is commented out, so Playwright does not start the website automatically.

Practice credentials, for this demo only:

| Field    | Value             |
| -------- | ----------------- |
| Email    | `admin@local.com` |
| Password | `Admin123#`       |

## Run tests

Run commands from the automation project root.

```bash
# All tests
npx playwright test

# Login suite
npx playwright test tests/login1.spec.js

# Search suite
npx playwright test tests/search.spec.js

# Search suite with a visible browser
npx playwright test tests/search.spec.js --headed

# One login test selected by ID
npx playwright test tests/login1.spec.js -g "TC-LOGIN-003"

# Debug the search suite
npx playwright test tests/search.spec.js --debug
```

Only Chromium is currently enabled and verified. Firefox and WebKit project definitions are commented out.

## Login coverage

| TCID          | Test Scenario                                     | Expected Outcome                                           |
| ------------- | ------------------------------------------------- | ---------------------------------------------------------- |
| TC-LOGIN-001  | Login with valid credentials                      | Products heading and Search field are visible              |
| TC-LOGIN-002  | Registered email with incorrect password          | “Wrong password.” alert appears                            |
| TC-LOGIN-003  | Unregistered email with the demo account password | Email alert appears; user remains on Login                 |
| TC-LOGIN-004  | Both credentials incorrect                        | Email alert takes priority; user remains on Login          |
| TC-LOGIN-005  | Empty email                                       | “Email is required.” appears; user remains on Login        |
| TC-LOGIN-006  | Empty password                                    | “Password is required.” appears; user remains on Login     |
| TC-LOGIN-007  | Both fields empty                                 | Both required-field messages appear; user remains on Login |
| TC-LOGIN-008  | Enter a password                                  | Input retains `type="password"`                            |
| TC-LOGIN-009A | Access Cart while logged out                      | User redirects to Login; Login button is visible           |
| TC-LOGIN-009B | Access Products while logged out                  | User redirects to Login; Login button is visible           |
| TC-LOGIN-009C | Access Checkout while logged out                  | User redirects to Login; Login button is visible           |
| TC-LOGIN-009D | Access Order Review while logged out              | User redirects to Login; Login button is visible           |
| TC-LOGIN-010  | Log in and log out                                | Login page appears; Logout button is no longer visible     |
| TC-LOGIN-011  | Navigate to Cart, log out, and use browser Back   | Protected access is not restored; Login remains visible    |

The four protected-route variations expand one baseline scenario into four tests. Therefore, 11 baseline Login scenarios correspond to 14 automated tests.

## Search coverage

The following IDs represent the seven Search scenarios; display formatting in test titles may vary.

| TCID          | Test Scenario                                 | Expected Outcome                                                             |
| ------------- | --------------------------------------------- | ---------------------------------------------------------------------------- |
| TC-SEARCH-001 | Search using full product name “Backpack Bag” | Backpack Bag is visible; exactly 1 product card appears                      |
| TC-SEARCH-002 | Search using partial name “Bag”               | Backpack Bag and Travel Bag are visible; exactly 2 cards appear              |
| TC-SEARCH-003 | Search using “Bag”, “bag”, and “BAG”          | Each variation returns the same two products and a count of 2                |
| TC-SEARCH-004 | Enter “B”, then append “a” without Enter      | “B” returns both bags and Steel Water Bottle; “Ba” returns only the two bags |
| TC-SEARCH-005 | Search for “xyz123”                           | “No items found” appears; product card count is 0                            |
| TC-SEARCH-006 | Clear a matching search                       | Product card count changes from 2 to 6                                       |
| TC-SEARCH-007 | Clear a search with no results                | All 6 cards return; “No items found” disappears                              |

## Framework decisions

- Page objects hold locators and reusable actions; specs define scenarios and assertions.
- Login tests open Login in `beforeEach`; Search tests open Login and authenticate in `beforeEach`.
- Each test receives its own isolated browser context and page.
- `baseURL` supports relative navigation such as `page.goto('/#/cart')`.
- Native alerts use dialog handlers registered before the triggering action.
- Inline validation messages use page locators.
- Password masking is checked through the input's HTML type.
- Search uses a reusable `searchProduct(productName)` method.
- `fill()` replaces the search value; `pressSequentially()` appends characters for live-search testing.
- Heading assertions verify product identity; article counts verify the number of product cards.
- Tests use awaited actions and locator assertions instead of fixed sleeps.

## Execution settings

| Setting                 | Configuration                                  |
| ----------------------- | ---------------------------------------------- |
| Test directory          | `./tests`                                      |
| Base URL                | `http://localhost:3000`                        |
| Browser project         | Chromium / Desktop Chrome                      |
| Parallel execution      | `fullyParallel: true`                          |
| Retries                 | 0 locally; 2 when `CI` is set                  |
| Workers                 | Playwright default locally; 1 when `CI` is set |
| Focused tests on CI     | Rejected through `forbidOnly`                  |
| Reporter                | HTML                                           |
| Traces                  | `on`                                           |
| Videos                  | `on`                                           |
| Desired screenshot mode | `on` — every test                              |

## Screenshots

To capture a screenshot after every test, use this setting inside `use` in `playwright.config.js`:

```javascript
screenshot: "on",
```

Remove any `@ts-ignore` associated with the previous invalid value `"only"`.

This captures a screenshot at the end of each test, including passing tests. It does not capture every action.

Confirm that the actual configuration matches this setting and that screenshots appear in the report attachments.

## Reports and investigation

```bash
npx playwright show-report
```

This opens the latest HTML report; it does not rerun tests.

Press Control+C in the report terminal to stop serving it.

| Directory            | Contents                                                                  |
| -------------------- | ------------------------------------------------------------------------- |
| `playwright-report/` | Generated HTML report                                                     |
| `test-results/`      | Test artifacts, including screenshots, traces, and videos where available |

Open attachments through the HTML report. To open a trace directly, substitute its actual path:

```bash
npx playwright show-trace "test-results/<test-folder>/trace.zip"
```

Keep generated directories out of commits:

```gitignore
node_modules/
playwright-report/
test-results/
```

## Troubleshooting

| Symptom                             | Check                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------- |
| Connection refused at localhost     | Start the website server and confirm port 3000 is available               |
| No tests found                      | Run from the project root and check `testDir` and the `.spec.js` filename |
| Browser executable missing          | Run `npx playwright install chromium`                                     |
| Import syntax error                 | Confirm `package.json` contains `"type": "module"`                        |
| Dialog test hangs                   | Register its handler before login and accept or dismiss the dialog        |
| Screenshot setting rejected         | Use `screenshot: "on"` instead of `"only"`                                |
| ProductPage constructor error       | Pass the page fixture: `new ProductPage(page)`                            |
| Count passes despite extra products | Count all product cards rather than only the named product                |

## Next milestones

- Implement Cart tests
- Implement Delivery validation
- Implement Order Review and Confirmation tests
- Complete the end-to-end purchase scenario
- Organize reusable test data when repetition warrants it
- Extend page objects as new flows are automated
- Review artifacts and practise debugging
- Configure and validate GitHub Actions with an available application server
- Expand browser coverage after Chromium validation

GitHub Actions execution has not been verified. CI must provide the separate practice application before this localhost-based suite can run successfully.
