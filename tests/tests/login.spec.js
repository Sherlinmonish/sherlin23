/*import { test, expect } from '@playwright/test';

test('Login Test - Valid Credentials', async ({ page }) => {
  
  // Step 1: Navigate to Login Page
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  
  // Step 2: Enter Username
  await page.fill('#username', 'student');
  
  // Step 3: Enter Password
  await page.fill('#password', 'Password123');
  
  // Step 4: Click Login Button
  await page.click('#submit');
  
  // Step 5: Verify URL after login
  await expect(page).toHaveURL(/logged-in-successfully/);
  
  // Step 6: Assert Success Message
  await expect(page.locator('.post-title')).toHaveText('Logged In Successfully');

  await page.waitForTimeout(3000);
}); */

import { test, expect } from '@playwright/test';

test('Playwright Basic Commands Practice', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // fill
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');

    // inputValue
    const enteredName = await page.inputValue('#user-name');
    console.log("Entered Username:", enteredName);

    // click
    await page.click('#login-button');

    // textContent
    const title = await page.textContent('.title');
    console.log("Page Title:", title);
    await page.waitForTimeout(5000);
});

