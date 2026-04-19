

//event = something to happend = we have wait = we capture. = we vaidate

import { test, expect } from '@playwright/test';

test('Handle Events', async ({ page }) => {

    await page.goto('');

    const [newPage] =  await Promise.all([
        page.waitForEvent('popup'),
        page.locator('//a[text()="Click Here"]').click()
    ]);
    //wait for load state:
    await newPage.waitForLoadState();

    const text = await newPage.locator("//h3[text()='New Window']").textContent();
  console.log(text);



      });