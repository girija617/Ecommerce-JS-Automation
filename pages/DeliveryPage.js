export class DeliveryPage {
  constructor(page) {
    this.page = page;

    this.fullNameInput = page.getByLabel("Full name");
    this.addressInput = page.getByLabel("Address");
    this.cityInput = page.getByLabel("City");
    this.pinCodeInput = page.getByLabel("Pin code");
    this.mobileInput = page.getByLabel("Mobile number");
    this.continueButton = page.getByRole("button", { name: "Continue" });
  }

  async fillDeliveryDetails(fullname, address, city, pincode, mobile) {
    await this.fullNameInput.fill(fullname);
    await this.addressInput.fill(address);
    await this.cityInput.fill(city);
    await this.pinCodeInput.fill(pincode);
    await this.mobileInput.fill(mobile);
  }

  async continueToReview() {
    await this.continueButton.click();
  }
}
