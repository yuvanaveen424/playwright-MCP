const { test, expect } = require('@playwright/test');
test.beforeEach("Opening checkBox WebPage", async ({ page }) => {
    //Navigate to URl.
    await page.goto("https://demoqa.com/checkbox");
    // to expand home.
    await page.locator("//span[@class='rc-tree-switcher rc-tree-switcher_close']").click();
})
test("Downloads Validation", async ({ page }) => {
    //to expand download.
    await page.locator('.rc-tree-treenode.rc-tree-treenode-switcher-close.rc-tree-treenode-leaf-last > .rc-tree-switcher').click();
    //to select excel checckBOX.
    await page.getByRole("checkbox", { name: "Select Excel File.doc", exact: true }).click();
    // validating excelfile.
    await expect(page.locator(".text-success")).toHaveText("excelFile");
    //select wordfile checkBOx.
    await page.getByRole("checkbox", { name: "Select Word File.doc", exact: true }).click();
    // to get the result
    const result = await page.locator("#result").innerText();
    //print Result
    console.log(result);
    await page.screenshot(
        {
            path:"Screenshot/Download CheckBOX.png",fullPage:true
        }
    )
});
test("Document Validation", async ({ page }) => {
    //to expand document.
    await page.locator('div:nth-child(3) > .rc-tree-switcher').click();
    //to expand workspace.
    await page.locator("//*[@id='root']/div/div/div/div[2]/div[1]/div/div[3]/div/div/div/div[4]/span[2]").click();
    //to select React checkBox
    await page.getByRole("checkbox", { name: "Select React", exact: true }).click();
    // to select Angular CheckBox
    await page.getByRole("checkbox", { name: "Select Angular", exact: true }).click();
    // To select Veu CheckBox
    await page.getByRole("checkbox", { name: "Select Veu", exact: true }).click();
    // to print workspace result.
    const result = await page.locator("#result").innerText();
    console.log(result);
    //to expand office .
    await page.locator("//*[@id='root']/div/div/div/div[2]/div[1]/div/div[3]/div/div/div/div[8]/span[2]").click();
    //to  select public checkBox.
    await page.getByRole("checkbox", { name: "Select Public", exact: true }).check();
    // To select private CheckBox
    await page.getByRole("checkbox", { name: "Select Private", exact: true }).check();
    //to select classified checkBox
    await page.getByRole("checkbox", { name: "Select Classified", exact: true }).check();
    //to select general checkBox.
    await page.getByRole("checkbox", { name: "Select General", exact: true }).check();
    //to print document result.
    const result2 = await page.locator("#result").innerText();
    console.log(result2);
    await page.screenshot(
        {
            path:"ScreenShot/Document CheckBox.png"
        }
    );
});
test("DeskTop Validation", async ({ page }) => {
    //to expand DeskTop CheckBox
    await page.locator("//*[@id='root']/div/div/div/div[2]/div[1]/div/div[3]/div/div/div/div[2]/span[2]").click();
    //to select notes CheckBOx
    await page.getByRole("checkbox", { name: "Select Notes", exact: true }).check();
    // to select commands CheckBox
    await page.getByRole("checkbox", { name: "Select Commands", exact: true }).check();
    // to print Desktop result.
    const result = await page.locator("#result").innerText();
    console.log(result);
 await page.screenshot(
        {
            path:"ScreenShot/DeskTop CheckBox.png"
        }
    );
});
test("HomeValidation", async ({ page }) => {
    // to select home CheckBox
    await page.getByRole("checkbox", { name: "Select Home", exact: true }).check();
    // to print home Result.
    const result = await page.locator("#result").innerText();
    console.log(result);
    await expect(page.locator("#result")).toContainText("You have selected :homedesktopdocumentsdownloadsnotescommandsworkspaceofficewordFileexcelFilereactangularveupublicprivateclassifiedgeneral");
     await page.screenshot(
        {
            path:"ScreenShot/Home CheckBox.png"
        }
    );
});
