const { Then } = require('@cucumber/cucumber');
// const { expect } = require('chai');
const { expect } = require('@playwright/test');
const path = require('path');
const { parse } = require('csv-parse/sync');
const fs = require('fs');
const { setDefaultTimeout } = require('@cucumber/cucumber');
setDefaultTimeout(10000);
const { waitForDownload, validateCsvColumnValue } = require('../utils/csvUtils');
const PlanningPage = require('../Pages/PlanningPage');
let randomName = 'Produk-' + Math.random().toString(36).substring(2, 10);
const today = new Date();
const bulan = today.toLocaleString('id-ID', { month: 'long' });
const hari = today.getDate();
const yyyy = today.getFullYear();
const todayAriaLabel = `${bulan} ${hari}, ${yyyy}`;
const { takeScreenshot } = require('../utils/screenShotHelper');
const { assertSumForVendorSimple } = require('../utils/sumByVendor');

// THEN SECTION //

Then('User enters the SO planning monitoring sub menu', async function () {
  await page.click("//h1[normalize-space(text())='Stock Opname']");
  await page.click("//a[normalize-space(text())='Planning & Monitoring']");
});

// AND SECTION //

Then(
  'User wants to access SO planning monitoring and try to create {string}',
  async function (roles) {
    await page.waitForLoadState();
    if (roles === 'Inventory Leader') {
      await page.click("//button[contains(.,'Create New')]");
      const screenshotPath = `test-results/screenshot-createPlanningMonitoring.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    } else if (roles === 'Vendor Pemasangan') {
      await page.click("//label[normalize-space(text())='Vendor Visionet WH']");
      const screenshotPath = `test-results/screenshot-planningMonitoringByVendor.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    }
  }
);

