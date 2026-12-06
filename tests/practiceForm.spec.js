import { test, expect } from '@playwright/test';
export const loginData = [
    {
        firstname: "Noothan",
        lastname: "naidu",
        mail: "Noothannaidu@gmail.com",
        gender: "male",
        mobileNumber: "9873214560",
        day: '12',
        month: "August",
        year: "2004",
        DOB: "12 Aug 2004",
        subjects: "chemistry",
        currentAddress: "13/8/74, ramanagar, hafzelguda, hyderabad"
    },
    {
        firstname: "ravindra",
        lastname: "Reddy",
        mail: "Reddy04@gmail.com",
        gender: "male",
        mobileNumber: "9898745612",
        day: '08',
        month: "August",
        year: "2014",
        DOB: "08 Aug 2014",
        subjects: "chemistry",
        currentAddress: "13/8/74, gandhi nagar, ambattur, chennai"
    },
    {
        firstname: "ramappa",
        lastname: "gowda",
        mail: "ramappa@gmail.com",
        gender: "male",
        mobileNumber: "9873587510",
        day: '18',
        month: "August",
        year: "2004",
        DOB: "18 Aug 2004",
        subjects: "Biology",
        currentAddress: "14/2b, krishanapura, nayandahalli, Bangalore"
    },
    {
        firstname: "kamala",
        lastname: "shetty",
        mail: "kamala02@gmail.com",
        gender: "female",
        mobileNumber: "9873218760",
        day: '22',
        month: "August",
        year: "2007",
        DOB: "22 Aug 2007",
        subjects: "chemistry",
        currentAddress: "13/8/74, dalal street, newnoida, mumbai"
    }
];
for (const data of loginData) {
    test(`Validating the Student Registration page - ${data.firstname}`, async ({ browser, context, page }) => {
        console.log(browser.browserType().name());
        console.log(context.pages().length);
        //Navigate to URL
        await page.goto("https://demoqa.com/automation-practice-form");
        //to get page title
        const title = await page.title();
        console.log('actual title :', title);
        // validate the page title
        await expect(page).toHaveTitle(title);
        // enter the first name.
        await page.locator('#firstName').fill(data.firstname);
        // Enter the second name
        await page.getByPlaceholder('Last Name').fill(data.lastname);
        // validating the first & Last name 
        await expect(page.locator('#firstName')).toHaveValue(data.firstname);
        await expect(page.locator('#lastName')).toHaveValue(data.lastname);
        //enter the G-mail.
        await page.locator("xpath=//input[@id='userEmail']").fill(data.mail);
        // validating the G-mail.
        await expect(page.locator("xpath=//input[@id='userEmail']")).toHaveValue(data.mail);
        // Radio button
        const gender = data.gender.charAt(0).toUpperCase() +
            data.gender.slice(1).toLowerCase();

        const genderRadio = page.getByRole('radio', {
            name: gender,
            exact: true
        });

        await genderRadio.check({ force: true });

        await expect(genderRadio).toBeChecked();
        await page.getByPlaceholder("Mobile Number").fill(data.mobileNumber);
        await page.locator("#dateOfBirthInput").click();
        await page.locator(".react-datepicker__month-select").selectOption(data.month);
        await page.locator(".react-datepicker__year-select").selectOption(data.year);
        const day = data.day.padStart(3, "0");
        await page.locator(`.react-datepicker__day--${day}:not(.react-datepicker__day--outside-month)`).click();
        await expect(page.locator("#dateOfBirthInput")).toHaveValue(data.DOB);
        const sub = page.locator("#subjectsInput");
        await sub.fill(data.subjects);
        await sub.press("Enter");
        // await sub.fill("biology");
        // await sub.press("Enter");
        await expect(page.locator(".subjects-auto-complete__multi-value")).toHaveCount(1);
        await page.getByLabel("Sports").check();
        await page.getByLabel("Reading").check();
        await expect(page.getByLabel("Sports")).toBeChecked();
        await expect(page.getByLabel("Reading")).toBeChecked();
        await page.locator("#currentAddress").fill(data.currentAddress);
        await expect(page.getByPlaceholder("Current Address")).toHaveValue(data.currentAddress);
        const state = page.locator("#react-select-3-input");
        await state.fill("NCR");
        await state.press('Enter');
        const city = page.locator("#react-select-4-input");
        await city.click();
        await city.fill("Delhi");
        await city.press("Enter");
        await page.getByRole("button", { name: 'Submit', exact: true }).click();
        // Verify that the submission modal opened
        const modal = page.locator(".modal-content");
        await expect(modal).toBeVisible();
        // Locate only rows in the modal's results table
        const rows = modal.locator("table tbody tr");
        await expect(rows.first()).toBeVisible();
        const rowCount = await rows.count();
        console.log("Total rows:", rowCount);
        for (let i = 0; i < rowCount; i++) {
            const cells = rows.nth(i).locator("td");
            const label = await cells.nth(0).innerText();
            const value = await cells.nth(1).innerText();
            console.log(`${label}: ${value}`);
        }
        await page.screenshot({
            path: 'Screenshot/StudentRegistration.png'
        });
    });
}