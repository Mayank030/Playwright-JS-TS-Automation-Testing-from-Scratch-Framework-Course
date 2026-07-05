// Instead of initializing all the objects of pages in the code.
// Use PO manager to initialize a Object for each page.

const {loginPage} = require('./loginPage');
const {dashboardPage} = require('./dashboardPage');
const { OrdersHistoryPage } = require('./OrdersHistoryPage');
const { OrdersReviewPage } = require('./OrdersReviewPage');
const { CartPage } = require('./CartPage');

class POManager
{
    constructor(page)
    {
        this.page = page;
        this.login = new loginPage(this.page);
        this.dashboard = new dashboardPage(this.page);
        this.cart = new CartPage(this.page);
        this.ordersHistory = new OrdersHistoryPage(this.page);
        this.ordersReview = new OrdersReviewPage(this.page);
    }

    getloginPage()
    {
        return this.login;
    }

    getdashboardPage()
    {
        return this.dashboard;
    }

    getCartPage()
    {
        return this.cart;
    }

    getOrdersHistoryPage()
    {
        return this.ordersHistory;
    }

    getOrdersReviewPage()
    {
        return this.ordersReview;
    }
}

module.exports = {POManager}
