// Section 16: Page Object Patterns & Data driven Parameterization for Playwright  Tests

const {test, expect} = require('@playwright/test'); 
const { count } = require('node:console');
const {POManager} = require('../pageObject-section 16/POManager');
// Json -> string -> js object using parse
const testdata = JSON.parse(JSON.stringify(require('../test-data/section16data.json')));

const parameterizedData = JSON.parse(JSON.stringify(require('../test-data/parameterizedtestdata.json')));

const {customtest} = require('../test-data/testdataasFixture');

// 87. How to drive the data from external json files to playwright tests
test('Data driven PO test', async({page})=>
{
    const POmanager = new POManager(page);

    const login = POmanager.getloginPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await login.validLogin(testdata.email, testdata.password)

    const dashboard = POmanager.getdashboardPage();
    // Task01: "Zara Coat 3" Add to cart
    await dashboard.addProductToCart(testdata.item);

    // Task 02: Verify the item added to the cart is same
    await dashboard.navigateToCart();
    const cart = POmanager.getCartPage();
    await cart.VerifyProductIsDisplayed(testdata.item);

    // Task 03: Checkout and fill information (Auto suggestive dropdown options)
    await cart.Checkout();
    const ordersReview = POmanager.getOrdersReviewPage();
    await ordersReview.searchCountryAndSelect("ind", "India");

    // Task 04: Place Order after validating shipping information and validating the order is placed and storing orderid
    await ordersReview.VerifyEmailId(testdata.email);
    const order_id = await ordersReview.SubmitAndGetOrderId();
    console.log(order_id);

    // Task 05: Validating the order ID from Orders
    // removed since it is working in previous test
});

// 88. Implementing Parameterization in running tests with different data sets
// This will run the test 'n' times as per the number of objects present in the json array as per the mentioned data per object
for (const data of parameterizedData)
{
    test(`Parameterized datadriven test for ${data.item}`, async({page})=>
    {
        const POmanager = new POManager(page);

        const login = POmanager.getloginPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await login.validLogin(data.email, data.password)

        const dashboard = POmanager.getdashboardPage();
        // Task01: "Zara Coat 3" Add to cart
        await dashboard.addProductToCart(data.item);

        // Task 02: Verify the item added to the cart is same
        await dashboard.navigateToCart();
        const cart = POmanager.getCartPage();
        await cart.VerifyProductIsDisplayed(data.item);

        // Task 03: Checkout and fill information (Auto suggestive dropdown options)
        await cart.Checkout();
        const ordersReview = POmanager.getOrdersReviewPage();
        await ordersReview.searchCountryAndSelect("ind", "India");

        // Task 04: Place Order after validating shipping information and validating the order is placed and storing orderid
        await ordersReview.VerifyEmailId(data.email);
        const order_id = await ordersReview.SubmitAndGetOrderId();
        console.log(order_id);

        // Task 05: Validating the order ID from Orders
        // removed since it is working in previous test
    });
}

// 89. How to pass test data as fixture by extend test annotation behaviour

customtest.only(`Data driven as fixture`, async({page,testdataFixture})=>
{
    const POmanager = new POManager(page);

    const login = POmanager.getloginPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await login.validLogin(testdataFixture.email, testdataFixture.password)

    const dashboard = POmanager.getdashboardPage();
    // Task01: "Zara Coat 3" Add to cart
    await dashboard.addProductToCart(testestdataFixturetdata.item);

    // Task 02: Verify the item added to the cart is same
    await dashboard.navigateToCart();
    const cart = POmanager.getCartPage();
    await cart.VerifyProductIsDisplayed(testdataFixture.item);

    // Task 03: Checkout and fill information (Auto suggestive dropdown options)
    await cart.Checkout();
    const ordersReview = POmanager.getOrdersReviewPage();
    await ordersReview.searchCountryAndSelect("ind", "India");

    // Task 04: Place Order after validating shipping information and validating the order is placed and storing orderid
    await ordersReview.VerifyEmailId(testdataFixture.email);
    const order_id = await ordersReview.SubmitAndGetOrderId();
    console.log(order_id);

    // Task 05: Validating the order ID from Orders
    // removed since it is working in previous test
});