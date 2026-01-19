const{test, expect} = require('@playwright/test');

//syntax for any test
test('First JS test',async function({browser,page})
{
    //playwright code 
    //launch new fresh browser instance [browser context][Note: if browser context has no context option directly define page in function]
    //const context=browser.newContext();
    //open a new page in above instance
    //const page=(await context).newPage();
    //open a url
    await page.goto("https:testautomationpractice.blogspot.com");
    console.log(await page.title());
    let title=await page.title();
    await expect(page).toHaveTitle(title);
    await expect(page.locator("h3[class='post-title entry-title']")).toHaveText("GUI Elements");
});