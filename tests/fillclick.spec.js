const {test, expect}=require('@playwright/test')

test('Fill and click',async ({browser},testInfo)=>
{ 
    const browserContext=await browser.newContext();
    const page=await browserContext.newPage();
    const name=page.locator('#name');
    const textContext=page.locator('h3[itemprop="name"]');
    const allTextContext=page.locator("//table[@name='BookTable']//tr//td[1]");
    const radioButton=page.locator("#male");
    const checkbox=page.locator("#sunday");
    const newTab=page.locator("//button[contains(.,'New Tab')]");
    const popup=page.locator('#PopUp');
    //get title and assert
    await page.goto("https:testautomationpractice.blogspot.com");
    await expect(page).toHaveTitle("Automation Testing Practice");
    console.log(await page.title());

    //fill and get input value,assert
    await name.fill('Playwrighttester');
    console.log(await name.inputValue());

    //getTextContext
    await textContext.textContent();
    console.log(await textContext.textContent());

    //getAllTextContext
    const listOfCOlumnValues=allTextContext.allTextContents();
    console.log(listOfCOlumnValues);

    //Select radio button
    await radioButton.click();
    await expect(radioButton).toBeChecked(); 

    //select checkbox
    //checks the checkbox if unchecked
    await checkbox.check();

    //Check the checkbox if it is unchecked else do nothing
    await checkbox.setChecked(true);

    //Assert if checkbox is checked
    await expect(checkbox).toBeChecked(); 

    //Uncheck
    await checkbox.uncheck();
    expect(await checkbox.isChecked()).toBeFalsy();

    //new tab 
    // wait for event should be always before performing an action click() to open a  new tab
    // listen for any new page to be pending,rejected and fullfilled
    const [newPage]=await Promise.all([
    browserContext.waitForEvent('page'),
    newTab.click(),
    ]);// putting it in array will make playwright to waitfor event listener to fire and open a new tab.(i.e,Both executes parallely)
    const newTabTitle=await newPage.title();
    console.log(newTabTitle);
 
    //Handling multiple tabs
    //const allpages=page.context().pages();
   
    //Switching to other tab
     await page.bringToFront();
    
     //Handling popup
    const [newPopup]=await Promise.all([
    page.waitForEvent('popup'),
    popup.click(),
    ]);
     const popuptitle=await newPopup.title();
     console.log(popuptitle);

     //Drop down
     await page.bringToFront();
     const dropDownButton=page.locator("button[class='dropbtn']");
     await dropDownButton.hover();
     const dropDownContent=page.locator("div[class='dropdown-content']>a");
     await page.getByRole('link',{name: 'Laptops'}).click();
     
});