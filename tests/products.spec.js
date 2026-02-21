const { chromium } = require('playwright');
const { doLogin } = require('../utils/loginHelper');
const ProductsPage = require('../pages/ProductsPage');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await doLogin(page);

  const productsPage = new ProductsPage(page);
  const title = await productsPage.getTitle();

  if (title === 'Products') {
    console.log('✅ Products Page Loaded');
  } else {
    console.log('❌ Products Page Failed');
  }

  await browser.close();
})();