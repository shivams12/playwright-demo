import { test, expect } from '@playwright/test';

test('Dropdown handling', async ({ page }) => {
    await page.goto('https://demoqa.com/select-menu');


    //scroll to dropdwon:

    const dropdown = page.locator("//div[@id='react-select-2-placeholder']");

   // await dropdown.scrollIntoViewIfNeeded();

    await dropdown.click();

    await page.pause();




     });