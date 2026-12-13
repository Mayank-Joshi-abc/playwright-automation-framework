import { Page } from "@playwright/test";
export class LoginPage
{
    readonly page: Page;
    constructor(page: Page)
    {
        this.page = page;
    }
    async navigateTo(url:string)
    {
        await this.page.goto(url);
    }


}

