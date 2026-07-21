class OrderSummaryPage
{
    constructor(page)
    {
        this.page=page;
        this.orderIdOnSummaryPage = page.locator(".col-text");
    }
    async getOrderIdOnSummaryPage()
    {
        await this.page.waitForLoadState('networkidle');
        const orderSummary = await this.orderIdOnSummaryPage.textContent()
        return orderSummary;
    }
}
module.exports={OrderSummaryPage};

