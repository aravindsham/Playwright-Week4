import {test,expect} from "@playwright/test"

test('Verify button interaction and text changes in frames and nested frames',async ({page}) => {

// Navigate to the LeafGround frame page
await page.goto('https://leafground.com/frame.xhtml')

// Get all frames available on the page
let allFrame = page.frames()

// Get the total number of frames
let frameCount = allFrame.length

// Print the total number of frames
console.log(frameCount);

// Identify the first iframe using frameLocator
let frameref=page.frameLocator('//iframe[@src="default.xhtml"]')

// Click the Click Me button inside the first iframe
await frameref.locator('#Click').click()

//Assert the text changed after clicking the button
await expect(frameref.locator('#Click')).toHaveText('Hurray! You Clicked Me.');

// Identify the parent iframe and nested iframe
let nestedFrame = page.frameLocator('[src="page.xhtml"]').frameLocator('#frame2')

// Click the Click Me button inside the nested iframe
await nestedFrame.locator('#Click').click()

//Assert the text changed after clicking the button
await expect(nestedFrame.locator('#Click')).toHaveText('Hurray! You Clicked Me.');

})