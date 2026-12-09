import {test, expect, Locator} from '@playwright/test';

test("Verify the eror message in the wingify Free Trial", async({page})=>{
await page.goto("https://vwo.com/free-trial/",{
    referer : 'https://google.com',
    waitUntil : 'load',    
});

    let userEmail =  page.locator("//input[@id='free-trial-step1-email']");
    await userEmail.fill("abcdfgddg");

    let chkbox1:Locator = page.locator("//input[@id='free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox']");
    await chkbox1.click();

    let chkbox2:Locator = page.locator("//input[@id='free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox']");
    await chkbox2.click();

    let createAccount:Locator = page.locator("//button[@data-qa='page-su-submit']").first();
    await createAccount.click();
    await page.waitForTimeout(2000);
    
    let error_element = page.getByText('The email address you entered');
    console.log(await error_element.innerText());
    await expect(error_element).toContainText("The email address you entered is incorrect.");

});
