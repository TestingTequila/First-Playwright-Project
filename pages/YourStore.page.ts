import { Page } from "@playwright/test";
import { CommonFunctions } from "../utilities/CommonFunctions";

export class YourStore{
    commonFunctions: CommonFunctions;
    page: Page;
    constructor(page:any ){
       this.page = page;
       this.commonFunctions = new CommonFunctions(page);
    }

    async clickOnMyAccountIcon(){
    const myAccountIcon =this.page.locator("//i[@class='fa fa-user']");
    await this.commonFunctions.doClick(myAccountIcon);
    await this.page.locator("//a[text()='Login']").waitFor({state:"attached", timeout:5000});
    }

    async clickOnLoginLink(){
    const loginLink =this.page.locator("//a[text()='Login']");
    await this.commonFunctions.doClick(loginLink);
    }
}