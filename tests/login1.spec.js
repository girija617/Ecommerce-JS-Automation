import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";

test.beforeEach(async function({ page })  {
  const loginPage = new LoginPage(page);
  await loginPage.open();
});

test("TC-LOGIN-001: valid user can log in", async function ({ page }) {
  const loginPage = new LoginPage(page);
  await loginPage.login("admin@local.com", "Admin123#");
  
await expect(
  page.getByRole("heading", { name: "Products", exact: true })
).toBeVisible();


await expect(page.getByRole('searchbox', { name: 'Search products' })).toBeVisible();

})

test("TC-LOGIN-002: Invalid user cannot log in with valid email but incorrect password", async function ({ page }) {
  const loginPage = new LoginPage(page);
  await loginPage.login("admin@local.com", "Invalid123#");
  //add timeout to wait for the dialog to appear
  await page.waitForTimeout(9000);
  page.once("dialog", async function (dialog) {
        console.log(dialog.message());
        await expect(dialog.message()).toContain("Wrong password.");
        await page.waitForTimeout(10000);
        await dialog.accept();
    });
})

