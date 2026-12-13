import { test, expect} from '@playwright/test';
import { LoginPage } from '../page_objects/LoginPage.js';
import logindata from '../test-data/logindata.json' with {type:'json'};

test.describe('Login Tests', () => {

    let loginpage;

    test.beforeEach(async ({page})=>{

        //creating object for LoginPage
        loginpage=new LoginPage(page);
        
        //opening the website
        loginpage.navigateToLoginPage();

    })

    for(const user of logindata.validuser){

        test(`login with valid user: ${user.username}`, async({page})=>{

            //entering the username and password and click on login
            loginpage.login(user.username, user.password);

            //validating whether login is done or not
            await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        })
    }

      for(const user of logindata.invaliduser){

        test(`login with invaliduser: ${user.username}`,async({page})=>{

            await loginpage.login(user.username,user.password);
            await expect(loginpage.errorMessage).toBeVisible();
            
        })
      }

    



})
