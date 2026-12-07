import {test} from "@playwright/test"
test("create Lead",async({page})=>{
    await page.goto("https://login.salesforce.com/")
    await page.getByRole('textbox',{name:'Email'}).fill('rajeshwarigowtham10@gmail.com')
    await page.getByText('Continue',{exact:true}).click()
    await page.getByLabel('Password for rajeshwarigowtham10@gmail.com').fill('Rajeshwari@0302')
    await page.getByText('Log In',{exact:true}).click()
    await page.getByTitle('App Launcher').click()
    await page.getByText('View All').last().click()
    await page.getByPlaceholder('Search apps or items...').first().fill('Individuals')
    await page.locator("//p[contains(text(),'Individuals')]").click()
    await page.locator("//span[contains(text(),'Individuals List')]").click()
    await page.locator("(//button[@tabindex='-1'])[6]").click()
    await page.locator("(//a[@title='Edit'])[2]").click()
    

    

})