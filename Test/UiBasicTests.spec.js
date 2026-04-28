const {test, expect} = require('@playwright/test');

test ("Browser Context Tescase", async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    const userName = page.locator('input#username');
    const signIn = page.locator('input#signInBtn');
    const cardTitles = page.locator(".card-body a");
    await userName.fill("rahulshetty");
    await page.locator('input#password').fill("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.locator("[style*='none']").textContent());
    await expect(page.locator("[style*='none']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
    // console.log(await cardTitles.first().textContent());
    // console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
});

test ("Page Context Playwright Test", async({page})=>
{    
    await page.goto("https://www.google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});

test ("UI controls", async({page})=>
{    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator('input#username');
    const dropdown = page.locator('select.form-control');
    const documentLink = page.locator("[href*='documents-request']");
    await userName.fill("rahulshettyacademy");
    await page.locator('input#password').fill("Learning@830$3mK2");
    await dropdown.selectOption("consult"); //dropdown selection
    await page.locator(".radiotextsty").last().click(); // radiobutton selection
    await page.locator("#okayBtn").click(); //button selection
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked(); //assertion
    // await page.pause();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked(); //action is performed outside the bracket
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy(); //action is performed inside the bracket
    await expect(documentLink).toHaveAttribute("class","blinkingText");

});

test ("Child Windows Handling", async({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('input#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");

    //we have to tell playwright wait for an event of new page

    const [newPage] = await Promise.all(
    [context.waitForEvent('page'), //listen for any new page
    documentLink.click(),]); //new page is opened
    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    // console.log(domain);
    await userName.fill(domain);
    console.log(await userName.inputValue());

});