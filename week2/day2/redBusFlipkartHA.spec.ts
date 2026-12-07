//1. Red Bus and Flipkart in Edge and Webkit Browser Instances

import {test, chromium,webkit} from "@playwright/test"
test("Red Bus in an Edge browser",async()=>{
    let browser = await chromium.launch()
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto('https://www.redbus.in/')
    console.log("Page Title: ",await page.title())
    console.log("Page URL: ",await page.url())
    await browser.close();
})

test("Filpkart in an Webkit browser",async()=>{
    let browser = await webkit.launch()
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto('https://www.flipkart.com/')
    console.log("Page Title: ",await page.title())
    console.log("Page URL: ",await page.url())
    await browser.close();
})