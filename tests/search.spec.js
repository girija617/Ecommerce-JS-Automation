import { test, expect } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage.js";
import { LoginPage } from "../pages/LoginPage.js";

test.beforeEach(async function ({ page }) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login("admin@local.com", "Admin123#");
});

test("TC-Search - 001: Search Using Full Product Name", async function name({
  page,
}) {
  const productPage = new ProductPage(page);

  await productPage.searchProduct("Backpack Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(1);
});

test("TC-Search - 002: Search Using partial Product Name", async function name({
  page,
}) {
  const productPage = new ProductPage(page);

  await productPage.searchProduct("Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Travel Bag",
      exact: true,
    }),
  ).toBeVisible();

  await expect(page.getByRole("article")).toHaveCount(2);
});

test("TC-Search - 003: Search Using Case-insensitive search", async function name({
  page,
}) {
  const productPage = new ProductPage(page);

  await productPage.searchProduct("Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Travel Bag",
      exact: true,
    }),
  ).toBeVisible();

  await expect(page.getByRole("article")).toHaveCount(2);

  await productPage.searchProduct("bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Travel Bag",
      exact: true,
    }),
  ).toBeVisible();

  await expect(page.getByRole("article")).toHaveCount(2);

  await productPage.searchProduct("BAG");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Travel Bag",
      exact: true,
    }),
  ).toBeVisible();

  await expect(page.getByRole("article")).toHaveCount(2);
});

test("TC-Search - 004: Results update while typing without pressing Enter", async function name({
  page,
}) {
  const productPage = new ProductPage(page);

  await productPage.searchProduct("B");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Travel Bag",
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.getByRole("heading", {
      name: "Steel Water Bottle",
      exact: true,
    }),
  ).toBeVisible();

  await expect(page.getByRole("article")).toHaveCount(3);

  await productPage.productSearch.pressSequentially("a");
  await expect(page.getByRole("article")).toHaveCount(2);
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Travel Bag",
      exact: true,
    }),
  ).toBeVisible();
});

test("TC-Search - 005: Search with no matching products.”", async function name({
  page,
}) {
  const productPage = new ProductPage(page);

  await productPage.searchProduct("xyz123");
  await expect(page.getByText("No items found", { exact: true })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(0);
});

test("TC-Search - 006: Clearing a matching search restores all products.”", async function name({
  page,
}) {
  const productPage = new ProductPage(page);

  await productPage.searchProduct("Bag");
  await expect(
    page.getByRole("heading", {
      name: "Backpack Bag",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Travel Bag",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(2);
  await productPage.searchProduct("");
  await expect(page.getByRole("article")).toHaveCount(6);
});

test("TC-Search - 007: Clearing a search with no results restores all products.”", async function name({
  page,
}) {
  const productPage = new ProductPage(page);

  await productPage.searchProduct("xyz123");
  await expect(page.getByText("No items found", { exact: true })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(0);
  await productPage.searchProduct("");
  await expect(page.getByRole("article")).toHaveCount(6);
  await expect(
    page.getByText("No items found", { exact: true }),
  ).not.toBeVisible();
});
