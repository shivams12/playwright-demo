//hooks:

//import { afterEach, describe } from "node:test"

//beforeAll: runs once before all tests in the file
//beforeEach: runs before each test in the file
//afterAll: runs once after all tests in the file
//afterEach: runs after each test in the file

//describe block:


import { test, expect } from '@playwright/test';

//test('Test-1 Passing', async ({ page }) => {



    test.describe('Hooks demo', () => {


        test.beforeAll(async()=>{
            console.log("beforeAll - Run once before all tests");
        });

        test.beforeEach(async ({ page }) => {
            console.log("beforeEach- Run before every test");
            await page.goto("https://www.google.com")
        });

        test.afterEach(async ({ page }) => {
            console.log("afterEach- Run after every test");
        });

        test.afterAll(async()=> {
            console.log("afterAll- Run once after all tests");
        });

        //Test cases:

        test('Test-1 Verify Google', async ({page}) =>{
            await expect(page).toHaveTitle("Google");
        });

         test('Test-2 search playwright', async ({page}) =>{
        await page.locator("//textarea[@name='q']").fill("playwright");
        await page.keyboard.press("Enter");
           
        });
  
});

//beforeEach- Run before every test"
//afterEach- Run after every test