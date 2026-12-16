import{test, expect, Locator} from '@playwright/test';
test('Basic verification how to hadle multiple elements filter', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    await page.waitForTimeout(2000);
    const footerLinks:Locator[] = await page.locator('footer a').all();
    console.log(footerLinks.length);

    for(const link of footerLinks){
        console.log(link);
        console.log(await link.innerText());
        console.log(await link.getAttribute('href'));
    }

});
