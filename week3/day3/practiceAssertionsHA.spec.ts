import{test,expect} from "@playwright/test"
test('Hands-on Practice on Assertion',async({page})=>{
    //Navigate to the page
    await page.goto('https://leafground.com/input.xhtml')
    //Validate a Disabled Textbox
    await expect(page.getByPlaceholder('Disabled')).toBeDisabled()
    // Validate an Enabled Textbox
    await expect(page.getByPlaceholder('Babu Manickam')).toBeEnabled()
    await page.locator('.ui-inputfield.ui-inputtext.ui-widget.ui-state-default.ui-corner-all').nth(7).fill('Rajeshwari')
    //Soft Assertion Practice
    await expect.soft(page.locator('.ui-inputfield.ui-inputtext.ui-widget.ui-state-default.ui-corner-all').nth(8)).toBeDisabled()
    // Fill Data
    await page.getByPlaceholder('Your email and tab').fill('Playwright Learning')
    console.log('Assertion completed sucessfully');
    
});