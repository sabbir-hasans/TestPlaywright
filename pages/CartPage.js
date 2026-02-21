class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItem = '.cart_item';
    this.checkoutBtn = '#checkout';
  }

  async getCartItemCount() {
    return await this.page.locator(this.cartItem).count();
  }

  async clickCheckout() {
    await this.page.click(this.checkoutBtn);
  }
}

module.exports = CartPage;