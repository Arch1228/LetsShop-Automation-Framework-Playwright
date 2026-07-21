class OrderConfirmationPage
{
    constructor(page)
    {
        this.page = page;
        this.orderConfirmationSuccessMessage = page.getByText(" Thankyou for the order. ");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
        this.orderHistoryPageLink = page.getByText(" Orders History Page ");
    }
    async getOrderId()
    {        
        //const msgSuccess= await this.orderConfirmationSuccessMessage;
        //await msgSuccess.waitFor();
        // Capture the ordrer ID
        const orderId=await this.orderId.textContent();
        return orderId;
    }
    async navigateToOrderHistoryPage()
    {
        // Go to 'My Orders' page
        await this.orderHistoryPageLink.click();
    }
}
module.exports = {OrderConfirmationPage};   