import {test, expect} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test('Open Playwright Website' , async ({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.navigateTo('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
});