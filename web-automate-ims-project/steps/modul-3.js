const { Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const path = require('path');
const { parse } = require('csv-parse/sync');
const fs = require('fs');
const { setDefaultTimeout } = require('@cucumber/cucumber');
setDefaultTimeout(10000);
const { waitForDownload, validateCsvColumnValue } = require('../utils/csvUtils');
let randomName = 'Produk-' + Math.random().toString(36).substring(2, 10);
const today = new Date();
const bulan = today.toLocaleString('id-ID', { month: 'long' });
const hari = today.getDate();
const yyyy = today.getFullYear();
const todayAriaLabel = `${bulan} ${hari}, ${yyyy}`;

// THEN SECTION //

Then('User enters the allocation submenu', async function () {
  await page.click("//h1[normalize-space(text())='Outbound Inventory']");
  await page.click("//a[normalize-space(text())='Allocation']");
});

Then('User enters the distribution planning submenu', async function () {
  await page.click("//h1[normalize-space(text())='Outbound Inventory']");
  await page.click("//a[normalize-space(text())='Distribution Planning']");
});

Then('User enters the distribution delivery order submenu', async function () {
  await page.click("//h1[normalize-space(text())='Outbound Inventory']");
  await page.click("//a[normalize-space(text())='Distribution Delivery Order']");
});

Then('User verify quantity allocation', async function () {
  await page
    .locator(`//button[normalize-space(text())='Allocation History']`)
    .scrollIntoViewIfNeeded();
  const value = await page.textContent("//td[text()='OCBC']/following-sibling::td[1]");
  expect(value?.trim()).to.equal('1');
  const screenshotPath = `test-results/screenshot-qtyallocation`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User enters the bank asset submenu', async function () {
  await page.click("//h1[normalize-space(text())='Bank Asset']");
  await page.waitForTimeout(2000);
});

Then('User enters the distribution return submenu', async function () {
  await page.click("//h1[normalize-space(text())='Outbound Inventory']");
  await page.click("//a[normalize-space(text())='Distribution Return']");
});

// AND SECTION //

Then('User wants to check suggestions {string}', async function (suggestions) {
  await page.fill("//input[@placeholder='Cari nama produk di sini']", suggestions);
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-suggestionallocation`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User navigate between pages', async function () {
  const hasPage2 = await page.$("//li[normalize-space(text())='2']");
  if (hasPage2) {
    await page.click("//li[normalize-space(text())='2']");
    await page.waitForTimeout(3000);

    const screenshotPath = 'test-results/screenshot-page2';
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');

    await page.click("//li[normalize-space(text())='1']");
  }
});

Then('User wants to download allocation list', async function () {
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-downloadallocationlist`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User downloads allocation with filters {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(10000);
  const screenshotPath = `test-results/screenshot-downloadallocationlist`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to view allocation detail page {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.waitForSelector("//div[normalize-space(text())='Tipe Produk']");
  await page.waitForSelector("//div[normalize-space(text())='Tag']");
  await page.waitForSelector("//div[normalize-space(text())='Nama Produk']");
  await page.waitForSelector("//span[normalize-space(text())='Total Free Stock Qty:']");
  await page.waitForSelector("//div[normalize-space(text())='EDC Color List']");
  await page.waitForSelector("//div[normalize-space(text())='Allocated Stock Qty']");
  await page.waitForSelector("//button[normalize-space(text())='Allocation History']");
  const screenshotPath = `test-results/screenshot-detailAlloction`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to view allocation history {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.click("//button[normalize-space(text())='Allocation History']");
  const screenshotPath = `test-results/screenshot-allocationhistory`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to download allocation history {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.click("//button[normalize-space(text())='Allocation History']");
  await page.click("//button[contains(.,'Download')]");
  const screenshotPath = `test-results/screenshot-downloadallocationhistory`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to navigate pages in allocation history {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.click("//button[normalize-space(text())='Allocation History']");
  await page.click("//li[normalize-space(text())='2']");
  const screenshotPath = `test-results/screenshot-paginationallocationhistory`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("//li[normalize-space(text())='1']");
});

Then('User will return to Allocation Page {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.waitForSelector("//button[normalize-space(text())='Back']");
  await page.click("//button[normalize-space(text())='Back']");
});

Then('User performs product allocation to the merchant {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='Thermal']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.click("(//div[@id='root']//div[7]/div//button[normalize-space(.)='Allocate'])[1]");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='OCBC']");
  await page.click("//input[@placeholder='Input quantity here']", '1');
});

Then('User inputs quantity during allocation {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='Thermal']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.click("(//div[@id='root']//div[7]/div//button[normalize-space(.)='Allocate'])[1]");
  await page.waitForTimeout(5000);
  await page.click("(//div[@class='relative w-full']//button)[3]");
  await page.click("//ul[@aria-label='Dropdown options']//li[1]");
  await page.fill("(//label[normalize-space(text())='Member Bank']/following::input)[1]", '1');
  await page.click("//button[contains(.,'Add +')]");
  await page.click("//button[normalize-space(text())='Submit']");
  await page.click("//button[normalize-space(text())='Save']");
  await page.waitForLoadState();
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='Thermal']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.waitForTimeout(5000);
  await page.locator(`//button[normalize-space(text())='Back']`).scrollIntoViewIfNeeded();
  await page.waitForSelector("//td[text()='OCBC']/following-sibling::td[1]", { timeout: 10000 });
  const value = await page.textContent("//td[text()='OCBC']/following-sibling::td[1]");
  expect(value?.trim()).to.equal('1');
  const screenshotPath = `test-results/screenshot-qtyallocation`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("(//div[@id='root']//div[7]/div//button[normalize-space(.)='Allocate'])[1]");
  await page.fill("(//input[@type='number'])[2]", '1');
  await page.click("(//input[@type='number']/following-sibling::button)[2]");
  await page.click("//button[normalize-space(text())='Submit']");
  await page.click("//button[normalize-space(text())='Save']");
});

Then('User inputs quantity during allocation others {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='Thermal']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.click("(//div[@id='root']//div[7]/div//button[normalize-space(.)='Allocate'])[1]");
  await page.waitForTimeout(5000);
  await page.click("(//div[@class='relative w-full']//button)[3]");
  await page.click("//ul[@aria-label='Dropdown options']//li[2]");
  await page.fill("(//label[normalize-space(text())='Member Bank']/following::input)[1]", '1');
  await page.click("//button[contains(.,'Add +')]");
  await page.click("//button[normalize-space(text())='Submit']");
  await page.click("//button[normalize-space(text())='Save']");
  await page.waitForLoadState();
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='Thermal']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.waitForTimeout(5000);
  await page.locator(`//button[normalize-space(text())='Back']`).scrollIntoViewIfNeeded();
  await page.waitForSelector('//tr[12]/td[2]', { timeout: 10000 });
  const value = await page.textContent('//tr[12]/td[2]');
  expect(value?.trim()).to.equal('1');
  const screenshotPath = `test-results/screenshot-qtyallocation`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("(//div[@id='root']//div[7]/div//button[normalize-space(.)='Allocate'])[1]");
  await page.fill("(//input[@type='number'])[3]", '1');
  await page.click("(//input[@type='number']/following-sibling::button)[3]");
  await page.click("//button[normalize-space(text())='Submit']");
  await page.click("//button[normalize-space(text())='Save']");
});

