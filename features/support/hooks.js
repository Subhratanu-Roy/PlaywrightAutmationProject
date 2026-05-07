const { Before, After, AfterStep, Status } = require("@cucumber/cucumber");
const { POManager } = require("../../Utils/POManager");
const playwright = require("@playwright/test");
Before({ timeout: 1000 * 1000 }, async function () {
    const browser = await playwright.chromium.launch({
        headless: false
    });
    const context = await browser.newContext();
    this.page = await context.newPage();

    this.poManager = new POManager(this.page);
    this.count = 1;
});

After(function () {
    console.log("Execution is complete...");
})

// AfterStep(async function ({ result }) {
//     if (result.status === Status.FAILED){
//         await this.page.screenshot({ path: 'screenshot_failed.png' });
//     }

//     // await this.page.screenshot({ path: 'screenshot' + this.count + '.png' });
//     // this.count += 1;
// })