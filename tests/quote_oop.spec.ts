import { test, expect } from '@playwright/test'
import FillQuote from '../pages/market/quote.html'

test('Fill Quote', async ({page}) => {
await page.goto('https://skryabin.com/market/quote.html');
await page.getByRole('textbox', { name: 'Name*' }).click();
await page.getByRole('textbox', { name: 'First Name' }).fill('joe');
await page.getByRole('textbox', { name: 'Last Name' }).fill('Doe');
await page.getByRole('button', { name: 'Save' }).click();
await page.locator('input[name="username"]').fill('JoeDoe');
await page.locator('input[name="email"]').fill('JoeDoe@exaple.com');
await page.getByRole('textbox', { name: 'Password*', exact: true }).fill('Test1234');
await page.getByRole('textbox', { name: 'Password*', exact: true }).press('Tab');
await page.getByRole('textbox', { name: 'Confirm Password*' }).fill('Test1234');
await page.getByRole('checkbox', { name: 'I have read and accept' }).check();
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByRole('textbox', { name: 'Password*', exact: true }).fill('Test1234');;

});