export class broken
{
    constructor(page){
        this.page = page;
        this.images =  page.locator("img");
    }
    async browserSetup()
    {
        await this.page.goto("https://demoqa.com/broken");
    }
    async imgDetails()
    {
        const images = await this.images.evaluateAll(imgElements =>
        imgElements.map(img => ({
            src: img.src,
            alt: img.alt,
            loaded: img.complete && img.naturalWidth > 0
        }))
    );
    return images;
       
    }
    async validateImages()
    {
        const images = await this.imgDetails();

    for (const image of images) {
        if (image.loaded) {
            console.log(`VALID IMAGE: ${image.src}`);
        } else {
            console.log(`BROKEN IMAGE: ${image.src}`);
        }
    }
     console.log(`Total images: ${images.length}`);
    return images;
    }
}