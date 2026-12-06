import { test, expect } from "@playwright/test";
test.beforeEach("Opening window page", async ({ page }) => {
    await page.goto("https://demoqa.com/browser-windows");
    await expect(page).toHaveTitle("demosite");
    await expect(page).toHaveURL(/browser-window/);
})
test("New Tab", async ({ page }) => {
    const newPagePromise = page.context().waitForEvent("page");
    await page.locator("id=tabButton").click();
    const newPage = await newPagePromise;
    await expect(newPage).toHaveURL(/sample/);
    await expect(newPage.locator("h1")).toHaveText("This is a sample page");
    console.log("new page Title : "+ await newPage.title());
    console.log("parent page title :" + await page.title());
})
test("new window" ,async({page})=>
{
    const newwindowprmise = page.waitForEvent("popup");
    await page.locator("#windowButton").click();
    const newwindow =  await newwindowprmise;
    await expect(newwindow).toHaveURL(/sample/)
    console.log("new Window Url :" +  newwindow.url());
})