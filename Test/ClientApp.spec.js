const { test, expect } = require('@playwright/test');

test("Client App Login", async ({ page }) => {
    const products = page.locator(".card-body");
    const productName = 'ZARA COAT 3';
    const email = "mantoshpanda@flash.co";

    await page.goto("https://rahulshettyacademy.com/client");
    console.log(await page.title());

    await page.locator('input#userEmail').fill(email);
    await page.locator('input#userPassword').fill('Sriram2@');
    await page.locator("[value='Login']").click();

    // await page.waitForLoadState('networkidle'); // behaving flaky at times

    await page.locator(".card-body b").first().waitFor();

    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

    const count = await products.count();

    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            // add to cart
            await products.nth(i).locator("text=Add To Cart").click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();

    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();

    await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();

    const optionCount = await dropdown.locator("button").count();

    for (let i = 0; i < optionCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);

    await page.locator(".field input.input.txt.text-validated").fill("372292109343007");
    await page.locator(".field select").first().selectOption("05");
    await page.locator(".field select").last().selectOption("28");

    await page.locator(".field.small .input.input.txt").first().fill("3008");
    await page.locator(".field input[type='text']").nth(2).fill("Mantosh Panda");
    await page.locator(".field.small .input.input.txt").last().fill("rahulshettyacademy");

    await page.locator(".field button").click();
    await page.locator(".action__submit").click();

    await expect(page.locator(".hero-primary"))
        .toHaveText(" Thankyou for the order. ");

    const orderId = await page
        .locator(".em-spacer-1 .ng-star-inserted")
        .textContent();

    console.log(orderId);

    await page.locator(".btn-custom[routerlink*='orders']").click();
    await page.locator("tbody").waitFor();

    const orderRows = page.locator("tbody tr");

    for (let i = 0; i < await orderRows.count(); i++) {
        const rowOrderId = await orderRows.nth(i).locator("th").textContent();

        if (orderId.includes(rowOrderId)) {
            orderRows.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
});