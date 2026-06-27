const { test, expect } = require('@playwright/test');

test('Wikipedia Search Test', async ({ page }) => {

    await page.goto('https://www.wikipedia.org/');

    await expect(page).toHaveTitle(/Wikipedia/);

    await page.fill('input[name="search"]', 'Playwright');

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/Playwright/);

    await expect(page.locator('#firstHeading')).toHaveText('Playwright');

    await page.screenshot({ path: 'wikipedia.png', fullPage: true });

    console.log("Test Passed");

});