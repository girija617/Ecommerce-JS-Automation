export class CartPage {
    checkoutButton;
    constructor(page) {
        this.page = page;

        this.checkoutButton = page.getByRole("button", {
            name: "Checkout",
            exact: true,
        });
    }


    async openCheckout() {
        await this.checkoutButton.click();
    }
}
