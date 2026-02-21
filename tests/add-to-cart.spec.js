const { chromium } = require('playwright');
const { doLogin } = require('../utils/loginHelper');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await doLogin(page);

  const productsPage = new ProductsPage(page);
  await productsPage.addFirstProductToCart();
  await productsPage.goToCart();

  const cartPage = new CartPage(page);
  const count = await cartPage.getCartItemCount();

  if (count > 0) {
    console.log('✅ Add To Cart Passed');
  } else {
    console.log('❌ Add To Cart Failed');
  }

  await browser.close();
})();