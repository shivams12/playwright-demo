import { test, expect } from '@playwright/test';

test('Dropdown handling', async ({ page }) => {
    await page.goto('https://demoqa.com/frames');

    //

    const frames = page.frames();
    console.log(frames);

    for (const frame of frames){

    try{
        const locator = frame.locator('#sampleHeading');

        if (await locator.count() > 0){

            const text = await locator.textContent();

            console.log(text);


        }
    }
    catch (error){
        console.log('Element not found in this frame');
    }

    //main frame:

    await page.click('body');


//    const frame1 =  page.locator("//*[@id='frame1']");



//    const text =  await frame1.locator('#sampleHeading').textContent();

//     console.log(text);

//     await page.click('body');




    }

    });