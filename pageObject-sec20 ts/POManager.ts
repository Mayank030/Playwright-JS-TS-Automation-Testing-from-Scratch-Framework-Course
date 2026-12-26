// Instead of initializing all the objects of pages in the code.
// Use PO manager to initialize a Object for each page.

//const {loginPage} = require('./loginPage');
import {loginPage} from './loginPage'
import {dashboardPage} from './dashboardPage';
import {OrdersHistoryPage} from './OrdersHistoryPage';
import {OrdersReviewPage} from './OrdersReviewPage';
import {CartPage} from './CartPage';
import {expect, type Locator, type Page} from '@playwright/test';

export class POManager
{
    readonly page: Page;
    readonly login: loginPage;
    readonly dashboard: dashboardPage;
    readonly cart: CartPage;
    readonly ordersHistory: OrdersHistoryPage;
    readonly ordersReview: OrdersReviewPage;

    constructor(page: Page)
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
