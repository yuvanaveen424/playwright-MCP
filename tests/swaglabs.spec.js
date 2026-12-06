import{test,expect} from "@playwright/test";
test("opening swaglabs", async({page})=>
{
    await page.goto("https://www.saucedemo.com/");
    const name = await page.getByPlaceholder("Username");
    name.fill("standard_user");
    name.clear();
    await expect(name).toBeEmpty();
    await page.locator("id=password").fill("secret_sauce");
    await expect(page.getByRole("button",{name:"Login",exact:true})).toBeEnabled();
    await page.getByRole("button",{name:"Login",exact:true}).click();
    const url =  page.url();
    console.log(url);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator("h1")).toHaveText("Products");

})