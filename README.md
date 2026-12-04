# Ecommerce JavaScript Automation

A learning and portfolio project built with Playwright Test, JavaScript, and the Page Object Model (POM). Tests run against a separate local ecommerce practice application.

## Current status

- **Login and authentication:** 14 automated tests; full suite previously passed in Chromium.
- **Search:** 7 automated tests; all 7 passed together in Chromium.
- **Cart:** 13 automated tests; full suite reported passed in Chromium.
- **Delivery:** 17 automated tests covering valid details, required fields, PIN/mobile validation, character restrictions, leading zeros, and correction flows.
- **Total implemented:** 51 automated tests.
- **Pending:** Order Review, Confirmation, and end-to-end coverage.

The planned application baseline contains 55 scenarios. Login route variations expand one baseline scenario into four executable tests.

## Technology

- JavaScript with ES modules and regular async functions
- Playwright Test (supplied lockfile version: 1.65.1)
- Page Object Model
- HTML reports, screenshots, traces, and videos
- Git and GitHub

## Project structure

| Path                   | Purpose                                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------- |
| `pages/LoginPage.js`   | Login locators and reusable navigation/login actions                                                       |
| `pages/ProductPage.js` | Product search locator and reusable search action                                                          |
| `pages/DeliveryPage.js` | Delivery form locators and reusable delivery actions                                                      |
| `tests/login1.spec.js` | Login, authentication, protected routes, and logout tests                                                  |
| `tests/cart.spec.js`   | Thirteen Cart tests for quantities, pricing, removal, and Checkout                                         |
| `tests/search.spec.js` | Seven product search tests                                                                                 |
| `tests/delivery.spec.js` | Delivery validation and successful checkout continuation tests                                           |
| `playwright.config.js` | Browser, base URL, reporting, and execution settings                                                       |
| `package.json`         | Project metadata and dependencies                                                                          |
| `package-lock.json`    | Locked dependency versions                                                                                 |
| `.gitignore`           | Excludes dependencies and generated artifacts                                                              |
| `AGENTS.md`            | Repository instructions for supported AI assistants, including tutoring, coding conventions, and approvals |
| `README.md`            | Setup, execution, coverage, and framework documentation                                                    |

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

# Cart suite
npx playwright test tests/cart.spec.js

# Search suite
npx playwright test tests/search.spec.js

# Delivery suite
npx playwright test tests/delivery.spec.js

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

## Cart coverage

| TCID         | Test Scenario                | Expected Outcome                                                                       |
| ------------ | ---------------------------- | -------------------------------------------------------------------------------------- |
| TC-CART-001  | Add Backpack Bag             | Controls appear, quantity and badge show 1                                             |
| TC-CART-002  | Product details in Cart      | Quantity 1, unit price, subtotal and total ₹500                                        |
| TC-CART-003  | Increase 1 to 2              | Quantity and badge 2, subtotal and total ₹1,000                                        |
| TC-CART-004  | Increase 4 to 5              | Increase enabled at 4 and disabled at 5, quantity and badge 5, totals ₹2,500           |
| TC-CART-005  | Decrease 5 to 4              | Increase enabled again, quantity and badge 4, totals ₹2,000                            |
| TC-CART-006  | Decrease 2 to 1              | Product remains, quantity and badge 1, totals ₹500                                     |
| TC-CART-007  | Remove from Products         | Add button returns after decreasing quantity 1                                         |
| TC-CART-007B | Remove from Cart             | Row and badge disappear, empty message appears, Continue Shopping returns to Products  |
| TC-CART-008  | Two products and three units | Quantities 2 and 1, badge 3, subtotals ₹1,000 and ₹399, total ₹1,399                   |
| TC-CART-009  | Remove one product           | T-Shirt remains at quantity 1, badge 1, subtotal and total ₹399                        |
| TC-CART-010  | Remove last item             | Empty message appears, row and badge disappear, Checkout disabled                      |
| TC-CART-011  | Continue Shopping            | Returns to Products with Add available                                                 |
| TC-CART-012  | Checkout populated Cart      | Quantity 1 and total ₹500, enabled Checkout opens /#/checkout and five delivery fields |

## Delivery coverage

| TCID          | Test Scenario                                      | Expected Outcome                                                        |
| ------------- | -------------------------------------------------- | ----------------------------------------------------------------------- |
| TC-DEL-001    | Valid delivery details                            | Valid details open the Order Review page                                |
| TC-DEL-002    | All delivery fields empty                         | All required-field messages appear                                      |
| TC-DEL-003A-E | Individual required field validation              | Each empty field shows its specific required-field message              |
| TC-DEL-004    | PIN code shorter than 6 digits                    | Exactly-6-digits validation message appears                             |
| TC-DEL-005    | PIN code with exactly 6 digits                    | Valid PIN continues to Order Review                                     |
| TC-DEL-006    | PIN code longer than 6 digits                     | Exactly-6-digits validation message appears                             |
| TC-DEL-007    | 9-digit mobile number                             | Exactly-10-digits validation message appears                            |
| TC-DEL-008    | 10-digit mobile number                            | Valid mobile number continues to Order Review                           |
| TC-DEL-009    | 11-digit mobile number                            | Exactly-10-digits validation message appears                            |
| TC-DEL-010    | Type letters and special characters               | PIN and Mobile Number fields remain empty                               |
| TC-DEL-011    | Paste mixed characters                            | Pasted mixed input is rejected in both fields                           |
| TC-DEL-012    | Leading zeros in valid values                     | PIN and Mobile Number preserve their leading zeros                      |
| TC-DEL-013    | Correct invalid values                            | Corrected values clear validation and open Order Review                 |

## AI assistant instructions

`AGENTS.md` in the repository root guides AI tools that support this instruction file.

- Act as a Playwright tutor and code reviewer.
- Use JavaScript, regular functions, and `async function ({ page })` for tests.
- Give hints first and let the learner write the code. Provide full solutions when requested.
- Follow the existing project structure and module style.
- Keep reusable locators and actions in page objects, with scenarios and assertions in spec files.
- Prefer reliable locators and Playwright assertions. Avoid fixed waits and preserve assertion strength.
- Teach one scenario at a time and review each attempt before continuing.
- Ask before editing files, installing dependencies, committing, or pushing. An explicit user request can authorize those actions.

Support and automatic discovery depend on the AI tool. These instructions describe the assistant workflow. Playwright execution is controlled by the test code and configuration.

## Framework decisions

- Page objects hold locators and reusable actions; specs define scenarios and assertions.
- Login tests open Login in `beforeEach`; Search and Cart tests open Login and authenticate in `beforeEach`.
- Each test receives its own isolated browser context and page.
- `baseURL` supports relative navigation such as `page.goto('/#/cart')`.
- Native alerts use dialog handlers registered before the triggering action.
- Inline validation messages use page locators.
- Password masking is checked through the input's HTML type.
- Search uses a reusable `searchProduct(productName)` method.
- `fill()` replaces the search value; `pressSequentially()` appends characters for live-search testing.
- Delivery fields use the reusable `DeliveryPage` locators and keyboard or fill actions.
- Clipboard paste restrictions are tested with Playwright clipboard permissions and `Control+V`.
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

- Expand Delivery validation beyond the current 17 scenarios
- Implement Order Review and Confirmation tests
- Complete the end-to-end purchase scenario
- Organize reusable test data when repetition warrants it
- Extend page objects as new flows are automated
- Review artifacts and practise debugging
- Configure and validate GitHub Actions with an available application server
- Expand browser coverage after Chromium validation

GitHub Actions execution has not been verified. CI must provide the separate practice application before this localhost-based suite can run successfully.
