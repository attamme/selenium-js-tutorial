const { Builder, By, Key, until } = require('selenium-webdriver');

async function basicScreenshot() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open DuckDuckGo
        await driver.get('https://www.duckduckgo.com');

        // Type 'WebDriver' into the search box and press Enter
        await driver.findElement(By.name('q')).sendKeys('Selenium WebDriver', Key.ENTER);


        // Wait for the first search result to appear
        await driver.wait(until.elementsLocated(By.css('h2 a')), 10000);
        let results = await driver.findElements(By.css('h2 a'));

        // Print the text of the first search result
        console.log("First 3 results: ");
        for (let i = 0; i < Math.min(3, results.length); i++) {
            console.log(`${i + 1}. ${await results[i].getText()}`);
        }

        await driver.takeScreenshot().then(
            function(image) {
                require('fs').writeFileSync('screenshot.png', image, 'base64');
            }
        );
    } finally {
        // Close the browser
        await driver.quit();
    }
}

basicScreenshot();
