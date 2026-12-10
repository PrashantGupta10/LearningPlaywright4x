import{test, expect, Locator} from '@playwright/test';

test("verify the student login functionality", async({page})=>{
await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

await page.waitForTimeout(3000);
let studentEmail:Locator = page.locator("input[id='email']");
let studentPassword:Locator = page.locator("input[id='password']");
let chkRemember:Locator = page.locator("input[name='remember']");
let btnLogin:Locator = page.locator("button[class='login-btn']");    
await studentEmail.fill("student@gmail.com");
await studentPassword.fill("student123");
await chkRemember.check();
await btnLogin.click();


});