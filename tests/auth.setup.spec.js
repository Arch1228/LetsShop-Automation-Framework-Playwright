const { test } = require('@playwright/test');
const { LoginPage } = require('../PageObjects/LoginPage');

test('Authenticate', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToUrl();

    await loginPage.performLogin(
        process.env.APP_USERNAME,
        process.env.APP_PASSWORD
    );

    await page.context().storageState({
        path: 'Utilities/auth/state.json'
    });
});
