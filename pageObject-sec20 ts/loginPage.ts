// Section 16: Page Object Patterns & Data driven Parameterization for Playwright  Tests

import {expect, type Locator, type Page} from '@playwright/test';
export class loginPage{

    readonly page: Page;
    readonly logInButton: Locator;
    readonly username: Locator;
    readonly password: Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.logInButton = page.locator("[value='Login']");
        this.username = page.locator('#userEmail');
        this.password = page.locator('#userPassword')
    }

    async validLogin(username:string, password:string)
    {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.logInButton.click();
        await this.page.waitForLoadState('networkidle'); 
    }
}

module.exports = {loginPage};