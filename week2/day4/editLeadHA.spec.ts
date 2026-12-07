import {test} from "@playwright/test"
test("create Lead",async({page})=>{

    await page.goto('http://leaftaps.com/opentaps/control/main')
    await page.locator('//input[@id="username"]').fill('democsr2')
    await page.locator('//input[@id="password"]').fill('crmsfa')
    await page.locator('//input[@value="Login"]').click()
    await page.getByRole('link',{name:'CRM/SFA'}).click()  
    await page.getByText('Create Lead').click()
    await page.locator('(//input[@class="inputBox"])[1]').fill("xtract")
    await page.locator('(//input[@class="inputBox"])[3]').fill("Rajeshwari")
    await page.locator('(//input[@class="inputBox"])[4]').fill("G")
    await page.getByRole('button',{name:'Create Lead'}).first().click()
    await page.getByRole('link',{name:'Edit'}).click()  
    await page.locator('(//input[@class="inputBox"])[1]').clear()
    await page.locator('(//input[@class="inputBox"])[1]').fill("Cognizant_")
    await page.locator('//input[@value="Update"]').click()
    await page.close()
})