import { test, expect } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage.js";
import { LoginPage } from "../pages/LoginPage.js";
import { DeliveryPage } from "../pages/DeliveryPage.js";
  import { CartPage } from "../pages/CartPage.js";
import { OrderReviewPage } from "../pages/OrderReviewPage.js";

test.beforeEach(async function ({ page }) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login("admin@local.com", "Admin123#");

  const productPage = new ProductPage(page);

  await productPage.searchProduct("Backpack Bag");
  await productPage.addProductToCart("Backpack Bag");

  await productPage.increaseProductQuantity("Backpack Bag");

  await productPage.searchProduct("Cotton T-Shirt");
  await productPage.addProductToCart("Cotton T-Shirt");

  await productPage.openCart();
  await expect(page).toHaveURL("/#/cart");
});

async function openCheckoutWithValidDeliveryDetails(page) {
  const cartPage = new CartPage(page);
  await cartPage.openCheckout();

  const deliveryPage = new DeliveryPage(page);
  await deliveryPage.fillDeliveryDetails(
    "Test User",
    "123 Main St",
    "Bengaluru",
    "560001",
    "9876543210",
  );

  return deliveryPage;
}

test("TC-ORDER-001 — Verify Cart items and pricing before Checkout", async function ({
  page,
}) {
  const backpackRow = page.getByTestId("cart-row-P001");
  const shirtRow = page.getByTestId("cart-row-P003");

  // Verify product names and quantities.
  await expect(backpackRow.getByRole("cell").nth(0)).toHaveText("Backpack Bag");

  await expect(shirtRow.getByRole("cell").nth(0)).toHaveText("Cotton T-Shirt");

  await expect(page.getByTestId("quantity-P001")).toHaveText("2");
  await expect(page.getByTestId("quantity-P003")).toHaveText("1");

  // Verify unit prices.
  await expect(backpackRow.getByRole("cell").nth(1)).toHaveText("₹500");
  await expect(shirtRow.getByRole("cell").nth(1)).toHaveText("₹399");

  // Verify line subtotals and the overall total.
  await expect(backpackRow.getByRole("cell").nth(3)).toHaveText("₹1,000");
  await expect(shirtRow.getByRole("cell").nth(3)).toHaveText("₹399");
  await expect(page.getByTestId("cart-total")).toHaveText("₹1,399");
  await expect(page.getByTestId("cart-badge")).toHaveText("3");
});

test("TC-ORDER-002 — Verify items and pricing on Order Review", async function ({
  page,
}) {
  const deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");
  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/review");

  const backpackRow = page
    .getByRole("row")
    .filter({ hasText: "Backpack Bag" });
  const shirtRow = page
    .getByRole("row")
    .filter({ hasText: "Cotton T-Shirt" });

  await expect(backpackRow.getByRole("cell").nth(0)).toHaveText("Backpack Bag");
  await expect(backpackRow.getByRole("cell").nth(1)).toHaveText("₹500");
  await expect(backpackRow.getByRole("cell").nth(2)).toHaveText("2");
  await expect(backpackRow.getByRole("cell").nth(3)).toHaveText("₹1,000");

  await expect(shirtRow.getByRole("cell").nth(0)).toHaveText("Cotton T-Shirt");
  await expect(shirtRow.getByRole("cell").nth(1)).toHaveText("₹399");
  await expect(shirtRow.getByRole("cell").nth(2)).toHaveText("1");
  await expect(shirtRow.getByRole("cell").nth(3)).toHaveText("₹399");

  await expect(
    page.getByText("Order total: ₹1,399", { exact: true }),
  ).toBeVisible();
});

test("TC-ORDER-003 — Verify delivery details on Order Review", async function ({
  page,
}) {
  const deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");

  await deliveryPage.continueToReview();

  await expect(page).toHaveURL("/#/review");
  await expect(
    page.getByRole("heading", { name: "Order Review", exact: true }),
  ).toBeVisible();

  // Confirm these labels match the actual Review page.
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
});

