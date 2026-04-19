import { test, expect } from '@playwright/test';

test('All Locatos',  async ({ page }) => {


    await  page.goto('https://demoqa.com/automation-practice-form');
     await expect(page.getByText('Practice Form').first()).toBeVisible();

//placeholders:
    await page.getByPlaceholder('First Name').fill('Testing');
    await page.getByPlaceholder('Last Name').fill('Testing2');

    //waitForTimeout(2000);
    //Label:
    await page.getByLabel('Male').first().check()//radio button


    //getByRole: //button

    await page.getByRole('button', { name : 'Submit'}).scrollIntoViewIfNeeded();


    //xpath:
   await page.locator('//input[@id="userNumber"]').fill('1234567890');

    
   await page.locator('//button[@id="submit"]').click({timeout: 60000});

   await page.pause();


   //Default behavior:

   //assertions = 5sec
   //click action - 30sec

   //xpath family:
   //alerts:











    



})



 