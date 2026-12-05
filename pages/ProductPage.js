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
  async openCart() {
    await this.page.getByLabel("Cart", { exact: true }).click();
  }

  async addProductToCart(productName) {
   await this.page.getByLabel("Add " + productName + " to cart",{ exact: true }).click();
  }

  async increaseProductQuantity(productName) {
    await this.page.getByLabel("Increase " + productName + " quantity",{ exact: true }).click();
  }
}