test("TC-ORDER-004 — Browser Back preserves delivery details", async function ({
  page,
}) {
  const deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");

  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/review");

  // Use browser Back to return to Checkout.
  await page.goBack();
  await expect(page).toHaveURL("/#/checkout");

  // Verify all previously entered values are preserved.
  await expect(deliveryPage.fullNameInput).toHaveValue("Test User");
  await expect(deliveryPage.addressInput).toHaveValue("123 Main St");
  await expect(deliveryPage.cityInput).toHaveValue("Bengaluru");
  await expect(deliveryPage.pinCodeInput).toHaveValue("560001");
  await expect(deliveryPage.mobileInput).toHaveValue("9876543210");
});

test("TC-ORDER-005 — Edit delivery details and return to Order Review", async function ({
  page,
}) {
  const deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");

  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/review");

  // Use browser Back to return to Checkout.
  await page.goBack();
  await expect(page).toHaveURL("/#/checkout");

  // Verify all previously entered values are preserved.
  await expect(deliveryPage.fullNameInput).toHaveValue("Test User");
  await expect(deliveryPage.addressInput).toHaveValue("123 Main St");
  await expect(deliveryPage.cityInput).toHaveValue("Bengaluru");
  await expect(deliveryPage.pinCodeInput).toHaveValue("560001");
  await expect(deliveryPage.mobileInput).toHaveValue("9876543210");

  await deliveryPage.fillDeliveryDetails(
    "User testing",
    "456 Second St",
    "Mysuru",
    "570861",
    "9876543675",
  );

  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/review");

  // Verify the updated delivery details appear on Order Review.
  await expect(page.getByText("Full name: User testing", { exact: true })).toBeVisible();
  await expect(page.getByText("Address: 456 Second St", { exact: true })).toBeVisible();
  await expect(page.getByText("City: Mysuru", { exact: true })).toBeVisible();
  await expect(page.getByText("PIN code: 570861", { exact: true })).toBeVisible();
  await expect(
    page.getByText("Mobile number: 9876543675", { exact: true }),
  ).toBeVisible();

  const backpackRow = page
    .getByRole("row")
    .filter({ hasText: "Backpack Bag" });
  const shirtRow = page
    .getByRole("row")
    .filter({ hasText: "Cotton T-Shirt" });
  await expect(backpackRow.getByRole("cell").nth(2)).toHaveText("2");
  await expect(shirtRow.getByRole("cell").nth(2)).toHaveText("1");
  await expect(
    page.getByText("Order total: ₹1,399", { exact: true }),
  ).toBeVisible();
});

test("TC-ORDER-006 — Verify Place Order during processing", async function ({
  page,
}) {
  const deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");

  await deliveryPage.continueToReview();

  await expect(page).toHaveURL("/#/review");
  await expect(
    page.getByRole("heading", { name: "Order Review", exact: true }),
  ).toBeVisible();

  // Confirm these labels match the actual Review page.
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

  const orderReviewPage = new OrderReviewPage(page);
  await orderReviewPage.placeOrder();
  await expect(page.getByRole("button", { name: "Processing" })).toBeDisabled();
});

