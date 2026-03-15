const { Given, When, Then, After } = require("@cucumber/cucumber");
const { Builder, until } = require("selenium-webdriver");
require("chromedriver");
const LoginPage = require("../pages/loginPage");

let driver;
let loginPage;

Given("user opens the SauceDemo login page", async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.get("https://www.saucedemo.com/");
    loginPage = new LoginPage(driver);
});

When("user enters username {string}", async function (username) {
    await loginPage.enterUsername(username);
});

When("user enters password {string}", async function (password) {
    await loginPage.enterPassword(password);
});

When("user clicks login", async function () {
    await loginPage.clickLogin();
});

Then("{string} should be displayed", async function (expectedResult) {

    if(expectedResult === "products page"){
        await driver.wait(until.urlContains("inventory"), 5000);
        console.log("Login successful, products page opened");
    } else {
        const error = await loginPage.getError();
        if(!error) throw new Error(`Expected error "${expectedResult}" but none found`);
        console.log("Error displayed:", error);
    }
});

After(async function () {
    if(driver){
        await driver.quit();
    }
});