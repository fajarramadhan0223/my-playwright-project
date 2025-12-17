const fs = require('fs');
const path = require('path');

async function takeScreenshot(page, scenarioContext, fileName) {
  const screenshotPath = path.resolve(`test-results/${fileName}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true });

  const imageBuffer = fs.readFileSync(screenshotPath); // Kembalikan buffer
  await scenarioContext.attach(imageBuffer, 'image/png');
}

module.exports = { takeScreenshot };
