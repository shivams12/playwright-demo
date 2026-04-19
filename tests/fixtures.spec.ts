import { test, chromium, expect } from '@playwright/test';

test('Dropdown handling', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    //URL

    await page.goto('https://www.google.com');

    console.log(await page.title());

    await browser.close();



    });