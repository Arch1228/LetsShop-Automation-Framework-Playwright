class MyCartPage
{
    constructor(page,productName)
    {
        this.page=page;
        this.productsList = page.locator("div li");
        this.checkoutButton = page.getByRole("button", {name: "Checkout"});
        this.productNameOnCheckoutPage = page.getByText(productName);
    }
    async performCheckout()
    {
        // Wait for the cart page to load i.e. wait for the 1st cart item to load
        await this.productsList.first().waitFor();
        // Proceed to checkout
        await this.checkoutButton.click();
    }
}
module.exports={MyCartPage};  
    