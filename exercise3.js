const { Builder, By, Key, until } = require('selenium-webdriver');

async function formInput() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open W3Schools HTML Forms page
        await driver.get('https://www.w3schools.com/html/html_forms.asp');

        try {
            const frames = await driver.findElements(By.css('iframe'));
            for (const frame of frames) {
                await driver.switchTo().frame(frame);
                const buttons = await driver.findElements(By.xpath("//button[contains(., 'Accept')]"));
                if (buttons.length > 0) {
                    await buttons[0].click();
                    break;
                }
                await driver.switchTo().defaultContent();
            }
            await driver.switchTo().defaultContent();
        } catch (e) {
            await driver.switchTo().defaultContent();
            console.log('Cookie iframe’i kaudu sulgemine ei õnnestunud.');
        }

        // Type names into the field boxes and press Enter
        const firstName = await driver.findElement(By.name('fname'));
        const lastName = await driver.findElement(By.name('lname'));

        await firstName.clear();
        await firstName.sendKeys('Annaliisa');
        await lastName.clear();
        await lastName.sendKeys('Tamme', Key.ENTER);

        // Print the text of the first search result
        console.log("Vorm on esitatud");
    } finally {
        // Close the browser
        await driver.quit();
    }
}

formInput();
