import { test, expect } from '@playwright/test';
test.beforeEach("Open  download and upload Webpage", async ({ page }) => {
    await page.goto("https://demoqa.com/upload-download");
});
test("Upload a file", async ({ page }) => {
    const path = "C:/Users/navee/eclipse-workspace/MY_First/Screenshots/axisDrag.png";
    await page.locator("#uploadFile").setInputFiles(path);
    await expect(page.locator("#uploadedFilePath")).toContainText("axisDrag")
    await page.screenshot(
        {
            path:"ScreenShot/upload.png"
        }
    );
});
test("Download a file", async ({ page }) => {
    const downloadPromise = page.waitForEvent("download");
    await page.locator("#downloadButton").click();
    const download = await downloadPromise;
    console.log("Downloaded file:", download.suggestedFilename());
    expect(download.suggestedFilename()).toBeTruthy();
    await page.screenshot(
        {
            path:"ScreenShot/download.png"
        }
    );
});