const { Builder, By, Key, until } = require('selenium-webdriver');

async function miniProject() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('https://www.demoblaze.com/');

        const laptopsLink = await driver.findElement(By.linkText('Laptops'));
        await laptopsLink.click();

        await driver.sleep(2500);
        await driver.wait(until.elementsLocated(By.css('.card h4 a')), 10000);

        const products = await driver.findElements(By.css('.card h4 a'));

        console.log('First 5 products:');
        for (let i = 0; i < Math.min(5, products.length); i++) {
        console.log(`${i + 1}. ${await products[i].getText()}`);
        }

        await driver.takeScreenshot().then(
            function(image) {
                require('fs').writeFileSync('miniProject.png', image, 'base64');
            }
        );
    } finally {
        await driver.quit();
    }
}

miniProject();
