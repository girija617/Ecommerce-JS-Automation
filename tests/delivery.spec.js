import { test, expect } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage.js";
import { LoginPage } from "../pages/LoginPage.js";
import { DeliveryPage } from "../pages/DeliveryPage.js";
import { CartPage } from "../pages/CartPage.js";

test.beforeEach(async function ({ page }) {
  // Sign in so cart and checkout actions are available.
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login("admin@local.com", "Admin123#");

  // Search for Backpack Bag, add it to the cart, and open the Cart view.
  const productPage = new ProductPage(page);
  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await productPage.addProductToCart("Backpack Bag");
  await productPage.openCart();
  await expect(page.getByText("Backpack Bag", { exact: true })).toBeVisible();

  // Confirm the cart shows quantity 1 and ₹500 total.
  await expect(page.getByTestId("quantity-P001")).toHaveText("1");
  await expect(page.getByTestId("cart-total")).toHaveText("₹500");

  // Proceed to Checkout and verify the checkout URL.
  await expect(page.getByRole("button", { name: "Checkout" })).toBeEnabled();
  const cartPage = new CartPage(page);
  await cartPage.openCheckout();
  await expect(page).toHaveURL("/#/checkout");
});
test("TC-DEL-001 — Valid delivery details open Order Review.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);
  // Enter valid delivery details.
  await deliveryPage.fillDeliveryDetails(
    "Test User",
    "123 Main St",
    "Bengaluru",
    "560001",
    "9876543210",
  );

  // Continue and verify navigation to the Order Review page.
  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/review");
  await expect(
    page.getByRole("heading", { name: "Order Review", exact: true }),
  ).toBeVisible();
});

test("TC-DEL-002 — All delivery fields are required.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);
  // Leave all delivery fields empty.
  await deliveryPage.fillDeliveryDetails("", "", "", "", "");

  // Submit an empty delivery form to trigger all required-field errors.
  await deliveryPage.continueToReview();

  // Verify all required-field error messages appear and the user stays on checkout.
  await expect(
    page.getByText("Full name is required.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Address is required.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("City is required.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("PIN code is required.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Mobile number is required.", { exact: true }),
  ).toBeVisible();

  await expect(page).toHaveURL("/#/checkout");
});

test("TC-DEL-003A — Full name is required when other fields are valid", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Leave full name empty and enter valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "",
    "123 Main St",
    "Bengaluru",
    "560001",
    "9876543210",
  );

  // Submit the form and verify that the full name validation error appears.
  await deliveryPage.continueToReview();
  await expect(
    page.getByText("Full name is required.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL("/#/checkout");
});
test("TC-DEL-003B — Address is required when other fields are valid.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Leave address empty and enter valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "",
    "Bengaluru",
    "560001",
    "9876543210",
  );

  // Submit the form and verify that the address validation error appears.
  await deliveryPage.continueToReview();
  await expect(
    page.getByText("Address is required.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL("/#/checkout");
});

test("TC-DEL-003C — City is required when other fields are valid.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Leave city empty and enter valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "",
    "560001",
    "9876543210",
  );

  // Submit the form and verify that the city validation error appears.
  await deliveryPage.continueToReview();
  await expect(
    page.getByText("City is required.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL("/#/checkout");
});

test("TC-DEL-003D — Pin code is required when other fields are valid.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Leave PIN code empty and enter valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "",
    "9876543210",
  );

  // Submit the form and verify that the PIN code validation error appears.
  await deliveryPage.continueToReview();
  await expect(
    page.getByText("PIN code is required.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL("/#/checkout");
});

test("TC-DEL-003E — Mobile number is required when other fields are valid.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Leave mobile number empty and enter valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "560001",
    "",
  );

  // Submit the form and verify that the mobile number validation error appears.
  await deliveryPage.continueToReview();
  await expect(
    page.getByText("Mobile number is required.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL("/#/checkout");
});

test("TC-DEL-004 — PIN Code with fewer than 6 digits is rejected.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Enter a 5-digit PIN code and valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "56001",
    "9876543210",
  );

  // Submit the form and verify that the PIN code length error appears.
  await deliveryPage.continueToReview();
  await expect(
    page.getByText("PIN code must contain exactly 6 digits.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL("/#/checkout");
});

test("TC-DEL-005 — PIN Code with exactly 6 digits is accepted.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Enter a 6-digit PIN code and valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "560001",
    "9876543210",
  );

  // Submit the form and verify Order Review opens.
  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/review");
  await expect(
    page.getByRole("heading", { name: "Order Review", exact: true }),
  ).toBeVisible();
});

test("TC-DEL-006 — PIN Code with more than 6 digits is rejected.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Enter a 7-digit PIN code and valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "5600011",
    "9876543210",
  );
  await expect(page.getByLabel("PIN code")).toHaveValue("5600011");
  // Submit the form and verify the PIN code length error appears.
  await deliveryPage.continueToReview();
  await expect(
    page.getByText("PIN code must contain exactly 6 digits.", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL("/#/checkout");
});

