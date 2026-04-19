import { test, expect } from '@playwright/test';

test('Dropdown handling', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    //select by value

    await page.locator("//select[@id='dropdown']").selectOption({ value: '1' });

  

   // select by index:

    await page.locator("//select[@id='dropdown']").selectOption({ index: 1 });


  //  select by visible text:

    await page.locator("//select[@id='dropdown']").selectOption({ label: 'Option 2' });



    });