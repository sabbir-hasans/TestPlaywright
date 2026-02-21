class ProductsPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = '.title';
    this.firstAddToCartBtn = '.inventory_item button';
    this.cartIcon = '.shopping_cart_link';
  }

  async getTitle() {
    return await this.page.textContent(this.pageTitle);
  }

  async addFirstProductToCart() {
    await this.page.click(this.firstAddToCartBtn);
  }

  async goToCart() {
    await this.page.click(this.cartIcon);
  }
}

module.exports = ProductsPage;