import {test} from "@playwright/test"
test("Telerick Dropdown Validation",async({page})=>{
    await page.goto("https://www.telerik.com/contact")
    await page.locator("//select[@id='Dropdown-1']").selectOption({value:"General Inquiries"})
    await page.locator("//select[@id='Dropdown-2']").selectOption({label:"DevCraft"})
    await page.locator("//select[@id='Country-1']").selectOption({index:2})

    page.screenshot({
        path:".screenshot/telerickss.png",
        fullPage:true
    })
})