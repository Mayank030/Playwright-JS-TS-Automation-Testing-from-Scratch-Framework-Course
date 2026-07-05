// Section 16: Page Object Patterns & Data driven Parameterization for Playwright  Tests


const {test, expect} = require('@playwright/test'); 
const { count } = require('node:console');
const {POManager} = require('../pageObject-section 16/POManager')

test('PO implementation', async({page})=>
{
    const POmanager = new POManager(page);

    const email = "skull03rush@gmail.com";
    const password = "Iamking@000";
    const item = "ZARA COAT 3";

    // Login with Pageobject
    const login = POmanager.getloginPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await login.validLogin(email, password)

    const dashboard = POmanager.getdashboardPage();
    // Task01: "Zara Coat 3" Add to cart
    await dashboard.addProductToCart(item);

    // Task 02: Verify the item added to the cart is same
    await dashboard.navigateToCart();
    const cart = POmanager.getCartPage();
    await cart.VerifyProductIsDisplayed(item);

    // Task 03: Checkout and fill information (Auto suggestive dropdown options)
    await cart.Checkout();
    const ordersReview = POmanager.getOrdersReviewPage();
    await ordersReview.searchCountryAndSelect("ind", "India");

    // Task 04: Place Order after validating shipping information and validating the order is placed and storing orderid
    await ordersReview.VerifyEmailId(email);
    const order_id = await ordersReview.SubmitAndGetOrderId();
    console.log(order_id);

    // Task 05: Validating the order ID from Orders
    const ordersHistory = POmanager.getOrdersHistoryPage();
    await dashboard.navigateToOrders();
    await ordersHistory.searchOrderAndSelect(order_id);
    const placed_product = await page.locator(".title").textContent();
    expect(order_id.includes(await ordersHistory.getOrderId())).toBeTruthy();
});