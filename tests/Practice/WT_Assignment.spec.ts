import { test, expect, Locator } from '@playwright/test';

test('Verify the Webtable Example 1', async ({ page }) => {
   await page.goto("https://app.thetestingacademy.com/playwright/webtable");
   const kabirRow =
    page.locator('#employee-body tr ').filter({ hasText : "Kabir Khan"
   }).locator("//input[@type='checkbox']").check();
   page.pause();

});
