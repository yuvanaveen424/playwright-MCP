const { test, expect } = require('@playwright/test');
test.beforeEach("Opening Buttons page", async ({ page }) => {
  //Navigate to the URl.
  await page.goto("https://demoqa.com/buttons");
  //validating the title
  await expect(page).toHaveTitle("demosite");
  //validating the url
  await expect(page).toHaveURL("https://demoqa.com/buttons");
});
test("Double Click button Validation", async ({ page }) => {
  //perforn Double click operation.
  await page.getByRole("button", { name: 'Double Click Me', exact: true }).dblclick();
  //Validating the double click 
  await expect(page.locator("#doubleClickMessage")).toHaveText("You have done a double click");
  console.log("Double Click Button Validation -  PASS");
  await page.screenshot({
    path: "Screenshot/doubleClick.png"
  });
});
test("Right Click Validation", async ({ page }) => {
  //perform Right Click 
  await page.getByRole('button', { name: 'Right Click Me' }).click({ button: 'right' });
  //Validating the right click.
  await expect(page.locator("#rightClickMessage")).toHaveText("You have done a right click");
  console.log("Right Click button Validation - PASS");
  await page.screenshot({
    path: "Screenshot/RightClick.png"
  });

});
test(" Click me button Validation", async ({ page }) => {
  //perform Right Click 
  await page.getByRole('button', { name: 'Click Me', exact: true }).click();
  //Validating the right click.
  await expect(page.locator("#dynamicClickMessage")).toHaveText("You have done a dynamic click");
  console.log("Click me Validation - PASS");
  await page.screenshot({
    path: "Screenshot/ClickMe.png"
  });
});