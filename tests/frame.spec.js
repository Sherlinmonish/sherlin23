import{test,expect} from '@playwright/test'

test("frame test",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    
    const locator=await page.frames()
    console.log("Total count of frames :", locator.length);
    
    for(let one of locator){
        console.log("frames onebyone: ",one.url());

    const Frame=page.frame({url:"https://ui.vision/demo/webtest/frames/"})
    await Frame.fill('//input[@name="mytext1"]',"playwright")
        
    }

    
    
})