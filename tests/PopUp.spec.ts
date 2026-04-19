import { test, expect } from '@playwright/test';

test('Handle Dialogs', async ({ page }) => {

    // Handle all dialogs:
    //

    page.on('dialog', async dialog => {
        console.log(dialog.message());
        console.log(dialog.type())

        if (dialog.type() === 'alert'){
            await dialog.accept();
        }
        else if (dialog.type() === 'confirm'){
            await dialog.dismiss();
        }
        else if (dialog.type() === 'prompt'){
            await dialog.accept('testing');
        }
    });

    await page.goto('');
    await page.locator('//button[@id="alertButton"]').click();
    await page.locator('//button[@id="confirmButton"]').click();
    await page.locator('//button[@id="promtButton"]').click();


    });