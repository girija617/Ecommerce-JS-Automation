export class OrderReviewPage {
    checkoutButton;
    constructor(page) {
        this.page = page;

        this.placeOrderButton =  page.getByText('Place Order', { exact: true });
    }


    async placeOrder() {
        await this.placeOrderButton.click();
    }
}
