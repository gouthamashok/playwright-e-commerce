import {test, expect} from '@playwright/test';
import { CheckoutPage } from "../page_objects/CheckoutPage";
import { LoginPage } from "../page_objects/LoginPage";
import { InventoryPage } from "../page_objects/InventoryPage";
import { CartPage } from "../page_objects/CartPage";
import logindata from "../test-data/logindata.json" with{type:'json'};

test.describe('Checkout testing', async ()=>{

    let loginpage;
    let cartpage;
    let checkoutpage;
    
    test.beforeEach(async({page})=>{

        loginpage=new LoginPage(page);
        cartpage=new CartPage(page);
        checkoutpage=new CheckoutPage(page);

        await loginpage.navigateToLoginPage();
        await loginpage.login(logindata.validuser[0].username, logindata.validuser[0].password);


    })

    test('Verify error messages in checkout page', async ()=>{

        await cartpage.navigateToCartPage();

        await cartpage.clickOnCheckoutButton();

        await checkoutpage.clickOnContinueButton();

        await expect(checkoutpage.errormessage).toBeVisible();
    })
})
