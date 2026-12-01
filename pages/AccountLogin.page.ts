import { Page } from "@playwright/test";
import { TestData } from "../tests/Data/TestData";
import { CommonFunctions } from "../utilities/CommonFunctions";

export class AccountLogin
{
    page: Page;
    commonFunctions: CommonFunctions;

    constructor(page: any)
    {
       this.page = page;
       this.commonFunctions = new CommonFunctions(this.page);
    }

    async enterEmail(){
    const emailTextBox = this.page.locator("//input[@id='input-email']");
    await this.commonFunctions.doFill(emailTextBox, TestData.EMAIL_ID);
    }

    async enterPassword(){
    const passwordTextBox =this.page.locator("//input[@id='input-password']");
    await this.commonFunctions.doFill(passwordTextBox, TestData.PASSWORD);
    }

    async clickOnLoginButton(){
    const loginButton =this.page.locator("//input[@type='submit']");
    this.commonFunctions.doClick(loginButton);
    }

}