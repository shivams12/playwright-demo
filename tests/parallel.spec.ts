import { test, expect } from '@playwright/test';

test('test1- Google', async ({ page }) => {

       await page.goto('https://www.google.com');

    console.log(await page.title());
     await page.screenshot({ path: 'screenshots/google.png', fullPage: true });


     });

     test('test2- Amazon', async ({ page }) => {

       await page.goto('https://www.amazon.com');

       await expect(page).toHaveTitle(/Amazon/);
        await page.screenshot({ path: 'amazon.png', fullPage: true });


     });

       test('test3- WikiPedia', async ({ page }) => {

       await page.goto('https://www.wikipedia.org');

       await page.locator("//input[@id='searchInput']").fill("Playwright");

       await page.press('input[name="search"]', 'Enter');

       await page.screenshot({ path: 'wikipedia.png', fullPage: true });

     });


