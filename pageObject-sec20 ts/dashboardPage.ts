import {expect, type Locator, type Page} from '@playwright/test';
export class dashboardPage{
    
    readonly page: Page;
    readonly products: Locator;
    readonly prod_name: Locator;
    readonly cart: Locator;
    readonly orders: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.products = page.locator(".card-body");
        this.prod_name = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
    }

    async addProductToCart(item: any)
    {
        await this.page.locator(".card-body b").first().waitFor();
        const titles = await this.prod_name.allTextContents();

        // Task01: "Zara Coat 3" Add to cart
        const total_prod = await this.products.count();
        for (let i=0; i<total_prod; ++i) {
            if (await this.products.nth(i).locator("b").textContent() === item){
                // Add to Cart
                await this.products.nth(i).locator("text= Add To Cart").click();
                break; 
            }  
        }
    }

    async navigateToCart()
    {
        await this.cart.click();
    }

    async navigateToOrders()
    {
        await this.orders.click();
    }
}

module.exports = {dashboardPage};