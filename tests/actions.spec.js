//hover method
//import{test,expect} from '@playwright/test'
const{test,expect} = require ('@playwright/test')

test("hover",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//button[text() = 'Point Me']")

    await page.pause()

})


test("Double click",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//input[@id='field1']").fill("SherlinMonish")

    await page.pause()
})