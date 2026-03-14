const { Builder, By, Key, until } = require('selenium-webdriver');

async function pageTitle() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open Wikipedia page
        await driver.get('https://en.wikipedia.org/wiki/Selenium_%28software%29');

        // Get the page title
        await driver.getTitle();

        // Print the page title
        console.log("Page title:", await driver.getTitle());
    } finally {
        // Close the browser
        await driver.quit();
    }
}

pageTitle();
