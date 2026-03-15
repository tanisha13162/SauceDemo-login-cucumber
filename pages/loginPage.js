const { By } = require("selenium-webdriver");

class LoginPage {
    constructor(driver){
        this.driver = driver;
        this.username = By.id("user-name");
        this.password = By.id("password");
        this.loginBtn = By.id("login-button");
        this.error = By.css("[data-test='error']");
    }

    async enterUsername(username){
        await this.driver.findElement(this.username).clear();
        if(username) await this.driver.findElement(this.username).sendKeys(username);
    }

    async enterPassword(password){
        await this.driver.findElement(this.password).clear();
        if(password) await this.driver.findElement(this.password).sendKeys(password);
    }

    async clickLogin(){
        await this.driver.findElement(this.loginBtn).click();
    }

    async getError(){
        try {
            return await this.driver.findElement(this.error).getText();
        } catch (err) {
            return null;
        }
    }
}

module.exports = LoginPage;