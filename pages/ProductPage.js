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
}
