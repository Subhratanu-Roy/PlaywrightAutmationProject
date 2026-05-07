const { expect } = require("@playwright/test");
class DashboardPage {

    constructor(page) {
        this.page = page;
        this.pageContainer = page.locator("[id='dashboard-page-container']");
        this.totalBalanceCard = page.locator("[data-testid*='total-balance-card']");
    }

    async validatePageLoading() {
        console.log("Validate page loading...");
        await expect(this.pageContainer.getAttribute("data-loading")).toBeTruthy();
    }

    getTotalBalanceCard() {
        return this.totalBalanceCard;
    }
}



module.exports = { DashboardPage };