Then('User wants to filter by product type', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.waitForSelector("//ul[@aria-label='Dropdown options']");
  const screenshotPath = `test-results/screenshot-dropdownProductType.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by approval status {string}', async function (approvalStatus) {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click(`//li[normalize-space(text())="${approvalStatus}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(1000);
  await page.waitForSelector(`//td[contains(.,"${approvalStatus}")]`);
  const screenshotPath = `test-results/screenshot-filterbyWaitingApproval.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by so status {string}', async function (soStatus) {
  await page.click("//span[normalize-space(text())='Status SO']");
  await page.click(`//li[normalize-space(text())="${soStatus}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(1000);
  await page.waitForSelector(`//td[contains(.,"${soStatus}")]`);
  const screenshotPath = `test-results/screenshot-filterbysostatus.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the suggestion vendor name {string}', async function (vendorName) {
  await page.fill("//input[@placeholder='Cari Nama Vendor di sini']", vendorName);
  if (vendorName === 'VI') {
    const screenshotPath = `test-results/screenshot-suggestnegative.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  } else if (vendorName === 'VIS') {
    await page.waitForSelector(`//ul[contains(@class,'suggestions-dropdown absolute')]//li[1]`);
    const screenshotPath = `test-results/screenshot-suggestpositive3character.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  } else if (vendorName === 'VISIONET PEMASANGAN') {
    await page.click(`//li[normalize-space(text())="${vendorName}"]`);
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(1000);
    // await page.waitForSelector(`//td[contains(.,"${vendorName}")]`);
    const screenshotPath = `test-results/screenshot-suggestpositivefullcharacter.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
});

Then(
  'User checks the validation of the planning distribution table {string}',
  async function (selected) {
    const value = await page.$eval(
      '//table//tr[1]/td[count(//table//th[normalize-space(text())="Nomor SO Planning"]/preceding-sibling::th)+1]',
      (el) => el.textContent.trim()
    );
    await this.attach(`🚀 Nomor SO Planning: ${value}`);
    const createdDate = await page.$eval(
      '//table//tr[1]/td[count(//table//th[normalize-space(text())="SO Planning Created Date"]/preceding-sibling::th)+1]',
      (el) => el.textContent.trim()
    );
    await this.attach(`🚀 SO Planning Created Date: ${createdDate}`);
    const vendorName = await page.$eval(
      '//table//tr[1]/td[count(//table//th[normalize-space(text())="Nama Vendor"]/preceding-sibling::th)+1]',
      (el) => el.textContent.trim()
    );
    await this.attach(`🚀 Nama Vendor: ${vendorName}`);
    const warehouseName = await page.$eval(
      '//table//tr[1]/td[count(//table//th[normalize-space(text())="Nama Warehouse"]/preceding-sibling::th)+1]',
      (el) => el.textContent.trim()
    );
    await this.attach(`🚀 Nama Warehouse: ${warehouseName}`);
    const servicePointName = await page.$eval(
      '//table//tr[1]/td[count(//table//th[normalize-space(text())="Nama Service Point"]/preceding-sibling::th)+1]',
      (el) => el.textContent.trim()
    );
    await this.attach(`🚀 Nama Service Point: ${servicePointName}`);
    const productType = await page.$eval(
      '//table//tr[1]/td[count(//table//th[normalize-space(text())="Tipe Produk"]/preceding-sibling::th)+1]',
      (el) => el.textContent.trim()
    );
    await this.attach(`🚀 Tipe Produk: ${productType}`);
    const soStartDate = await page.$eval(
      '//table//tr[1]/td[count(//table//th[normalize-space(text())="SO Start Date"]/preceding-sibling::th)+1]',
      (el) => el.textContent.trim()
    );
    await this.attach(`🚀 SO Start Date: ${soStartDate}`);
    const soEndDate = await page.$eval(
      '//table//tr[1]/td[count(//table//th[normalize-space(text())="SO End Date"]/preceding-sibling::th)+1]',
      (el) => el.textContent.trim()
    );
    await this.attach(`🚀 SO End Date: ${soEndDate}`);
    await page.waitForTimeout(1000);
    const selectedCells = await page.locator(`//td[contains(normalize-space(), '${selected}')]`);
    const count = await selectedCells.count();
    if (count > 0) {
      const randomIndex = Math.floor(Math.random() * count);
      await selectedCells.nth(randomIndex).click();
    }
    await page.waitForTimeout(2000);
    const screenshotPath = `test-results/ss-selectedvendor-SP-WAREHOUSE.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then(
  'User checks the validation of the planning distribution table value all {string}',
  async function (selected) {
    const cell = await page
      .locator(`//table//tr/td[3][contains(normalize-space(), '${selected}')]`)
      .first();
    await cell.click();
    await page.click("//button[normalize-space(text())='Back']");
    await page.locator(`//table//tr/td[4][contains(normalize-space(), '${selected}')]`).first();
    await cell.click();
    await page.click("//button[normalize-space(text())='Back']");
    await page.locator(`//table//tr/td[5][contains(normalize-space(), '${selected}')]`).first();
    await cell.click();
    await page.waitForTimeout(2000);
    const screenshotPath = `test-results/ss-ALL.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then(
  'User checks based on approval status role and creation date {string} {string}',
  async function (roles, approvalStatus) {
    if (roles === 'Inventory Leader' || roles === 'Inventory Staff') {
      await page
        .locator("//th[normalize-space(text())='Approval Status']")
        .scrollIntoViewIfNeeded();
      const cellValue = await page.$eval('table tbody tr:first-child td:nth-child(10)', (el) =>
        el.textContent.trim()
      );
      expect(cellValue).to.include(approvalStatus);
    } else if (roles === 'Vendor Pemasangan') {
      const colIndex = await page.evaluate(() => {
        const ths = Array.from(document.querySelectorAll('table th'));
        return ths.findIndex((th) => th.textContent.trim() === 'SO Planning Created Date');
      });
      const dates = await page.$$eval(`table tbody tr td:nth-child(${colIndex + 1})`, (tds) =>
        tds.map((td) => td.textContent.trim())
      );
      const latest = dates.slice().sort().reverse()[0];
      expect(dates[0]).to.equal(latest);
    }
  }
);

Then('User checks planning monitoring details by status {string}', async function (approvalStatus) {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click(`//li[normalize-space(text())="${approvalStatus}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(1000);
  await page.click('//tr[1]/td[11]/button');
  await page.waitForSelector(`//span[normalize-space(text())="${approvalStatus}"]`);
  const screenshotPath = `test-results/screenshot-detailplaninganddistribution.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then(
  'User downloads planning distribution by approval status {string}',
  async function (approvalStatus) {
    await page.click("//span[normalize-space(text())='Approval Status']");
    await page.click(`//li[normalize-space(text())="${approvalStatus}"]`);
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(1000);
    await page.click("//span[normalize-space(text())='Download']");
    await page.waitForTimeout(1000);
    const screenshotPath = `test-results/screenshot-downloadplaninganddistribution.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then('User downloads planning distribution by so status {string}', async function (soStatus) {
  await page.click("//span[normalize-space(text())='Status SO']");
  await page.click(`//li[normalize-space(text())="${soStatus}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(1000);
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(1000);
  const screenshotPath = `test-results/screenshot-downloadplaninganddistributionbysostatus.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Vendor downloads planning distribution by so status {string}', async function (soStatus) {
  await page.click("//span[normalize-space(text())='Status SO']");
  await page.click(`//li[normalize-space(text())="${soStatus}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(1000);
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(1000);
  const screenshotPath = `test-results/screenshot-downloadplaninganddistributionbysostatusasvendor.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks row button disable and pagination', async function () {
  await page
    .locator("//span[text()='Rows per page']/following-sibling::select")
    .scrollIntoViewIfNeeded();
  await page.waitForSelector("//span[text()='Rows per page']/following-sibling::select[@disabled]");
  await page.waitForTimeout(1000);
  await this.attach(`🔥 Rows per page is disabled`);
  const hasPage2 = await page.$("//li[normalize-space(text())='2']");
  if (hasPage2) {
    await page.click("//li[normalize-space(text())='2']");
    await page.waitForTimeout(3000);

    const screenshotPath = 'test-results/screenshot-page2.png';
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');

    await page.click("//li[normalize-space(text())='1']");
  }
  const screenshotPath = `test-results/screenshot-rowsandpagination.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then(
  'User wants to create a stock opname and check all validations {string}',
  async function (files) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowAriaLabel = `${tomorrow.toLocaleString('id-ID', {
      month: 'long',
    })} ${tomorrow.getDate()}, ${tomorrow.getFullYear()}`;
    await page.click("//span[normalize-space(text())='Create New']");
    await page.waitForSelector("(//div[@class='mt-1']//div)[1]");
    await page.waitForSelector("//span[text()='Pilih Vendor']/following-sibling::div");
    await page.waitForSelector("//span[text()='Pilih Warehouse']/following-sibling::div");
    await page.waitForTimeout(2000);
    await page.click("(//input[@placeholder='DO Created Date'])[1]");
    await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[1]`);
    await page.click("(//input[@placeholder='DO Created Date'])[2]");
    await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[2]`);
    await page.click("//input[@placeholder='Pilih Tipe Produk']");
    await page.click("//li[normalize-space(text())='EDC']");
    if (files === 'Unmatch Format File') {
      await page.click("//span[normalize-space(text())='Upload Surat Sosialisasi']");
      const inputFile = page.locator('input[type="file"]');
      await inputFile.setInputFiles('/Users/palubussines/Downloads/Cursor-darwin-universal.dmg');
      await page.waitForTimeout(3000);
      await page.waitForSelector(
        "//div[normalize-space(text())='File yang diupload harus berformat PDF']"
      );
      const screenshotPath = `test-results/screenshot-createSOandValidateNeg.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    } else if (files === 'Large Size File') {
      await page.click("//span[normalize-space(text())='Upload Surat Sosialisasi']");
      const inputFile = page.locator('input[type="file"]');
      await inputFile.setInputFiles('/Users/palubussines/Downloads/Automation Modul 3.pdf');
      await page.waitForTimeout(3000);
      await page.waitForSelector(
        "//div[normalize-space(text())='Ukuran file maksimum adalah 2MB']"
      );
      const screenshotPath = `test-results/screenshot-createSOandValidateNeg.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    } else if (files === 'Match File') {
      await page.click("//span[normalize-space(text())='Upload Surat Sosialisasi']");
      const inputFile = page.locator('input[type="file"]');
      await inputFile.setInputFiles(
        '/Users/palubussines/Downloads/Progress Automation Modul 5.pdf'
      );
      await page.waitForTimeout(3000);
      await page.waitForSelector("//div[normalize-space(text())='Upload Berhasil']");
      await page.click("//button[normalize-space(text())='Create']");
      await page.click("(//div[contains(@class,'flex justify-end')]//button)[3]");
      await page.click("//button[normalize-space(text())='Create']");
      await page.click("(//button[text()='Cancel']/following-sibling::button)[2]");
      await page.waitForTimeout(5000);
      const screenshotPath = `test-results/screenshot-createSOandValidateNeg.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    }
  }
);

Then('User wants to create a stock opname', async function () {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowAriaLabel = `${tomorrow.toLocaleString('id-ID', {
    month: 'long',
  })} ${tomorrow.getDate()}, ${tomorrow.getFullYear()}`;
  await page.click("//span[normalize-space(text())='Create New']");
  await page.waitForSelector("(//div[@class='mt-1']//div)[1]");
  await page.waitForSelector("//span[text()='Pilih Vendor']/following-sibling::div");
  await page.waitForSelector("//span[text()='Pilih Warehouse']/following-sibling::div");
  await page.waitForTimeout(2000);
  await page.click("(//input[@placeholder='DO Created Date'])[1]");
  await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[1]`);
  await page.click("(//input[@placeholder='DO Created Date'])[2]");
  await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[2]`);
  await page.click("//input[@placeholder='Pilih Tipe Produk']");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//span[normalize-space(text())='Upload Surat Sosialisasi']");
  const inputFile = page.locator('input[type="file"]');
  await inputFile.setInputFiles('/Users/palubussines/Downloads/Progress Automation Modul 5.pdf');
  await page.waitForTimeout(3000);
  await page.waitForSelector("//div[normalize-space(text())='Upload Berhasil']");
  await page.click("//button[normalize-space(text())='Create']");
  await page.click("(//div[contains(@class,'flex justify-end')]//button)[3]");
  await page.click("//button[normalize-space(text())='Create']");
  await page.click("(//button[text()='Cancel']/following-sibling::button)[2]");
  await page.waitForTimeout(5000);
  const screenshotPath = `test-results/screenshot-createSO.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then(
  'User wants to create SO Planning with various assignment and product types {string} {string} {string}',
  async function (assignment, assignmentType, productType) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowAriaLabel = `${tomorrow.toLocaleString('id-ID', {
      month: 'long',
    })} ${tomorrow.getDate()}, ${tomorrow.getFullYear()}`;
    await page.click("//span[normalize-space(text())='Create New']");
    if (assignment === 'Custom') {
      await page.click(`//span[normalize-space(text())='${assignmentType}']`);
      await page.click("//input[@placeholder='Pilih Vendor']");
      await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
      await page.click("//input[@placeholder='Pilih Warehouse']");
      await page.click("//li[normalize-space(text())='WAREHOUSE VISIONET PEMASANGAN']");
      await page.waitForTimeout(2000);
      await page.click(
        "(//span[normalize-space(text())='Pilih Service Point']/following::input)[1]"
      );
      await page.click("(//input[@placeholder='DO Created Date'])[1]");
      await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[1]`);
      await page.click("(//input[@placeholder='DO Created Date'])[2]");
      await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[2]`);
      await page.click("//input[@placeholder='Pilih Tipe Produk']");
      await page.click(`//li[normalize-space(text())='${productType}']`);
      await page.click("//span[normalize-space(text())='Upload Surat Sosialisasi']");
      const inputFile = page.locator('input[type="file"]');
      await inputFile.setInputFiles(
        '/Users/palubussines/Downloads/Progress Automation Modul 5.pdf'
      );
      await page.waitForTimeout(3000);
      await page.waitForSelector('//div[normalize-space(text())="Upload Berhasil"]');
      await page.click("//button[normalize-space(text())='Create']");
      const screenshotPath = `test-results/screenshot-createsoplancustom.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
      await page.click("//button[normalize-space(text())='Save']");
    } else if (assignment === 'All') {
      await page.click(`//span[normalize-space(text())='${assignmentType}']`);
      await page.waitForTimeout(2000);
      await page.click("(//input[@placeholder='DO Created Date'])[1]");
      await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[1]`);
      await page.click("(//input[@placeholder='DO Created Date'])[2]");
      await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[2]`);
      await page.click("//input[@placeholder='Pilih Tipe Produk']");
      await page.click(`//li[normalize-space(text())='${productType}']`);
      await page.click("//span[normalize-space(text())='Upload Surat Sosialisasi']");
      const inputFile = page.locator('input[type="file"]');
      await inputFile.setInputFiles(
        '/Users/palubussines/Downloads/Progress Automation Modul 5.pdf'
      );
      await page.waitForTimeout(3000);
      await page.waitForSelector('//div[normalize-space(text())="Upload Berhasil"]');
      await page.click("//button[normalize-space(text())='Create']");
      const screenshotPath = `test-results/screenshot-createsoplanall.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
      await page.click("//button[normalize-space(text())='Save']");
    } else if (assignment === 'Multi Vendor') {
      await page.click(`//span[normalize-space(text())='${assignmentType}']`);
      await page.click("(//div[@class='relative']//div)[1]");
      await page.waitForTimeout(2000);
      await page.click("//span[normalize-space(text())='VISIONET PEMASANGAN']");
      await page.click("(//div[@class='flex justify-center']//div)[1]");
      await page.click("(//input[@placeholder='DO Created Date'])[1]");
      await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[1]`);
      await page.click("(//input[@placeholder='DO Created Date'])[2]");
      await page.click(`(//span[@aria-label='${tomorrowAriaLabel}'])[2]`);
      await page.click("//input[@placeholder='Pilih Tipe Produk']");
      await page.click(`//li[normalize-space(text())='${productType}']`);
      await page.click("//span[normalize-space(text())='Upload Surat Sosialisasi']");
      const inputFile = page.locator('input[type="file"]');
      await inputFile.setInputFiles(
        '/Users/palubussines/Downloads/Progress Automation Modul 5.pdf'
      );
      await page.waitForTimeout(3000);
      await page.waitForSelector('//div[normalize-space(text())="Upload Berhasil"]');
      await page.click("//button[normalize-space(text())='Create']");
      const screenshotPath = `test-results/screenshot-createsoplancustom.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
      await page.click("//button[normalize-space(text())='Save']");
    }
  }
);

Then('User checks cancellations and activity history', async function () {
  await page.click("//button[contains(.,'Create New')]");
  await page.click("//button[normalize-space(text())='Cancel']");
  await page.click("//button[contains(.,'Create New')]");
  await page.locator("//td[normalize-space(text())='Tidak ada data.']").scrollIntoViewIfNeeded();
  await page.waitForSelector("//span[normalize-space(text())='Activity History']");
  const screenshotPath = `test-results/screenshot-activityhistory.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks SO details and approval status', async function () {
  await page.waitForTimeout(2000);
  await page.click('//tr[1]/td[11]/button');
  const nomorSOPlanning = await page
    .locator("(//span[text()='Nomor SO Planning:']/following-sibling::span)[3]")
    .innerText();
  const approvalStatus = await page
    .locator("(//span[contains(@class,'inline-flex items-center')])[3]")
    .innerText();
  await this.attach(`Nomor SO Planning: ${nomorSOPlanning}`);
  await this.attach(`Approval Status: ${approvalStatus}`);
});

