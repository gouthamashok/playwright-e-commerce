export class LoginPage {

    constructor(page){
        this.page=page;
        this.userNameInput=page.getByPlaceholder('Username');
        this.passwordInput=page.getByPlaceholder('Password');
        this.loginButton=page.locator('#login-button');
        this.errorMessage=page.locator('.error-button');
        
    }

    async navigateToLoginPage(){
        await this.page.goto('/');
    }

    async enterUserName(username){
        await this.userNameInput.fill(username);
    }

    async enterPassword(password){
        await this.passwordInput.fill(password);
    }

    async login(username,password){
        await this.enterUserName(username);
        await this.enterPassword(password);
        await this.loginButton.click();
    }


}