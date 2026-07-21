const {test,expect} = require('@playwright/test');
const {LoginPage} = require('../../PageObjects/LoginPage');
test.only('Verify Email textbox is visible', async ({page})=>
{
    const loginPage = new LoginPage(page);
    await loginPage.navigateToUrl();
    await expect(loginPage.usernameTextbox).toBeVisible();
});