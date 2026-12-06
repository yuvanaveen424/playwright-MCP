import { test, expect } from "@playwright/test";
test.beforeEach("Opening alert page", async ({ page }) => {
    await page.goto("https://demoqa.com/alerts");
    await expect(page).toHaveTitle("demosite");
    await expect(page).toHaveURL("https://demoqa.com/alerts");
})
test("Simple alert", async ({ page }) => {
    page.once("dialog", async dialog => {
        console.log("alert type :" + dialog.type());
        const text_msg = dialog.message();
        console.log("Alert Message : " + text_msg);
        expect(text_msg).toBe("You clicked a button");
        await dialog.accept();
    })
    await page.locator("#alertButton").click();
})
test("Timer alert", async ({ page }) => {
    const dialogPromise = page.waitForEvent('dialog');
    await page.locator("#timerAlertButton").click();
    const dialog = await dialogPromise;
    console.log("alert type : " + dialog.type());
    const text = dialog.message();
    console.log("alert message :" + text);
    dialog.accept();
    expect(text).toBe("This alert appeared after 5 seconds");
})
test("Confirm alert", async ({ page }) => {
    page.once("dialog", async dialog => {
        dialog.accept();

    })
    await page.locator("#confirmButton").click();
    const confirm_text = await page.locator("#confirmResult").innerText();
    console.log(confirm_text);
    await expect(page.locator("#confirmResult")).toHaveText("You selected Ok");

})
test("prompt alert", async ({ page }) => {
    page.once('dialog', async dialog => {
        await dialog.accept("rajesh");
    })
    await page.locator("#promtButton").click();
    const prompt_text = await page.locator("#promptResult").innerText();
    console.log(prompt_text);
    await expect(page.locator("#promptResult")).toHaveText("You entered rajesh");

})