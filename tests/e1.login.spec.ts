import {test, expect} from '@playwright/test'; 
import { url } from 'inspector';

const usl = 'https://nop-qa.portnov.com/login'

async function login(page: Page,url: string, email: string, password: string) {
    await page.goto(url);
    await page.locator('#Email').fill(email);
    await page.locator('#Password').fill(password);
    await page.locator('button.login-button').click();
}
 
test('Login test', async ({page}) => {
    await page.goto('https://nop-qa.portnov.com/login');
    await page.locator('#Email').fill('ts_test_user@example.com');
    await page.locator('#Password').fill('12345Abc');
    await page.locator('button.login-button').click();
    await expect(page.locator('.ico-logout')).toBeVisible();
});

test('Test login 2', async ({page}) => {
    await login(page, 'https://nop-qa.portnov.com/login', 'ts_test_user@example.com', '12345Abc');
    await expect(page.locator('.ico-logout')).toBeVisible();
});