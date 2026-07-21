class DashboardPage
{
    constructor(page, productName)
    {
        this.page=page;
        this.products = page.locator(".card-body");
        this.productAddTocart= this.products.filter({hasText: productName}).getByRole("button", {name: "Add To Cart"});
        this.cartIcon = page.getByRole("listitem").getByRole("button", {name:"Cart"});
    }   
    async addToCart()
    {
        // Verify we are on the products page
        await this.products.first().waitFor();
        // Add specified product to the cart
        await this.productAddTocart.click();
    }
    async navigateToCart()
    {
        // Go to the cart page
        await this.cartIcon.click();
    }
}

module.exports={DashboardPage};


    
    