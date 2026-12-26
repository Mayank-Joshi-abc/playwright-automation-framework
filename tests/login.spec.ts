import {test, expect} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

// test('Open Playwright Website' , async ({page})=>{
//     const loginPage = new LoginPage(page);
//     await loginPage.navigateTo('https://playwright.dev/');
//     await expect(page).toHaveTitle(/Playwright/);
// });

test('Successful login with valid credentials', async({page})=>{

    const loginPage = new LoginPage(page);
    await loginPage.navigateTo('https://www.saucedemo.com/');
    await loginPage.login('standard_user', 'secret_sauce');
await expect(page).toHaveURL(/inventory.html/);
await expect(page.getByText('Products', {exact:true})).toBeVisible();
})

test ('Login with invalid credentials', async({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.navigateTo('https://www.saucedemo.com/');
    await loginPage.login('invalid_user', 'wrong_password');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    let expectedErrorForInvalidUserAndPass='Epic sadface: Username and password do not match any user in this service';
    await expect(page.locator('[data-test="error"]')).toHaveText(expectedErrorForInvalidUserAndPass);

})