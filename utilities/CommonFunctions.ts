import {test, expect, Locator} from "@playwright/test";

export class CommonFunctions{

    page : any;

    constructor(page: any)
    {
      this.page = page;
    }

    async doClick(locator: Locator){
    const myLocator =locator;
    await myLocator.click();
    }

    async doFill(locator: Locator, myText: string){
        const myTextBox = locator;
        await myTextBox.fill(myText);
        }
}