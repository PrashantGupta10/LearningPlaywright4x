import{test, expect} from '@playwright/test';
test('Basic verification how to hadle multiple elements filter', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    await page.waitForTimeout(2000);

    const rightPanelLinks: string[] = await page.locator("a.list-group-item").allInnerTexts();
    console.log(rightPanelLinks.length);

    for(const link of rightPanelLinks){
        console.log(link);
    }
    for(const linkText of rightPanelLinks){
        if (linkText=="Forgotton Password"){
            await page.getByText(linkText).first().click();
        }
    }

});
