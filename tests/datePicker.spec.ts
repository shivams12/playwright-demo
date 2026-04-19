import {test} from '@playwright/test'
test('simple date picker', async ({page}) =>{


    await page.goto('https://jqueryui.com/datepicker/');


    //switch to iframe
    const frame = pageframeLocator('//*[@class="demo-frame"]');

    //handling the date:

    const d=new Date();
    d.setDate(d.getDate() + 5);

    const day = d.getDate();

    await frame.locator("//input[@id='datepicker']").click();


    //date:
    await frame.locator(`//a[text()="${day}"]`).click();



})