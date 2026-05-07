const {expect} = require("@playwright/test")
const {POManager} = require("../Utils/POManager");
const test = require("../Utils/LoginFixture");

test("Dashboard testing - validate page loading", async({poManager, loginPage})=>{

    await loginPage.validateLogin();
    const dashboardPage = poManager.getDashboardPage();
    dashboardPage.validatePageLoading();
   // await expect(dashboardPage.getTotalBalanceCard()).toBeVisible();
   // expect(await dashboardPage.getTotalBalanceCard().isVisible()).toBeTruthy();
})

test("Dashboard testing - validate total balance is visible", async({poManager, loginPage})=>{

    await loginPage.validateLogin();
    const dashboardPage = poManager.getDashboardPage();
    await expect(dashboardPage.getTotalBalanceCard()).toBeVisible();
    //expect(await dashboardPage.getTotalBalanceCard().isVisible()).toBeTruthy();
})