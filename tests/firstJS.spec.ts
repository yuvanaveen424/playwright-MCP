 import {test,expect} from '@playwright/test'
 const url:string ="https://www.saucedemo.com/";
  interface user
  {
    username : string;
    password: string;
  }

  const swag:user ={
      username :"standard_user",
      password : "secret_sauce"
  };
  test('verify SauceDemo title', async({page})=>{
  await page.goto(url);
  await expect(page).toHaveTitle(/Swag Labs/);
  console.log(swag.username);
  console.log(swag.password);
  await page.locator('#user-name').fill(swag.username);
  await page.locator("#password").fill(swag.password);
  await page.locator("#login-button").click();
  await expect(page).toHaveURL(/inventory.html/);


  });
  