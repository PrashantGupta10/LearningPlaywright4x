import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://bstackdemo.com/signin');
  await page.waitForTimeout(2000);
  await page.getByText('Select Username').click();
  await page.getByText('demouser', { exact: true }).click();
  await page.waitForTimeout(1000);
  await page.locator('#react-select-3-input').click();
  await page.getByText('testingisfun99', { exact: true }).click();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.locator('[id="1"]').getByText('Add to cart').click();
  await page.getByText('Checkout').click();
  await page.waitForTimeout(2000);
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Prashant');
  await page.getByRole('textbox', { name: 'First Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Gupta');
  await page.getByRole('textbox', { name: 'Last Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Address' }).fill('Trilok Puri');
  await page.getByRole('textbox', { name: 'Address' }).press('Tab');
  await page.getByRole('textbox', { name: 'State/Province' }).fill('Delhi');
  await page.getByRole('textbox', { name: 'State/Province' }).press('Tab');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('110091');
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.locator('[data-test="shipping-address-heading"]').click();
});