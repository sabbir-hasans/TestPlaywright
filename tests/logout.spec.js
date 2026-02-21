const { chromium } = require('playwright');
const { doLogin } = require('../utils/loginHelper');
const HeaderPage = require('../pages/HeaderPage');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await doLogin(page);

  const headerPage = new HeaderPage(page);
  await headerPage.logout();

  const currentURL = page.url();

  if (currentURL === 'https://www.saucedemo.com/') {
    console.log('✅ Logout Test Passed');
  } else {
    console.log('❌ Logout Test Failed');
  }

  await browser.close();
})();