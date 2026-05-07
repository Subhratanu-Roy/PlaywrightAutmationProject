const { expect } = require("@playwright/test");
class LoginPage {

    constructor(page) {
        this.page = page;
        this.username = page.locator("#username");
        this.password = page.locator("#password");
        this.loginButton = page.locator("#login-btn");
        this.loginSuccessCheck = page.locator("[data-testid='page-title']");
        this.errMsg = page.locator("#alert-message");
    }

    async goto(url) {
        await this.page.goto(url);
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async validateLogin() {

        await expect(this.loginSuccessCheck).toContainText("Dashboard");
    }

    getErrorMsg(){
      //  console.log(this.errMsg.textContent());
        return this.errMsg;
    }


}

module.exports = { LoginPage };