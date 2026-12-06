interface TestUser {
    username:string;
    password :string;
    email?:string

}

const user1:TestUser = {
   username : "standard_user",
   password : "password@123"

};

const user2:TestUser = {
    username :"problem_user",
    password :"password@123",
    email:"problem123@gmail.com"
};

function greetUser(username:string):string
{
 const greet = greetUser("Boss");
 return greet;
 console.log(greet);
}
const products:string[] =["nokia",'samsung','iphone']
products.forEach(product =>{
    console.log(product);
})

import {test,expect} from '@playwright/test';
test('Swag labs',async({page})=> {
    await page.goto("https://www.saucedemo.com/");
    const title = await page.title();
    await expect(page).toHaveTitle("Swag Labs");
})