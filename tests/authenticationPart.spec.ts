import { test, expect } from '@playwright/test';

test('Dropdown handling', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    //fill credentials:

    await page.fill('//input[@id="username"]',process.env.USERNAME ! );
    await page.fill('//input[@id="password"]', process.env.PASSWORD!);

    await page.click('//button[@type="submit"]');

    await page.context().storageState({ path: 'auth.json'});


});