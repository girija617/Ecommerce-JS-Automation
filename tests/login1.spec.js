import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";

test.beforeEach(async function ({ page }) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
});

test("TC-LOGIN-001: valid user can log in", async function ({ page }) {
  const loginPage = new LoginPage(page);
  await loginPage.login("admin@local.com", "Admin123#");

  await expect(
    page.getByRole("heading", { name: "Products", exact: true }),
  ).toBeVisible();

  await expect(
    page.getByRole("searchbox", { name: "Search products" }),
  ).toBeEnabled();
});

test("TC-LOGIN-002: Invalid user cannot log in with valid email but incorrect password", async function ({
  page,
}) {
  let alertAppeared = false;

  page.once("dialog", async function (dialog) {
    alertAppeared = true;
    expect(dialog.message()).toBe("Wrong password.");
    await dialog.accept();
  });

  const loginPage = new LoginPage(page);
  await loginPage.login("admin@local.com", "Invalid123#");

  expect(alertAppeared).toBe(true);
});

test("TC-LOGIN-003: Invalid user cannot log in with Invalid email but correct password", async function ({
  page,
}) {
  let alertAppeared = false;

  page.once("dialog", async function (dialog) {
    alertAppeared = true;
    expect(dialog.message()).toBe("Please enter a valid email address.");
    await dialog.accept();
  });

  const loginPage = new LoginPage(page);
  await loginPage.login("invalid@local.com", "Admin123#");

  expect(alertAppeared).toBe(true);
  await expect(page).toHaveURL(/#\/login$/);
});
test("TC-LOGIN-004: Invalid user cannot log in with Invalid email and invalid password", async function ({
  page,
}) {
  let alertAppeared = false;

  page.once("dialog", async function (dialog) {
    alertAppeared = true;
    expect(dialog.message()).toBe("Please enter a valid email address.");
    await dialog.accept();
  });

  const loginPage = new LoginPage(page);
  await loginPage.login("invalid@local.com", "Invalid123#");

  expect(alertAppeared).toBe(true);
  await expect(page).toHaveURL(/#\/login$/);
});

test("TC-LOGIN-005: User cannot log in with empty email and valid password", async function ({
  page,
}) {
  const loginPage = new LoginPage(page);
  await loginPage.login("", "Admin123#");

  await expect(
    page.getByText("Email is required.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL(/#\/login$/);
});

test("TC-LOGIN-006: User cannot log in with valid email and empty password", async function ({
  page,
}) {
  const loginPage = new LoginPage(page);
  await loginPage.login("admin@local.com", "");

  await expect(
    page.getByText("Password is required.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL(/#\/login$/);
});

test("TC-LOGIN-007: User cannot log in with empty email and empty password", async function ({
  page,
}) {
  const loginPage = new LoginPage(page);
  await loginPage.login("", "");

  await expect(
    page.getByText("Email is required.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Password is required.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL(/#\/login$/);
});

test("TC-LOGIN-008: Password Masking validation", async function ({ page }) {
  const loginPage = new LoginPage(page);
  await loginPage.passwordInput.fill("Admin123#");
  await expect(loginPage.passwordInput).toHaveAttribute("type", "password");
});

test("TC-LOGIN-009A: Restricted access to Protected Page while logged out", async function ({
  page,
}) {
  await page.goto("/#/cart");
  await expect(page).toHaveURL("/#/login");
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
});

test("TC-LOGIN-009B: logged-out user cannot access Products", async function ({
  page,
}) {
  const loginPage = new LoginPage(page);
  await page.goto("/#/products");
  await expect(page).toHaveURL("/#/login");
  await expect(loginPage.loginButton).toBeVisible();
});

test("TC-LOGIN-009C: logged-out user cannot access Checkout", async function ({
  page,
}) {
  const loginPage = new LoginPage(page);
  await page.goto("/#/checkout");
  await expect(page).toHaveURL("/#/login");
  await expect(loginPage.loginButton).toBeVisible();
});

test("TC-LOGIN-009D: logged-out user cannot access Order Review", async function ({
  page,
}) {
  const loginPage = new LoginPage(page);
  await page.goto("/#/review");
  await expect(page).toHaveURL("/#/login");
  await expect(loginPage.loginButton).toBeVisible();
});

test("TC-LOGIN-010: valid user can log in and logout", async function ({
  page,
}) {
  const loginPage = new LoginPage(page);
  await loginPage.login("admin@local.com", "Admin123#");

  await expect(
    page.getByRole("heading", { name: "Products", exact: true }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Logout" }).click();
  await expect(page).toHaveURL(/#\/login$/);
  await expect(loginPage.loginButton).toBeVisible();
  await expect(page.getByRole("button", { name: "Logout" })).not.toBeVisible();
});

test("TC-LOGIN-011: valid user can log in and  Navigate to cart and logout", async function ({
  page,
}) {
  const loginPage = new LoginPage(page);
  await loginPage.login("admin@local.com", "Admin123#");

  await expect(
    page.getByRole("heading", { name: "Products", exact: true }),
  ).toBeVisible();
  await page.goto("/#/cart");
  await expect(page).toHaveURL(/#\/cart$/);
  await page.getByRole("button", { name: "Logout" }).click();
  await expect(page).toHaveURL(/#\/login$/);
  await expect(loginPage.loginButton).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/#\/login$/);
  await expect(loginPage.loginButton).toBeVisible();
});
