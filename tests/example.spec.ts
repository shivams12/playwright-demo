import { test, expect } from '@playwright/test';

test('Open Google', async ({ page }) => {

  await page.goto('https://www.google.com/');
  await page.setViewportSize({ width: 1920, height: 1080 });
  const title = await page.title();
  
  console.log(title);
  await expect(page).toHaveTitle(/Google/);

});

//npm init playwright@latest
//npx - node package executor