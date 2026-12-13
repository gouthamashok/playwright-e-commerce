export class CheckoutPage{

    constructor(page){
        this.page=page;
        this.continueButton=page.locator('#continue');
        this.errormessage=page.locator('.error-message-container');
    }

    async clickOnContinueButton(){
        
        await this.continueButton.click();
    }

}