test("TC-DEL-007 — Reject a 9-digit mobile number", async function ({ page }) {
  const deliveryPage = new DeliveryPage(page);

  // Enter a 9-digit mobile number and valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "560001",
    "987654321",
  );
  await expect(page.getByLabel("Mobile number")).toHaveValue("987654321");
  // Submit the form and verify the mobile number length error appears.
  await deliveryPage.continueToReview();
  await expect(
    page.getByText("Mobile number must contain exactly 10 digits.", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(page).toHaveURL("/#/checkout");
});

test("TC-DEL-008 — Accept a 10-digit mobile number", async function ({ page }) {
  const deliveryPage = new DeliveryPage(page);

  // Enter a 10-digit mobile number and valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "560001",
    "9876543210",
  );
  await expect(page.getByLabel("Mobile number")).toHaveValue("9876543210");
  // Submit the form and verify Order Review opens.
  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/review");
  await expect(
    page.getByRole("heading", { name: "Order Review", exact: true }),
  ).toBeVisible();
});
test("TC-DEL-009 — Reject an 11-digit mobile number", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Enter an 11-digit mobile number and valid data for all other fields.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "560001",
    "98765432101",
  );
  await expect(page.getByLabel("Mobile number")).toHaveValue("98765432101");
  // Submit the form and verify Mobile number length error.
  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/checkout");
  await expect(
    page.getByText("Mobile number must contain exactly 10 digits.", {
      exact: true,
    }),
  ).toBeVisible();
});

test("TC-DEL-010 — Block typing letters and special characters in PIN and Mobile Number.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Type letters and special characters into the PIN field.
  await deliveryPage.pinCodeInput.pressSequentially("ab@#");

  // Verify the PIN field remains empty.
  await expect(deliveryPage.pinCodeInput).toHaveValue("");

  // Type letters and special characters into the Mobile Number field.
  await deliveryPage.mobileInput.pressSequentially("ab@#");

  // Verify the Mobile Number field remains empty.
  await expect(deliveryPage.mobileInput).toHaveValue("");
});

test("TC-DEL-011 — Block pasting mixed characters into PIN and Mobile Number.", async function ({
  context,
  page,
}) {
  const deliveryPage = new DeliveryPage(page);
  const mixedInput = "12ab#56";

  await context.grantPermissions(["clipboard-read", "clipboard-write"]);

  // Copy mixed characters and paste them into the PIN field.
  await page.evaluate(async function (text) {
    await navigator.clipboard.writeText(text);
  }, mixedInput);
  await deliveryPage.pinCodeInput.focus();
  await page.keyboard.press("ControlOrMeta+V");

  // Verify the PIN field remains empty.
  await expect(deliveryPage.pinCodeInput).toHaveValue("");

  // Copy mixed characters and paste them into the Mobile Number field.
  await page.evaluate(async function (text) {
    await navigator.clipboard.writeText(text);
  }, mixedInput);
  await deliveryPage.mobileInput.focus();
  await page.keyboard.press("Control+V");

  // Verify the Mobile Number field remains empty.
  await expect(deliveryPage.mobileInput).toHaveValue("");
});
test("TC-DEL-012 — Preserve leading zeros in valid PIN and Mobile Number values.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Enter valid PIN and mobile values that begin with zero.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "012345",
    "0123456789",
  );

  // Verify the leading zeros are preserved.
  await expect(deliveryPage.pinCodeInput).toHaveValue("012345");
  await expect(deliveryPage.mobileInput).toHaveValue("0123456789");

  // Continue and verify that the valid values open Order Review.
  await deliveryPage.continueToReview();
  await expect(page).toHaveURL("/#/review");
  await expect(
    page.getByRole("heading", { name: "Order Review", exact: true }),
  ).toBeVisible();
});

test("TC-DEL-013 — Correct invalid values and successfully continue.", async function ({
  page,
}) {
  const deliveryPage = new DeliveryPage(page);

  // Enter invalid PIN and Mobile Number values.
  await deliveryPage.fillDeliveryDetails(
    "Test Purohit",
    "123 Main St",
    "Bengaluru",
    "123",
    "987654321",
  );

  await deliveryPage.continueToReview();

  // Verify both validation errors appear.
  await expect(
    page.getByText("PIN code must contain exactly 6 digits.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Mobile number must contain exactly 10 digits.", {
      exact: true,
    }),
  ).toBeVisible();

  // Correct both values and continue.
  await deliveryPage.pinCodeInput.fill("560001");
  await deliveryPage.mobileInput.fill("9876543210");
  await deliveryPage.continueToReview();

  // Verify that corrected values open Order Review.
  await expect(page).toHaveURL("/#/review");
  await expect(
    page.getByRole("heading", { name: "Order Review", exact: true }),
  ).toBeVisible();
});