test("TC-ORDER-007 — Verify successful order confirmation", async function ({
  page,
}) {
  const deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");

  await deliveryPage.continueToReview();

  await expect(page).toHaveURL("/#/review");
  await expect(
    page.getByRole("heading", { name: "Order Review", exact: true }),
  ).toBeVisible();

  // Confirm these labels match the actual Review page.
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

  const orderReviewPage = new OrderReviewPage(page);
  await orderReviewPage.placeOrder();
  await expect(page.getByRole("button", { name: "Processing" })).toBeDisabled();

  await expect(page).toHaveURL("/#/confirmation");
  await expect(
    page.getByText("Order placed successfully.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("order-id")).toHaveText(/\S+/);
  await expect(
    page.getByText("Final total: ₹1,399", { exact: true }),
  ).toBeVisible();
});

test("TC-ORDER-008 — Rapid repeated clicks generate only one order ID (instrumented).", async function ({
  page,
}) {
  const deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");

  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/review");

  // The app has no order history/count; instrument ID generation as a proxy.
  await page.evaluate(function () {
    const originalRandomUUID = window.crypto.randomUUID.bind(window.crypto);
    window.generatedOrderIds = [];
    window.crypto.randomUUID = function () {
      const orderId = originalRandomUUID();
      window.generatedOrderIds.push(orderId);
      return orderId;
    };
  });

  // Dispatch repeated click events before the processing state completes.
  await page.getByRole("button", { name: "Place Order" }).evaluate(function (button) {
    for (let click = 0; click < 5; click++) {
      button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  });

  await expect(page).toHaveURL("/#/confirmation");
  await expect(
    page.getByText("Order placed successfully.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("order-id")).toHaveCount(1);
  await expect(page.getByTestId("order-id")).toHaveText(/\S+/);
  expect(await page.evaluate(function () {
    return window.generatedOrderIds.length;
  })).toBe(1);
});

test("TC-ORDER-009 — Cart is empty after successful order placement.", async function ({
  page,
}) {
  const deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");

  await deliveryPage.continueToReview();
  const orderReviewPage = new OrderReviewPage(page);
  await orderReviewPage.placeOrder();
  await expect(page).toHaveURL("/#/confirmation");

  // The cart badge disappears after the order is placed.
  await expect(page.getByTestId("cart-badge")).toHaveCount(0);

  await page.getByRole("link", { name: "Cart" }).click();
  await expect(page).toHaveURL("/#/cart");
  await expect(page.getByText("Your cart is empty.", { exact: true })).toBeVisible();
  await expect(page.getByTestId("cart-badge")).toHaveCount(0);
  await expect(page.getByTestId("cart-row-P001")).toHaveCount(0);
  await expect(page.getByTestId("cart-row-P003")).toHaveCount(0);
});

test("TC-ORDER-010 — Continue Shopping from confirmation opens Products.", async function ({
  page,
}) {
  const deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");

  await deliveryPage.continueToReview();
  const orderReviewPage = new OrderReviewPage(page);
  await orderReviewPage.placeOrder();
  await expect(page).toHaveURL("/#/confirmation");

  await page.getByRole("link", { name: "Continue Shopping" }).click();
  await expect(page).toHaveURL("/#/products");
  await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
  const productPage = new ProductPage(page);
  await productPage.searchProduct("");
  await expect(page.getByRole("article")).toHaveCount(6);
});

test("TC-ORDER-011 — Two separate successful orders have different IDs.", async function ({
  page,
}) {
  let deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await expect(page).toHaveURL("/#/checkout");

  await deliveryPage.continueToReview();
  const orderReviewPage = new OrderReviewPage(page);
  await orderReviewPage.placeOrder();
  await expect(page).toHaveURL("/#/confirmation");

  const firstOrderId = page.getByTestId("order-id");
  await expect(firstOrderId).toHaveText(/\S+/);
  const firstOrderIdValue = (await firstOrderId.innerText()).trim();

  // Start a second purchase after the first order clears the cart.
  await page.getByRole("link", { name: "Continue Shopping" }).click();
  await expect(page).toHaveURL("/#/products");
  const productPage = new ProductPage(page);
  await productPage.searchProduct("Backpack Bag");
  await productPage.addProductToCart("Backpack Bag");
  await productPage.openCart();
  await expect(page.getByTestId("cart-row-P001")).toBeVisible();
  deliveryPage = await openCheckoutWithValidDeliveryDetails(page);
  await deliveryPage.continueToReview();
  await orderReviewPage.placeOrder();
  await expect(page).toHaveURL("/#/confirmation");

  const secondOrderId = page.getByTestId("order-id");
  await expect(secondOrderId).toHaveText(/\S+/);
  await expect(secondOrderId).not.toHaveText(firstOrderIdValue);
});
