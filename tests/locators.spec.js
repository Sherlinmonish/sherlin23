import{test} from "@playwright/test";


test("xpath  - locators",async({page})=>{
    await page.goto("https://www.facebook.com/")
    const userName = await page.locator("//input[@id='email']")
    await userName.fill("Sherlin");
    const password = await page.locator("//input[@type='password']")
    await password.fill("Fredy@23");

   // const loginBtn = await page.locator("//button[@data-testid='royal-login-button']")
    //await loginBtn.click();

    
    await page.waitForTimeout(3000);
})