const env = require("../Utils/env")
const { test, expect } = require("@playwright/test");
import 'dotenv/config';
const { POManager } = require("../Utils/POManager");

test('Login test', async ({ page }) => {

    const poManager = new POManager(page);
    const loginPage = poManager.getLoginpage();
    await loginPage.goto(env.url+env.loginPath);
    await loginPage.login(process.env.username.toLowerCase(), process.env.password.toLowerCase());
    await page.waitForTimeout(2000);
    await loginPage.validateLogin();
    //await page.pause();
})

