import{test} from "@playwright/test";
test('dropdown tittle', async ({ page }) => {
    await page.goto('https://letcode.in/dropdowns');
    const language =await page.locator("//select[@id='lang']");
    await language.selectOption({label: "Java"});
    await language.selectOption({value:"java"})
    await language.selectOption({index:0})
    const languageTxt = await language.locator("option:checked").textContent();

    const superhero = await page.locator("//select[@id='superheros']");
    await superhero.selectOption([{label : "Ant-Man"},{value : "aq"},{index : 2}]);
    const superheroTxt = await language.locator("option:checked").allTextContents();


    await page.waitForTimeout(3000);
    
})