Then(
  'User {string} checks SO details More, Action, Download {string} {string}',
  async function (TCID, approvalStatus, soStatus) {
    await page.click("//span[normalize-space(text())='Approval Status']");
    await page.click(`//li[normalize-space(text())="${approvalStatus}"]`);
    await page.click("//span[normalize-space(text())='Status SO']");
    await page.click(`//li[normalize-space(text())="${soStatus}"]`);
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click('//tr[1]/td[11]/button');

    if (TCID === 'TC-ID-051') {
      await page.waitForSelector("//button[normalize-space(text())='View More Details']");
      await page.waitForSelector("//span[normalize-space(text())='Download']");
      await page.waitForSelector("//button[normalize-space(text())='Actions']");
      await page.waitForSelector("//button[normalize-space(text())='Back']");
      const screenshotPath = `test-results/screenshot-detailApproved.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    } else if (TCID === 'TC-ID-052') {
      await page.waitForSelector("//button[normalize-space(text())='View More Details']");
      await page.waitForSelector("//span[normalize-space(text())='Download']");
      await page.waitForSelector("//button[normalize-space(text())='Back']");
      const screenshotPath = `test-results/screenshot-detailRejected.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    } else if (TCID === 'TC-ID-053') {
      await page.wai;
      await page.waitForSelector("//button[@type='button']//div[1]");
      await page.waitForSelector("//button[normalize-space(text())='Back']");
      const screenshotPath = `test-results/screenshot-detailWaitingApproval.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    } else if (TCID === 'TC-ID-054') {
      await page.waitForSelector("//button[normalize-space(text())='View More Details']");
      await page.waitForSelector("//span[normalize-space(text())='Download']");
      await page.waitForSelector("//button[normalize-space(text())='Back']");
      const screenshotPath = `test-results/screenshot-detailEnded.png`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    }
  }
);

Then('User opens SO result', async function () {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click('//tr[1]/td[11]/button');
  await page.click("//button[normalize-space(text())='View More Details']");
  await page.waitForSelector("//span[normalize-space(text())='Detail SO Result']");
  await page.waitForSelector(
    "//thead[contains(.,'NoVendorNama ProdukWarehouseService PointTeknisiGood QtyDamage QtyUnidentified QtyNot Found QtyTotal Qty')]"
  );
  const screenshotPath = `test-results/screenshot-soresult.png`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then(
  'User check SO Result with condition unmatch, good, complete and incomplete',
  async function () {
    await planningPage.chooseIconViewBySONumber('SOP/MVD/SP/20250918/00001');
    await planningPage.clickIconExpandSOResult(2);
    await takeScreenshot(page, this, 'screenshot-conditionUnmatchGoodComplete');
  }
);

Then('Check SO Result condition unmatch, damage, complete', async function () {
  await planningPage.chooseIconViewBySONumber('SOP/CST/SP/20250925/00001');
  await planningPage.clickIconExpandSOResult(1);
  await takeScreenshot(page, this, 'screenshot-conditionUnmatchDamageComplete');
});

Then('User check value in so result table for EDC product', async function () {
  await planningPage.chooseIconViewBySONumber('SOP/MVD/SP/20250918/00001');
  await planningPage.clickIconExpandSOResult(1);
  await planningPage.clickIconExpandSOResult(2);
  await takeScreenshot(page, this, 'screenshot-');
});

Then('User check value in so result table for non EDC product', async function () {
  await planningPage.chooseIconViewBySONumber('SOP/MVD/SP/20250918/00002');
  await planningPage.clickIconExpandSOResult(1);
  await planningPage.clickIconExpandSOResult(2);
  await takeScreenshot(page, this, 'screenshot-');
});

Then('User check SO result section', async function () {
  await planningPage.chooseIconViewBySONumber('SOP/MVD/SP/20250924/00001');
  await planningPage.clickIconExpandSOResult(1);
  await page.waitForTimeout(500);
  await takeScreenshot(page, this, 'screenshot-');
});

Then('User click field document', async function () {
  // await planningPage.clickDocument();
  const [newPage] = await Promise.all([page.waitForEvent('popup'), planningPage.clickDocument()]);
  this.poTab = newPage;
  await this.poTab.waitForLoadState();
  await page.waitForTimeout(2000);

  await takeScreenshot(page, this, 'screenshot-');
});

Then('User download data so result', async function () {
  await planningPage.clickDownload();
  await page.waitForTimeout(1000);
  await takeScreenshot(page, this, 'screenshot-');
});

Then('User check data amount so result less than equal 50', async function () {
  await planningPage.chooseIconViewBySONumber('SOP/MVD/SP/20250918/00001');
  await expect(planningPage.nextPagination).toHaveClass(/pointer-events-none/);
  await page.waitForTimeout(500);
  await takeScreenshot(page, this, 'screenshot-');
});

Then('', async function () {
  await takeScreenshot(page, this, 'screenshot-');
});

Then('', async function () {
  await takeScreenshot(page, this, 'screenshot-');
});

Then('', async function () {
  await takeScreenshot(page, this, 'screenshot-');
});
