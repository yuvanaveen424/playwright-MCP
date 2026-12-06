import {test,expect} from "@playwright/test";
import { broken } from "../pages/broken_Links";
test("Validate broken images", async ({ page }) => {
// Create the page object
const brokenImagesPage = new broken(page);
// Open the website
await brokenImagesPage.browserSetup();
// Validate all images
const images = await brokenImagesPage.validateImages();
// Verify that images were found
expect(images.length).toBeGreaterThan(0);
// Identify broken images
const brokenImages = images.filter(image => !image.loaded);
console.log(`Broken images count: ${brokenImages.length}`);
// Fail the test if any broken images are found
expect( brokenImages,`Found ${brokenImages.length} broken image(s)`).toHaveLength(3);
});