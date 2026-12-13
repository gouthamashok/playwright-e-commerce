export class CartPage{

    constructor(page){

        this.page=page;
        this.singleItemName=(item)=>{
           return page.locator('.inventory_item').
            filter({hasText:item}).
            getByRole("button",{name:'Add to cart'});

        };

        this.addedItem=(item)=>{
            return page.locator('.cart_item').
            filter({hasText:item}).
            locator('.inventory_item_name')
        };

        this.cartButton=page.locator('.shopping_cart_link');
        this.cartBadge=page.locator('.shopping_cart_badge');
        this.cartItemCount=page.locator('.cart_item');
        this.continueShopping=page.getByRole('button',{name:'Continue Shopping'});
        this.checkoutButton=page.getByRole('button',{name:"Checkout"});
        
    }

    async addSingleItemToCart(item){

        await this.singleItemName(item).click();
    }

    async navigateToCartPage(){
        await this.cartButton.click();
    }

    async checkItemInCart(item){
        const text=await this.addedItem(item).textContent();
        return text;
    }

    async clickOnContinueShopping(){
        await this.continueShopping.click();
    }

    async clickOnCheckoutButton(){

        await this.checkoutButton.click();
    }

    
}