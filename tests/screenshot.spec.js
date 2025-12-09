import{test,expect} from '@playwright/test'
import path from 'path'

test("screenshot",async({page})=>{
    await page.goto("https://practicetestautomation.com/")

    await page.screenshot({path:"tests\screenshot/"+"automation.png"})
    await page.screenshot({path:"tests\screenshot/"+"fullpage.png",fullPage:true})

    await page.locator('//img[@data-recalc-dims="1"]').screenshot({path:"testsscreenshot"+"blockpage.png"})

    await page.waitForTimeout(3000)
})