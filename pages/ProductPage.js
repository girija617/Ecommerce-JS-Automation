export class ProductPage {
  constructor(page) {
    this.page = page;

    this.productSearch = page.getByRole("searchbox", {
      name: "Search products",
    });
  }

  async searchProduct(productName) {
    await this.productSearch.fill(productName);
  }

  async addBackpackToCart() {
    await this.page
        .getByLabel("Add Backpack Bag to cart", { exact: true })
        .click();
  }
  async addTshirtToCart() {
    await this.page.getByLabel('Add Cotton T-Shirt to cart',{ exact: true } ).click();
  }
  async openCart() {
    await this.page.getByLabel("Cart", { exact: true }).click();
  }
  async increaseBackpackQuantity() {
    await this.page
        .getByLabel("Increase Backpack Bag quantity", { exact: true })
        .click();
  }
}