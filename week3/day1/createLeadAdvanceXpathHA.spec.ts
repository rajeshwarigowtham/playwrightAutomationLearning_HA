import {test} from "@playwright/test"
test("Advance Xpath creation for Create Lead",async({page})=>{
    await page.goto("https://leaftaps.com/opentaps/control/main")
    //parent to child
    await page.locator("//p[@class='top']/input").fill("Demosalesmanager")
    //Elder sibling to younger sibling
    await page.locator("//label[text()='Password']/following-sibling::input").fill("crmsfa")
    //grandparent to grandchild
    await page.locator("//form[@id='login']//p[3]/input").click()
    //P to C
    await page.locator("//div[@id='label']/a").click()
    //younder cousin to elder cousin
    await page.locator("(//a[@href='/crmsfa/control/contactsMain']/preceding::li)[2]//a").click()
    //Elder Cousin to younder Cousin
    await page.locator("(//a[@href='/crmsfa/control/myLeads']/following::li)[1]/a").click()
    await page.locator("//input[@id='createLeadForm_companyName']").fill("Cognizant")
    await page.locator("//input[@id='createLeadForm_firstName']").fill("Rajeshwari")
    await page.locator("//input[@id='createLeadForm_lastName']").fill("s")
    await page.locator("//form[@id='createLeadForm']//input[@id='createLeadForm_personalTitle']").fill("Mrs")
    await page.locator("//input[@id='createLeadForm_generalProfTitle']").fill("Advanced Xpath")
    await page.locator("//input[@id='createLeadForm_annualRevenue']").fill("500000")
    await page.locator("//*[@id='createLeadForm_departmentName']").fill("QA")
    await page.locator("//*[@id='createLeadForm_primaryPhoneNumber']").fill("4568965468")
    await page.locator("//input[@value='Create Lead']").click()


})