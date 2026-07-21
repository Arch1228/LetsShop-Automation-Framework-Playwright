class OrderHistoryPage
{
    constructor(page)
    {
        this.page=page;
        this.ordersTable = page.getByRole('table');
        this.ordersTableRows = page.locator("tbody tr");
        this.ordersTableHeaders = page.locator("th");
        this.viewButton = page.getByRole("button", { name: 'View'});
    }
    async navigateToOrderSummaryPage(orderId)
    {
        
        // Wait for the orders page to load
        await this.ordersTable.waitFor();

        // Find and view the order details
        const rows = await this.ordersTableRows;

        // Iterate through the rows to find the matching order ID
        for (let i=0; i < await rows.count(); i++) 
        {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) 
            {
                await rows.nth(i).getByRole("button", { name: 'View'}).click();
                break;
            }
        }

    }
}

module.exports={OrderHistoryPage};  