Then('User resets the allocation form {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.click("(//div[@id='root']//div[7]/div//button[normalize-space(.)='Allocate'])[1]");
  await page.waitForTimeout(2000);
  await page.fill(`//textarea[@placeholder='Tulis catatan disini']`, 'Lorem ipsum dolor sit amet');
  await page.click("//button[normalize-space(text())='Reset']");
  await page.waitForLoadState();
  await page.click(`//*[@id="root"]/div/div/div/div/main/div/div/div[2]/div/div/button[1]`);
  await page.click("//button[normalize-space(text())='Reset']");
  await page.click("(//button[text()='Cancel']/following-sibling::button)[3]");
  const screenshotPath = `test-results/screenshot-formallocationempty`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User adds notes exceeding 255 characters {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.click("(//div[@id='root']//div[7]/div//button[normalize-space(.)='Allocate'])[1]");
  await page.waitForTimeout(2000);
  await page.fill(
    `//textarea[@placeholder='Tulis catatan disini']`,
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl a tincidunt tincidunt, sapien turpis bibendum neque, in suscipit odio mauris sed erat. Curabitur id urna eu sapien imperdiet blandit. Suspendisse at risus in erat fermentum efficit'
  );
  await page.waitForSelector("//span[normalize-space(text())='⚠️ Mendekati batas maksimal']");
  await this.attach('Woohoo! Validation triggered successfully!');
  const screenshotPath = `test-results/screenshot-morethan255characters`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User verifies Add Qty button is disabled {string}', async function (product) {
  await page.click("//button[contains(.,'Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.locator('//tr[1]/td[17]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.locator('//tr[1]/td[17]').click({ force: true });
  await page.click("(//div[@id='root']//div[7]/div//button[normalize-space(.)='Allocate'])[1]");
  await page.waitForTimeout(5000);
  await page.click("(//div[@class='relative w-full']//button)[3]");
  await page.click("//ul[@aria-label='Dropdown options']//li[2]");
  const isDisabled = await page.locator("//button[contains(.,'Add +')]").isDisabled();
  expect(isDisabled).to.equal(true);
  const screenshotPath = `test-results/screenshot-buttondisable`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User creates a distribution plan', async function () {
  await page.click("//span[normalize-space(text())='Create New']");
});

Then('User checks suggested sender vendor {string}', async function (sender) {
  await page.fill("//input[@placeholder='Cari Nama Vendor Pengirim disini']", sender);
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-sendersuggestion`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User verifies suggested receiver vendor {string}', async function (receiver) {
  await page.fill("//input[@placeholder='Cari Nama Vendor Penerima disini']", receiver);
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-receiversuggestion`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter planning priority {string}', async function (filters) {
  await page.click("//span[normalize-space(text())='Planning Priority']");
  await page.click(`//li[normalize-space(text())="${filters}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  const screenshotPath = `test-results/screenshot-filterplanningpriority`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter approval status {string}', async function (status) {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click(`//li[normalize-space(text())="${status}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  const screenshotPath = `test-results/screenshot-approvalstatus`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter distribution planning {string}', async function (filter) {
  await page.click("//span[normalize-space(text())='Planning Priority']");
  await page.click(`//li[normalize-space(text())="${filter}"]`);
});

Then('User wants to filter by status distribution planning {string}', async function (status) {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click(`//li[normalize-space(text())="${status}"]`);
});

Then('User wants to search by vendor {string} and {string}', async function (sender, receiver) {
  await page.fill("//input[@placeholder='Cari Nama Vendor Pengirim disini']", sender);
  await page.fill("//input[@placeholder='Cari Nama Vendor Penerima disini']", receiver);
  await page.click("//button[normalize-space(text())='Search']");
  const screenshotPath = `test-results/screenshot-allfilterandsearch`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to view distribution planning details', async function () {
  await page.click("//button[@data-testid='btnDetailView']");
  await page.waitForSelector("//a[normalize-space(text())='Detail']");
  const screenshotPath = `test-results/screenshot-allfilterandsearch`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check pagination', async function () {
  const hasPage2 = await page.$("//li[normalize-space(text())='2']");
  if (hasPage2) {
    await page.click("//li[normalize-space(text())='2']");
    await page.waitForTimeout(3000);

    const screenshotPath = 'test-results/screenshot-page2-distributionPlan';
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');

    await page.click("//li[normalize-space(text())='1']");
  }
});

Then('User wants to download distribution planning', async function () {
  await page.click("//button[contains(.,'Download')]");
  const screenshotPath = `test-results/screenshot-download`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to open the recipient vendor modal', async function () {
  const selectedCell = await page.locator("//td[contains(normalize-space(), 'Selected')]").first();
  await selectedCell.click();
  await page.click("//button[normalize-space(text())='×']");
  await page.locator("//td[normalize-space()='TEST SIT 2 - Selected']").first();
  await selectedCell.click();
  await page.click("//button[normalize-space(text())='Back']");
  const screenshotPath = `test-results/screenshot-modal-vendorreceiver`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to create a distribution plan', async function () {
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Good']");
  await page.click("(//div[@class='relative w-full']//button)[1]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("(//div[@class='relative w-full']//button)[2]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//button[contains(.,'Pilih Nama Produk')]");
  await page.click("//li[normalize-space(text())='Yokke EDC']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='Mandiri']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.click("//li[normalize-space(text())='FMS']");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='MANDIRI']");
  await page.click('//div[3]/div[2]/div[1]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//button[contains(.,'Pilih')]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[normalize-space(text())='Add to Distribution Plan +']");
  const screenshotPath = `test-results/screenshot-adddistributionplan`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to add qty product', async function () {
  await page.click("//button[contains(.,'Create New')]");
  await page.click("//span[normalize-space(text())='Good']");
  await page.click("(//div[@class='relative w-full']//button)[1]");
  await page.click("//li[normalize-space(text())='TEST SIT 2']");
  await page.click("(//div[@class='relative w-full']//button)[2]");
  await page.click("//li[normalize-space(text())='WAREHOUSE UTAMA']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//button[contains(.,'Pilih Nama Produk')]");
  await page.click("//li[normalize-space(text())='EDC SN Ada']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='BNI']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.click("//li[normalize-space(text())='Sewa']");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='BSI']");
  await page.click('//div[3]/div[2]/div[1]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//button[contains(.,'Pilih')]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[normalize-space(text())='Add to Distribution Plan +']");
  await page.click("//input[@placeholder='dd/mm/yyyy']");
  await page.dblclick(`//span[@aria-label='${todayAriaLabel}']`);
  await page.fill("(//input[@type='number'])[1]", '1');
  await page.waitForSelector("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Create']");

  const cancelBtn = page.getByRole('button', { name: 'Cancel' }).nth(1);
  await cancelBtn.click(); // cancel pop up //

  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Save']");
  const screenshotPath = `test-results/screenshot-addQtyProduct`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to add more than available stock', async function () {
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Good']");
  await page.click("(//div[@class='relative w-full']//button)[1]");
  await page.click("//li[normalize-space(text())='TEST SIT 2']");
  await page.click("(//div[@class='relative w-full']//button)[2]");
  await page.click("//li[normalize-space(text())='WAREHOUSE UTAMA']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//button[contains(.,'Pilih Nama Produk')]");
  await page.click("//li[normalize-space(text())='EDC SN Ada']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='BNI']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.click("//li[normalize-space(text())='Sewa']");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='BSI']");
  await page.click('//div[3]/div[2]/div[1]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//button[contains(.,'Pilih')]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[normalize-space(text())='Add to Distribution Plan +']");
  await page.fill("(//input[@type='number'])[1]", '100');
  await page.waitForSelector(
    "(//input[contains(@class,'bg-white border')]/following-sibling::span)[1]"
  );
  await page.fill(
    "//input[@placeholder='Masukkan catatan']",
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.'
  );
  const screenshotPath = `test-results/screenshot-addQtyProduct`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to delete a distribution plan table', async function () {
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Good']");
  await page.click("(//div[@class='relative w-full']//button)[1]");
  await page.click("//li[normalize-space(text())='TEST SIT 2']");
  await page.click("(//div[@class='relative w-full']//button)[2]");
  await page.click("//li[normalize-space(text())='WAREHOUSE UTAMA']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//button[contains(.,'Pilih Nama Produk')]");
  await page.click("//li[normalize-space(text())='EDC SN Ada']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='BNI']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.click("//li[normalize-space(text())='Sewa']");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='BSI']");
  await page.click('//div[3]/div[2]/div[1]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//button[contains(.,'Pilih')]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[normalize-space(text())='Add to Distribution Plan +']");
  await page.click("//img[@alt='delete Logo']");
});

Then('User wants to check the state of the create button', async function () {
  await page.click("//span[normalize-space(text())='Create New']");
  await page.waitForLoadState();
  await page.waitForSelector("//button[normalize-space(text())='Create'][@disabled]");
});

Then('Vendor intends to input planned and actual quantities', async function () {
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Good']");
  await page.click("(//div[@class='relative w-full']//button)[1]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("(//div[@class='relative w-full']//button)[2]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//button[contains(.,'Pilih Nama Produk')]");
  await page.click("//li[normalize-space(text())='Yokke EDC']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='Mandiri']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.click("//li[normalize-space(text())='FMS']");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='BSI']");
  await page.click('//div[3]/div[2]/div[1]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//button[contains(.,'Pilih')]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[normalize-space(text())='Add to Distribution Plan +']");
  await page.locator("//th[normalize-space(text())='Send Qty']").scrollIntoViewIfNeeded();
  await page.fill("(//input[@type='number'])[1]", '1000');
  const span = await page.waitForSelector(
    'xpath=//input[@type="number"]/following-sibling::span[1]'
  );
  await span.evaluate((el) => el.remove());
  await page.fill("(//input[@type='number'])[1]", '1');
  const screenshotPath = `test-results/screenshot-vendorAddQtyProduct`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Vendor to add and delete remarks', async function () {
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Good']");
  await page.click("(//div[@class='relative w-full']//button)[1]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("(//div[@class='relative w-full']//button)[2]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//button[contains(.,'Pilih Nama Produk')]");
  await page.click("//li[normalize-space(text())='Yokke EDC']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='Mandiri']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.click("//li[normalize-space(text())='FMS']");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='MANDIRI']");
  await page.click('//div[3]/div[2]/div[1]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//button[contains(.,'Pilih')]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[normalize-space(text())='Add to Distribution Plan +']");
  await page.fill(
    "//input[@placeholder='Masukkan catatan']",
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.'
  );
  await page.click("//img[@alt='delete Logo']");
  const screenshotPath = `test-results/screenshot-vendorDeleteTableDistribution`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Create Distribution Plan', async function () {
  await page.click("//button[contains(.,'Create New')]");
  await page.click("//span[normalize-space(text())='Good']");
  await page.click("(//div[@class='relative w-full']//button)[1]");
  await page.click("//li[normalize-space(text())='TEST SIT 2']");
  await page.click("(//div[@class='relative w-full']//button)[2]");
  await page.click("//li[normalize-space(text())='WAREHOUSE UTAMA']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//button[contains(.,'Pilih Nama Produk')]");
  await page.click("//li[normalize-space(text())='EDC SN Ada']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='BNI']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.click("//li[normalize-space(text())='Sewa']");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='BSI']");
  await page.click('//div[3]/div[2]/div[1]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//button[contains(.,'Pilih')]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[normalize-space(text())='Add to Distribution Plan +']");
  await page.click("//input[@placeholder='dd/mm/yyyy']");
  await page.dblclick(`//span[@aria-label='${todayAriaLabel}']`);
  await page.fill("(//input[@type='number'])[1]", '1');
  await page.waitForSelector("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Create']");

  const cancelBtn = page.getByRole('button', { name: 'Cancel' }).nth(1);
  await cancelBtn.click(); // cancel pop up //

  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Save']");
  const screenshotPath = `test-results/screenshot-addQtyProduct`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Vendor wants to view the arrival date datepicker', async function () {
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Good']");
  await page.click("(//div[@class='relative w-full']//button)[1]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("(//div[@class='relative w-full']//button)[2]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//button[contains(.,'Pilih Nama Produk')]");
  await page.click("//li[normalize-space(text())='Yokke EDC']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='Mandiri']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.click("//li[normalize-space(text())='FMS']");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='MANDIRI']");
  await page.click('//div[3]/div[2]/div[1]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//button[contains(.,'Pilih')]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[normalize-space(text())='Add to Distribution Plan +']");
  await page.locator("//th[normalize-space(text())='Send Qty']").scrollIntoViewIfNeeded();
  await page.click("//input[@placeholder='dd/mm/yyyy']");
  const screenshotPath = `test-results/screenshot-datepickerArrivalDate`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Vendor wants to create a distribution plan', async function () {
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Good']");
  await page.click("(//div[@class='relative w-full']//button)[1]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("(//div[@class='relative w-full']//button)[2]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//button[contains(.,'Pilih Nama Produk')]");
  await page.click("//li[normalize-space(text())='Yokke EDC']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='Mandiri']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.click("//li[normalize-space(text())='FMS']");
  await page.click("//span[normalize-space(text())='Pilih Member Bank']");
  await page.click("//li[normalize-space(text())='MANDIRI']");
  await page.click('//div[3]/div[2]/div[1]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//button[contains(.,'Pilih')]");
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//button[normalize-space(text())='Add to Distribution Plan +']");
  await page.locator("//th[normalize-space(text())='Send Qty']").scrollIntoViewIfNeeded();
  await page.click("//input[@placeholder='dd/mm/yyyy']");

  await page.dblclick(`//span[@aria-label='${todayAriaLabel}']`);
  await page.fill("(//input[@type='number'])[1]", '1');
  await page.waitForSelector("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Create']");

  const cancelBtn = page.getByRole('button', { name: 'Cancel' }).nth(1);
  await cancelBtn.click(); // cancel pop up //

  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Save']");

  const screenshotPath = `test-results/screenshot-createdistributionplan`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to approve the distribution plan', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[10]/button[1]");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Approve']");
  await page.waitForSelector(
    "//p[normalize-space(text())='Apakah Anda yakin ingin approve Distribution Planning ini? Tindakan ini tidak dapat dibatalkan, dan Distribution Planning akan ditandai sebagai approved.']"
  );
  await page.click("(//div[contains(@class,'flex items-start')]/following-sibling::button)[1]");
  await page.click("//button[normalize-space(text())='Approve']");
  await page.click("(//button[contains(@class,'flex justify-center')])[2]");
  await page.click("//button[normalize-space(text())='Approve']");
  await page.waitForSelector(
    "//p[normalize-space(text())='Apakah Anda yakin ingin approve Distribution Planning ini? Tindakan ini tidak dapat dibatalkan, dan Distribution Planning akan ditandai sebagai approved.']"
  );
  await page.click("(//button[text()='Cancel']/following-sibling::button)[3]");

  const screenshotPath = `test-results/screenshot-approvedDistributionPlan`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to reject the distribution plan', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[10]/button[1]");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Reject']");
  await page.waitForSelector(
    "//p[normalize-space(text())='Apakah Anda yakin ingin reject Distribution Planning ini? Tindakan ini tidak dapat dibatalkan, dan Distribution Planning akan ditandai sebagai rejected.']"
  );
  await page.click("(//div[contains(@class,'flex items-start')]/following-sibling::button)[1]");
  await page.click("//button[normalize-space(text())='Reject']");
  await page.click("(//button[contains(@class,'flex justify-center')])[2]");
  await page.click("//button[normalize-space(text())='Reject']");
  await page.fill("//textarea[@placeholder='Tulis alasan di sini']", 'Lorem Ipsum');
  await page.click("(//button[text()='Cancel']/following-sibling::button)[3]");

  const screenshotPath = `test-results/screenshot-rejectDistributionPlan`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to view the distribution planning detail page', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[10]/button[1]");
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click("//button[normalize-space(text())='DO Reference']"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");

  const screenshotPath = `test-results/screenshot-detaildistributionplan`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to download the distribution planning page and go back', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[10]/button[1]");
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Download']");
  await page.click("//div[contains(@class,'flex justify-end')]//button[1]");
  const screenshotPath = `test-results/screenshot-downloaddetaildistributionplan`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.waitForTimeout(2000);
});

Then('User wants to download the distribution planning on list page', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Download']");
  const screenshotPath = `test-results/screenshot-downloadlistdistributionplan`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.waitForTimeout(2000);
});

Then('User wants to open the distribution delivery order page', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", 'Lorem');
  await page.waitForSelector("//td[normalize-space(text())='No Result']");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//button[contains(.,'Create New')]");
  const screenshotPath = `test-results/screenshot-distributiondeliveryorder`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('The create new button is not displayed for unauthorized roles', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//button[contains(., 'Create New')]", { state: 'hidden' });
  await this.attach('✅ Button Create New is not displayed!');
  const screenshotPath = `test-results/screenshot-accesspageunauthorizedroles`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Clicking create new opens the new DO page', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//button[contains(.,'Create New')]");
  await page.waitForSelector(
    "//span[normalize-space(text())='Buat Data Distribution Delivery Order']"
  );
  const screenshotPath = `test-results/screenshot-formcreateddo`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Verify that a dropdown option exists in the category filter', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//span[normalize-space(text())='Kategori']");
  await page.waitForSelector("//ul[contains(.,'AllIncomingOutgoing')]");
  const screenshotPath = `test-results/screenshot-drowdownoptions`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by category all', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//span[normalize-space(text())='Kategori']");
  await page.waitForSelector("//ul[contains(.,'AllIncomingOutgoing')]");
  await page.click("//li[normalize-space(text())='All']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  const screenshotPath = `test-results/screenshot-filterall`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by category incoming', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//span[normalize-space(text())='Kategori']");
  await page.waitForSelector("//ul[contains(.,'AllIncomingOutgoing')]");
  await page.click("//li[normalize-space(text())='Incoming']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//td[contains(.,'Incoming')]");
  const screenshotPath = `test-results/screenshot-filterincoming`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by category outgoing', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//span[normalize-space(text())='Kategori']");
  await page.waitForSelector("//ul[contains(.,'AllIncomingOutgoing')]");
  await page.click("//li[normalize-space(text())='Outgoing']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//td[contains(.,'Outgoing')]");
  const screenshotPath = `test-results/screenshot-filteroutgoing`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Approval status filter is not displayed for the SP Admin role', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//button[contains(.,'Approval Status')]", { state: 'hidden' });
  await this.attach('✅ Filter approval status is not displayed!');
  const screenshotPath = `test-results/screenshot-filterapprovalstatus`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Verify the dropdown values displayed in approval status', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.waitForSelector("//ul[contains(.,'AllWaiting ApprovalApprovedRejected')]");
  const screenshotPath = `test-results/screenshot-drowdownoptionsapprovalstatus`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by approval status all', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.waitForSelector("//ul[contains(.,'AllWaiting ApprovalApprovedRejected')]");
  await page.click("//li[normalize-space(text())='All']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  const screenshotPath = `test-results/screenshot-filterapprovalstatusall`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by approval status approved', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.waitForSelector("//ul[contains(.,'AllWaiting ApprovalApprovedRejected')]");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'Approved')]");
  const screenshotPath = `test-results/screenshot-filterapprovalstatusapproved`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by approval status rejected', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.waitForSelector("//ul[contains(.,'AllWaiting ApprovalApprovedRejected')]");
  await page.click("//li[normalize-space(text())='Rejected']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'Rejected')]");
  const screenshotPath = `test-results/screenshot-filterapprovalstatusrejected`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by approval status waiting approval', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.waitForSelector("//ul[contains(.,'AllWaiting ApprovalApprovedRejected')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'Waiting Approval')]");
  const screenshotPath = `test-results/screenshot-filterapprovalstatuswaitingapproval`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Verify the dropdown values displayed in DO Status', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//button[contains(.,'DO Status')]");
  await page.waitForSelector(
    "//ul[contains(.,'AllDO CreatedReady to Pick UpOn DeliveryReceivedValidated')]"
  );
  const screenshotPath = `test-results/screenshot-dostatus`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by DO Status all', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//button[contains(.,'DO Status')]");
  await page.waitForSelector(
    "//ul[contains(.,'AllDO CreatedReady to Pick UpOn DeliveryReceivedValidated')]"
  );
  await page.click("//li[normalize-space(text())='All']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  const screenshotPath = `test-results/screenshot-dostatusall`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by DO Status DO Created', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//button[contains(.,'DO Status')]");
  await page.waitForSelector(
    "//ul[contains(.,'AllDO CreatedReady to Pick UpOn DeliveryReceivedValidated')]"
  );
  await page.click("//li[normalize-space(text())='DO Created']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//td[contains(.,'DO Created')]");
  const screenshotPath = `test-results/screenshot-dostatusDOCreated`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by DO Status ready to pick up', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//button[contains(.,'DO Status')]");
  await page.waitForSelector(
    "//ul[contains(.,'AllDO CreatedReady to Pick UpOn DeliveryReceivedValidated')]"
  );
  await page.click("//li[normalize-space(text())='Ready to Pick Up']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//td[contains(.,'Ready to Pick Up')]");
  const screenshotPath = `test-results/screenshot-dostatusreadytopickup`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by DO Status on delivery', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//button[contains(.,'DO Status')]");
  await page.waitForSelector(
    "//ul[contains(.,'AllDO CreatedReady to Pick UpOn DeliveryReceivedValidated')]"
  );
  await page.click("//li[normalize-space(text())='On Delivery']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//td[contains(.,'On Delivery')]");
  const screenshotPath = `test-results/screenshot-dostatusondelivery`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by DO Status received', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//button[contains(.,'DO Status')]");
  await page.waitForSelector(
    "//ul[contains(.,'AllDO CreatedReady to Pick UpOn DeliveryReceivedValidated')]"
  );
  await page.click("//li[normalize-space(text())='Received']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//td[contains(.,'Received')]");
  const screenshotPath = `test-results/screenshot-dostatusreceived`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter by DO Status validated', async function () {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.click("//button[contains(.,'DO Status')]");
  await page.waitForSelector(
    "//ul[contains(.,'AllDO CreatedReady to Pick UpOn DeliveryReceivedValidated')]"
  );
  await page.click("//li[normalize-space(text())='Validated']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  await page.waitForSelector("//td[contains(.,'Validated')]");
  const screenshotPath = `test-results/screenshot-dostatusvalidated`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('DO Number search suggests after 3 characters {string}', async function (suggestions) {
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", suggestions);
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-suggestionDONumbers`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter based on a date range', async function () {
  await page.waitForTimeout(2000);
  await page.click("//input[@placeholder='DO Created Date']");
  await page.waitForSelector(`//span[@aria-label='${todayAriaLabel}']`, { state: 'visible' });
  await page.click(`//span[@aria-label='${todayAriaLabel}']`, { force: true });
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  const screenshotPath = `test-results/screenshot-listDDO`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the suggested shipping vendor {string}', async function (suggestions) {
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.fill("//input[@placeholder='Cari Nama Vendor Pengirim disini']", suggestions);
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-suggestionsshippervendor`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the suggested receiving vendor {string}', async function (suggestions) {
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.fill("//input[@placeholder='Cari Nama Vendor Penerima disini']", suggestions);
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-suggestionsreceivedvendor`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User searched for data that could not be found {string}', async function (dummy) {
  await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  await page.fill("//input[@placeholder='Cari Nama Vendor Penerima disini']", dummy);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[normalize-space(text())='No Result']");
  const screenshotPath = `test-results/screenshot-suggestionsreceivedvendor`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await this.attach('✅ Data No Result');
});

Then('User wants to apply all filters', async function () {
  await page.click("//span[normalize-space(text())='Kategori']");
  await page.waitForSelector("//ul[contains(.,'AllIncomingOutgoing')]");
  await page.click("//li[normalize-space(text())='Outgoing']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[contains(.,'DO Status')]");
  await page.waitForSelector(
    "//ul[contains(.,'AllDO CreatedReady to Pick UpOn DeliveryReceivedValidated')]"
  );
  await page.click("//li[normalize-space(text())='Validated']");
  await page.fill("//input[@placeholder='Cari Nama Vendor Pengirim disini']", 'MTI');
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  const screenshotPath = `test-results/screenshot-DDOallfilter`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then(
  'User wants to check the DDO category outgoing {string} {string}',
  async function (data, roles) {
    await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
    await page.fill("//input[@placeholder='Cari Nama Vendor Pengirim disini']", data);
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    let expectedText = '';
    if (roles === 'Inventory Leader') {
      expectedText = 'Outgoing';
    } else if (roles === 'Vendor Pemasangan') {
      expectedText = 'Incoming';
    } else if (roles === 'SP Admin') {
      expectedText = 'Outgoing';
    }
    await page.waitForSelector(`//td[contains(., '${expectedText}')]`);
    const screenshotPath = `test-results/screenshot-checkcategoryoutgoing`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then(
  'User wants to check the DDO category incoming {string} {string} {string}',
  async function (roles, shipper, receiver) {
    await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
    await page.fill("//input[@placeholder='Cari Nama Vendor Pengirim disini']", shipper);
    await page.fill("//input[@placeholder='Cari Nama Vendor Penerima disini']", receiver);
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    let expectedText = '';
    if (roles === 'Inventory Leader') {
      expectedText = 'Incoming';
    } else if (roles === 'Vendor Pemasangan') {
      expectedText = 'Outgoing';
    } else if (roles === 'SP Admin') {
      expectedText = 'Incoming';
    }
    await page.waitForSelector(`//td[contains(., '${expectedText}')]`);
    const screenshotPath = `test-results/screenshot-checkcategoryincoming`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then(
  'User wants to check the DDO category outgoing vendor {string} {string}',
  async function (shipper, receiver) {
    await page.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
    await page.fill("//input[@placeholder='Cari Nama Vendor Pengirim disini']", shipper);
    await page.fill("//input[@placeholder='Cari Nama Vendor Penerima disini']", receiver);
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.waitForSelector("//td[contains(.,'Outgoing')]");
    const screenshotPath = `test-results/screenshot-checkcategoryoutgoing`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then('User are able to see all vendors and SP admins listed in the DO', async function () {
  await page.waitForSelector(
    "//td[contains(.,'MTI') or contains(.,'VISIONET') or contains(.,'TEST SIT 2')]"
  );
  const screenshotPath = `test-results/screenshot-allvendororsp`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Vendor Admin cannot see DOs that are not related to their Vendor', async function () {
  await page.waitForSelector(
    "//td[contains(.,'VISIONET') or contains(.,'TEST SIT 2') or contains(.,'Vendor GST')]"
  );
  const screenshotPath = `test-results/screenshot-vendortovendor`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then(
  'User want to see the detailed information of the DDO status waiting approval',
  async function () {
    await page.click("//button[contains(.,'Approval Status')]");
    await page.click("//li[normalize-space(text())='Waiting Approval']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.click("//button[@data-testid='btnDetailDO']");
    await page.waitForSelector("//span[text()='Outbound Inventory']/following-sibling::a");
    const screenshotPath = `test-results/screenshot-viewWaitingApproval`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then('User want to see the detailed information of the DDO status rejected', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Rejected']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForSelector("//span[text()='Outbound Inventory']/following-sibling::a");
  const screenshotPath = `test-results/screenshot-viewrejected`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User want to see the detailed information of the DDO status approved', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForSelector("//span[text()='Outbound Inventory']/following-sibling::a");
  const screenshotPath = `test-results/screenshot-viewapproved`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User want to see the detailed information', async function () {
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForSelector("//span[text()='Outbound Inventory']/following-sibling::a");
  const screenshotPath = `test-results/screenshot-viewdetailddo`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to download approved Distribution Delivery Orders', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');

  const downloadDir = path.join(__dirname, '../download-results-filter');
  const fileName = 'distribution-plan-approve.csv';

  const filePath = await waitForDownload(purchaseOrderPage.clickDownload(), downloadDir, fileName);

  validateCsvColumnValue(filePath, 'Approval Status', 'Approved');

  const csvContent = fs.readFileSync(filePath, 'utf-8');
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  });
});

Then('User wants to download anda verify document distribution delivery orders', async function () {
  await page.waitForLoadState('networkidle');
  const downloadDir = path.join(__dirname, '../download-results-filter');
  const fileName = 'distribution-plan-noFilter.csv';

  const filePath = await waitForDownload(purchaseOrderPage.clickDownload(), downloadDir, fileName);

  validateCsvColumnValue(filePath, 'Approved');

  const csvContent = fs.readFileSync(filePath, 'utf-8');
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  });
});

Then('User wants to move another page', async function () {
  const hasPage2 = await page.$("//li[normalize-space(text())='2']");
  if (hasPage2) {
    await page.click("//li[normalize-space(text())='2']");
    await page.waitForTimeout(3000);

    const screenshotPath = 'test-results/screenshot-page2-distributionDeliveryOrder';
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');

    await page.click("//li[normalize-space(text())='1']");
  }
});

Then(
  'Inventory leader wants to check approval status order {string} {string} {string}',
  async function (status1, status2, status3) {
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('table tbody tr td:nth-child(7)');

    const statuses = await page.$$eval('table tbody tr td:nth-child(7)', (tds) =>
      tds.map((td) => td.textContent.trim())
    );
    const index1 = statuses.indexOf(status1);
    const index2 = statuses.indexOf(status2);
    const index3 = statuses.indexOf(status3);

    expect(index1, `"${status1}" before "${status2}"`).to.be.below(index2);
    expect(index2, `"${status2}" before "${status3}"`).to.be.below(index3);
    const screenshotPath = `test-results/screenshot-sortbyapprovalstatusinventleader`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then(
  'Inventory staff wants to check approval status order {string} {string} {string}',
  async function (status1, status2, status3) {
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('table tbody tr td:nth-child(7)');

    const statuses = await page.$$eval('table tbody tr td:nth-child(7)', (tds) =>
      tds.map((td) => td.textContent.trim())
    );
    const index1 = statuses.indexOf(status1);
    const index2 = statuses.indexOf(status2);
    const index3 = statuses.indexOf(status3);

    expect(index1, `"${status1}" before "${status2}"`).to.be.below(index2);
    expect(index2, `"${status2}" before "${status3}"`).to.be.below(index3);
    const screenshotPath = `test-results/screenshot-sortbyapprovalstatusinventstaff`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then(
  'User non inventory wants to check category {string} {string}',
  async function (status1, status2) {
    await page.waitForTimeout(2000);
    await page.waitForSelector('table tbody tr td:nth-child(7)');

    const statuses = await page.$$eval('table tbody tr td:nth-child(6)', (tds) =>
      tds.map((td) => td.textContent.trim().toLowerCase())
    );

    const index1 = statuses.indexOf(status1.toLowerCase());
    const index2 = statuses.indexOf(status2.toLowerCase());

    expect(index1, `"${status1}" not found in status list`).to.not.equal(-1);
    expect(index2, `"${status2}" not found in status list`).to.not.equal(-1);
    expect(index1, `"${status1}" before "${status2}"`).to.be.below(index2);
    const screenshotPath = `test-results/screenshot-sortbyapprovalstatusnoninventory`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then('Vendor wants to check approval status order', async function () {
  await page.waitForLoadState('networkidle');
  await page.locator("//th[normalize-space(text())='Approval Status']").scrollIntoViewIfNeeded();
  const screenshotPath = `test-results/screenshot-sortbyapprovalstatusvendor`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User inventory leader fills out Distribution Delivery Order form', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.waitForSelector(
    "//span[normalize-space(text())='Buat Data Distribution Delivery Order']"
  );
  const isDisabled = await page.locator("//button[normalize-space(text())='Next']").isDisabled();
  expect(isDisabled).to.equal(true);
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[1]");
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[3]");
  await page.click("(//input[@type='radio'])[1]");
  await page.click("//button[contains(.,'Pilih Source Vendor')]");
  await page.click("//li[normalize-space(text())='MTI']");
  await page.click("//button[contains(.,'Pilih Target Vendor')]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click('//div[3]/div[2]/div/div[2]/div/div[2]/div/button');
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//span[normalize-space(text())='Pilih tipe produk']");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//span[normalize-space(text())='Pilih nama produk']");
  await page.click("//li[normalize-space(text())='Yokke EDC']");
  await page.click("//span[normalize-space(text())='Member Bank']");
  await page.click("//li[normalize-space(text())='CIMB Niaga']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='BNI']");
  await page.click("//span[normalize-space(text())='Pilih Tipe Kontrak']");
  await page.click("//li[normalize-space(text())='FMS']");
  await page.click("//button[normalize-space(text())='Next']");
  await page.waitForSelector("//button[normalize-space(text())='Start Scan SN']");
  await page.waitForSelector("//p[text()='Qty Produk']/following-sibling::p");
  const screenshotPath = `test-results/screenshot-scanSNDDO`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User vendor fills out Distribution Delivery Order form', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.waitForSelector(
    "//span[normalize-space(text())='Buat Data Distribution Delivery Order']"
  );
  const isDisabled = await page.locator("//button[normalize-space(text())='Next']").isDisabled();
  expect(isDisabled).to.equal(true);
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[1]");
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[3]");
  await page.click("(//input[@type='radio'])[1]");
  await page.click("//button[contains(.,'Pilih Target Vendor')]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click('//div[3]/div[2]/div/div[2]/div/div[2]/div/button');
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click("//span[normalize-space(text())='Pilih tipe produk']");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//span[normalize-space(text())='Pilih nama produk']");
  await page.click("//li[normalize-space(text())='Yokke EDC']");
  await page.click("//span[normalize-space(text())='Member Bank']");
  await page.click("//li[normalize-space(text())='MANDIRI']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='Mandiri']");
  await page.click("//span[normalize-space(text())='Pilih Tipe Kontrak']");
  await page.click("//li[normalize-space(text())='FMS']");
  await page.click("//button[normalize-space(text())='Next']");
  await page.waitForSelector("//button[normalize-space(text())='Start Scan SN']");
  const screenshotPath = `test-results/screenshot-scanSNDDO`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the vendor address automatically', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.waitForSelector(
    "//span[normalize-space(text())='Buat Data Distribution Delivery Order']"
  );

  let inputValue = await page
    .locator("(//label[normalize-space(text())='Alamat']/following::input)[1]")
    .inputValue();
  expect(inputValue).to.equal('');

  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[1]");
  await page.click("(//input[@type='radio'])[1]");
  await page.click("//button[contains(.,'Pilih Source Vendor')]");
  await page.click("//li[normalize-space(text())='MTI']");
  await page.click("//button[contains(.,'Pilih Target Vendor')]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click('//div[3]/div[2]/div/div[2]/div/div[2]/div/button');
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  inputValue = await page
    .locator("(//label[normalize-space(text())='Alamat']/following::input)[1]")
    .inputValue();
  expect(inputValue).to.not.equal('');
  await this.attach(`Alamat sesudah memilih vendor: "${inputValue}"`);
});

Then('User wants to verify the DDO number', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//label[text()='Nomor DO Parent']/following-sibling::input");
  inputValue = await page
    .locator("//label[text()='Nomor DO Parent']/following-sibling::input")
    .inputValue();
  expect(inputValue).to.not.equal('');
  await this.attach(`Nomor DO Parent: "${inputValue}"`);
  const screenshotPath = `test-results/screenshot-checkDDONumber`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to verify the BA number', async function () {
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", 'DO/VND/VND/20250807/00002');
  await page.waitForSelector("//li[normalize-space(text())='DO/VND/VND/20250807/00002']");
  await page.click("//li[normalize-space(text())='DO/VND/VND/20250807/00002']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(5000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForSelector("//input[@value='DO/VND/VND/20250807/00002']");
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    await page.click("//button[normalize-space(text())='BA Reference']"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//input[@value='DO/VND/VND/20250807/00002']");
  inputValue = await page.locator("//input[@value='DO/VND/VND/20250807/00002']").inputValue();
  expect(inputValue).to.not.equal('');
  await this.attach(`Autofill Nomor DO Parent di Berita Acara: "${inputValue}"`);
  const screenshotPath = `test-results/screenshot-checkDDONumberinBeritaAcara`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to verify handling notes ddo max lenght', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.fill(
    "//textarea[@placeholder='Tulis catatan disini']",
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl a tincidunt tincidunt, sapien turpis bibendum neque, in suscipit odio mauris sed erat. Curabitur id urna eu sapien imperdiet blandit. Suspendisse at risus in erat fermentum efficit'
  );
  const screenshotPath = `test-results/screenshot-checknotesDDO`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the Validation Summary and SN List button', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  const isDisabled = await page
    .locator("//button[normalize-space(text())='Validation Summary']")
    .isDisabled();
  expect(isDisabled).to.equal(true);
  await page.locator("//button[normalize-space(text())='List SN']").isDisabled();
  expect(isDisabled).to.equal(true);
  const screenshotPath = `test-results/screenshot-checkvalidationandlistSN`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User want to check the SN List modal', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='List SN']");
  const screenshotPath = `test-results/screenshot-popuplistsn`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("//button[normalize-space(text())='✕']");
});

Then('User navigates to Distribution Planning via Planning Reference', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    await page.click("//button[normalize-space(text())='Planning Reference']"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//span[normalize-space(text())='Distribution Planning']");
  const screenshotPath = `test-results/screenshot-planningreference`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User navigates to Distribution Delivery Order via DO Reference', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    await page.click("//button[normalize-space(text())='DO Reference']"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//span[normalize-space(text())='Distribution Delivery Order']");
  const screenshotPath = `test-results/screenshot-DOreference`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User validates product-related dropdowns and adds a product row', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Pilih tipe produk']");
  await page.waitForSelector(
    "//ul[contains(.,'EDCDongleSIM CardSAM CardBateraiAdaptorThermalStop KontakStickerKabel ECR')]"
  );
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//span[normalize-space(text())='Pilih nama produk']");
  await page.waitForSelector("//ul[@aria-label='Dropdown options']");
  await page.click("//li[normalize-space(text())='EDC SN Ada']");
  await page.click("//span[normalize-space(text())='Member Bank']");
  await page.waitForSelector("//ul[@aria-label='Dropdown options']");
  await page.click("//li[normalize-space(text())='MANDIRI']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.waitForSelector("//ul[@aria-label='Dropdown options']");
  await page.click("//li[normalize-space(text())='BNI']");
  await page.click("//span[normalize-space(text())='Pilih Tipe Kontrak']");
  await page.waitForSelector("//ul[@aria-label='Dropdown options']");
  await page.click("//li[normalize-space(text())='Sewa']");
  await page.click("//button[normalize-space(text())='Add Product']");
  await page.waitForSelector("//span[normalize-space(text())='2']");
  await page.click('//tr[2]/td[11]/button');
  const screenshotPath = `test-results/screenshot-dropdowncreateddo`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Product Qty auto-fills when from Distribution Planning touchpoint', async function () {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//button[@data-testid='btnDetailView']");
  await page.waitForTimeout(2000);
  await page.click("//p[contains(.,'Create DO +')]"), await page.waitForLoadState();
  await page.waitForSelector("(//input[@inputmode='numeric'])[1]");

  inputValue = await page
    .locator("(//label[normalize-space(text())='Nomor BA Return']/following::input)[2]")
    .inputValue();
  expect(inputValue).to.not.equal('');
  await this.attach(`Qty Produk: "${inputValue}"`);
  const isDisabled = await page
    .locator("(//label[normalize-space(text())='Nomor BA Return']/following::input)[2]")
    .isDisabled();
  expect(isDisabled).to.equal(true);

  await page
    .locator("(//label[normalize-space(text())='Nomor BA Return']/following::input)[3]")
    .inputValue();
  expect(inputValue).to.not.equal('');
  await this.attach(`Sent Qty: "${inputValue}"`);
  await page
    .locator("(//label[normalize-space(text())='Nomor BA Return']/following::input)[3]")
    .isDisabled();
  expect(isDisabled).to.equal(true);
});

Then('Sent Qty autofills if touchpoint is not Distribution Planning', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.waitForSelector(
    "//span[normalize-space(text())='Buat Data Distribution Delivery Order']"
  );
  const isDisabled = await page
    .locator("(//label[normalize-space(text())='Nomor BA Return']/following::input)[3]")
    .isDisabled();
  expect(isDisabled).to.equal(true);
});

Then('Sent Qty and Delivery Qty are disabled if the type is EDC', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Pilih tipe produk']");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.waitForSelector(
    "//span[normalize-space(text())='Buat Data Distribution Delivery Order']"
  );
  const isDisabled = await page
    .locator("(//label[normalize-space(text())='Nomor BA Return']/following::input)[3]")
    .isDisabled();
  expect(isDisabled).to.equal(true);
  await page
    .locator("(//label[normalize-space(text())='Nomor BA Return']/following::input)[4]")
    .isDisabled();
  expect(isDisabled).to.equal(true);
  await page.click("//span[normalize-space(text())='EDC']");
  await page.click("//li[normalize-space(text())='Dongle']");
  const isEnabled = await page
    .locator("(//label[normalize-space(text())='Nomor BA Return']/following::input)[4]")
    .isEnabled();
  expect(isEnabled).to.equal(true);
});

Then('Tag field auto-fills after selecting Product Name', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Pilih tipe produk']");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//span[normalize-space(text())='Pilih nama produk']");
  await page.click("//li[normalize-space(text())='EDC SN Ada']");
  await page.waitForTimeout(5000);
  const text = await page
    .locator("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[4]/span[1]")
    .textContent();
  expect(text).to.equal('Bundle');
  await this.attach(`Tag: "${text}"`);
});

Then(
  'Validation of Member Bank & EDC Color options based on SAM Product Type {string}',
  async function (typeProduct) {
    await page.waitForLoadState('networkidle');
    await page.click("//span[normalize-space(text())='Create New']");
    await page.click("//span[normalize-space(text())='Pilih tipe produk']");
    await page.click(`//li[normalize-space(text())="${typeProduct}"]`);

    if (typeProduct === 'SAM Card') {
      const isDisabled = await page.locator("//button[contains(.,'Pilih EDC Color')]").isDisabled();
      expect(isDisabled).to.be.true;
    } else if (typeProduct === 'Dongle') {
      const isDisabled = await page.locator("//button[contains(.,'Pilih EDC Color')]").isDisabled();
      await page.locator("//span[normalize-space(text())='Member Bank']").isDisabled();
      expect(isDisabled).to.be.true;
    }
  }
);

Then('Validation of Member Bank option if value', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//span[normalize-space(text())='Pilih tipe produk']");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//span[normalize-space(text())='Pilih nama produk']");
  await page.click("//li[normalize-space(text())='EDC SN Ada']");
  await page.click("//span[normalize-space(text())='Member Bank']");
  await page.waitForSelector("//ul[@aria-label='Dropdown options']");
});

Then('User wants to check DDO creation log but its empty', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.locator("//td[normalize-space(text())='No data to show']").scrollIntoViewIfNeeded();
  await page.waitForSelector("//td[normalize-space(text())='No data to show']");
  const screenshotPath = `test-results/screenshot-emptylogactivity`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks recreate activity log', async function () {
  await page.waitForLoadState('networkidle');
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", 'DO/VND/VND/20250807/00001');
  await page.click("//li[normalize-space(text())='DO/VND/VND/20250807/00001']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(3000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.locator("//span[normalize-space(text())='Activity History']").scrollIntoViewIfNeeded();
  await page.waitForSelector("//td[normalize-space(text())='Re-Create']");
  const screenshotPath = `test-results/screenshot-logactivityrecreate`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User clicks cancel button, then navigates to list page', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.click("//button[normalize-space(text())='Cancel']");
  const screenshotPath = `test-results/screenshot-cancelcreateDDO`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User cant proceed creating DDO due to mismatch', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.waitForSelector(
    "//span[normalize-space(text())='Buat Data Distribution Delivery Order']"
  );
  const isDisabled = await page.locator("//button[normalize-space(text())='Next']").isDisabled();
  expect(isDisabled).to.equal(true);
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[1]");
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[3]");
  await page.click("(//input[@type='radio'])[1]");
  await page.click("//button[contains(.,'Pilih Source Vendor')]");
  await page.click("//li[normalize-space(text())='MTI']");
  await page.click("//button[contains(.,'Pilih Target Vendor')]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click('//div[3]/div[2]/div/div[2]/div/div[2]/div/button');
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//span[normalize-space(text())='Pilih tipe produk']");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//span[normalize-space(text())='Pilih nama produk']");
  await page.click("//li[normalize-space(text())='EDC SN Ada']");
  await page.click("//span[normalize-space(text())='Member Bank']");
  await page.click("//li[normalize-space(text())='CIMB Niaga']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='CIMB Niaga']");
  await page.click("//span[normalize-space(text())='Pilih Tipe Kontrak']");
  await page.click("//li[normalize-space(text())='Sewa']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Next']");
  await page.waitForTimeout(2000);
  await page.hover("(//td[contains(@class,'py-5 px-4')]//div)[1]");
  const screenshotPath = `test-results/screenshot-hoverhandlemismatch`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks popup after clicking next in create DDO', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.waitForSelector(
    "//span[normalize-space(text())='Buat Data Distribution Delivery Order']"
  );
  const isDisabled = await page.locator("//button[normalize-space(text())='Next']").isDisabled();
  expect(isDisabled).to.equal(true);
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[1]");
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[3]");
  await page.click("(//input[@type='radio'])[1]");
  await page.click("//button[contains(.,'Pilih Source Vendor')]");
  await page.click("//li[normalize-space(text())='MTI']");
  await page.click("//button[contains(.,'Pilih Target Vendor')]");
  await page.click("//li[normalize-space(text())='CASHLEZ']");
  await page.click('//div[3]/div[2]/div/div[2]/div/div[2]/div/button');
  await page.click("//li[normalize-space(text())='CASHLEZ']");
  await page.click("//span[normalize-space(text())='Pilih tipe produk']");
  await page.click("//li[normalize-space(text())='SIM Card']");
  await page.click("//span[normalize-space(text())='Pilih nama produk']");
  await page.click("//li[normalize-space(text())='SIM A']");
  await page.click("//span[normalize-space(text())='Pilih Tipe Kontrak']");
  await page.click("//li[normalize-space(text())='Sewa']");
  await page.fill("(//input[@inputmode='numeric'])[3]", '1');
  await page.click("//button[normalize-space(text())='Next']");
  await page.click("//h2[normalize-space(text())='Konfirmasi']");
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-popupcreateddo`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("(//div[contains(@class,'flex items-start')]/following-sibling::button)[1]");
});

Then('User wants to click stop scan DDO', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Create New']");
  await page.waitForSelector(
    "//span[normalize-space(text())='Buat Data Distribution Delivery Order']"
  );
  const isDisabled = await page.locator("//button[normalize-space(text())='Next']").isDisabled();
  expect(isDisabled).to.equal(true);
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[1]");
  await page.waitForSelector("(//button[contains(@class,'flex justify-between')]//span)[3]");
  await page.click("(//input[@type='radio'])[1]");
  await page.click("//button[contains(.,'Pilih Source Vendor')]");
  await page.click("//li[normalize-space(text())='MTI']");
  await page.click("//button[contains(.,'Pilih Target Vendor')]");
  await page.click("//li[normalize-space(text())='VISIONET PEMASANGAN']");
  await page.click('//div[3]/div[2]/div/div[2]/div/div[2]/div/button');
  await page.click("//li[normalize-space(text())='WAREHOUSE MELATI']");
  await page.click("//span[normalize-space(text())='Pilih tipe produk']");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//span[normalize-space(text())='Pilih nama produk']");
  await page.click("//li[normalize-space(text())='Yokke EDC']");
  await page.click("//span[normalize-space(text())='Member Bank']");
  await page.click("//li[normalize-space(text())='MANDIRI']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='BNI']");
  await page.click("//span[normalize-space(text())='Pilih Tipe Kontrak']");
  await page.click("//li[normalize-space(text())='FMS']");
  await page.click("//button[normalize-space(text())='Next']");
  await page.waitForSelector("//button[normalize-space(text())='Start Scan SN']");
  await page.click("//button[normalize-space(text())='Start Scan SN']");
  await page.click("//button[normalize-space(text())='Stop Scan']");
  const screenshotPath = `test-results/screenshot-stopscanSNDDO`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check create DO activity log', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='DO Created']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.locator("//span[normalize-space(text())='Activity History']").scrollIntoViewIfNeeded();
  await page.waitForTimeout(3000);
  await page.waitForSelector(
    "//span[contains(@class,'md:text-lg sm:text-sm')]/following-sibling::div[1]"
  );
  const screenshotPath = `test-results/screenshot-logactivitycreateddo`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check that all buttons and fields are disabled', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(5000);
  await page.click("//button[@data-testid='btnDetailDO']");
  const isDisabled = await page
    .locator("(//div[@class='relative w-full']//button)[1]")
    .isDisabled();
  await page
    .locator("(//label[normalize-space(text())='Nomor DO Parent']/following::input)[1]")
    .isDisabled();
  await page.locator("//textarea[@placeholder='Tulis catatan disini']");
  expect(isDisabled).to.equal(true);
  const screenshotPath = `test-results/screenshot-confirmdisableeveryfield`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to cancel from the DDO detail page', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(5000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.click("//button[normalize-space(text())='Cancel']");
  const screenshotPath = `test-results/screenshot-cancelpagedetail`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check rejection reason and reject', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(5000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.click("//button[normalize-space(text())='Reject']");
  await page.click("(//div[contains(@class,'flex items-start')]/following-sibling::button)[1]");
  await page.click("//button[normalize-space(text())='Reject']");
  await page.fill(
    "//textarea[@placeholder='Tulis alasan di sini']",
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit! Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua? Ut enim ad minim veniam: quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit @#$%^&* test'
  );
  await page.waitForSelector("//p[normalize-space(text())='Input max 255 characters.']");
  await page.fill("//textarea[@placeholder='Tulis alasan di sini']", '');
  await page.fill("//textarea[@placeholder='Tulis alasan di sini']", 'Lorem ipsum dolor sit amet');
  await page.click("(//button[text()='Cancel']/following-sibling::button)[1]");
  const screenshotPath = `test-results/screenshot-rejectDDO`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to cancel the popup on approved status', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(5000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.click("//button[normalize-space(text())='Approve']");
  await page.click("(//div[contains(@class,'flex items-start')]/following-sibling::button)[1]");
  const screenshotPath = `test-results/screenshot-rejectDDO`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks Ready to Pick Up status', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='Ready to Pick Up']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector("//td[contains(.,'Ready to Pick Up')]");
  const screenshotPath = `test-results/screenshot-readytopickup`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks delivery status', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='On Delivery']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector("//td[contains(.,'On Delivery')]");
  const screenshotPath = `test-results/screenshot-delivery`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User check modal validation summary', async function () {
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='Validated']");
  await page.dblclick("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(3000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.click("//button[normalize-space(text())='Validation Summary']");
  await page.waitForSelector("//h2[normalize-space(text())='Validation Summary']");
  const screenshotPath = `test-results/screenshot-modalvalidationsummary`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("//button[normalize-space(text())='Back']");
});

Then('User cant opens validation summary with status on delivery', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='On Delivery']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForLoadState();
  const isDisabled = await page
    .locator("//button[normalize-space(text())='Validation Summary']")
    .isDisabled();
  await page.locator("//button[normalize-space(text())='Validation Summary']").isDisabled();
  expect(isDisabled).to.equal(true);
  const screenshotPath = `test-results/screenshot-delivery`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User opens validation summary and open accordion', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='Validated']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForLoadState();
  await page.click("//button[normalize-space(text())='Validation Summary']");
  await page.waitForSelector("//h2[normalize-space(text())='Validation Summary']");
  await page.click("//div[contains(@class,'w-full h-full')]");
  const screenshotPath = `test-results/screenshot-accordionvalidationsummary`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("//button[normalize-space(text())='Back']");
});

Then('User check button list serial number', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForLoadState('networkidle');
  const isEnabled = await page.locator("//button[normalize-space(text())='List SN']").isEnabled();
  expect(isEnabled).to.equal(true);
  const screenshotPath = `test-results/screenshot-listserialnumberenabled`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User open modal list serial number', async function () {
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForLoadState('networkidle');
  await page.click("//button[normalize-space(text())='List SN']");
  await page.waitForTimeout(2000);
  await page.click("//table[contains(@class,'w-full text-sm')]");
  const screenshotPath = `test-results/screenshot-openlistSN`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User open modal list serial number {string}', async function (doStatus) {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DO Status')]");
  await page.click(`//li[normalize-space(text())="${doStatus}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(3000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.click("//button[normalize-space(text())='List SN']");
  await page.waitForTimeout(2000);
  await page.click("//table[contains(@class,'w-full text-sm')]");
  const screenshotPath = `test-results/screenshot-openlistSN`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to open the BA Reference', async function () {
  await page.click("//button[@data-testid='btnDetailDO']");
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click("//button[normalize-space(text())='BA Reference']"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//td[normalize-space(text())='No data available']");

  const screenshotPath = `test-results/screenshot-BAReferenceNoData`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to open the BA Reference with data {string}', async function (doNumber) {
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", doNumber);
  await page.click("//li[normalize-space(text())='DO/MTI/VND/20250723/00005']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click("//button[normalize-space(text())='BA Reference']"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//td[normalize-space(text())='DO/MTI/VND/20250723/00005']");
  const screenshotPath = `test-results/screenshot-BAReferencewithData`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to open the planning reference', async function () {
  await page.click("//button[@data-testid='btnDetailDO']");
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click("//button[normalize-space(text())='Planning Reference']"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//td[normalize-space(text())='Tidak ada data.']");

  const screenshotPath = `test-results/screenshot-planningreferencenodata`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then(
  'User wants to check the enabled field on the recipient vendor {string}',
  async function (doNumber) {
    await page.fill("//input[@placeholder='Cari Nomor DO disini']", doNumber);
    await page.click("//li[normalize-space(text())='DO/MTI/VND/20250812/00003']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailDO']");
    await page.waitForTimeout(2000);
    await page.locator('//tbody/tr[3]/td[2]/div/div/button').scrollIntoViewIfNeeded();
    await page.waitForSelector('//tbody/tr[3]/td[2]/div/div/button');
    await page.locator('//tr[3]/td[11]').scrollIntoViewIfNeeded();
    const isEnabled = await page.locator('//tr[3]/td[11]').isEnabled();
    expect(isEnabled).to.equal(true);
    await page.fill(
      "//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[3]/td[11]/input[1]",
      '1000'
    );
    await page.click("//button[normalize-space(text())='Validate']");
    await page.waitForSelector("(//div[@role='alert']//span)[2]");
    const screenshotPath = `test-results/screenshot-validatenabled`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then('User checks field validation and navigates back {string}', async function (doNumber) {
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", doNumber);
  await page.click("//li[normalize-space(text())='DO/MTI/VND/20250812/00003']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.locator('//tbody/tr[3]/td[2]/div/div/button').scrollIntoViewIfNeeded();
  await page.waitForSelector('//tbody/tr[3]/td[2]/div/div/button');
  await page.locator('//tr[3]/td[11]').scrollIntoViewIfNeeded();
  const isEnabled = await page.locator('//tr[3]/td[11]').isEnabled();
  expect(isEnabled).to.equal(true);
  await page.click("//button[normalize-space(text())='Cancel']");
  await page.waitForSelector("//h2[normalize-space(text())='Konfirmasi']");
  const screenshotPath = `test-results/screenshot-validatefieldandback`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User proceeds DDO to pick up {string}', async function (doNumber) {
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", doNumber);
  await page.click("//li[normalize-space(text())='DO/VND/VND/20250724/00013']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Pick Up']");
  await page.waitForSelector("//h2[normalize-space(text())='Detail Pengirim']");
  await page.fill("//input[@placeholder='Nama Pengirim']", 'Hello World');
  await page.fill("//label[normalize-space(text())='Nomor Telepon']/following::input", '12345678');
  const screenshotPath = `test-results/screenshot-pickupmodal`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks pickup verification popup {string}', async function (doNumber) {
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", doNumber);
  await page.click("//li[normalize-space(text())='DO/VND/VND/20250724/00013']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(3000);
  await page.click("//button[normalize-space(text())='Pick Up']");
  const isDisabled = await page.locator("//button[normalize-space(text())='Confirm']").isDisabled();
  await page.locator("//button[normalize-space(text())='Confirm']").isDisabled();
  expect(isDisabled).to.equal(true);
  await page.waitForSelector("//h2[normalize-space(text())='Detail Pengirim']");
  await page.fill(
    "//input[@placeholder='Nama Pengirim']",
    'Lorem ipsum dolor sit amet consectetur adipiscing elit Sed do eiusmod tempor incididunt ut laborehag'
  );
  await page.waitForSelector("//p[normalize-space(text())='Maksimal karakter telah tercapai']");
  await page.fill(
    "//label[normalize-space(text())='Nomor Telepon']/following::input",
    '123456789011'
  );
  await page.waitForSelector("//p[normalize-space(text())='Maksimal digit telah tercapai']");
  const screenshotPath = `test-results/screenshot-abnormalfillmodalpickup`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then(
  'User verifies successful pickup creation, status is On Delivery, and log entry is present',
  async function () {
    await page.click("//span[normalize-space(text())='DO Status']");
    await page.click("//li[normalize-space(text())='Ready to Pick Up']");
    await page.dblclick("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailDO']");
    await page.waitForTimeout(2000);
    await page.click("//button[normalize-space(text())='Pick Up']");
    await page.waitForSelector("//h2[normalize-space(text())='Detail Pengirim']");
    await page.fill("//input[@placeholder='Nama Pengirim']", 'Lorem ipsum');
    await page.fill(
      "//label[normalize-space(text())='Nomor Telepon']/following::input",
      '85777777777'
    );
    await page.click("//button[normalize-space(text())='Confirm']");
    await page.waitForTimeout(3000);

    const isConfirmed = await page.isVisible(
      "//span[normalize-space(text())='Distribution Delivery Order']"
    );
    if (isConfirmed) {
      await page.click("//span[normalize-space(text())='DO Status']");
      await page.click("//li[normalize-space(text())='On Delivery']");
      await page.click("//button[normalize-space(text())='Search']");
      await page.waitForTimeout(2000);
      await page.click("//button[@data-testid='btnDetailDO']");
      await page.waitForTimeout(2000);
      await page.waitForSelector("//label[normalize-space(text())='On Delivery']");
      await page.waitForSelector("//button[normalize-space(text())='Receive']");
      const screenshotPath = `test-results/screenshot-createPickUp`;
      await page.screenshot({ path: screenshotPath });
      const image = fs.readFileSync(screenshotPath);
      await this.attach(image, 'image/png');
    } else {
      await page.click("//button[normalize-space(text())='Back']");
    }
  }
);

Then(
  'User verifies successful pickup creation, status is On Delivery, and asset is stored in the asset bank',
  async function () {
    await page.click("//input[@placeholder='Cari di sini']");
    await page.fill("//input[@placeholder='Masukkan Serial Number Produk']", 'SN1029384756');
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForSelector("//td[normalize-space(text())='SN1029384756']");
    await page.click(
      "//table[contains(@class,'table-auto min-w-max')]/tbody[1]/tr[1]/td[21]/div[1]/button[1]"
    );
    await page.waitForTimeout(2000);
    const screenshotPath = `test-results/screenshot-assetbankdetail`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then('Receive button is hidden when status is not On Delivery', async function () {
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='DO Created']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState('networkidle');
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//button[normalize-space(text())='Receive']", { state: 'hidden' });
  await this.attach('✅ Button Receive is not displayed!');
});

Then('User wants to perform receive action for the DDO', async function () {
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='On Delivery']");
  await page.dblclick("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Receive']");
  await page.click("//button[normalize-space(text())='Batal']");
  await page.click("//button[normalize-space(text())='Receive']");
  await page.click("//button[text()='Batal']/following-sibling::button");
  await page.waitForLoadState();
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='Received']");
  await page.fill(
    "//input[@placeholder='Cari Nama Vendor Penerima disini']",
    'VISIONET PEMASANGAN'
  );
  await page.dblclick("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.waitForSelector(
    "//span[normalize-space(text())='Activity History']/following::table[1]//*[contains(text(), 'Received')]"
  );
  await page.waitForSelector("//button[normalize-space(text())='Validate']");
  const screenshotPath = `test-results/screenshot-receiveandvalidate`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the Validate button', async function () {
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='Received']");
  await page.fill(
    "//input[@placeholder='Cari Nama Vendor Penerima disini']",
    'VISIONET PEMASANGAN'
  );
  await page.dblclick("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Validate']");
  await page.waitForSelector(
    "//h2[normalize-space(text())='Validate Distribution Delivery Order']"
  );
  const screenshotPath = `test-results/screenshot-validate`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to recreate {string} the rejected DDO {string}', async function (doNumber, roles) {
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", doNumber);
  await page.click(`//li[normalize-space(text())="${doNumber}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);

  if (roles === 'Inventory Leader') {
    await page.click("//button[normalize-space(text())='Re-Create This DO']");
  } else if (roles === 'Vendor Penerima') {
    await page.waitForSelector("//button[normalize-space(text())='Re-Create This DO']", {
      state: 'hidden',
    });
  } else if (roles === 'Inventory Staff') {
    await page.click("//button[normalize-space(text())='Re-Create This DO']");
  } else if (roles === 'Vendor Pengirim') {
    await page.click("//button[normalize-space(text())='Re-Create This DO']");
  }

  const screenshotPath = `test-results/screenshot-recreate`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User submits and sees the Validation Summary popup {string}', async function (doNumber) {
  await page.fill("//input[@placeholder='Cari Nomor DO disini']", doNumber);
  await page.click(`//li[normalize-space(text())="${doNumber}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Submit']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("(//div[contains(@class,'fixed inset-0')]//div)[1]");
  const screenshotPath = `test-results/screenshot-submitandvalidationsummary`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User validates the activity log entry Validated', async function () {
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='Validated']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.locator("//span[normalize-space(text())='Activity History']").scrollIntoViewIfNeeded();
  await page.waitForSelector("//td[normalize-space(text())='Validated']");
  const screenshotPath = `test-results/screenshot-logvalidated`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User verifies Save button is disabled before SN is scanned', async function () {
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='Received']");
  await page.waitForTimeout(1000);
  await page.click("//span[normalize-space(text())='Kategori']");
  await page.click("//li[normalize-space(text())='Incoming']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Validate']");
  const isDisabled = await page.locator("//button[normalize-space(text())='Save']").isDisabled();
  expect(isDisabled).to.equal(true);
  const screenshotPath = `test-results/screenshot-buttonsavedisabled`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User clicks Cancel while validating the DDO', async function () {
  await page.click("//button[contains(.,'DO Status')]");
  await page.click("//li[normalize-space(text())='Received']");
  await page.waitForTimeout(1000);
  await page.click("//span[normalize-space(text())='Kategori']");
  await page.click("//li[normalize-space(text())='Incoming']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailDO']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Validate']");
  await page.click("//button[normalize-space(text())='Cancel']");
  const screenshotPath = `test-results/screenshot-cancelvalidateDDO`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User opens the Distribution Return page', async function () {
  await page.waitForSelector("//span[normalize-space(text())='Distribution Return']");
  const screenshotPath = `test-results/screenshot-listDR`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Data shown matches the MTI user {string}', async function (roles) {
  await page.waitForSelector("//span[normalize-space(text())='Distribution Return']");
  if (roles === 'Inventory Leader' || roles === 'Inventory Staff ') {
    await page.waitForSelector(
      "//table/tbody/tr/td[count(//th[normalize-space(text())='Vendor Pengirim']/preceding-sibling::th)+1][contains(text(), 'TEST SIT 2')]"
    );
  } else if (roles === 'Vendor Penerima') {
    await page.waitForSelector(
      "//table/tbody/tr/td[count(//th[normalize-space(text())='Vendor Pengirim']/preceding-sibling::th)+1][contains(text(), 'VISIONET PEMASANGAN')]"
    );
  } else if (roles === 'SP Admin') {
    await page.waitForSelector(
      "//table/tbody/tr/td[count(//th[normalize-space(text())='Vendor Pengirim']/preceding-sibling::th)+1][contains(text(), 'VISIONET PEMASANGAN')]"
    );
  }
  const screenshotPath = `test-results/screenshot-listDRasUser`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Verify dropdown options in the Approval Status filter', async function () {
  await page.waitForSelector("//span[normalize-space(text())='Distribution Return']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.waitForSelector("//ul[contains(.,'Waiting ApprovalApprovedRejected')]");
  const screenshotPath = `test-results/screenshot-dropdownlistApprovalStatus`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User filters DR by Approved, Rejected, and Waiting Approval statuses', async function () {
  await page.waitForSelector("//span[normalize-space(text())='Distribution Return']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'Approved')]");
  await page.reload();
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Rejected']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'Rejected')]");
  await page.reload();
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector("//td[contains(.,'Waiting Approval')]");
  const screenshotPath = `test-results/screenshot-verifyapprovalstatus`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Verify dropdown options in the DR Status filter', async function () {
  await page.click("//button[contains(.,'DR Status')]");
  await page.waitForSelector(
    "//ul[contains(.,'DR DraftedDR CreatedOn DeliveryReceivedValidated')]"
  );
  const screenshotPath = `test-results/screenshot-dropdownlistDRStatus`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to filter based on the DR Status', async function () {
  // DR Drafted //
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='DR Drafted']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'DR Drafted')]");
  await page.reload();

  // DR Created //
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='DR Created']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'DR Created')]");
  await page.reload();

  // On Delivery //
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='On Delivery']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'On Delivery')]");
  await page.reload();

  // Received //
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='Received']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'Received')]");
  await page.reload();

  // Validated //
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='Validated']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//td[contains(.,'Validated')]");

  const screenshotPath = `test-results/screenshot-drstatus`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the suggested DR number {string}', async function (suggestions) {
  await page.fill("//input[@placeholder='Cari Nomor Distribution Return Disini']", suggestions);
  await page.waitForTimeout(1000);
  const screenshotPath = `test-results/screenshot-suggestionDRNumber`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the suggested sending vendor {string}', async function (suggestions) {
  await page.fill("//input[@placeholder='Cari Nama Vendor Pengirim di sini']", suggestions);
  await page.waitForTimeout(1000);
  const screenshotPath = `test-results/screenshot-suggestionsendervendor`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to verify the suggested receiving vendor {string}', async function (suggestions) {
  await page.fill("//input[@placeholder='Cari Nama Vendor Penerima di sini']", suggestions);
  await page.waitForTimeout(1000);
  const screenshotPath = `test-results/screenshot-suggestionsendervendor`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('Select a filter without clicking the Search button {string}', async function (suggestions) {
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='Received']");
  await page.fill("//input[@placeholder='Cari Nama Vendor Penerima di sini']", suggestions);
  await page.reload();
  await page.click("//button[normalize-space(text())='Search']");
});

Then('Status display is based on the logged in user role {string}', async function (roles) {
  if (roles === 'Inventory Leader') {
    await page.waitForSelector("//td[contains(.,'Waiting Approval')]");
  } else if (roles === 'Inventory Staff') {
    await page.waitForSelector("//td[contains(.,'MTI')]");
  } else if (roles === 'Vendor Penerima') {
    await page.waitForSelector("//td[contains(.,'MTI')]");
  } else if (roles === 'SP Admin') {
    await page.waitForSelector("//td[contains(.,'VISIONET PEMASANGAN')]");
  }
});

Then('User intends to view DR details based on their role {string}', async function (roles) {
  if (roles === 'Inventory Leader') {
    await page.click("//button[contains(.,'DR Status')]");
    await page.click("//li[normalize-space(text())='DR Created']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    const screenshotPath = `test-results/screenshot-detailDRCreated`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  } else if (roles === 'Inventory Staff') {
    await page.click("//button[contains(.,'DR Status')]");
    await page.click("//li[normalize-space(text())='On Delivery']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    const screenshotPath = `test-results/screenshot-detailOnDelivery`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  } else if (roles === 'Vendor Penerima') {
    await page.click("//button[contains(.,'DR Status')]");
    await page.click("//li[normalize-space(text())='DR Drafted']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    const screenshotPath = `test-results/screenshot-detailDRDrafted`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  } else if (roles === 'SP Admin') {
    await page.click("//button[contains(.,'DR Status')]");
    await page.click("//li[normalize-space(text())='Validated']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    const screenshotPath = `test-results/screenshot-detailValidated`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
});

Then('User wants to download the DR list', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(2000);
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='Validated']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(2000);
  await page.fill("//input[@placeholder='Cari Nomor Distribution Return Disini']", 'Lorem Ipsum');
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector("//p[normalize-space(text())='No Data']");
  const isDisabled = await page.locator("//span[normalize-space(text())='Download']").isDisabled();
  expect(isDisabled).to.equal(true);
  const screenshotPath = `test-results/screenshot-downloadDRList`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User clicks next and previous on the DR list page', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//li[@title='Next Page']");
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-nextPage`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("//li[@title='Previous Page']");
  await page.waitForTimeout(2000);
});

Then('User wants to access the page to create a DR {string}', async function (roles) {
  if (roles === 'Vendor Penerima') {
    await page.click("//button[normalize-space(text())='Create New']");
    await page.waitForSelector("//span[normalize-space(text())='Buat Data Distribution Return']");
  } else if (roles === 'Inventory Staff') {
    await page.waitForSelector("//button[normalize-space(text())='Create New']", {
      state: 'hidden',
    });
    await this.attach('✅ Button Create New is not displayed!');
  }
});

Then('The vendor field on the DR creation page is autofilled', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[normalize-space(text())='Create New']");
  await page.waitForTimeout(2000);

  SenderVendorText = await page
    .locator("(//label[normalize-space(text())='Vendor Pengirim']/following::input)[1]")
    .inputValue();
  expect(SenderVendorText).to.not.equal('');
  await this.attach(`✅ Autofill Vendor Pengirim: "${SenderVendorText}"`);

  TypeSenderVendorText = await page
    .locator("//input[@value='WAREHOUSE VISIONET PEMASANGAN']")
    .inputValue();
  expect(TypeSenderVendorText).to.not.equal('');
  await this.attach(`✅ Autofill Type Vendor Pengirim: "${TypeSenderVendorText}"`);

  ReceiverVendorText = await page
    .locator("(//label[normalize-space(text())='Vendor Penerima']/following::input)[1]")
    .inputValue();
  expect(ReceiverVendorText).to.not.equal('');
  await this.attach(`✅ Autofill Vendor Penerima: "${ReceiverVendorText}"`);

  const isDisabled = await page
    .locator("(//label[normalize-space(text())='Nomor DO Parent']/following::input)[1]")
    .isDisabled();
  await page
    .locator("(//label[normalize-space(text())='Nomor BA Return']/following::input)[1]")
    .isDisabled();
  await page.locator("//button[normalize-space(text())='Validation Summary']").isDisabled();
  await page.locator("//button[normalize-space(text())='List SN']").isDisabled();
  expect(isDisabled).to.equal(true);

  await page.locator("//span[normalize-space(text())='Catatan']").scrollIntoViewIfNeeded();
  await page.fill("//textarea[@placeholder='Tulis catatan disini']", 'Lorem Ipsum');
  await page.waitForTimeout(2000);
  await page.fill("//textarea[@placeholder='Tulis catatan disini']", '');
  await page.fill(
    "//textarea[@placeholder='Tulis catatan disini']",
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl a tincidunt tincidunt, sapien turpis bibendum neque, in suscipit odio mauris sed erat. Curabitur id urna eu sapien imperdiet blandit. Suspendisse at risus in erat fermentum efficit'
  );
  await page.waitForSelector(
    "//span[normalize-space(text())='Catatan tidak boleh lebih dari 200 karakter']"
  );

  const screenshotPath = `test-results/screenshot-autofillCreateDRPartVendor`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks the validation summary in the detail view and SN list', async function () {
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='DR Created']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page
    .locator("//button[normalize-space(text())='Validation Summary']")
    .scrollIntoViewIfNeeded();
  const isDisabled = await page
    .locator("//button[normalize-space(text())='Validation Summary']")
    .isDisabled();
  expect(isDisabled).to.equal(true);
  const screenshotPath = `test-results/screenshot-detailValidationSummary`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the SN list in the DR detail', async function () {
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='DR Drafted']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='List SN']");
  await page.waitForSelector("//h2[normalize-space(text())='List SN']");
  await page.click("//button[normalize-space(text())='Back']");
  await page.click("//button[normalize-space(text())='List SN']");
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click("//button[contains(.,'Photo Uploaded×')]"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//button[normalize-space(text())='Zoom In']");
  await newPage.waitForSelector("//button[normalize-space(text())='Zoom Out']");
  await newPage.waitForSelector("//button[normalize-space(text())='Download']");
  const screenshotPath = `test-results/screenshot-listSN`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User directly accesses the BA Reference page and finds no results', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[normalize-space(text())='Create New']");
  await page.waitForTimeout(2000);
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click("//button[normalize-space(text())='BA Reference']"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//td[normalize-space(text())='No data available']");
  const screenshotPath = `test-results/screenshot-checkBAReference`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to access the DR Reference', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[normalize-space(text())='Create New']");
  await page.waitForTimeout(2000);
  const context = page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click("//button[normalize-space(text())='DR Reference']"),
  ]);
  await newPage.waitForLoadState();
  await newPage.waitForSelector("//p[normalize-space(text())='No Data']");
  const screenshotPath = `test-results/screenshot-checkdirectDRReference`;
  await newPage.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to access the planning reference {string}', async function (roles) {
  if (roles === 'Vendor') {
    await page.click("//button[normalize-space(text())='Create New']");
    await page.waitForTimeout(2000);
    const context = page.context();
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click("//button[normalize-space(text())='Planning Reference']"),
    ]);
    await newPage.waitForSelector("//td[normalize-space(text())='Tidak ada data.']");
    const screenshotPath = `test-results/screenshot-checkdirectplanningReferencenodata`;
    await newPage.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  } else if (roles === 'Inventory Staff') {
    await page.fill(
      "//input[@placeholder='Cari Nomor Distribution Return Disini']",
      'DO/RTN/VND/MTI/20250821/00001'
    );
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    const context = page.context();
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click("//button[normalize-space(text())='Planning Reference']"),
    ]);
    await newPage.waitForTimeout(2000);
    await newPage.waitForSelector("//table[contains(@class,'w-full table-auto')]//tbody[1]");
    const screenshotPath = `test-results/screenshot-checkdirectplanningReferencewithdata`;
    await newPage.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
});

Then('User wants to create a distribution return', async function () {
  await page.click("//button[normalize-space(text())='Create New']");
  await page.click("//button[normalize-space(text())='Cancel']");
  await page.click("//button[normalize-space(text())='Create New']");
  await page.waitForSelector("//span[normalize-space(text())='Buat Data Distribution Return']");
  const isDisabled = await page.locator("//button[normalize-space(text())='Next']").isDisabled();
  expect(isDisabled).to.equal(true);
  await page.click("//button[normalize-space(text())='Add Product']");
  await page.click('//tr[2]/td[10]/button');
  await page.click("//button[contains(.,'Pilih tipe produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  await page.click("//span[normalize-space(text())='Pilih nama produk']");
  await page.click("//li[normalize-space(text())='Yokke EDC']");
  await page.click("//button[contains(.,'Pilih Member Bank')]");
  await page.click("//li[normalize-space(text())='MANDIRI']");
  await page.click("//span[normalize-space(text())='Pilih EDC Color']");
  await page.click("//li[normalize-space(text())='Mandiri']");
  await page.waitForSelector("(//td[text()='1']/following-sibling::td)[3]");
  await page.waitForSelector("//td[normalize-space(text())='No data available']");
  await page.locator("(//input[@type='number'])[1]").isDisabled();
  await page.locator("(//input[@type='number'])[2]").isDisabled();
  await page.locator("(//input[@type='number'])[3]").isDisabled();

  qtyProduct = await page.locator("(//input[@type='number'])[1]").inputValue();
  expect(qtyProduct).to.not.equal('');
  await this.attach(`🏴‍☠️ Qty Product: "${qtyProduct}"`);

  sentQty = await page.locator("(//input[@type='number'])[2]").inputValue();
  expect(sentQty).to.not.equal('');
  await this.attach(`🏴‍☠️ Sent Qty: "${sentQty}"`);

  await page.click("//button[normalize-space(text())='Next']");
  await page.waitForSelector(
    "//div[contains(@class,'bg-blue-100 rounded-xl')]/following-sibling::div[1]"
  );
  await page.locator("//button[normalize-space(text())='+ Manual']").isDisabled();
  await page.click("//button[normalize-space(text())='Start Scan SN']");
  await page.click("//button[normalize-space(text())='Stop Scan SN']");
  await page.click("//button[normalize-space(text())='Start Scan SN']");
  await page.click("//button[normalize-space(text())='+ Manual']");
  await page.locator("//button[normalize-space(text())='Create']").isDisabled();
  await page.fill("//input[@placeholder='[Serial Number]']", '7646543765673453442323');
  await page.click("//button[normalize-space(text())='Validate']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//div[normalize-space(text())='Jumlah karakter melebihi batas']");
  await page.fill("//input[@placeholder='[Serial Number]']", 'SN10293847566543');
  await page.click("//button[normalize-space(text())='Validate']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//h2[normalize-space(text())='Serial Number Not Found']");
  await page.click("//button[normalize-space(text())='Input Again']");
  await page.waitForTimeout(2000);
  await page.fill("//input[@placeholder='[Serial Number]']", 'SN1029384756');
  await page.click("//button[normalize-space(text())='Validate']");
  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Cancel']");
  await page.click("//input[@type='file']/following-sibling::button[1]");
  const inputFile = page.locator('input[type="file"]');
  await inputFile.setInputFiles('/Users/dev/Downloads/wolverine-86hpwt4nl2tbm4oj.jpg');
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='+ Manual']");
  await page.fill(
    "(//label[normalize-space(text())='Vendor Visionet WH']/following::input)[3]",
    'SN1029384756'
  );
  await page.click("//button[normalize-space(text())='Validate']");
  await page.waitForSelector("//div[normalize-space(text())='Serial tidak boleh duplikat']");
  await page.click('//tbody/tr[2]/td[5]/button');
  await page.fill("(//input[@placeholder='Type here'])[1]", 'Lorem1234');
  await page.fill("(//input[@placeholder='Type here'])[1]", 'lorem ipsum dolor si amet blabla');
  await page.waitForSelector("//div[normalize-space(text())='Deskripsi maksimal 30 karakter']");
  await page.waitForSelector("//button[normalize-space(text())='+ Manual']");
  await page.click("//button[normalize-space(text())='Back']");

  const screenshotPath = `test-results/screenshot-createDR`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to check the DR number and log the activity', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='DR Created']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//div[text()='Nomor Distribution Return:']");
  await page.waitForSelector(
    "//span[normalize-space(text())='Activity History']/following::table[1]//*[contains(text(), 'Create')]"
  );
  const screenshotPath = `test-results/screenshot-checkDRNumberandGenerateDR`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks DR status rejected', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='DR Created']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//button[normalize-space(text())='Approve']");
  await page.waitForSelector("//button[normalize-space(text())='Reject']");
  await page.click("//button[normalize-space(text())='Back']");

  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='DR Created']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Reject']");
  const isDisabled = await page
    .locator("//button[text()='Batal']/following-sibling::button")
    .isDisabled();
  expect(isDisabled).to.equal(true);
  await page.fill(
    "//textarea[@placeholder='Tulis alasan di sini']",
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse.'
  );
  await page.waitForSelector("//p[normalize-space(text())='Input max 255 characters.']");
  await page.fill("//textarea[@placeholder='Tulis alasan di sini']", '');
  await page.click("//button[normalize-space(text())='Batal']");
  await page.click("//button[normalize-space(text())='Reject']");
  await page.fill("//textarea[@placeholder='Tulis alasan di sini']", 'Test Automation');
  await page.click("//button[text()='Batal']/following-sibling::button");
  await page.waitForTimeout(2000);
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='DR Created']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Rejected']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.waitForSelector(
    "//span[normalize-space(text())='Activity History']/following::table[1]//*[contains(text(), 'Rejected')]"
  );
  const screenshotPath = `test-results/screenshot-verifyapproveandreject`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks DR status approved', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='DR Created']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Approve']");
  await page.click("//button[normalize-space(text())='Cancel']");
  await page.click("//button[normalize-space(text())='Approve']");
  await page.click("//button[normalize-space(text())='Save']");
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='On Delivery']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.waitForSelector("//div[text()='Nomor Distribution Return:']");
  const isDisabled = await page
    .locator("(//label[normalize-space(text())='Vendor Pengirim']/following::input)[1]")
    .isDisabled();
  await page.locator("//button[normalize-space(text())='Validation Summary']").isDisabled();
  expect(isDisabled).to.equal(true);
  await page.waitForSelector(
    "//span[normalize-space(text())='Activity History']/following::table[1]//*[contains(text(), 'Approved')]"
  );
  const screenshotPath = `test-results/screenshot-verifyapproveandreject`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks Validation Summary and SN list {string}', async function (roles) {
  await page.waitForLoadState('networkidle');
  if (roles === 'Inventory Leader') {
    await page.click("//button[contains(.,'DR Status')]");
    await page.click("//li[normalize-space(text())='DR Created']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    const isDisabled = await page
      .locator("//button[normalize-space(text())='Validation Summary']")
      .isDisabled();
    expect(isDisabled).to.equal(true);
    await page.click("//button[normalize-space(text())='List SN']");
  } else if (roles === 'Vendor Pemasangan') {
    await page.click("//button[contains(.,'DR Status')]");
    await page.click("//li[normalize-space(text())='Validated']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    await page.click("//button[normalize-space(text())='Validation Summary']");
    await page.click("//button[normalize-space(text())='Back']");
    await page.click("//button[normalize-space(text())='Validation Summary']");
    await page.click("//button[normalize-space(text())='Back']");
    await page.click("//button[normalize-space(text())='List SN']");
    await page.click("//button[normalize-space(text())='Back']");
    await page.click("//button[normalize-space(text())='List SN']");
    const screenshotPath = `test-results/screenshot-validationsummaryDR`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
});

Then('User opens SN list and news report {string}', async function (roles) {
  await page.waitForLoadState('networkidle');
  if (roles === 'Inventory Leader') {
    await page.click("//button[contains(.,'Approval Status')]");
    await page.click("//li[normalize-space(text())='Waiting Approval']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    await page.click("//button[normalize-space(text())='List SN']");
    const context = page.context();
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click("//button[contains(.,'Photo Uploaded×')]"),
    ]);
    await newPage.waitForLoadState();
    await newPage.waitForSelector("//button[normalize-space(text())='Download']");
    const screenshotPath = `test-results/screenshot-photouploaded`;
    await newPage.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  } else if (roles === 'Vendor Pemasangan') {
    await page.click("//button[contains(.,'DR Status')]");
    await page.click("//li[normalize-space(text())='Validated']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    const context = page.context();
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click("//button[normalize-space(text())='BA Reference']"),
    ]);
    await newPage.waitForLoadState();
    await newPage.waitForSelector("//span[normalize-space(text())='Berita Acara']");
    const screenshotPath = `test-results/screenshot-beritaacara`;
    await newPage.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  } else if (roles === 'Inventory Staff') {
    await page.click("//button[contains(.,'Approval Status')]");
    await page.click("//li[normalize-space(text())='Waiting Approval']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.waitForTimeout(2000);
    await page.click("//button[@data-testid='btnDetailReturn']");
    await page.waitForTimeout(2000);
    const context = page.context();
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click("//button[normalize-space(text())='Planning Reference']"),
    ]);
    await newPage.waitForLoadState();
    await newPage.waitForLoadState();
    await newPage.waitForSelector("//span[normalize-space(text())='Distribution Planning']");
    const screenshotPath = `test-results/screenshot-drplanningreference`;
    await newPage.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
});

Then('User wants to receive DR', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='On Delivery']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Received']");
  await page.click("//button[normalize-space(text())='Cancel']");
  await page.click("//button[normalize-space(text())='Received']");
  const screenshotPath = `test-results/screenshot-receiveDR`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("//button[normalize-space(text())='Save']");
});

Then('User checks received log and bank assets', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='Received']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.waitForSelector(
    "//span[normalize-space(text())='Activity History']/following::table[1]//*[contains(text(), 'Received')]"
  );
  await page.waitForTimeout(2000);
  await page.click("//p[normalize-space(text())='Bank Asset']");
  await page.waitForLoadState('networkidle');
  await page.click("//input[@placeholder='Cari di sini']");
  await page.fill("//input[@placeholder='Masukkan Serial Number Produk']", 'testsn006');
  await page.click("//button[normalize-space(text())='Search']");
  await page.click('//tr[1]/td[21]/div/button');
  await page.waitForSelector("//span[normalize-space(text())='Detail Bank Aset']");
  const screenshotPath = `test-results/screenshot-detailbankasset`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks validate page for received status', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='Received']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.fill("//input[@placeholder='Cari Nama Vendor Penerima di sini']", 'MTI');
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Validate']");
  await page.waitForSelector("//span[normalize-space(text())='Validate Distribution Return']");
  await page.click("//button[normalize-space(text())='+ Manual']");
  await page.fill("//input[@placeholder='Masukkan SN']", 'testsn006');
  await page.click("(//button[@type='button'])[2]");
  const screenshotPath = `test-results/screenshot-validateStatusReceive`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("//button[normalize-space(text())='Save']");
  await page.click("//button[normalize-space(text())='Continue']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Submit']");
  await page.waitForSelector("//h2[normalize-space(text())='Validation Summary']");
  await page.click("(//div[contains(@class,'flex justify-end')]//button)[1]");
  await page.click("//button[normalize-space(text())='Submit']");
  await page.click("//button[normalize-space(text())='Confirm']");
});

Then('User checks validate log activity', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='Validated']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.waitForSelector(
    "//span[normalize-space(text())='Activity History']/following::table[1]//*[contains(text(), 'Validated')]"
  );
  const screenshotPath = `test-results/screenshot-detaillogvalidated`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks matched and unmatched serial number validations', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//button[contains(.,'DR Status')]");
  await page.click("//li[normalize-space(text())='Received']");
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.fill("//input[@placeholder='Cari Nama Vendor Penerima di sini']", 'MTI');
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click("//button[@data-testid='btnDetailReturn']");
  await page.waitForTimeout(2000);
  await page.click("//button[normalize-space(text())='Validate']");
  await page.waitForSelector("//span[normalize-space(text())='Validate Distribution Return']");
  await page.click("//button[normalize-space(text())='+ Manual']");
  await page.fill("//input[@placeholder='Masukkan SN']", 'testsn006');
  await page.click("(//button[@type='button'])[2]");
  await page.click("//button[normalize-space(text())='+ Manual']");
  await page.fill("//input[@placeholder='Masukkan SN']", 'testsn001');
  await page.click("(//button[@type='button'])[2]");
  await page.waitForTimeout(2000);
  const screenshotPath = `test-results/screenshot-matchunmatchSN`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to download unfiltered DR list', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Download']");
  const screenshotPath = `test-results/screenshot-downloadDR`;
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User wants to navigate between pagination pages bank asset', async function () {
  await page.waitForLoadState('networkidle');
  const hasPage2 = await page.$("//li[normalize-space(text())='2']");
  if (hasPage2) {
    await page.click("//li[normalize-space(text())='2']");
    await page.waitForTimeout(3000);
    const screenshotPath = 'test-results/screenshot-page2bankaset';
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');

    await page.click("//li[normalize-space(text())='1']");
  }
});

Then(
  'User checks suggestions for SN, MID, and Latest SP {string} {string} {string} {string}',
  async function (SN, MID, latestSP, postCode) {
    await page.click("//input[@placeholder='Cari di sini']");
    await page.fill("//input[@placeholder='Masukkan Serial Number Produk']", SN);
    await page.waitForTimeout(2000);
    await page.fill("//input[@placeholder='Masukkan MID']", MID);
    await page.waitForTimeout(2000);
    await page.fill("//input[@placeholder='Masukkan Latest SP']", latestSP);
    await page.waitForTimeout(2000);
    await page.fill("//input[@placeholder='Masukkan Latest Kode Pos SP']", postCode);
    await page.waitForTimeout(2000);
    const screenshotPath = 'test-results/screenshot-suggestionsearchfieldbankaset';
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    await this.attach(image, 'image/png');
  }
);

Then('User accesses asset bank details and downloads', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//input[@placeholder='Cari di sini']");
  await page.fill("//input[@placeholder='Masukkan Serial Number Produk']", 'testdata-003');
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click('//tr[1]/td[21]/div/button');
  await page.waitForTimeout(2000);
  await page.waitForSelector("//span[normalize-space(text())='Detail Bank Aset']");
  await page.click("//span[normalize-space(text())='Download']");
  const screenshotPath = 'test-results/screenshot-downloaddetailbankaset';
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});

Then('User checks availability of asset bank filters', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//input[@placeholder='Cari di sini']");
  await page.fill("//input[@placeholder='Masukkan Serial Number Produk']", 'testdata-003');
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForTimeout(2000);
  await page.click('//tr[1]/td[21]/div/button');
  await page.waitForTimeout(2000);
  await page.waitForSelector("//span[normalize-space(text())='Detail Bank Aset']");
  await page.click("//button[normalize-space(text())='Back']");
  await page.waitForTimeout(2000);
  await page.click("//input[@placeholder='Cari di sini']");
  await page.waitForSelector("//label[normalize-space(text())='Tipe Produk']");
  await page.waitForSelector("//label[normalize-space(text())='Nama Produk']");
  await page.waitForSelector("//label[normalize-space(text())='Alokasi Member Bank']");
  await page.waitForSelector("//label[normalize-space(text())='Current Location']");
  await page.waitForSelector("//label[normalize-space(text())='Latest Vendor']");
  await page.waitForSelector("//label[normalize-space(text())='SN Status']");
  await page.waitForSelector("//label[normalize-space(text())='Kategori Produk']");
  await page.waitForSelector("//label[normalize-space(text())='Condition']");
  const screenshotPath = 'test-results/screenshot-availabilityfilter';
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
  await page.click("//button[normalize-space(text())='Cancel']");
});

Then('User attempts bulk upload and checks asset bank list', async function () {
  await page.waitForLoadState('networkidle');
  await page.click("//span[normalize-space(text())='Bulk Upload']");
  const inputFile = page.locator('input[type="file"]');
  await inputFile.setInputFiles('/Users/dev/Downloads/Bank Asset Asli (1).xlsx - Bank (2).csv');
  await page.waitForSelector(
    "//div[normalize-space(text())='⚠️ Status tidak sesuai: undefined Upload berhasil']"
  );
  const screenshotPath = 'test-results/screenshot-availabilityfilter';
  await page.screenshot({ path: screenshotPath });
  const image = fs.readFileSync(screenshotPath);
  await this.attach(image, 'image/png');
});
