const { chromium } = require('playwright');
const config = require('../config/testConfig');
const LoginPage = require('../pages/LoginPage');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  const loginPage = new LoginPage(page);

  await page.goto(config.baseURL);
  await loginPage.login(config.username, config.password);

  const title = await page.textContent('.title');

  if (title === 'Products') {
    console.log('✅ Login Test Passed');
  } else {
    console.log('❌ Login Test Failed');
  }

  await browser.close();
})();