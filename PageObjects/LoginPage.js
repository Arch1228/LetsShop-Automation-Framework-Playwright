class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.usernameTextbox = page.getByRole("textbox",{name:"email"});
        this.passwordTextbox = page.getByPlaceholder("enter your passsword");
        this.loginButton = page.getByRole("Button", {name:"Login"});
    }
    
    async navigateToUrl()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    
    }
    async performLogin(username,password)
    {
        await this.usernameTextbox.fill(username);
        await this.passwordTextbox.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');

    }
}

module.exports={LoginPage};




    