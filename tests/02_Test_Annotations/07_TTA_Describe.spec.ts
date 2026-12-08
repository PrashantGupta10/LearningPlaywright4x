import {test, expect} from '@playwright/test';

test.describe('Test Suite for TTA', () => {

    test('valid credentials', async ({ page }) => {
        await page.goto('https://app.thetestingacademy.com/playwright/');
    });
    
    test('invalid password', async ({ page }) => {
        await page.goto('https://app.thetestingacademy.com/playwright/');
    });

    test.fixme('1checkout with paypal', async ({ page }) => {
        await page.goto('https://app.thetestingacademy.com/playwright/');
    });
    
    test.skip('checkout with paypal', async ({ page }) => {
        await page.goto('https://app.thetestingacademy.com/playwright/');
    });

});