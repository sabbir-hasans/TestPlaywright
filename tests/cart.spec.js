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

  if (count === 1) {
    console.log('✅ Cart Page Test Passed');
  } else {
    console.log('❌ Cart Page Test Failed');
  }

  await browser.close();
})();