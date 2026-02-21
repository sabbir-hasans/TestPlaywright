const LoginPage = require('../pages/LoginPage');
const config = require('../config/testConfig');

async function doLogin(page) {
  const loginPage = new LoginPage(page);
  await page.goto(config.baseURL);
  await loginPage.login(config.username, config.password);
}

module.exports = { doLogin };