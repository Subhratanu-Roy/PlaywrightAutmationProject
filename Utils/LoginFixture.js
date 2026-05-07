const { test } = require("@playwright/test");
const env = require("../Utils/env");
const {POManager} = require("../Utils/POManager");
require('dotenv').config();

module.exports = test.extend({
    poManager:
    async ({page}, use)=>{
        const poManager = new POManager(page);
        await use(poManager);
    },
    loginPage: 
       async ({ poManager }, use) =>  {
            const loginPage = poManager.getLoginpage();
            await loginPage.goto(env.loginPath);
            await loginPage.login(process.env.username.toLowerCase(), process.env.password.toLowerCase());
            await use(loginPage);
        }

    }
)
