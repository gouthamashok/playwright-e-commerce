import{test,expect} from '@playwright/test';
import { LoginPage } from '../page_objects/LoginPage';
import logindata from '../test-data/logindata.json' with {type:'json'};
import { InventoryPage } from '../page_objects/InventoryPage';

test.describe('Inventory tests',()=>{
    let loginpage;
    let inventorypage;

    test.beforeEach(async({page})=>{

        loginpage=new LoginPage(page);
        inventorypage=new InventoryPage(page);
        loginpage.navigateToLoginPage();
        loginpage.login(logindata.validuser[0].username,logindata.validuser[0].password);

    })

    test('Sort the products A to Z', async({page})=>{

        // selecting the az in sorting dropdown
        await inventorypage.sortProducts('az');

        // extracting the all name texts from item
        const names=await inventorypage.itemNames.allTextContents();

        //used split operator bcz it will create new array and it will not affect the orginal array
        //will do sort and compare it to orginal array
        expect(names).toEqual([...names].sort());

    })

    test ('Sort the product Z to A', async({page})=>{

        // selecting the za in sorting dropdown
        await inventorypage.sortProducts('za');

        // extracting the all name texts from item
        const names= await inventorypage.itemNames.allTextContents();

        //used split operator bcz it will create new array and it will not affect the orginal array
        //will do sort and reverse that and then compare it to orginal array
        expect(names).toEqual([...names].sort().reverse());

    })

    test('Sort the products from low to high price', async({page})=>{

         // selecting the low to high in sorting dropdown
        await inventorypage.sortProducts('lohi');

        const names=await inventorypage.itemprice.allTextContents();

        //removing $ from $9.66 and converting string to number by using array method map
        const newnames=names.map(n=>{
            Number(n.replace('$',''));
        })

        //sort method will always sort the array by alphabetically so we have to give the logic (a,b)=>a-b
        expect(newnames).toEqual([...newnames].sort((a,b)=>a-b));

    })

    /**test('Sort the products from high to low price', async({page})=>{

         // selecting the high to low in sorting dropdown
        await inventorypage.sortProducts('hilo');

        const names=await inventorypage.itemprice.allTextContents();

        //removing $ from $9.66 and converting string to number by using array method map
        const newnames=names.map(n=>{
            Number(n.replace('$',''));
        })

        //sort method will always sort the array by alphabetically so we have to give the logic (a,b)=>a-b
        expect(newnames).toEqual([...newnames].sort((a,b)=>b-a));

    })**/
})


