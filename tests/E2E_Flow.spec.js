const {test,expect} = require("@playwright/test");
const {LoginPage} = require('../PageObjects/LoginPage');
const { DashboardPage } = require("../PageObjects/DashboardPage");
const {MyCartPage} = require('../PageObjects/MyCartPage');
const {CheckoutPage} = require('../PageObjects/CheckoutPage');
const {OrderConfirmationPage} = require('../PageObjects/OrderConfirmationPage');
const {OrderHistoryPage} = require('../PageObjects/OrderHistoryPage');
const {OrderSummaryPage} = require('../PageObjects/OrderSummaryPage');
const dataSet = require('../Utilities/EndToEndTestCase_TestData.json');

test.skip("E2E Automation", async({page})=>
{
    /*const context=await browser.newContext();
    const page = await context.newPage();
    
    const productName = "iphone 13 pro";
    const username = "archanamalwade128@gmail.com";
    const password = "Archan@12$";*/

    /*const loginPage = new LoginPage(page);
    await loginPage.navigateToUrl();
    await expect(page).toHaveTitle("Let's Shop");
    await loginPage.performLogin(process.env.APP_USERNAME,process.env.APP_PASSWORD);*/
    
    await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash');
    //Dashboard Page
    const dashboardPage = new DashboardPage(page,process.env.PRODUCT_NAME);
    await dashboardPage.addToCart();
    await dashboardPage.navigateToCart();
    
    const myCartPage = new MyCartPage(page,process.env.PRODUCT_NAME);
    // Verify the product is in the cart
    await expect(myCartPage.productNameOnCheckoutPage).toBeVisible();
    await myCartPage.performCheckout();
    
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.enterPersonalInformation();
    await checkoutPage.applyCoupon();
    await expect(checkoutPage.successCouponMessage).toBeVisible();
    await expect(checkoutPage.usernameLabel).toHaveText(process.env.APP_USERNAME);
    await checkoutPage.addShippingInformation();
    await checkoutPage.placeOrder();

    const orderConfirmationPage = new OrderConfirmationPage(page);
    
    // Verify order confirmation
    const orderId = await orderConfirmationPage.getOrderId();
    await expect(orderConfirmationPage.orderConfirmationSuccessMessage).toBeVisible();
    await orderConfirmationPage.navigateToOrderHistoryPage();

    const orderHistoryPage = new OrderHistoryPage(page);
    await orderHistoryPage.navigateToOrderSummaryPage(orderId);
    
    // Verify the order ID in the order details
    const orderSummaryPage = new OrderSummaryPage(page);
    const orderIdDetails = await orderSummaryPage.getOrderIdOnSummaryPage();
    await expect(orderId.includes(orderIdDetails)).toBeTruthy();
  });

  test('Test Case 2', async ({page})=>
  {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToUrl();
    await expect(page).toHaveTitle("Let's Shop");
  });

  test('Test Case 3', async ({page})=>
  {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToUrl();
    await expect(page).toHaveTitle("Let's Shop");
  });

  test('Test Case 4', async ({page})=>
  {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToUrl();
    await expect(page).toHaveTitle("Let's Shop");
  });