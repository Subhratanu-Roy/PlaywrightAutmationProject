const { Given, When, Then } = require("@cucumber/cucumber");
const { chromium } = require("@playwright/test");
const { POManager } = require("../../Utils/POManager");
const env = require("../../Utils/env");
const playwright = require("@playwright/test");
const {expect} = require("@playwright/test");
require("dotenv").config();

Given("User is on the login page", {timeout:100*100}, async function () {
   
    this.loginPage = this.poManager.getLoginpage();
    await this.loginPage.goto(env.url + env.loginPath);
});

When("User provides username and password and clicks on login button", async function () {
    await this.loginPage.login(process.env.username.toLowerCase(), process.env.password.toLowerCase());
});

Then("Validate user lands on dashboard page", async function () {
    await this.loginPage.validateLogin();
});

Then("Validate page is loaded successfully", async function () {
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.validatePageLoading();
});

Then("Validate total balance is visible on dashboard page", async function () {

    await expect(this.dashboardPage.getTotalBalanceCard()).toBeVisible();
});

When('User provides invalid username {string} and password {string} and clicks on login button', async function (username, password) {
     await this.loginPage.login(username, password);
});

Then('Message displayed as {string}', async function (msg) {
    await expect(this.loginPage.getErrorMsg()).toContainText(msg);
});