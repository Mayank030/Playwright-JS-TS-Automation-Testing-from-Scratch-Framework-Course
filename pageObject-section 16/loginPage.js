// Section 16: Page Object Patterns & Data driven Parameterization for Playwright  Tests

class loginPage{

    constructor(page)
    {
        this.page = page;
        this.logInButton = page.locator("[value='Login']");
        this.username = page.locator('#userEmail');
        this.password = page.locator('#userPassword')
    }

    async validLogin(username, password)
    {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.logInButton.click();
        await this.page.waitForLoadState('networkidle'); 
    }
}

module.exports = {loginPage};