import { test, expect, Locator } from '@playwright/test';

test('Basic verify how to handle multiple elements ', async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    page.waitForTimeout(2000);
    const links = page.locator('a.list-group-item');
    const fg =  links.filter({ hasText : "Forgotten Password"});
    fg.click();
    page.waitForTimeout(2000);
    console.log(fg.getAttribute('href'));
    //page.pause();
    const orderHistory = links.filter({ hasText : 'Order History'});
});
