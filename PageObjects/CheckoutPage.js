class CheckoutPage
{
    constructor(page)
    {
        this.page= page;
        this.creditCardNumberTextbox = page.getByRole('textbox').first();
        this.expiryDateCombobox = page.getByRole('combobox');
        //this.expiryYearCombobox = page.getByRole('combobox').nth(1);
        this.cvvTextbox = page.getByRole('textbox').nth(1);
        this.nameOnCardTextbox = page.getByRole('textbox').nth(2);
        this.applyCouponTextbox = page.locator('input[name="coupon"]');
        this.applyCouponButton = page.getByRole('button', {name: 'Apply Coupon'});
        this.successCouponMessage= page.getByText('Coupon Applied');
        this.countryDropdown = page.getByPlaceholder("Select Country");
        this.countryDropdownOptions = page.locator('.ta-results');
        this.countrySelected = page.getByRole('button', { name: ' India' });
        this.placeOrderButton = page.getByText("PLACE ORDER");
        this.usernameLabel = page.locator(".user__name [type='text']").first();
    }

    async enterPersonalInformation()
    {
        //Enter credit card details: CC number, Expiry date, CVV, Name on CC
        await this.creditCardNumberTextbox.press('Control+A');
        await this.creditCardNumberTextbox.first().fill('1234567890123456');
        await this.expiryDateCombobox.first().selectOption({label:"05"});
        await this.expiryDateCombobox.nth(1).selectOption({label:"30"});
        await this.cvvTextbox.fill('544');
        await this.nameOnCardTextbox.fill('Archana Malwade');
    }
    async applyCoupon()
    {
        //Apply coupon
        await this.applyCouponTextbox.fill('rahulshettyacademy');
        await this.applyCouponButton.click();

        //Validate successful message after applying coupon
        const megVisible= await this.successCouponMessage;
        await megVisible.waitFor();
    }
    async addShippingInformation()
    {
        // Fill in the country details
        await this.countryDropdown.pressSequentially("ind",{delay:100});
        await this.countryDropdownOptions.waitFor();
        await this.countrySelected.click();
    }
    async placeOrder()
    {
        // Place the order
        await this.placeOrderButton.click();
    }
}
module.exports = {CheckoutPage};

 


        
    
        