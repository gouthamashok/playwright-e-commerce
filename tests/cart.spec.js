import {test,expect} from '@playwright/test';
import { LoginPage } from '../page_objects/LoginPage';
import logindata from '../test-data/logindata.json' with{type:'json'};
import {CartPage} from '../page_objects/CartPage';
import {CheckoutPage} from '../page_objects/CheckoutPage';

test.describe("Cart testing", async()=>{
    let loginpage;
    let cartpage;

    test.beforeEach(async({page})=>{

        loginpage=new LoginPage(page);
        cartpage=new CartPage(page);
        checkoutpage=new CheckoutPage(page);

        await loginpage.navigateToLoginPage();

        await loginpage.login(logindata.validuser[0].username,logindata.validuser[0].password);

    })

    test('Test single item in cart', async({})=>{

        await cartpage.addSingleItemToCart(logindata.singleitem);

        await cartpage.navigateToCartPage();

        const text=await cartpage.checkItemInCart(logindata.singleitem);

        expect(text).toBe(logindata.singleitem);
    })

    test('Add multiple item to cart', async({})=>{

        let text=[];

        for(let item of logindata.multipleitems){

            await cartpage.addSingleItemToCart(item);
        }

        await cartpage.navigateToCartPage();

        for(let item of logindata.multipleitems){

            text.push(await cartpage.checkItemInCart(item));
        }

        expect(text.sort()).toEqual(logindata.multipleitems.sort());
    })

    test('Count the number of items in cart', async({})=>{
        
        for(let item of logindata.multipleitems){
            await cartpage.addSingleItemToCart(item);
        }

        await cartpage.navigateToCartPage();

        const text=await cartpage.cartBadge.textContent();

        expect(await cartpage.cartItemCount.count()).toBe(Number(text));

    })


    test.only('Verify continue shopping', async()=>{

        for(let item of logindata.multipleitems){
            await cartpage.addSingleItemToCart(item);
        }

        await cartpage.navigateToCartPage();

        await cartpage.clickOnContinueShopping();
    })

    test('Verify Checkout Error', async()=>{

        await cartpage.navigateToCartPage();

        await cartpage.clickOnCheckoutButton();

        await cartpage.clickOnContinueButton();

    })
    
})
