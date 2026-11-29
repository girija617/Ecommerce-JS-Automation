import { test, expect } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage.js";
import { LoginPage } from "../pages/LoginPage.js";

test.beforeEach(async function ({ page }) {
  // Start each test with a signed-in user so cart actions are available.
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login("admin@local.com", "Admin123#");
});

test("TC-CART-001 — Add Backpack Bag to the cart.", async function name({
  page,
}) {
  const productPage = new ProductPage(page);

  // Find the product and add it, then confirm the quantity controls appear.
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await expect(page.locator("div.quantity")).toHaveCount(1);
  await expect(
    page.getByLabel("Increase Backpack Bag quantity", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByLabel("Decrease Backpack Bag quantity", { exact: true }),
  ).toBeVisible();

  // Verify the product quantity and header cart badge both show one item.
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  await expect(page.getByTestId("cart-badge")).toHaveText("1");
});

test("TC-CART-002 — Added product appears correctly in Cart.", async function name({
  page,
}) {
  const productPage = new ProductPage(page);

  // Add Backpack Bag, then open the cart to check its displayed details.
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page.getByLabel("Cart").click();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();

  // The cart row should show quantity one, a unit price of ₹500, and a ₹500 total.
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");

  await expect(
    page.getByTestId("cart-row-P001").getByRole("cell").nth(1),
  ).toHaveText("₹500");
  await expect(
    page.getByTestId("cart-row-P001").getByRole("cell").nth(3),
  ).toHaveText("₹500");

  await expect(page.getByTestId("cart-total")).toHaveText("₹500");
});

test("TC-CART-003 — Increase product quantity from 1 to 2.", async function name({
  page,
}) {
  const productPage = new ProductPage(page);
  // Add Backpack Bag to the cart and open the Cart view.
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();

  // Confirm the initial quantity in the cart is 1.
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  // Increase the quantity to 2 and verify the updated pricing and cart badge.
  await page.getByLabel("Increase Backpack Bag quantity").click();
  await expect(page.getByTestId("quantity-P001")).toHaveText("2");
  await expect(
    page.getByTestId("cart-row-P001").getByRole("cell").nth(1),
  ).toHaveText("₹500");
  await expect(
    page.getByTestId("cart-row-P001").getByRole("cell").nth(3),
  ).toHaveText("₹1,000");

  await expect(page.getByTestId("cart-total")).toHaveText("₹1,000");
  await expect(page.getByTestId("cart-badge")).toHaveText("2");
});
test("TC-CART-004 – Increase quantity from 4 to the maximum of 5.", async function name({
  page,
}) {
  // Add Backpack Bag to the cart and open the Cart view.
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();

  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();

  // Confirm the initial quantity in the cart is 1.
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  let qty = 1;

  // Increase the quantity from 1 to 4, then verify it reaches 4.
  for (; qty < 4; qty++) {
    await page.getByLabel("Increase Backpack Bag quantity").click();
  }

  //Verify the quantity in the cart is 4.
  await expect(page.getByTestId("quantity-P001")).toHaveText("4");

  //Verify that the increase button is enabled
  await expect(page.getByLabel("Increase Backpack Bag quantity")).toBeEnabled();

  // Increase once more to reach the maximum of 5 and verify the button disables.
  await page.getByLabel("Increase Backpack Bag quantity").click();

  await expect(page.getByTestId("cart-badge")).toHaveText("5");

  //Verify that the increase button is disabled after reaching the maximum quantity
  await expect(
    page.getByLabel("Increase Backpack Bag quantity"),
  ).toBeDisabled();

  await expect(page.getByTestId("quantity-P001")).toHaveText("5");

  // Verify the line subtotal and cart total both update to ₹2,500.
  await expect(
    page.getByTestId("cart-row-P001").getByRole("cell").nth(3),
  ).toHaveText("₹2,500");

  await expect(page.getByTestId("cart-total")).toHaveText("₹2,500");
});

test("TC-CART-005 — Decrease quantity from 5 to 4.", async function name({
  page,
}) {
  // Add Backpack Bag to the cart and open the Cart view.
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();

  // Confirm the initial quantity in the cart is 1.
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  let qty = 1;
  // Increase the quantity from 1 to 5.
  for (; qty < 5; qty++) {
    await page.getByLabel("Increase Backpack Bag quantity").click();
  }
  // Verify the quantity in the cart is 5.
  await expect(page.getByTestId("quantity-P001")).toHaveText("5");
  // Verify that the increase button is disabled after reaching the maximum quantity.
  await expect(
    page.getByLabel("Increase Backpack Bag quantity"),
  ).toBeDisabled();
  // Decrease the quantity from 5 to 4 and confirm the increase button is re-enabled.
  await page.getByLabel("Decrease Backpack Bag quantity").click();
  await expect(page.getByTestId("quantity-P001")).toHaveText("4");
  await expect(page.getByLabel("Increase Backpack Bag quantity")).toBeEnabled();
  // Verify the line subtotal and cart total both update to ₹2,000.
  await expect(
    page.getByTestId("cart-row-P001").getByRole("cell").nth(3),
  ).toHaveText("₹2,000");
  await expect(page.getByTestId("cart-total")).toHaveText("₹2,000");
  await expect(page.getByTestId("cart-badge")).toHaveText("4");
});

test("TC-CART-006 — Decrease quantity from 2 to 1.", async function ({ page }) {
  const productPage = new ProductPage(page);

  // Search for Backpack Bag, add it to the cart, and open the Cart view.
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();

  // Confirm the initial quantity is 1, then increase it to 2.
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  await page
    .getByLabel("Increase Backpack Bag quantity", { exact: true })
    .click();
  await expect(page.getByTestId("quantity-P001")).toHaveText("2");
  await expect(page.getByTestId("cart-badge")).toHaveText("2");

  // Decrease the quantity back to 1 and verify pricing and badge revert.
  await page
    .getByLabel("Decrease Backpack Bag quantity", { exact: true })
    .click();
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();

  await expect(
    page.getByTestId("cart-row-P001").getByRole("cell").nth(1),
  ).toHaveText("₹500");
  await expect(
    page.getByTestId("cart-row-P001").getByRole("cell").nth(3),
  ).toHaveText("₹500");
  await expect(page.getByTestId("cart-total")).toHaveText("₹500");
  await expect(page.getByTestId("cart-badge")).toHaveText("1");
});

test("TC-CART-007 — Decreasing quantity from 1 removes the product from product page.", async function ({
  page,
}) {
  const productPage = new ProductPage(page);

  // Search for Backpack Bag, add it to the cart, and open the Cart view.
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  // Decrease the quantity from 1 to 0.
  await page.getByLabel("Decrease Backpack Bag quantity").click();
  await expect(page.getByLabel("Add Backpack Bag to cart")).toBeVisible();
});
test("TC-CART-007B — Remove a product from Cart page", async function ({
  page,
}) {
  const productPage = new ProductPage(page);

  // Search for Backpack Bag, add it to the cart, and open the Cart view.
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  await expect(page.getByTestId("cart-badge")).toHaveText("1");

  // Remove the product from the cart.
  await page.getByLabel("Decrease Backpack Bag quantity").click();
  await expect(
    page.getByText("Your cart is empty.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("cart-row-P001")).not.toBeVisible();
  await expect(page.getByTestId("cart-badge")).not.toBeVisible();
  await page.getByText("Continue Shopping").click();
  await expect(page.getByLabel("Add Backpack Bag to cart")).toBeVisible();
});

test("TC-CART-008 — Verify quantities and totals for two products.", async function ({
  page,
}) {
  const productPage = new ProductPage(page);

  await productPage.searchProduct("Backpack Bag");
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page
    .getByLabel("Increase Backpack Bag quantity", { exact: true })
    .click();

  await productPage.searchProduct("Cotton T-Shirt");
  await page.getByLabel("Add Cotton T-Shirt to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();

  await expect(
    page.getByRole("cell", { name: "Backpack Bag", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Cotton T-Shirt", exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("quantity-P001")).toHaveText("2");
  await expect(page.getByTestId("quantity-P003")).toHaveText("1");
  await expect(page.getByTestId("cart-badge")).toHaveText("3");
  await expect(
    page.getByTestId("cart-row-P001").getByRole("cell").nth(3),
  ).toHaveText("₹1,000");
  await expect(
    page.getByTestId("cart-row-P003").getByRole("cell").nth(3),
  ).toHaveText("₹399");
  await expect(page.getByTestId("cart-total")).toHaveText("₹1,399");
});

test("TC-CART-009 — Removing one product preserves the other and updates totals.", async function ({
  page,
}) {
  const productPage = new ProductPage(page);

  await productPage.searchProduct("Backpack Bag");
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page
    .getByLabel("Increase Backpack Bag quantity", { exact: true })
    .click();

  await productPage.searchProduct("Cotton T-Shirt");
  await page.getByLabel("Add Cotton T-Shirt to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();

  await expect(
    page.getByRole("cell", { name: "Backpack Bag", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Cotton T-Shirt", exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("cart-badge")).toHaveText("3");

  await expect(page.getByTestId("cart-total")).toHaveText("₹1,399");

  await page.getByLabel("Decrease Backpack Bag quantity").click();
  await page.getByLabel("Decrease Backpack Bag quantity").click();
  await expect(page.getByTestId("cart-row-P001")).not.toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Cotton T-Shirt", exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("quantity-P003")).toHaveText("1");
  await expect(page.getByTestId("cart-badge")).toHaveText("1");
  await expect(
    page.getByTestId("cart-row-P003").getByRole("cell").nth(3),
  ).toHaveText("₹399");
  await expect(page.getByTestId("cart-total")).toHaveText("₹399");
});

test("TC-CART-010 — Removing the last item displays the empty-cart state", async function ({
  page,
}) {
  const productPage = new ProductPage(page);

  // Search for Backpack Bag, add it to the cart, and open the Cart view.
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  await expect(page.getByTestId("cart-badge")).toHaveText("1");

  // Remove the product from the cart.
  await page.getByLabel("Decrease Backpack Bag quantity").click();
  await expect(
    page.getByText("Your cart is empty.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("cart-row-P001")).not.toBeVisible();
  await expect(page.getByTestId("cart-badge")).not.toBeVisible();
  await expect(page.getByText("Continue Shopping")).toBeVisible();
  await expect(page.getByRole("button", { name: "Checkout" })).toBeDisabled();
});

test("TC-CART-011 — Continue Shopping returns to Products", async function ({
  page,
}) {
  const productPage = new ProductPage(page);

  // Search for Backpack Bag, add it to the cart, and open the Cart view.
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  await expect(page.getByTestId("cart-badge")).toHaveText("1");

  // Remove the product from the cart.
  await page.getByLabel("Decrease Backpack Bag quantity").click();
  await expect(
    page.getByText("Your cart is empty.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("cart-row-P001")).not.toBeVisible();
  await expect(page.getByTestId("cart-badge")).not.toBeVisible();
  await expect(page.getByRole("button", { name: "Checkout" })).toBeDisabled();
  await page.getByText("Continue Shopping").click();
  await expect(page.getByLabel("Add Backpack Bag to cart")).toBeVisible();
});

test("TC-CART-012 — Add Backpack Bag to the cart.", async function ({ page }) {
  const productPage = new ProductPage(page);

  // Find the product and add it, then confirm the quantity controls appear.
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByLabel("Add Backpack Bag to cart", { exact: true }).click();
  await page.getByLabel("Cart", { exact: true }).click();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();

  // Confirm the initial quantity is 1
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  await expect(page.getByTestId("cart-total")).toHaveText("₹500");

  await expect(page.getByRole("button", { name: "Checkout" })).toBeEnabled();
  await page.getByRole("button", { name: "Checkout" }).click();
  await expect(page).toHaveURL("/#/checkout");
  await expect(page.getByLabel("Full name")).toBeVisible();
  await expect(page.getByLabel("Address")).toBeVisible();
  await expect(page.getByLabel("City")).toBeVisible();
  await expect(page.getByLabel("PIN Code")).toBeVisible();
  await expect(page.getByLabel("Mobile Number")).toBeVisible();
});
