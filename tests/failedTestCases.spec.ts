import { test, expect } from '@playwright/test';

test('Test-1 Passing', async ({ page }) => {

expect(2+2).toBe(4);

     });


     test('Test-2 failing test intentionally', async ({ page }) => {

expect(2+2).toBe(5);

     });

     test('Test-3 passing', async ({ page }) => {

expect('hello'.toLocaleUpperCase()).toBe("HELLO");

     });

       test('Test-4 failing test case  intentionally', async ({ page }) => {

expect(true).toBe(false);

     });

