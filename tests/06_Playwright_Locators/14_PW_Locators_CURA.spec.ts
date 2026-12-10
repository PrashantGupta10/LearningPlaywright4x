import {test, expect, Locator} from '@playwright/test';

test("Verify the make appointment functionality", async({page})=>{
// await page.goto("https://katalon-demo-cura.herokuapp.com/",{
//     referer : 'https://google.com',
//     waitUntil : 'load',    
// });

// let makeAppointment:Locator = page.locator("//a[@id='btn-make-appointment']");
//     await makeAppointment.click();
//     await page.waitForTimeout(1000);

//     let userName =  page.locator("//input[@id='txt-username']");
//     await userName.fill("John Doe");

//     let passWord = page.locator("//input[@id='txt-password']");
//     await passWord.fill("ThisIsNotAPassword");
//     let login:Locator = page.locator("//button[@id='btn-login']");
//     await login.click();
//     await page.waitForTimeout(2000);
    
//     let visibleElement = page.locator("//h2[text()='Make Appointment']");
//     console.log(await visibleElement.innerText());
//     await expect(visibleElement).toContainText("Make Appointment");
await page.goto('https://katalon-demo-cura.herokuapp.com/');
  await page.getByRole('link', { name: 'Make Appointment' }).click();
  await page.getByLabel('Username').fill('John Doe');
  await page.getByLabel('Password').fill('ThisIsNotAPassword');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();

});
