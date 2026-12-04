import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { ProductPage } from "../pages/ProductPage.js";
import { DeliveryPage } from "../pages/DeliveryPage.js";

test("TC-E2E-001 — Complete a purchase from login through confirmation.", async function ({
  page,
}) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login("admin@local.com", "Admin123#");

  await expect(
    page.getByRole("heading", { name: "Products", exact: true }),
  ).toBeVisible();

  const productPage = new ProductPage(page);
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", { name: "Backpack Bag", exact: true }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page
    .getByLabel("Increase Backpack Bag quantity", { exact: true })
    .click();

  await productPage.searchProduct("Cotton T-Shirt");
  await expect(
    page.getByRole("heading", { name: "Cotton T-Shirt", exact: true }),
  ).toBeVisible();
  await page.getByLabel("Add Cotton T-Shirt to cart", { exact: true }).click();

  await page.getByLabel("Cart", { exact: true }).click();
  await expect(page).toHaveURL("/#/cart");

  const backpackCartRow = page.getByTestId("cart-row-P001");
  const shirtCartRow = page.getByTestId("cart-row-P003");
  await expect(backpackCartRow.getByRole("cell").nth(0)).toHaveText(
    "Backpack Bag",
  );
  await expect(page.getByTestId("quantity-P001")).toHaveText("2");
  await expect(shirtCartRow.getByRole("cell").nth(0)).toHaveText(
    "Cotton T-Shirt",
  );
  await expect(page.getByTestId("quantity-P003")).toHaveText("1");
  await expect(page.getByTestId("cart-badge")).toHaveText("3");
  await expect(page.getByTestId("cart-total")).toHaveText("₹1,399");

  await page.getByRole("button", { name: "Checkout", exact: true }).click();
  await expect(page).toHaveURL("/#/checkout");

  const deliveryPage = new DeliveryPage(page);
  await deliveryPage.fillDeliveryDetails(
    "Test User",
    "123 Main St",
    "Bengaluru",
    "560001",
    "9876543210",
  );
  await deliveryPage.continueToReview();

  await expect(page).toHaveURL("/#/review");
  await expect(
    page.getByRole("heading", { name: "Order Review", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Full name: Test User", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Address: 123 Main St", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("City: Bengaluru", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("PIN code: 560001", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Mobile number: 9876543210", { exact: true }),
  ).toBeVisible();

  const backpackReviewRow = page
    .getByRole("row")
    .filter({ hasText: "Backpack Bag" });
  const shirtReviewRow = page
    .getByRole("row")
    .filter({ hasText: "Cotton T-Shirt" });
  await expect(backpackReviewRow.getByRole("cell").nth(2)).toHaveText("2");
  await expect(backpackReviewRow.getByRole("cell").nth(3)).toHaveText("₹1,000");
  await expect(shirtReviewRow.getByRole("cell").nth(2)).toHaveText("1");
  await expect(shirtReviewRow.getByRole("cell").nth(3)).toHaveText("₹399");
  await expect(
    page.getByText("Order total: ₹1,399", { exact: true }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page).toHaveURL("/#/confirmation");
  await expect(
    page.getByText("Order placed successfully.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("order-id")).toHaveText(/\S+/);
  await expect(
    page.getByText("Final total: ₹1,399", { exact: true }),
  ).toBeVisible();
});
