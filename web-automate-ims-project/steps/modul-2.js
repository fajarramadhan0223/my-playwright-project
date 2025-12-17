const { Then } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const today = new Date();
const bulan = today.toLocaleString('id-ID', { month: 'long' });
const hari = today.getDate();
const yyyy = today.getFullYear();
const todayAriaLabel = `${bulan} ${hari}, ${yyyy}`;
const { expect } = require('@playwright/test');
const { waitForDownload, validateCsvColumnValue, readCsv } = require('../utils/csvUtils');
const { downloadPdfAndRead } = require('../utils/pdfUtils');
const {
  PRIORITY_DEFAULT_DO,
  assertStatusOrder,
  PRIORITY_DEFAULT_PREPARATION,
} = require('../utils/orderStatus');
const { takeScreenshot } = require('../utils/screenShotHelper');
const { generateId } = require('../utils/uniqueId');
const { create } = require('domain');
const CreateContractPage = require('../Pages/CreateContractPage');

let qtyAvailableBatch1;
let qtyInputBatch1;
let qtyAvailableBatch2;
let firstContractId;
let secondContractId;
let thirdContractId;
let fourthContractId;


Then('User creates a contract with product type {string}', async function (type) {
  await contractPage.clickCreate();
  await createContractPage.selectContract(type);
  const id = generateId();
  const id2 = generateId();
  if (type === 'FMS') {
    this.contractId = id;
    await createContractPage.fillNomorKontrak(id);
    firstContractId = String(id);
  } else {
    this.contractId = id2;
    await createContractPage.fillNomorKontrak(id2);
    secondContractId = String(id2);
  }
  await createContractPage.selectVendor('cashlez Pengadaan');

  await createContractPage.chooseRangeDate(4, 'November', 2025, 30, 'November', 2025);
  await createContractPage.selectTipeProduk(1, 'EDC');
  await createContractPage.selectNamaProduk(1, 'EDC Newland N950');
  const tipeProduk = await createContractPage.getTipeProdukValue();
  if (tipeProduk) {
    await createContractPage.selectEDCColor(1, 'Mandiri');
  }
  await createContractPage.fillQtyProduk(1, '10');
  await createContractPage.clickCreate();
  await expect(createContractPage.popUpKonfirmasi).toBeVisible();
  await createContractPage.clickSave();
  await expect(createContractPage.toastNotif).toBeVisible();
  await page.waitForTimeout(500);
  await takeScreenshot(page, this, 'screenshot-createContract');
});

Then('User verifies that the contract status is correct {string} and {string}', async function(approvalStatusContract, statusContart){
  const id = this.contractId
  await contractPage.fillNomorKontrak(id);
  await contractPage.clickSearch();
  await contractPage.chooseIconView(1);
  await approvalContractPage.checkApprovalStatusContractDetail(approvalStatusContract)
  await approvalContractPage.checkStatusContartdetail(statusContart)
});

Then('User verifies that history activity that contract create by {string} and action {string}', async function(user, action){
  await approvalContractPage.checkUserHistoryActivity(user,action)

});

Then('User cant creates a contract because the button is disable', async function() {
  await page.waitForTimeout(10000);
  await contractPage.checkButtonCreateDisable();
});

Then('User wants to filter by Contract status {string}', async function(suggestions) {
  if (suggestions == 'All') {
    await contractPage.chooseContractStatus("Active");
    await contractPage.clickSearch();
    await page.waitForTimeout(2000);
    await contractPage.chooseContractStatus(suggestions);
    await contractPage.clickSearch();
    await page.waitForTimeout(2000);
  } else {
    await contractPage.chooseContractStatus(suggestions);
    await contractPage.clickSearch();
    await page.waitForTimeout(2000);
  }
});

Then ('User verify data list table Contract status {string}', async function (suggestions){
  if (suggestions != 'All') {
    await contractPage.verifyListStatus(suggestions);
  }  
});

Then ('User wants to filter by Approval status {string}', async function(suggestion) {
 if (suggestion == 'All') {
  await contractPage.chooseApprovalStatus("Approved");
  await contractPage.clickSearch();
  await page.waitForTimeout(3000);
  await contractPage.chooseApprovalStatus(suggestion);
  await contractPage.clickSearch();
  await page.waitForTimeout(3000);
 } else {
  await contractPage.chooseApprovalStatus(suggestion);
  await contractPage.clickSearch();
  await page.waitForTimeout(3000);
 }
});

Then ('User verify data list table Approval status {string}', async function (suggestions){
  if (suggestions != 'All') {
    await contractPage.verifyListStatus(suggestions);
  }  
});

Then ('User wants to search for a contract {string} by vendor name', async function (vendorName){
  await contractPage.fillNamaVendor(vendorName);
  await contractPage.clickSearch();
  await page.waitForTimeout(3000);
});

Then('User verify data list table vendor name {string} for case {string}', async function(vendorName, status){
  if (status == 'invalid') {
    await expect(contractPage.noResultData).toBeVisible();
  } else {
    await contractPage.verifyVendorName(vendorName)
  }
});

Then('User wants to search for a contract {string} by contract number', async function(contractNumber) {
  await contractPage.fillNomorKontrak(contractNumber);
  await contractPage.clickSearch();
  await page.waitForTimeout(3000);
});

Then('User verify data list table contract number {string} for case {string}', async function(contractNumber, status){
  if (status == 'invalid contract number') {
    await expect(contractPage.noResultData).toBeVisible();
  } else {
    await contractPage.verifyVendorName(contractNumber)
  }
});

Then('User want to search for a contract by date range filter start date {string} and end date {string}', async function (startDate, endDate) {
  await contractPage.chooseRangeDate(startDate, endDate);
  await contractPage.clickSearch();
});

Then('User wants to download contract list', async function () {
  await contractPage.clickDownload();
  await page.waitForTimeout(2000);
  // await takeScreenshot(page, this, 'screenshot-downloadfullcontractlist');
});

Then('User wants to navigate between pages', async function () {
  await page.click("//li[normalize-space(text())='2']");
  await page.waitForTimeout(1000);
  // await takeScreenshot(page, this, 'screenshot-page2');
  await page.click("//li[normalize-space(text())='1']");
  await page.click("//li[normalize-space(text())='2']");
});

Then('User Click first page and last page in pagination', async function () {
  // await contractPage.choosePage(1);
  await page.click("//li[normalize-space(text())='›']");
  await page.waitForTimeout(1000);
  // await expect(contractPage.btnBackward).toHaveClass(/pointer-events-none/);
  // await contractPage.choosePage(6);
  // await takeScreenshot(page, this, ' lastPagePagination');

  // await expect(contractPage.btnForward).toHaveClass(/pointer-events-none/);
});














// THEN SECTION //
Then('User wants to create a delivery order with a serial number', async function () {
  await page.click("//h1[normalize-space(text())='Inbound Inventory']");
  await page.click("//a[normalize-space(text())='Purchase Order']");
  await page.locator('//td[9]/button').scrollIntoViewIfNeeded();
  await page.locator('//td[9]/button').click({ force: true });
  await page.click("//button[normalize-space(text())='Create DO +']");
  await page.fill("//input[@placeholder='Input nomor DO']", 'ISMI-BANG-LEAD');
  await page.fill("//textarea[@placeholder='Masukkan catatan']", 'Lorem ipsum');
  await page.click("//td[contains(@class,'px-2 py-3')]//button[1]");
  await page.setInputFiles(
    "//p[text()='Serial Number']/following-sibling::div//input[@type='file']",
    'C:/Users/anggun.mering/Downloads/SN-sample.xlsx'
  );
  await page.click("//button[normalize-space(text())='Confirm']");
  await page.click("//button[normalize-space(text())='Submit']");
  await page.click("//button[normalize-space(text())='Simpan']");
});

Then(
  'User wants to create a delivery order without a serial number {string}',
  async function (contract) {
    await page.click("//h1[normalize-space(text())='Inbound Inventory']");
    await page.click("//a[normalize-space(text())='Purchase Order']");
    await page.fill("//input[@placeholder='Cari Nomor Kontrak/SPK/SPP/Addendum disini']", contract);
    await page.click("//button[normalize-space(text())='Search']");
    await page
      .locator("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[9]")
      .scrollIntoViewIfNeeded();
    await page
      .locator("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[9]")
      .click({ force: true });
    await page.click("//button[normalize-space(text())='Create DO +']");
    await page.fill("//input[@placeholder='Input nomor DO']", 'ISMI-BANG-LEAD');
    await page.fill("//textarea[@placeholder='Masukkan catatan']", 'Lorem ipsum');
    await page.click("//td[contains(@class,'px-2 py-3')]//button[1]");
    await page.setInputFiles(
      "//p[text()='Serial Number']/following-sibling::div//input[@type='file']",
      'C:/Users/anggun.mering/Downloads/SN-sample.xlsx'
    );
    await page.click("//button[normalize-space(text())='Confirm']");
    await page.click("//button[normalize-space(text())='Submit']");
    await page.click("//button[normalize-space(text())='Simpan']");
  }
);

// AND SECTION //

Then('User wants to filter by vendor {string}', async function (suggestions) {
  await page.fill("//input[@placeholder='Cari Nama Vendor disini']", suggestions);
  await page.waitForTimeout(1000);
  await takeScreenshot(page, this, 'screenshot-suggestionsvendor');
});



Then(
  'User create a contract with the FMS type {string} {string} {string}',
  async function (contract, typeProduct, todayAriaLabel) {
    await page.click("//button[normalize-space(text())='Create New']");
    if (typeProduct === 'FMS') {
      await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
      await page.waitForTimeout(3000);
      await page.click(`//li[normalize-space(text())='${typeProduct}']`);
    } else if (typeProduct === 'Sewa') {
      await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
      await page.waitForTimeout(3000);
      await page.click(`//li[normalize-space(text())='${typeProduct}']`);
    }
    await page.click("//input[@placeholder='Pilih nama vendor di sini']");
    await page.click("//li[normalize-space(text())='Vendor Testing']");
    await page.fill("//input[@placeholder='Masukkan Nomor Kontrak/SPK/SPP/Adendum']", contract);
    await page.click(
      `(//span[normalize-space(text())='Tanggal Mulai - Tanggal Berakhir']/following::input)[2]`
    );
    await page.dblclick(`//span[@aria-label='${todayAriaLabel}']`);
    await page.click("(//button[@aria-labelledby='select-label'])[1]");
    await page.click("//li[normalize-space(text())='Dongle']");
    await page.waitForTimeout(1000);
    await page.click("(//button[@aria-labelledby='select-label'])[2]");
    await page.click("//li[normalize-space(text())='Yokke Dongle']");
    await page.fill("//input[@placeholder='Qty Produk']", '5');
    await page.click("(//button[@type='submit'])[2]");
    await page.click("//button[normalize-space(text())='Save']");
  }
);











Then('Verify user authorization for the contract submenu', async function () {
  await page.waitForSelector("//button[normalize-space(text())='Create New']", {
    state: 'hidden',
  });
  await takeScreenshot(page, this, ' screenshot-otoritasuser');
});

// Then('User wants to navigate between pages', async function () {
//   await page.click("//li[normalize-space(text())='2']");
//   await page.waitForTimeout(1000);
//   await takeScreenshot(page, this, 'screenshot-page2');

//   await page.click("//li[normalize-space(text())='1']");
//   await page.click("//li[normalize-space(text())='2']");
// });



Then('User wants to download by filter active', async function () {
  await page.click("//button[contains(.,'Contract Status')]");
  await page.click("//li[normalize-space(text())='Active']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(3000);
  await takeScreenshot(page, this, ' screenshot-downloadlistcontractactive');
});

Then('User wants to download by filter inactive', async function () {
  await page.click("//button[contains(.,'Contract Status')]");
  await page.click("//li[normalize-space(text())='Inactive']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(1000);
  await takeScreenshot(page, this, 'screenshot-downloadlistcontractinactive');
});

Then('Download contracts with waiting approval status', async function () {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(3000);
  await takeScreenshot(page, this, ' screenshot-downloadlistcontractwaitingapproval');
});

Then('Download contracts with approved status', async function () {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(3000);
  await takeScreenshot(page, this, 'screenshot-downloadlistcontractapproved');
});

Then('Download contracts with rejected status', async function () {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click("//li[normalize-space(text())='Rejected']");
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(3000);
  await takeScreenshot(page, this, ' screenshot-downloadlistcontractrejected');
});

Then('User wants to download contract by contract {string} number', async function (contract) {
  await page.fill("//input[@placeholder='Cari Nomor Kontrak/SPK/SPP/Addendum disini']", contract);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(3000);
  await takeScreenshot(page, this, 'screenshot-downloadlistcontractnumber');
});

Then('User wants to download contract by vendor name {string}', async function (vendor) {
  await page.fill("//input[@placeholder='Cari Nama Vendor disini']", vendor);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Download']");
  await page.waitForTimeout(3000);
  await takeScreenshot(page, this, ' screenshot-downloadlistcontractbyvendor');
});

Then('User downloads contract by date range', async function () {
  await page.click("//input[@placeholder='Select start date']");
  await page.click(`(//span[@aria-label='Oktober 4, 2025'])[1]`);
  await page.click("//input[@placeholder='Select end date']");
  await page.click(`(//span[@aria-label="Oktober 30, 2025"])[2]`, {
    force: true,
  });
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Download']");
  await takeScreenshot(page, this, 'screenshot-downloadlistcontractdaterange');
});

Then('User wants to view contract list in empty state {string}', async function (vendor) {
  await page.fill("//input[@placeholder='Cari Nama Vendor disini']", vendor);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForLoadState();
  await page.waitForSelector("//td[normalize-space(text())='Tidak ada data.']");
  await page.waitForTimeout(2000);
  await takeScreenshot(page, this, 'screenshot-downloadlistcontractemptystate');
});

Then('View contract details with status waiting approval {string}', async function (status) {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click(`//li[normalize-space(text())='${status}']`);
  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.chooseIconView(1);
  await page.waitForTimeout(1000);
  await page.waitForSelector("//span[normalize-space(text())='Detail Contract']");
  await page.waitForSelector("//span[normalize-space(text())='Waiting Approval']");
  await page.locator("//button[normalize-space(text())='Back']").scrollIntoViewIfNeeded();
  await takeScreenshot(page, this, 'screenshot-detailwaitingapproval');
});

Then('View contract details with status approved {string}', async function (status) {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click(`//li[normalize-space(text())='${status}']`);
  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.chooseIconView(1);
  await page.waitForTimeout(1000);
  await page.waitForSelector("//span[normalize-space(text())='Detail Contract']");
  await page.waitForSelector("//span[normalize-space(text())='Approved']");
  await page.locator("//button[normalize-space(text())='Back']").scrollIntoViewIfNeeded();
  await takeScreenshot(page, this, 'screenshot-detailapproved');
});

Then('View contract details with status rejected {string}', async function (status) {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click(`//li[normalize-space(text())='${status}']`);
  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.chooseIconView(1);
  await page.waitForTimeout(1000);
  await page.waitForSelector("//span[normalize-space(text())='Detail Contract']");
  await page.waitForSelector("//span[normalize-space(text())='Rejected']");
  await page.locator("//button[normalize-space(text())='Back']").scrollIntoViewIfNeeded();
  await takeScreenshot(page, this, ' screenshot-detailrejected');
});

Then('Verify data sequence on the contract', async function () {
  const dateElements = await page.$$('//table/tbody/tr/td[4]');
  const dateStrings = await Promise.all(dateElements.map((el) => el.textContent()));
  const dateObjects = dateStrings.map((str) => new Date(str.trim()));

  let isAscending = true;
  for (let i = 1; i < dateObjects.length; i++) {
    if (dateObjects[i] < dateObjects[i - 1]) {
      isAscending = false;
      break;
    }
  }

  if (isAscending) {
    this.attach('✅ Tanggal udah ascending, brader!');
  } else {
    this.attach('❌ Tanggalnya masih random, bro!');
  }

  await page.waitForTimeout(1000);
  await takeScreenshot(page, this, ' screenshot-ascendingcreatedat');
});

Then('Verify data sequence on the contract status as leader', async function () {
  await page.locator("//th[normalize-space(text())='Approval Status']").scrollIntoViewIfNeeded();
  const statusElements = await page.$$('//table/tbody/tr/td[8]');
  const statusStrings = await Promise.all(statusElements.map((el) => el.textContent()));

  const statusOrder = {
    'Waiting Approval': 0,
    Approved: 1,
    Rejected: 2,
  };

  const statusNumbers = statusStrings.map((str) => statusOrder[str.trim().toLowerCase()]);
  let isStatusAscending = true;
  for (let i = 1; i < statusNumbers.length; i++) {
    if (statusNumbers[i] < statusNumbers[i - 1]) {
      isStatusAscending = false;
      break;
    }
  }

  if (isStatusAscending) {
    this.attach('Status sudah urut : waiting approval → approved → rejected.');
  } else {
    this.attach('Statusnya acak, fix dulu, cuy! : waiting approval → approved → rejected.');
  }

  await page.waitForTimeout(1000);
  await takeScreenshot(page, this, ' screenshot-ascendingcreatedat');
});

Then('Verify data sequence on the contract status as staff', async function () {
  await page.locator("//th[normalize-space(text())='Approval Status']").scrollIntoViewIfNeeded();
  const statusElements = await page.$$('//table/tbody/tr/td[8]');
  const statusStrings = await Promise.all(statusElements.map((el) => el.textContent()));

  const statusOrder = {
    Rejected: 0,
    'Waiting Approval': 1,
    Approved: 2,
  };

  const statusNumbers = statusStrings.map((str) => statusOrder[str.trim().toLowerCase()]);
  let isStatusAscending = true;
  for (let i = 1; i < statusNumbers.length; i++) {
    if (statusNumbers[i] < statusNumbers[i - 1]) {
      isStatusAscending = false;
      break;
    }
  }

  if (isStatusAscending) {
    this.attach('Status sudah urut : rejected → waiting approval → approved.');
  } else {
    this.attach('❌ Statusnya acak, fix dulu, cuy! : rejected → waiting approval → approved.');
  }

  await page.waitForTimeout(1000);
  await takeScreenshot(page, this, 'screenshot-ascendingcreatedat');
});

Then(
  'Verify data sequence on the contract as business asset and ops tech project',
  async function () {
    const dateElements = await page.$$('//table/tbody/tr/td[4]');
    const dateStrings = await Promise.all(dateElements.map((el) => el.textContent()));
    const dateObjects = dateStrings.map((str) => new Date(str.trim()));

    let isAscending = true;
    for (let i = 1; i < dateObjects.length; i++) {
      if (dateObjects[i] < dateObjects[i - 1]) {
        isAscending = false;
        break;
      }
    }

    if (isAscending) {
      this.attach('Tanggal Sudah ascending');
    } else {
      this.attach('Tanggalnya masih random, bro!');
    }

    await page.waitForTimeout(1000);
    await takeScreenshot(page, this, ' screenshot-ascendingcreatedat');
  }
);

Then('User wants to add product {int} during contract creation {string}', async function (totalProduct, contract) {
  await contractPage.clickCreate();
  await createContractPage.selectContract('FMS');
  await createContractPage.fillNomorKontrak(contract);
  await page.waitForTimeout(1000);
  await createContractPage.selectVendor('Vendor Testing')
  await createContractPage.chooseRangeDate(4, 'Oktober', 2025, 30, 'Oktober', 2025);
  await createContractPage.addProducts(totalProduct);
  await createContractPage.checkTotalProduct(totalProduct);
  await takeScreenshot(page, this, 'screenshot-addproduct');
  await page.waitForTimeout(2000);// fajar 22 oct 2025

  
  // before
  // await page.click("//button[normalize-space(text())='Create New']");
  // await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  // await page.waitForTimeout(1000);
  // await page.click("//li[normalize-space(text())='FMS']");
  // await page.click("//input[@placeholder='Pilih nama vendor di sini']");
  // await page.click("//li[normalize-space(text())='Vendor Testing']");
  // await page.fill("//input[@placeholder='Masukkan Nomor Kontrak/SPK/SPP/Adendum']", contract);
  // await page.click(
  //   `(//span[normalize-space(text())='Tanggal Mulai - Tanggal Berakhir']/following::input)[2]`
  // );
  // await page.dblclick(`//span[@aria-label='${todayAriaLabel}']`);
  // await page.click("(//button[@aria-labelledby='select-label'])[1]");
  // await page.click("//li[normalize-space(text())='Dongle']");
  // await page.waitForTimeout(1000);
  // await page.click("(//button[@aria-labelledby='select-label'])[2]");
  // await page.click("//li[normalize-space(text())='Yokke Dongle']");
  // await page.fill("//input[@placeholder='Qty Produk']", '5');
  // await page.click("//button[normalize-space(text())='Add Product']");
  // await page.waitForTimeout(1000);
  // await takeScreenshot(page, this, 'screenshot-addproduct');
  // await page.waitForTimeout(2000);
  // await page.click("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[2]/td[9]/button[1]");
});

Then('User wants to delete product after add product during contract creation {string}', async function ( contract) {
  await contractPage.clickCreate();
  await createContractPage.selectContract('FMS');
  await createContractPage.fillNomorKontrak(contract);
  await page.waitForTimeout(1000);
  await createContractPage.selectVendor('Vendor Testing')
  await createContractPage.chooseRangeDate(4, 'Oktober', 2025, 30, 'Oktober', 2025);
  await createContractPage.addProducts(1);
  await page.waitForTimeout(10000);
  await takeScreenshot(page, this, 'screenshot-addproduct');
  await createContractPage.clickIconDelete(2)
  await takeScreenshot(page, this, 'screenshot-addproduct');
  await page.waitForTimeout(10000);// fajar 22 oct 2025

});


Then('User wants to add buffer during contract creation {string}', async function (contract) {
  await page.click("//button[normalize-space(text())='Create New']");
  await page.click("//button[contains(.,'Pilih Tipe Kontrak')]");
  await page.waitForTimeout(1000);
  await page.click("//li[normalize-space(text())='FMS']");
  await page.click("//input[@placeholder='Pilih nama vendor di sini']");
  await page.click("//li[normalize-space(text())='Vendor Testing']");
  await page.fill("//input[@placeholder='Masukkan Nomor Kontrak/SPK/SPP/Adendum']", contract);
  await page.click(
    `(//span[normalize-space(text())='Tanggal Mulai - Tanggal Berakhir']/following::input)[2]`
  );
  await page.dblclick(`//span[@aria-label='${todayAriaLabel}']`);
  await page.click("(//button[@aria-labelledby='select-label'])[1]");
  await page.click("//li[normalize-space(text())='Dongle']");
  await page.waitForTimeout(1000);
  await page.click("(//button[@aria-labelledby='select-label'])[2]");
  await page.click("//li[normalize-space(text())='Yokke Dongle']");
  await page.fill("//input[@placeholder='Qty Produk']", '5');
  await page.click("//button[normalize-space(text())='Add Buffer']");
  await page.waitForTimeout(1000);
  await takeScreenshot(page, this, ' screenshot-addproduct');
  await page.waitForTimeout(20000);
  // await page.click("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[2]/td[9]/button[1]");
});

Then('Procurement leader wants to approve contract {string}', async function (status) {
  await contractPage.chooseApprovalStatus(status);
  nomor =firstContractId;
  await contractPage.fillNomorKontrak(nomor);
  await contractPage.clickSearch();
  await contractPage.chooseIconView(1);
  await page.waitForLoadState();
  await page.waitForTimeout(1000);

  
  // await page.click("//span[normalize-space(text())='Approval Status']");
  // await page.click(`//li[normalize-space(text())='${status}']`);
  // await page.fill(
  //   "//input[@placeholder='Cari Nomor Kontrak/SPK/SPP/Addendum disini']",
  //   firstContractId
  // );
  // await page.click("//button[normalize-space(text())='Search']");
  // await contractPage.chooseIconView(1);
  // await page.waitForLoadState();
  // await page.click("//button[normalize-space(text())='Approve']");
  // await page.click("(//div[contains(@class,'flex items-start')]/following-sibling::button)[1]");
  // await page.click("//button[normalize-space(text())='Approve']");
  // await page.click("//button[normalize-space(text())='Batal']");
  // await page.click("//button[normalize-space(text())='Approve']");
  // await page.click("//button[normalize-space(text())='Setuju']");
  // await page.waitForTimeout(500);
  // await takeScreenshot(page, this, 'screenshot-prcleadapproved');
});

Then('Procurement leader wants to rejected contract {string}', async function (status) {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click(`//li[normalize-space(text())='${status}']`);
  await page.fill(
    "//input[@placeholder='Cari Nomor Kontrak/SPK/SPP/Addendum disini']",
    secondContractId
  );
  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.chooseIconView(1);
  await page.click("//button[normalize-space(text())='Reject']");
  await page.click("//button[normalize-space(text())='Batal']");
  await page.click("//button[normalize-space(text())='Reject']");
  await page.click("(//div[contains(@class,'flex items-start')]/following-sibling::button)[1]");
  await page.click("//button[normalize-space(text())='Reject']");
  await page.fill("//textarea[@placeholder='Tulis alasan di sini']", 'Lorem ipsum');
  await page.click("//button[normalize-space(text())='Tolak']");
  await expect(createContractPage.toastNotif).toBeVisible();
  await page.waitForTimeout(1000);
  await takeScreenshot(page, this, 'screenshot-prcleadapproved');
});

Then('Procurement leader wants to approve contract from adendum {string}', async function (status) {
  const id3 = generateId('ADENDUM');
  thirdContractId = String(id3);
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click(`//li[normalize-space(text())='${status}']`);
  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.chooseIconView(1);
  await page.click("//button[normalize-space(text())='Edit']");
  await page.waitForLoadState();
  await page.fill(
    "//input[@placeholder='Masukkan Nomor Kontrak/SPK/SPP/Adendum']",
    thirdContractId
  );
  await page.click("//button[normalize-space(text())='Save Change']");
  await page.click("//button[normalize-space(text())='Save']");
  await expect(createContractPage.toastNotif).toBeVisible();
  await takeScreenshot(page, this, ' screenshot-prcleadapproved');
});

Then('Procurement leader reject contract from adendum', async function () {
  // const id4 = generateId();
  // fourthContractId = String(id4);
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.fill(
    "//input[@placeholder='Cari Nomor Kontrak/SPK/SPP/Addendum disini']",
    thirdContractId
  );

  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.expandContractAdendum();
  // (//tbody[@class="relative"])[2]/tr
  // await expect(page.locator(`(//tbody[@class="relative"])[2]/tr`)).toBeVisible();
  await contractPage.chooseIconViewByContractName(thirdContractId);
  // await page.click("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[1]/button[1]");
  // await page.click("(//td[contains(@class,'py-4 px-4')]//button)[1]");
  await page.click("//button[normalize-space(text())='Reject']");
  await page.fill("//textarea[@placeholder='Tulis alasan di sini']", 'Lorem ipsum');
  await page.click("//button[normalize-space(text())='Tolak']");
  await expect(createContractPage.toastNotif).toBeVisible();
  await page.waitForTimeout(1000);
  await takeScreenshot(page, this, ' screenshot-prcleadrejected');
});

Then('Search button without applying any filters', async function () {
  await page.click("//button[normalize-space(text())='Search']");
  await takeScreenshot(page, this, ' screenshot-searchnofilters');
});

Then('Cancel on create edit and approval pages', async function () {
  await page.click("//button[normalize-space(text())='Create New']");
  await page.click("//button[normalize-space(text())='Cancel']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click("//li[normalize-space(text())='Waiting Approval']");
  await contractPage.chooseIconView(1);
  await page.click("//button[normalize-space(text())='Back']");
  await page.waitForLoadState();
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.chooseIconView(1);
  await page.waitForLoadState();
  await page.click("//button[normalize-space(text())='Edit']");
  await page.click("//button[normalize-space(text())='Cancel']");
  await takeScreenshot(page, this, ' screenshot-cancel');
});

Then('Check contract number on edit page', async function () {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.chooseIconView(1);
  await page.locator("//button[normalize-space(text())='Edit']").scrollIntoViewIfNeeded();
  await page.click("//button[normalize-space(text())='Edit']");
  await page.waitForLoadState();
  await page.textContent(
    "//span[starts-with(normalize-space(text()), 'Nomor Kontrak/SPK/SPP/Adendum:')]"
  );
});

Then('Recreate rejected contract', async function () {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click("//li[normalize-space(text())='Rejected']");
  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.chooseIconView(1);
  await page.click("//button[normalize-space(text())='Re-Create']");
  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Save']");
  await page.waitForLoadState();
  await takeScreenshot(page, this, 'screenshot-recreate');
});

// bug radio button disable on chromnium //
Then('Toggle between active and inactive', async function () {
  await page.click("//span[normalize-space(text())='Approval Status']");
  await page.click("//li[normalize-space(text())='Approved']");
  await page.click("//button[contains(.,'Contract Status')]");
  await page.click("//li[normalize-space(text())='Active']");
  await page.click("//button[normalize-space(text())='Search']");
  await contractPage.chooseIconView(1);
  await page.locator("//button[normalize-space(text())='Edit']").scrollIntoViewIfNeeded();
  await page.click("//button[normalize-space(text())='Edit']");
  // await page.waitForTimeout(10000);
  // await page.click("//span[normalize-space(text())='Inactive']");
  // await page.click("//button[normalize-space(text())='Save Change']");
  // await page.click("//button[normalize-space(text())='Save']");

  // await page.click("//span[normalize-space(text())='Approval Status']");
  // await page.click("//li[normalize-space(text())='Approved']");
  // await page.click("//button[contains(.,'Contract Status')]");
  // await page.click("//li[normalize-space(text())='Inactive']");
  // await page.click("//button[normalize-space(text())='Search']");
  // await contractPage.chooseIconView(1)
  // await page.locator("//button[normalize-space(text())='Edit']").scrollIntoViewIfNeeded();
  // await page.click("//button[normalize-space(text())='Edit']");
  // await page.waitForTimeout(1000);
  // await page.click("//span[normalize-space(text())='Active']");
  // await page.click("//button[normalize-space(text())='Save Change']");
  // await page.click("//button[normalize-space(text())='Save']");
  // await page.waitForLoadState();
  await takeScreenshot(page, this, 'screenshot-radiobuttonactiveorinactive');
});

Then(
  'User Click the eye icon on one of the contracts with approval status: waiting approval',
  async function () {
    await contractPage.chooseApprovalStatus('Waiting Approval');
    await contractPage.clickSearch();
    await contractPage.clickDetail('1');
    await takeScreenshot(page, this, 'screenshot-eyeIcon');
  }
);

Then('After popup confirmation shown, click cancel button then click icon x', async function () {
  await createContractPage.clickApprove();
  await createContractPage.clickBatal();
  await createContractPage.clickApprove();
  await takeScreenshot(page, this, 'screenshot-clickIconXInApprove');

  await createContractPage.clickIconX();
});

Then('After reject confirmation shown, click cancel button then click icon x', async function () {
  await createContractPage.clickReject();
  await takeScreenshot(page, this, 'cancelIInReject');

  await createContractPage.clickBatal();
  await createContractPage.clickReject();
  await createContractPage.clickIconX();
});



Then('User Leave all fields blank on the Create Contract page', async function () {
  await contractPage.clickCreate();
  await expect(createContractPage.btnCreate).toBeDisabled();
});

Then('User input all fields except date', async function () {
  await createContractPage.selectContract('Sewa');
  await createContractPage.selectVendor('VISIONET PENGADAAN');
  await createContractPage.fillNomorKontrak('Contract Testing');
  await createContractPage.selectTipeProduk(1, 'Baterai');
  await createContractPage.selectNamaProduk(1, 'Alkaline super');
  await createContractPage.fillQtyProduk(1, '200');
  await takeScreenshot(page, this, 'createBtnDisable');
  await expect(createContractPage.btnCreate).toBeDisabled();
});

Then('User input all fields except product', async function () {
  await contractPage.clickCreate();
  await createContractPage.selectContract('Sewa');
  await createContractPage.selectVendor('VISIONET PENGADAAN');
  await createContractPage.fillNomorKontrak('Contract Testing');
  await createContractPage.chooseRangeDate(23, 'Oktober', 2025, 28, 'Oktober', 2025);
  await createContractPage.fillQtyProduk(1, '200');

  await expect(createContractPage.btnCreate).toBeDisabled();
});

Then('User input all fields except vendor name', async function () {
  await contractPage.clickCreate();
  await createContractPage.selectContract('Sewa');
  await createContractPage.fillNomorKontrak('Contract Testing');
  await createContractPage.chooseRangeDate(23, 'Oktober', 2025, 25, 'Oktober', 2025);
  await createContractPage.selectTipeProduk(1, 'Baterai');
  await createContractPage.selectNamaProduk(1, 'Alkaline super');
  await createContractPage.fillQtyProduk(1, '200');
  await takeScreenshot(page, this, ' createBtnDisable');

  await expect(createContractPage.btnCreate).toBeDisabled();
});

Then('User input all fields except main product quantity', async function () {
  await contractPage.clickCreate();
  await createContractPage.selectContract('Sewa');
  await createContractPage.selectVendor('VISIONET PENGADAAN');
  await createContractPage.fillNomorKontrak('Contract Testing');
  await createContractPage.chooseRangeDate(23, 'Oktober', 2025, 25, 'Oktober', 2025);
  await createContractPage.selectTipeProduk(1, 'Baterai');
  await createContractPage.selectNamaProduk(1, 'Alkaline super');
  await takeScreenshot(page, this, ' createBtnDisable');

  await expect(createContractPage.btnCreate).toBeDisabled();
});

Then('User input all fields except buffer product quantity', async function () {
  await contractPage.clickCreate();
  await createContractPage.selectContract('Sewa');
  await createContractPage.selectVendor('VISIONET PENGADAAN');
  await createContractPage.fillNomorKontrak('Contract Testing');
  await createContractPage.chooseRangeDate(23, 'Oktober', 2025, 25, 'Oktober', 2025);
  await createContractPage.selectTipeProduk(1, 'Baterai');
  await createContractPage.selectNamaProduk(1, 'Alkaline super');
  await createContractPage.fillQtyProduk(1, '200');
  await createContractPage.clickTambahBuffer();
  await takeScreenshot(page, this, 'createBtnDisable');

  await expect(createContractPage.btnCreate).toBeDisabled();
});

Then('User input product and type name fields with same name', async function () {
  await contractPage.clickCreate();
  await createContractPage.selectContract('Sewa');
  await createContractPage.selectVendor('VISIONET PENGADAAN');
  await createContractPage.fillNomorKontrak('KONTRAK-PESANAN');
  await createContractPage.chooseRangeDate(23, 'Oktober', 2025, 23, 'Oktober', 2025);
  await createContractPage.selectTipeProduk(1, 'SIM Card');
  await createContractPage.selectNamaProduk(1, 'SIM SN Yes');
  await createContractPage.fillQtyProduk(1, '100');
  await createContractPage.clickTambahProduk();
  await createContractPage.selectTipeProduk(1, 'SIM Card');
  await createContractPage.selectNamaProduk(1, 'SIM SN Yes');
  await createContractPage.fillQtyProduk(2, '100');
  await takeScreenshot(page, this, 'createBtnDisable');

  await expect(createContractPage.btnCreate).toBeDisabled();
});

Then("User Change the contract's End Date to before the Start Date", async function () {
  await contractPage.clickCreate();
  await createContractPage.selectContract('FMS');
  await createContractPage.selectVendor('VISIONET PENGADAAN');
  await createContractPage.fillNomorKontrak('Contract Test');
  await createContractPage.chooseRangeDate(23, 'Oktober', 2025, 20, 'Oktober', 2025);
});

Then('User Reject approval contract without inputting the Reason field', async function () {
  await contractPage.chooseApprovalStatus('Waiting Approval');
  await contractPage.clickSearch();
  await contractPage.chooseIconView(1);
  await createContractPage.clickReject();
  await takeScreenshot(page, this, 'createBtnDisable');

  await expect(createContractPage.btnTolak).toBeDisabled();
});

Then(
  'User Input the contract number and remarks exceeding the maximum character length',
  async function () {
    await contractPage.clickCreate();
    await createContractPage.selectContract('FMS');
    await createContractPage.selectVendor('VISIONET PENGADAAN');
    await createContractPage.fillNomorKontrak(
      'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'
    );
    await createContractPage.fillCatatan(
      'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS'
    );
    await takeScreenshot(page, this, 'errorMaxLengthVisible');

    await expect(createContractPage.errMaxLength).toBeVisible();
  }
);

Then('User Input the same contract number as the registered contract number', async function () {
  await contractPage.clickCreate();
  await createContractPage.selectContract('FMS');
  await createContractPage.selectVendor('VISIONET PENGADAAN');
  await createContractPage.fillNomorKontrak('KTR-AUTOMATION-001');
  await createContractPage.chooseRangeDate(23, 'Oktober', 2025, 27, 'Oktober', 2025);
  await createContractPage.selectTipeProduk(1, 'Baterai');
  await createContractPage.selectNamaProduk(1, 'Alkaline super');
  await createContractPage.fillQtyProduk(1, '200');
  await createContractPage.clickCreate();
  await createContractPage.clickSave();
  await expect(createContractPage.errContractNumberSameName).toBeVisible();
  await takeScreenshot(page, this, 'errorSameName');
});

Then('User Input other than numbers in the Product QTY field', async function () {
  await contractPage.clickCreate();
  await createContractPage.selectContract('FMS');
  await createContractPage.selectVendor('VISIONET PENGADAAN');
  await createContractPage.fillNomorKontrak('Contract Test');
  await createContractPage.chooseRangeDate(23, 'Oktober', 2025, 24, 'Oktober', 2025);
  await createContractPage.fillQtyProduk(1, 'apaaja');
  await takeScreenshot(page, this, 'value0');
  await expect(createContractPage.qtyProduk).toHaveValue('0');
});

Then('User Search for vendor names that are not registered', async function () {
  await contractPage.fillNamaVendor('ABCDEFGH');
  await contractPage.clickSearch();
  await expect(contractPage.noResultData).toBeVisible();
  await takeScreenshot(page, this, ' noResultVendor');
});

Then('User Search for contract numbers that are not registered', async function () {
  await contractPage.fillNomorKontrak('ABCDEFGH');
  await contractPage.clickSearch();
  await expect(contractPage.noResultData).toBeVisible();
  await takeScreenshot(page, this, 'noResultContract');
});

Then('User filter vendor name and contract number less than 3 characters', async function () {
  await contractPage.fillNamaVendor('vi');
  await expect(contractPage.suggestionDropdown).not.toBeVisible();
  await contractPage.fillNomorKontrak('ko');
  await expect(contractPage.suggestionDropdown).not.toBeVisible();
  await takeScreenshot(page, this, 'suggestionNotVisible');
});

Then(
  'User click the download button on the contract page that does not have data in the search results',
  async function () {
    await contractPage.fillNomorKontrak('ABCDEFGH');
    await contractPage.clickSearch();

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      contractPage.clickDownload(),
    ]);

    const resultDir = path.resolve(__dirname, '../download-results-filter');
    if (!fs.existsSync(resultDir)) {
      fs.mkdirSync(resultDir);
    }
    // Simpan file hasil download ke folder
    const fileName = await download.suggestedFilename();
    const downloadPath = path.join(resultDir, fileName);
    await download.saveAs(downloadPath);

    const csvContent = fs.readFileSync(downloadPath, 'utf-8');
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
    });

    expect(records.length).toBe(0);

    await takeScreenshot(page, this, 'suggestionNotVisible');
  }
);

Then('User Check no data found in purchase order list', async function () {
  await purchaseOrderPage.fillNamaVendor('ABCDEFGH');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.deleteField();
  await expect(purchaseOrderPage.noResultData).toBeVisible();

  await takeScreenshot(page, this, 'noResult');
});

Then('User Search PO by PO Completion {string}', async function (expectedStatus) {
  await purchaseOrderPage.choosePOCompletion(expectedStatus);
  await purchaseOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await purchaseOrderPage.getPOCompletionTexts();
  for (const status of statuses) {
    expect(status.toLowerCase()).toContain(expectedStatus.toLowerCase());
  }
  await takeScreenshot(page, this, 'poPOCompletion');
});

Then('User Search PO by Approval status {string}', async function (expectedStatus) {
  await purchaseOrderPage.chooseApprovalStatus(expectedStatus);
  await purchaseOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await purchaseOrderPage.getApprovalStatusTexts();
  for (const status of statuses) {
    expect(status.toLowerCase()).toContain(expectedStatus.toLowerCase());
  }
  await takeScreenshot(page, this, 'poApprovalStatus');
});

Then('User search PO by Vendor Name', async function () {
  await purchaseOrderPage.fillNamaVendor('VISIONET PENGADAAN');
  await purchaseOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await purchaseOrderPage.getNamaVendorTexts();
  for (const status of statuses) {
    expect(status.toLowerCase()).toContain('VISIONET PENGADAAN'.toLowerCase());
  }
  await takeScreenshot(page, this, ' poVendorName');
});

Then('User search PO by PO Created Date', async function () {
  await purchaseOrderPage.clickPOCreatedDate();
  await purchaseOrderPage.selectDate('PO Created Date', 1, 10, 2025);
  await purchaseOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await purchaseOrderPage.getPOCreatedDateTexts();
  for (const status of statuses) {
    expect(status.toLowerCase()).toContain('01 october 2025'.toLowerCase());
  }
  await takeScreenshot(page, this, ' poCreatedDate');
});

Then('User search PO by Contract Number', async function () {
  await purchaseOrderPage.fillNamaKontrak('kontrak-pesanan');
  await purchaseOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await purchaseOrderPage.getNomorKontrakTexts();
  for (const status of statuses) {
    expect(status.toLowerCase()).toContain('kontrak-pesanan');
  }
  await takeScreenshot(page, this, ' poContractNumber');
});

Then('User search PO using all filter', async function () {
  await purchaseOrderPage.fillNamaKontrak('kontrak-pesanan');
  await purchaseOrderPage.clickPOCreatedDate();
  await page.waitForTimeout(500);
  await purchaseOrderPage.selectDate('PO Created Date', 1, 7, 2025);
  await purchaseOrderPage.fillNomorPO('PO-PESANAN-001');
  await purchaseOrderPage.fillNamaVendor('VISIONET PENGADAAN');
  await purchaseOrderPage.choosePOCompletion('Complete');
  await purchaseOrderPage.chooseApprovalStatus('Approved');
  await purchaseOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await purchaseOrderPage.getNomorKontrakTexts();
  for (const status of statuses) {
    expect(status.toLowerCase()).toContain('kontrak-pesanan');
  }
  await takeScreenshot(page, this, ' poAllFilter');
});

Then('User click search without using filter', async function () {
  await purchaseOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const rowCount = await purchaseOrderPage.getRowCount();
  expect(rowCount).toBe(50);

  await takeScreenshot(page, this, ' poWithoutFilter');
});

Then('User download PO without filter', async function () {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    contractPage.clickDownload(),
  ]);

  const resultDir = path.resolve(__dirname, '../download-results-filter');
  if (!fs.existsSync(resultDir)) {
    fs.mkdirSync(resultDir);
  }
  // Simpan file hasil download ke folder
  const fileName = await download.suggestedFilename();
  const downloadPath = path.join(resultDir, fileName);
  await download.saveAs(downloadPath);

  const csvContent = fs.readFileSync(downloadPath, 'utf-8');
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  });

  expect(records.length).toBeGreaterThan(0);

  await takeScreenshot(page, this, 'poWithoutFilter');
});

Then(
  'User should see downloaded CSV with APPROVAL STATUS equals {string}',
  async function (expectedStatus) {
    await purchaseOrderPage.chooseApprovalStatus(expectedStatus);
    await purchaseOrderPage.clickSearch();
    const downloadDir = path.join(__dirname, '../download-results-filter');
    const fileName = 'po-ApprovalStatus.csv';

    const filePath = await waitForDownload(
      purchaseOrderPage.clickDownload(),
      downloadDir,
      fileName
    );
    validateCsvColumnValue(filePath, 'APPROVAL STATUS', expectedStatus);
  }
);

Then(
  'User should see downloaded CSV with PO COMPLETION STATUS equals {string}',
  async function (expectedStatus) {
    await purchaseOrderPage.choosePOCompletion(expectedStatus);
    await purchaseOrderPage.clickSearch();
    const downloadDir = path.join(__dirname, '../download-results-filter');
    const fileName = 'po-poCompletion.csv';

    const filePath = await waitForDownload(
      purchaseOrderPage.clickDownload(),
      downloadDir,
      fileName
    );
    validateCsvColumnValue(filePath, 'PO COMPLETION', expectedStatus);
  }
);

Then('User should see downloaded CSV by filter PO Number', async function () {
  await purchaseOrderPage.fillNomorPO('PO-BARU-001');
  await purchaseOrderPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter');
  const fileName = 'po-poNumber.csv';

  const filePath = await waitForDownload(purchaseOrderPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'NOMOR PO', 'PO-BARU-001');
});

Then('User should see downloaded CSV by filter Vendor Name', async function () {
  await purchaseOrderPage.fillNamaVendor('Vendor Testing');
  await purchaseOrderPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter');
  const fileName = 'po-vendorName.csv';

  const filePath = await waitForDownload(purchaseOrderPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'NAMA VENDOR', 'Vendor Testing');
});

Then('User should see downloaded CSV by filter Contract Number', async function () {
  await purchaseOrderPage.fillNamaKontrak('Kontrak Baru 7');
  await purchaseOrderPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter');
  const fileName = 'po-contractNumber.csv';

  const filePath = await waitForDownload(purchaseOrderPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'NOMOR KONTRAK/SPK/SPP/ADENDUM', 'Kontrak Baru 7');
});

Then('User should see downloaded CSV by filter PO Created Date', async function () {
  await purchaseOrderPage.clickPOCreatedDate();
  await purchaseOrderPage.selectDate('PO Created Date', 5, 8, 2025);
  await purchaseOrderPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter');
  const fileName = 'po-poCreatedDate.csv';

  const filePath = await waitForDownload(purchaseOrderPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'PO CREATED DATE', '5 Agt 2025');
});

Then('User create PO with standar type', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-AUTOMATE-030');
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('Kontrak baru 5');
  await createPOPage.clickSubmit();
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDate();
  await createPOPage.chooseDate('Oktober', 1, 2025);
  await page.waitForTimeout(1000);
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Oktober', 2, 2025);
  await createPOPage.fillQtyProduk('10');
  await createPOPage.clickCreate();
});

Then('User create PO with special type', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-AUTOMATE-031');
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('Kontrak baru 5');
  await createPOPage.clickSubmit();
  await createPOPage.chooseTipePO('khusus');
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDate();

  await createPOPage.chooseDate('Oktober', 1, 2025);
  await page.waitForTimeout(1000);
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Oktober', 2, 2025);
  await createPOPage.fillQtyProduk('10');
  await createPOPage.clickCreate();
});

Then('User create PO standar more than 1 batch', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-AUTOMATE-001');
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('Kontrak baru 5');
  await createPOPage.clickSubmit();
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDate();
  await createPOPage.chooseDate('Oktober', 1, 2025);
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Oktober', 2, 2025);
  await createPOPage.fillQtyProduk('10');
  await createPOPage.clickAddBatch();
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Oktober', 1, 2025);
  await createPOPage.fillQtyProduk('5');
  await createPOPage.clickCreate();

  await takeScreenshot(page, this, ' poMoreThan1Batch');
});

Then('User create first PO standar', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-AUTOMATE-024');
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('Kontrak baru 5');
  await createPOPage.clickSubmit();
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDate();

  await createPOPage.chooseDate('Oktober', 5, 2025);
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Oktober', 30, 2025);
  await createPOPage.fillQtyProduk('5');
  await createPOPage.clickAddBatch();
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Oktober', 30, 2025);
  await createPOPage.fillQtyProduk('5');
  await createPOPage.goToBatch2();
  await createPOPage.clickCreate();
  await createPOPage.clickSave();
});

Then('User create first PO khusus', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-AUTOMATE-025');
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('Kontrak baru 5');
  await createPOPage.clickSubmit();
  qtyAvailableBatch1 = await createPOPage.getBatch1QtyAvailable();
  await createPOPage.chooseTipePO('khusus');
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDate();
  await createPOPage.chooseDate('Oktober', 5, 2025);
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Oktober', 30, 2025);
  await createPOPage.fillQtyProduk('5');
  await createPOPage.clickCreate();
  await createPOPage.clickSave();
});

Then(
  'User create second PO and check PO qty based on the Contract created PO Standar',
  async function () {
    await purchaseOrderPage.clickCreate();
    await createPOPage.fillNomorPO('PO-AUTOMATE-007');
    await createPOPage.clickPilihKontrak();
    await createPOPage.clickSearch();
    await createPOPage.selectKontrak('Kontrak baru 5');
    await createPOPage.clickSubmit();
    await page.waitForTimeout(500);
    await createPOPage.clickCreateDate();
    await createPOPage.chooseDate('Oktober', 2, 2025);
    await createPOPage.clickExpectedDate();
    await createPOPage.chooseDate('Oktober', 28, 2025);
    await createPOPage.fillQtyProduk('5');
    qtyAvailableBatch1 = await createPOPage.getBatch1QtyAvailable();
    qtyInputBatch1 = await createPOPage.getBatch1QtyInput();
    await createPOPage.clickAddBatch();
    await createPOPage.clickExpectedDate();
    await createPOPage.chooseDate('Oktober', 28, 2025);
    await createPOPage.fillQtyProduk('5');
    await createPOPage.goToBatch2();
    qtyAvailableBatch2 = await createPOPage.getBatch2QtyAvailable();
    await expect(qtyAvailableBatch2).toBe(qtyAvailableBatch1 - qtyInputBatch1);
    await createPOPage.clickCreate();
    await takeScreenshot(page, this, ' screenshot-poStandar');
  }
);

Then(
  'User create second PO and check PO qty based on the Contract created PO Khusus',
  async function () {
    await purchaseOrderPage.clickCreate();
    await createPOPage.fillNomorPO('PO-AUTOMATE-008');
    await createPOPage.clickPilihKontrak();
    await createPOPage.clickSearch();
    await createPOPage.selectKontrak('Kontrak baru 5');
    await createPOPage.clickSubmit();
    await page.waitForTimeout(500);
    await createPOPage.clickCreateDate();
    await createPOPage.chooseDate('Oktober', 1, 2025);
    await createPOPage.clickExpectedDate();
    await createPOPage.chooseDate('Oktober', 2, 2025);
    await createPOPage.fillQtyProduk('10');
    let qtyAvailablePOKhusus = await createPOPage.getBatch1QtyAvailable();
    expect(qtyAvailableBatch1).toBe(qtyAvailablePOKhusus);
    await takeScreenshot(page, this, 'screenshot-PO-khusus');
  }
);

Then('User can upload multiple PO attachment', async function () {
  await purchaseOrderPage.clickCreate();
  await page
    .locator('input[type="file"]')
    .setInputFiles([
      path.resolve('C:/Users/Staffinc/Downloads/dummy-pdf.pdf'),
      path.resolve('C:/Users/Staffinc/Downloads/dummy-pdf_2.pdf'),
    ]);
  await expect(page.locator("//span[normalize-space()='dummy-pdf.pdf']")).toBeVisible();
  await expect(page.locator("//span[normalize-space()='dummy-pdf_2.pdf']")).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-multipleattachment');
});

Then('User can delete uploaded file', async function () {
  await purchaseOrderPage.clickCreate();
  await page
    .locator('input[type="file"]')
    .setInputFiles([path.resolve('C:/Users/Staffinc/Downloads/dummy-pdf.pdf')]);
  await createPOPage.deletePOAttachment(1);
  await expect(page.locator("//span[normalize-space()='dummy-pdf.pdf']")).not.toBeVisible();
  await takeScreenshot(page, this, 'screenshot-deleteattachment');
});

Then('User search PO by Contract Number with a minimum input of 3 characters', async function () {
  await purchaseOrderPage.fillNamaKontrak('kon');
  await expect(purchaseOrderPage.suggestionDropdown).toBeVisible();
  await takeScreenshot(page, this, ' screenshot-poSuggestionContractNumber');
});

Then('User search PO by Vendor Name with a minimum input of 3 characters', async function () {
  await purchaseOrderPage.fillNamaVendor('ven');
  await expect(purchaseOrderPage.suggestionDropdown).toBeVisible();
  await takeScreenshot(page, this, ' screenshot-poSuggestionVendor');
});

Then('User search PO by PO Number with a minimum input of 3 characters', async function () {
  await purchaseOrderPage.fillNomorPO('po-');
  await expect(purchaseOrderPage.suggestionDropdown).toBeVisible();
  await takeScreenshot(page, this, ' screenshot-poSuggestionPO');
});

Then('User Check the data displayed by each role and {string}', async function (Category) {
  await page.waitForTimeout(1000);
  const categories = await purchaseOrderPage.getKategoriTexts();
  for (const status of categories) {
    expect(status.toLowerCase()).toContain(Category.toLowerCase());
  }
});

Then('User can add quantity for main and buffer product {string}', async function (contract) {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak(contract);
  await createPOPage.clickSubmit();
  await createPOPage.fillQtyProduk('5');
  await takeScreenshot(page, this, ' screenshot-addMainBufferProduct');
});

Then('User can check suggestion filter by Vendor Name at popup cari contract', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.fillNamaVendor('VEN');
  await expect(createPOPage.suggestionDropdown).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-poSuggestionVendorInPopup');
});

Then(
  'User can check suggestion filter by Contract number at popup cari contract',
  async function () {
    await purchaseOrderPage.clickCreate();
    await createPOPage.clickPilihKontrak();
    await createPOPage.fillNomorKontrak('KON');
    await expect(createPOPage.suggestionDropdown).toBeVisible();
    await takeScreenshot(page, this, 'screenshot-suggestionContractInPopup');
  }
);

Then('User can check Delivery Realization with no received data', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('KONTRAK-05102025-1231');
  await createPOPage.clickSubmit();
  await expect(createPOPage.btnDeliveryRealization).toBeDisabled();
  await takeScreenshot(page, this, ' screenshot-DeliveryRealizationDisabled');
});

Then('User can check Delivery Realization with one received data', async function () {
  await purchaseOrderPage.fillNomorPO('PO-data123');
  await createPOPage.clickSearch();
  await createPOPage.chooseIconView(1);
  await createPOPage.clickDelivery();
  await expect(createPOPage.rowPopupCariKontrak).toHaveCount(1);
  await page.waitForTimeout(500);
  await takeScreenshot(page, this, ' screenshot-DeliveryRealizationOneData');

  await createPOPage.clickBackDelivery();
  await expect(createPOPage.detailPOText).toBeVisible();
});

Then('User can check Delivery Realization with more than one received data', async function () {
  await purchaseOrderPage.fillNomorPO('PO-TERUS2');
  await createPOPage.clickSearch();
  await createPOPage.chooseIconView(1);
  await createPOPage.clickDelivery();
  await page.waitForTimeout(1000);
  const rows = page.locator('(//tbody)[3]/tr');
  const count = await rows.count();
  await expect(count).toBeGreaterThan(1);
  await takeScreenshot(page, this, ' screenshot-DeliveryRealizationMoreThanOne');
});

Then('User can approve data PO with {string} {string}', async function (contract, createBy) {
  await purchaseOrderPage.fillNomorPO(contract);
  await purchaseOrderPage.clickSearch();
  await page.waitForTimeout(500);
  await createPOPage.chooseIconView(1);
  await expect(page.locator(`//td[normalize-space()='${createBy}']`)).toBeVisible();
  await createPOPage.clickApprove();
  await takeScreenshot(page, this, 'screenshot-poApprove');
});

Then('User can reject data PO with {string} {string}', async function (contract, createBy) {
  await purchaseOrderPage.fillNomorPO(contract);
  await purchaseOrderPage.clickSearch();
  await page.waitForTimeout(500);
  await createPOPage.chooseIconView(1);
  await expect(page.locator(`//td[normalize-space()='${createBy}']`)).toBeVisible();
  await createPOPage.clickReject();
  await createPOPage.fillAlasan('test reject');
  await takeScreenshot(page, this, ' screenshot-poReject');
});

Then(
  'User {string} can check detail po page by each role, {string} and {string}',
  async function (roles, status, button) {
    if (roles === 'Vendor Pengadaan') {
      await purchaseOrderPage.choosePOCompletion(status);
      await purchaseOrderPage.clickSearch();
      await purchaseOrderPage.chooseIconView(1);
      await expect(page.locator(`//button[normalize-space()='${button}']`)).toBeVisible();
    } else {
      await purchaseOrderPage.chooseApprovalStatus(status);
      await purchaseOrderPage.clickSearch();
      await purchaseOrderPage.chooseIconView(1);
      await expect(page.locator(`//button[normalize-space()='${button}']`)).toBeVisible();
      await takeScreenshot(page, this, 'screenshot-detailPO');
    }
  }
);

Then('User can search without filter in popup Cari kontrak', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await page.waitForTimeout(1000);
  const rowCount = await createPOPage.getRowCount();
  expect(rowCount).toBeGreaterThan(50);
  await takeScreenshot(page, this, 'screenshot-DeliveryRealizationDisabled');
});

Then(
  'User search adendum {string} from main contract {string} and close page in popup Cari kontrak',
  async function (adendum, contract) {
    await purchaseOrderPage.clickCreate();
    await createPOPage.clickPilihKontrak();
    await createPOPage.fillNomorKontrak(adendum);
    await createPOPage.clickSearch();
    await createPOPage.clickExpandAdendum(contract);
    await createPOPage.selectAdendum(adendum);
    expect(page.locator("//input[@name='contractSelect']")).toBeChecked();
    await page.waitForTimeout(500);
    await takeScreenshot(page, this, 'screenshot-DeliveryRealizationDisabled');

    await createPOPage.clickCancelPopup();
  }
);

Then('User search contract filter by vendor name in popup Cari kontrak', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.fillNamaVendor('VISIONET PENGADAAN');
  await createPOPage.clickSearch();
  const statuses = await createPOPage.getNamaVendorTexts();
  for (const status of statuses) {
    expect(status.toLowerCase()).toContain('VISIONET PENGADAAN'.toLowerCase());
  }
  await takeScreenshot(page, this, 'screenshot-DeliveryRealizationDisabled');
});

Then('User search contract filter by contract number in popup Cari kontrak', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.fillNomorKontrak('KONTRAK-05102025-2504');
  await createPOPage.clickSearch();
  await expect(page.locator('td:nth-child(3)')).toContainText('KONTRAK-05102025-2504');

  await takeScreenshot(page, this, 'screenshot-DeliveryRealizationDisabled');
});

Then('User search contract filter by start date in popup Cari kontrak', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickStartDate();
  await createPOPage.chooseDate('Agustus', 5, 2025);
  await createPOPage.clickSearch();

  const dateCells = await page.locator('td:nth-child(5)').allTextContents();
  for (const date of dateCells) {
    expect(date).toContain('5 Agustus 2025');
  }

  await takeScreenshot(page, this, ' screenshot-DeliveryRealizationDisabled');
});

Then('User search contract filter by end date in popup Cari kontrak', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickEndDate();
  await createPOPage.chooseDate('Agustus', 20, 2025);
  await createPOPage.clickSearch();

  const dateCells = await page.locator('td:nth-child(6)').allTextContents();
  for (const date of dateCells) {
    expect(date).toContain('20 Agustus 2025');
  }

  await takeScreenshot(page, this, ' screenshot-DeliveryRealizationDisabled');
});

Then(
  'User search contract filter by Start date - end date in popup Cari kontrak',
  async function () {
    await purchaseOrderPage.clickCreate();
    await createPOPage.clickPilihKontrak();
    await createPOPage.clickStartDate();
    await createPOPage.chooseDate('Agustus', 1, 2025);
    await createPOPage.clickEndDate();
    await createPOPage.chooseDate('Agustus', 15, 2025);
    await createPOPage.clickSearch();
    const dateCells1 = await page.locator('td:nth-child(5)').allTextContents();
    for (const date of dateCells1) {
      expect(date).toContain('1 Agustus 2025');
    }

    const dateCells2 = await page.locator('td:nth-child(6)').allTextContents();
    for (const date of dateCells2) {
      expect(date).toContain('15 Agustus 2025');
    }

    await takeScreenshot(page, this, ' screenshot-DeliveryRealizationDisabled');
  }
);

Then('User search contract using all filter in popup Cari kontrak', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickStartDate();
  await createPOPage.chooseDate('Oktober', 4, 2025);
  await createPOPage.clickEndDate();
  await createPOPage.chooseDate('November', 29, 2025);
  await createPOPage.fillNomorKontrak('KTR-BUFFER');
  await createPOPage.fillNamaVendor('cashlez Pengadaan');
  await createPOPage.clickSearch();

  await expect(page.locator('td:nth-child(3)')).toContainText('KTR-BUFFER');
  await expect(page.locator('td:nth-child(4)')).toContainText('cashlez Pengadaan');

  await takeScreenshot(page, this, 'screenshot-DeliveryRealizationDisabled');
});

Then('User can click icon x and cancel button in popup confirmation', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-AUTOMATE-TEST-001');
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('KONTRAK-AUTOMATE-111');
  await createPOPage.clickSubmit();
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDate();
  await createPOPage.chooseDate('Oktober', 1, 2025);
  await page.waitForTimeout(1000);
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Oktober', 2, 2025);
  await createPOPage.fillQtyProduk('5');
  await createPOPage.clickCreate();
  await createPOPage.clickCancelPopupConfirmation();
  await expect(createPOPage.createPOText).toBeVisible();
  await createPOPage.clickCreate();
  await createPOPage.clickIconXPopupConfirmation();
  await expect(createPOPage.createPOText).toBeVisible();

  await takeScreenshot(page, this, ' screenshot-clickCancelAndIconX');
});

Then('User can re-create purchase order', async function () {
  await purchaseOrderPage.fillNomorPO('PO-BARU-TERUS');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconView(1);
  await createPOPage.clickRecreate();
  await createPOPage.fillNomorPO('PO-BARU-TERUS.2');
  await createPOPage.resetQtyMainProduct();
  await createPOPage.fillQtyProduk('5');
  await createPOPage.clickCreate();
  await createPOPage.clickSave();

  await purchaseOrderPage.fillNomorPO('PO-BARU-TERUS.2');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconView(1);
  await expect(page.locator('(//tbody)[2]/tr[1]/td[3]')).toContainText('Re-Create');

  await takeScreenshot(page, this, 'screenshot-DeliveryRealizationDisabled');
});

Then('User can click PO Reference button in create purchase order page', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-AUTOMATE-TEST-001');
  await createPOPage.clickPilihKontrak();

  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('KONTRAK-04102025-1762');
  await createPOPage.clickSubmit();

  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    createPOPage.clickPoReferenceButton(),
  ]);
  this.poTab = newPage;
  await this.poTab.waitForLoadState();
  const currentUrl = this.poTab.url();
  expect(currentUrl).toContain(
    'https://tst.yokke.co.id:3524/inbound-inventory/purchase-order?contractNumber=KONTRAK-04102025-1762'
  );
  await page.waitForTimeout(1000);
  await takeScreenshot(this.poTab, this, 'screenshot-popup-opened');
});

Then('User cannot click DO Reference button in create purchase order page', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('KONTRAK-04102025-6421');
  await createPOPage.clickSubmit();
  await expect(createPOPage.doReference).toBeDisabled();

  await takeScreenshot(page, this, ' screenshot-doReferenceFromCreatePO');
});

Then('User can click PO Reference button in detail purchase order page', async function () {
  await purchaseOrderPage.fillNomorPO('PO-JAYA-2');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconViewByPOName('PO-JAYA-2');
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    createPOPage.clickPoReferenceButton(),
  ]);
  this.poTab = newPage;
  await this.poTab.waitForLoadState();
  const currentUrl = this.poTab.url();
  expect(currentUrl).toContain('KONTRAK-BERKAH-JAYA-2');
  await page.waitForTimeout(1000);
  await takeScreenshot(this.poTab, this, 'screenshot-poReferenceFromDetailPO');
});

Then('User can click DO Reference button in detail purchase order page', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-08-SN-GABUNGAN-01');

  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    createPOPage.clickDoReferenceButton(),
  ]);
  await page.waitForTimeout(2000);

  this.poTab = newPage;
  await this.poTab.waitForLoadState();
  const currentUrl = this.poTab.url();
  expect(currentUrl).toContain(
    'https://tst.yokke.co.id:3524/inbound-inventory/delivery-order?poNumber='
  );
  const rowCount = await this.poTab.locator('tbody tr').count();
  expect(rowCount).toBeGreaterThan(0);

  await takeScreenshot(this.poTab, this, 'screenshot-poReferenceFromCreatePO');
});

Then('User can click DO+ button in detail purchase order page', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-08-SN-GABUNGAN-01');
  await createPOPage.clickCreateDOButton();

  await expect(page).toHaveURL(
    'https://tst.yokke.co.id:3524/inbound-inventory/delivery-order/create'
  );
  await takeScreenshot(page, this, 'screenshot-clickDOInPOPage');
});

Then('User cannot input PO number exceeds the maximum character length', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO(
    'SADASDASDASDASDASDASADASDASDASDASDASDASADASDASDASDASDASDASADASDASDASDASDASDASADASDASDASDASDASDASADASD'
  );
  await expect(createPOPage.errMaxLength100).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-poNumberMaximumCharacter');
});

Then(
  'User input vendor name and contract number less than 3 characters in popup Cari kontrak',
  async function () {
    await purchaseOrderPage.clickCreate();
    await createPOPage.clickPilihKontrak();
    await createPOPage.fillNamaVendor('VE');
    await expect(createPOPage.suggestionDropdown).not.toBeVisible();
    await createPOPage.fillNomorKontrak('KO');
    await expect(createPOPage.suggestionDropdown).not.toBeVisible();

    await takeScreenshot(
      page,
      this,
      'screenshot-inputVendorAndContractLessThan3InPopupCariKontrak '
    );
  }
);

Then('User cannot approve {string} that are not made by their staff', async function (poName) {
  await purchaseOrderPage.fillNomorPO(poName);
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconViewByPOName(poName);
  await expect(createPOPage.btnApprove).not.toBeVisible();
  await takeScreenshot(page, this, 'screenshot-cannotApproveByOtherUser');
});

Then('User cannot upload file attachments in formats other than PDF', async function () {
  await purchaseOrderPage.clickCreate();
  await page
    .locator('input[type="file"]')
    .setInputFiles([path.resolve('C:/Users/Staffinc/Downloads/SO result Detail.csv')]);
  await expect(createPOPage.errFileFormat).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-cannotUploadFileOtherThanPDF');
});

Then('User cannot Upload file attachments with a size more than 1 MB', async function () {
  await purchaseOrderPage.clickCreate();
  await page
    .locator('input[type="file"]')
    .setInputFiles([
      path.resolve('C:/Users/Staffinc/Downloads/Cucumber Feature Report-16-Agustus-2025.pdf'),
    ]);
  await expect(createPOPage.errMaxFileSize).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-cannotUploadFileMoreThan1MB');
});

Then("User can select a date in the PO Created Date field before today's date", async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.fillNomorKontrak('Kontrak baru 5');
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('Kontrak baru 5');
  await createPOPage.clickSubmit();
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDate();
  await createPOPage.chooseDate('Februari', 17, 2025);
  await expect(createPOPage.createDate).toHaveValue('2025-02-17');
  await takeScreenshot(page, this, 'screenshot-createDateBefore');
});

Then("User can select a date in the Expected date field before today's date", async function () {
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Maret', 20, 2025);
  await expect(createPOPage.expectedDate).toHaveValue('2025-03-20');

  await takeScreenshot(page, this, 'screenshot-expectedDateBefore');
});

Then('User leave the date blank in the Expected arrival date field', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-TESTING-001');
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('Kontrak baru 5');
  await createPOPage.clickSubmit();
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDate();
  await createPOPage.chooseDate('Agustus', 10, 2025);
  await createPOPage.fillCatatan('Testing leave expected arrival date blank');
  await createPOPage.fillQtyProduk('10');
  await expect(createPOPage.btnCreate).toBeDisabled();
  await takeScreenshot(page, this, 'screenshot-poBlankInputExpectedArrivalDate');
});

Then(
  'User leave the Contract Number field blank on the Create Purchase Order page',
  async function () {
    await purchaseOrderPage.clickCreate();
    await createPOPage.fillNomorPO('PO-TESTING-001');
    await createPOPage.clickCreateDate();
    await createPOPage.chooseDate('Agustus', 12, 2025);
    await createPOPage.clickExpectedDate();
    await createPOPage.chooseDate('Agustus', 17, 2025);
    await createPOPage.fillCatatan('Testing leave contract number blank');
    await expect(createPOPage.btnCreate).toBeDisabled();

    await takeScreenshot(page, this, 'screenshot-poBlankInputContractNumber');
  }
);

Then('User leave the Qty field empty', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-TESTING-001');
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('Kontrak baru 5');
  await createPOPage.clickSubmit();
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDate();
  await createPOPage.chooseDate('Agustus', 10, 2025);
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Agustus', 17, 2025);
  await createPOPage.fillCatatan('Testing invalid data in Qty field');
  await expect(createPOPage.btnCreate).toBeDisabled();
  await takeScreenshot(page, this, 'screenshot-poQtyFieldEmpty');
});

Then('User input non-numeric characters into the Qty field', async function () {
  await await createPOPage.fillQtyProduk('apaaja');
  await expect(createPOPage.qty).toHaveValue('0');
  await takeScreenshot(page, this, 'screenshot-inputNonNumbericQTYField');
});

Then(
  'User input a value into the Qty field that is greater than the Qty Available',
  async function () {
    await createPOPage.fillQtyProduk('30000');
    await expect(createPOPage.errMaxQty).toBeVisible();
    await takeScreenshot(page, this, 'screenshot-poQtyGreaterThanQtyAvailable');
  }
);

Then('User click submit button without filter in popup Cari Contract', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSubmit();
  await expect(createPOPage.createPOText).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-poClickSubmitWithoutFilter');
});

Then('User fill all qty in first batch', async function () {
  await purchaseOrderPage.clickCreate();
  await createPOPage.fillNomorPO('PO-TESTING-001');
  await createPOPage.clickPilihKontrak();
  await createPOPage.clickSearch();
  await createPOPage.selectKontrak('Kontrak baru 5');
  await createPOPage.clickSubmit();
  await page.waitForTimeout(500);

  await createPOPage.clickCreateDate();
  await createPOPage.chooseDate('Agustus', 4, 2025);
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Agustus', 17, 2025);
  await createPOPage.fillQtyProduk('10');

  await takeScreenshot(page, this, 'screenshot-fillAllQtyInFirstBatch');
});

Then('User Fill all Qty fields with value 0 in the new batch', async function () {
  await createPOPage.clickAddBatch();
  await createPOPage.clickExpectedDate();
  await createPOPage.chooseDate('Agustus', 30, 2025);
  await createPOPage.fillQtyProduk('0');
  await expect(createPOPage.btnCreate).toBeDisabled();
  await takeScreenshot(page, this, 'screenshot-poFillAllQtyWithZero');
});
Then(
  'User click PO Reference button - no PO has been created for the selected Contract number',
  async function () {
    await purchaseOrderPage.clickCreate();
    await createPOPage.clickPilihKontrak();
    await createPOPage.clickSearch();
    await createPOPage.selectKontrak('KONTRAK-04102025-1762');
    await createPOPage.clickSubmit();
    const [newPage] = await Promise.all([
      page.waitForEvent('popup'),
      createPOPage.clickPoReferenceButton(),
    ]);
    this.poTab = newPage;
    await this.poTab.waitForLoadState();
    const noResultDataLocator = this.poTab.locator("//td[text()='Tidak ada data.']");
    await expect(noResultDataLocator).toBeVisible();
    await takeScreenshot(this.poTab, this, 'screenshot-clickPOReferenceNOPOcreated');
  }
);

Then(
  'User click the DO Reference button - no DO has been created for the selected PO number',
  async function () {
    await purchaseOrderPage.chooseIconViewByPOName('PO-SENIN-BA-001');
    const [newPage] = await Promise.all([
      page.waitForEvent('popup'),
      createPOPage.clickDoReferenceButton(),
    ]);
    this.poTab = newPage;
    await this.poTab.waitForLoadState();
    await this.poTab.waitForTimeout(1000);
    const noResultDataLocator = this.poTab.locator(
      "//div[normalize-space(text())='Tidak ada data.']"
    );
    await expect(noResultDataLocator).toBeVisible();
    await takeScreenshot(page, this, 'screenshot-clickDOReferenceNODOcreated');
  }
);

Then('User reject approval purchase order without input Reason field', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO002-INVSTAFF');
  await createPOPage.clickReject();
  await expect(createPOPage.btnTolak).toBeDisabled();
  await takeScreenshot(page, this, 'screenshot-poRejectWithoutReason');
});

Then('User can open Delivery Order page', async function () {
  await expect(page.locator('(//tbody)[1]')).toBeVisible();
  await expect(deliveryOrderPage.namaVendor).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-openDO');
});

Then('Vendor {string} can open Delivery Order page', async function (roles) {
  await expect(page.locator('(//tbody)[1]')).toBeVisible();
  await page.waitForTimeout(1000);
  const vendorTexts = await deliveryOrderPage.getNamaVendorTexts();
  if (roles === 'Vendor Admin Pengadaan') {
    await expect(vendorTexts).toContain('VISIONET PENGADAAN');
  } else if (roles === 'Vendor Testing') {
    await expect(vendorTexts).toContain('Vendor Testing');
  } else {
    throw new Error('Nama vendor belum terdaftar');
  }
  await takeScreenshot(page, this, 'screenshot-vendorAdminOpenDO');
});

Then('User open Delivery Order page - no data in list', async function () {
  await deliveryOrderPage.fillNomorPO('ABCDEFG');
  await deliveryOrderPage.clickSearch();
  await deliveryOrderPage.deleteField();
  await expect(deliveryOrderPage.noResultData).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-noDataInDO');
});

Then('User can access Detail Delivery Order page', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-TIDAK-SN-001');
  await expect(deliveryOrderPage.detailDeliveryOrderText).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-userAccessDetailDO');
});

Then('User can click button Create DO', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-NO-SN-01');
  await createPOPage.clickCreateDOButton();
  await expect(deliveryOrderPage.buatDeliveryOrderText).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-vendorAdminClickBtnDO');
});

Then('User click cancel in Create Delivery Order page', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-NO-SN-01');
  await createPOPage.clickCreateDOButton();
  await createDOPage.clickCancel();
  await expect(createPOPage.detailPOText).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-vendorAdminclickCancelDO');
});
Then('User can receive delivery order', async function () {
  await deliveryOrderPage.fillNomorDO('PO-NOBARCODE-NOSN-3');
  await deliveryOrderPage.clickSearch();
  await deliveryOrderPage.chooseIconViewByDOName('PO-NOBARCODE-NOSN-3');
  await deliveryOrderPage.clickReceive();
  await expect(deliveryOrderPage.popupConfirmation).toBeVisible();
  // await deliveryOrderPage.clickTerima();
  // await expect(deliveryOrderPage.statusReceive).toBeVisible();
  // await expect(
  //   page.locator("//button[normalize-space(text())='Validate']")
  // ).toBeEnabled();
  await takeScreenshot(page, this, 'screenshot-userReceiveDO');
});

Then('User can click cancel in popup confirmation Status DO On Delivery', async function () {
  await deliveryOrderPage.chooseDOStatus('On Delivery');
  await deliveryOrderPage.clickSearch();
  await deliveryOrderPage.chooseIconViewByDOName('DO-RETURN-TERUS-02-1');
  await deliveryOrderPage.clickReceive();
  await expect(deliveryOrderPage.popupConfirmation).toBeVisible();
  await deliveryOrderPage.clickBatal();
  await expect(deliveryOrderPage.popupConfirmation).not.toBeVisible();

  await takeScreenshot(page, this, 'screenshot-cancelStatusOnDelivery');
});

Then('User can click back button in Detail Delivery Order page', async function () {
  await deliveryOrderPage.chooseDOStatus('On Delivery');
  await deliveryOrderPage.clickSearch();
  await deliveryOrderPage.chooseIconViewByDOName('DO-RETURN-TERUS-02-1');
  await page.waitForTimeout(500);
  await deliveryOrderPage.clickBack();
  await expect(deliveryOrderPage.deliveryOrderText).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-backStatusOnDelivery');
});

Then('User can check the type of product that can input received directly', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-TIDAK-SN-001');
  await expect(deliveryOrderPage.btnSubmit).toBeDisabled();
  await expect(deliveryOrderPage.qtyReceivedField).toBeEnabled();
  await expect(deliveryOrderPage.statusReceive).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-inputReceived');
});

Then(
  'User check SN scan validation is mandatory for products with a filled quantity',
  async function () {
    await deliveryOrderPage.chooseIconViewByDOName('AAAA');
    await page.locator("(//div[@class='relative z-index']//input)[2]").fill('2');
    await expect(deliveryOrderPage.btnSubmit).toBeEnabled();
    await expect(deliveryOrderPage.qtyReceivedField).toBeDisabled();
    await expect(deliveryOrderPage.statusReceive).toBeVisible();
    await page.waitForTimeout(5000);
    await takeScreenshot(page, this, 'screenshot-checkSNValidation');
  }
);

Then('User check system validates DO status to enable Received Qty input', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-TIDAK-SN-001');
  await expect(deliveryOrderPage.detailDeliveryOrderText).toBeVisible();
  await expect(deliveryOrderPage.qtyReceivedField).toBeEnabled();

  await takeScreenshot(page, this, 'screenshot-validatesDOStatus');
});

Then('User Validation for the QTY field on PO if the value displayed is 0', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('AAAA');
  await expect(page.locator('//tbody/tr[1]/td[7]')).toHaveText('-');

  await takeScreenshot(page, this, 'screenshot-validateQTYDisplay0');
});

Then('User check Product delivery qty 0', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-KHUSUS-05');
  await page.waitForTimeout(500);

  await createPOPage.clickCreateDOButton();
  await createDOPage.fillDeliveryQty(1, '0');
  await expect(createDOPage.btnSubmit).toBeDisabled();

  await takeScreenshot(page, this, 'screenshot-checkProductDeliveryQty0');
});

Then('User check input Delivery Qty, no Serial SN', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-NO-SN-01');
  await createPOPage.clickCreateDOButton();
  await expect(createDOPage.deliveryQty).toBeEnabled();
  await takeScreenshot(page, this, 'screenshot-noSerialSN');
});

Then('User check input delivery Qty, Barcode Available', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-SENIN-BA-001');
  await createPOPage.clickCreateDOButton();
  await expect(createDOPage.deliveryQty).toBeEnabled();
  await takeScreenshot(page, this, 'screenshot-barcodeAvailable');
});

Then('User check input Delivery Qty, Serial number Available', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-SENIN-SN-001');
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDOButton();
  await expect(createDOPage.iconUploadSN).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-snAvailable');
});

Then(
  'User verify the received qty field in manual input, the condition is that it does not have SN and no barcode',
  async function () {
    await deliveryOrderPage.chooseIconViewByDOName('DO-TIDAK-SN-001');
    await page.waitForTimeout(500);
    await deliveryOrderPage.fillreceivedQty('2');
    await expect(deliveryOrderPage.btnSubmit).toBeEnabled();

    await takeScreenshot(page, this, 'screenshot-noSNAndNoBarcode');
  }
);

Then('User check click the Validate button, serial number available', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-CTR-ALL-SN-YES-1');
  await deliveryOrderPage.clickValidate();
  await page.waitForTimeout(500);
  expect(page).toHaveURL('https://tst.yokke.co.id:3524/inbound-inventory/delivery-order/validate');
  await expect(page.locator("(//input[@value='Matched'])[1]")).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-clickValidateButtonSerialNumber');
});

Then('User click the Validate button, barcode available', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-BARCODE-002');
  await deliveryOrderPage.clickValidate();
  await page.waitForTimeout(500);
  expect(page).toHaveURL('https://tst.yokke.co.id:3524/inbound-inventory/delivery-order/validate');
  await expect(deliveryOrderPage.quantityProductText).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-clickValidateButtonBarcode');
});

Then(
  'User input Non-Number Characters in the Received Qty Field, does not have SN and BA barcode',
  async function () {
    await deliveryOrderPage.chooseIconViewByDOName('DO-TIDAK-SN-001');
    await page.waitForTimeout(1000);
    await deliveryOrderPage.fillreceivedQty('ABCD');
    await page.waitForTimeout(1000);

    await expect(deliveryOrderPage.qtyReceivedField).toHaveValue('0');
    await takeScreenshot(page, this, 'screenshot-inputNonNumberInReceivedQTYField');
  }
);

Then('User input Received Qty > Delivery Qty, does not have SN and BA barcode', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-TIDAK-SN-001');
  await page.waitForTimeout(1000);
  await deliveryOrderPage.fillreceivedQty('5000');
  await page.waitForTimeout(1000);

  await expect(deliveryOrderPage.qtyReceivedField).toHaveValue('5.000');
  await expect(deliveryOrderPage.btnSubmit).toBeEnabled();
  await takeScreenshot(page, this, 'screenshot-inputReceivedQtyGreaterThanDeliveryQty');
});
Then('User click Cancel in the DO Validation Modal', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-NOBARCODE-NOSN-2');
  await deliveryOrderPage.fillreceivedQty('2');
  await page.waitForTimeout(1000);
  await deliveryOrderPage.clickSubmit();
  await expect(deliveryOrderPage.validationSummaryPopup).toBeVisible();
  await deliveryOrderPage.clickCancel();
  await expect(deliveryOrderPage.validationSummaryPopup).not.toBeVisible();

  await takeScreenshot(page, this, 'screenshot-clickCancelInDOValidationModal');
});

Then('User click Save without any SN being scanned', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-all-sn-yes');
  await deliveryOrderPage.clickValidate();
  await expect(deliveryOrderPage.btnSimpan).toBeDisabled();
  await expect(page.locator("(//td[@class='text-center py-4'])[1]")).toHaveText(
    'No data available'
  );
  await takeScreenshot(page, this, 'screenshot-clickSaveWithoutSNScanning');
});

Then('User check DO Validation Process Without Scanning', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-NOBARCODE-NOSN-2');
  await deliveryOrderPage.fillreceivedQty('5');
  await page.waitForTimeout(2000);
  let receivedQty = await deliveryOrderPage.qtyReceivedField.inputValue();
  await deliveryOrderPage.clickSubmit();
  let qtyInValidationSummary = await page
    .locator("(//td[@class='border p-2']/following-sibling::td)[1]")
    .textContent();
  await expect(deliveryOrderPage.validationSummaryPopup).toBeVisible();
  await expect(receivedQty).toBe(qtyInValidationSummary);
  await expect(deliveryOrderPage.QtyValidationSummaryUnmatch).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-checkDOWithoutScanniong');
});

Then('User check DO Validation Summary - Submit Validation Success', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-NOBARCODE-NOSN-2');
  await page.waitForTimeout(1000);
  await deliveryOrderPage.fillreceivedQty('2');
  await deliveryOrderPage.clickSubmit();
  await expect(deliveryOrderPage.validationSummaryPopup).toBeVisible();
  // await deliveryOrderPage.clickConfirm();

  await takeScreenshot(page, this, 'screenshot-checkDOValidationSummary-submitValidationSuccess ');
});

Then(
  'User check DO SN Validation Summary - Submit Without Performing Any Validation',
  async function () {
    await deliveryOrderPage.chooseIconViewByDOName('DO-all-sn-yes');
    await page.waitForTimeout(1000);

    await expect(deliveryOrderPage.btnSubmit).toBeDisabled();

    await takeScreenshot(
      page,
      this,
      'screenshot-checkSNValidationSumarryWithoutPerformingAnyValidation '
    );
  }
);

Then(
  'User check DO SN Validation Summary - Click Cancel on the Validation Summary Popup',
  async function () {
    await deliveryOrderPage.chooseIconViewByDOName('DO-SN-BARCODE');
    await deliveryOrderPage.fillreceivedQty2('2');
    await expect(deliveryOrderPage.btnSubmit).toBeEnabled();
    await deliveryOrderPage.clickSubmit();
    await expect(deliveryOrderPage.validationSummaryPopup).toBeVisible();
    await deliveryOrderPage.clickCancel();
    await expect(deliveryOrderPage.validationSummaryPopup).not.toBeVisible();

    await takeScreenshot(page, this, 'screenshot-clickCancelOnSNValidationSummaryPopup');
  }
);

Then('User check DO SN Validate - Submit DO that has been previously submitted', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DATA-TESTING-DO-01-SN');
  await page.waitForTimeout(1000);
  await expect(deliveryOrderPage.btnSubmit).not.toBeVisible();
  await expect(deliveryOrderPage.btnBack).toBeEnabled();

  await takeScreenshot(
    page,
    this,
    'screenshot-checkSNValidateSubmitDOThatHasBeenPreviouslySubmitted '
  );
});

Then(
  'User check DO SN Validation Summary - Ensure the Information in the Validation Summary Popup is Accurate',
  async function () {
    await deliveryOrderPage.chooseIconViewByDOName('DO019234');
    await deliveryOrderPage.clickSubmit();
    const receivedQty = await deliveryOrderPage.qtyReceivedField.inputValue();
    const receivedQty2 = await deliveryOrderPage.qtyReceivedField2.inputValue();
    const qty1InValidationSummary = await page
      .locator("(//td[@class='border p-2']/following-sibling::td)[1]")
      .textContent();
    const qty2InValidationSummary = await page
      .locator("(//td[@class='border p-2']/following-sibling::td)[3]")
      .textContent();
    await expect(receivedQty).toBe(qty1InValidationSummary);
    await expect(receivedQty2).toBe(qty2InValidationSummary);

    await takeScreenshot(
      page,
      this,
      'screenshot-checkSNValidationSummaryEnsureTheInformationInTheValidationSummaryPopup '
    );
  }
);

Then('User Validation button validation summary to be enable', async function () {
  await deliveryOrderPage.fillNomorDO('DO-GABUNGAN-005-DO-RETURN');
  await deliveryOrderPage.clickSearch();
  await deliveryOrderPage.chooseIconViewByDOName('DO-GABUNGAN-005-DO-RETURN');
  await expect(deliveryOrderPage.btnValidationSummary).toBeEnabled();
  await deliveryOrderPage.clickValidationSummary();
  await takeScreenshot(page, this, 'screenshot-validationButtonValidationSummaryEnable');
});

Then('User Validate the List SN button to be enable', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-SENIN-SN-001');
  await expect(deliveryOrderPage.btnListSN).toBeEnabled();
  await deliveryOrderPage.clickListSN();
  await expect(deliveryOrderPage.serialNumberListText).toBeVisible();
  await deliveryOrderPage.clickDropdownListSN();
  await expect(deliveryOrderPage.valueDropdownListSN).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-userValidateTheListSNButtonToBeEnable');
});

Then(
  'User validate button BA Reference selected by the user with {string} and {string}',
  async function (status, doNumber) {
    await deliveryOrderPage.chooseDOStatus(status);
    await deliveryOrderPage.fillNomorDO(doNumber);
    await deliveryOrderPage.clickSearch();
    await deliveryOrderPage.chooseIconViewByDOName(doNumber);
    await expect(deliveryOrderPage.btnBAReference).toBeEnabled();

    const [newPage] = await Promise.all([
      page.waitForEvent('popup'),
      deliveryOrderPage.clickBAReference(),
    ]);
    this.poTab = newPage;
    await this.poTab.waitForLoadState();
    await page.waitForTimeout(1000);
    // Ambil elemen yang berisi teks "No data available"
    const noDataAvailableText = this.poTab.locator('text=No data available');

    if (status === 'Received' || status === 'On Delivery') {
      await expect(noDataAvailableText).toBeVisible(); // pastikan muncul
    } else {
      await expect(noDataAvailableText).toHaveCount(0); // pastikan tidak ada
    }

    const currentUrl = this.poTab.url();
    expect(currentUrl).toContain('berita-acara');
    await takeScreenshot(this.poTab, this, 'screenshot-validateBAReferenceByRoleAndDONumber');
  }
);

Then('User validation button validation summary to be enable', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-BARCODE-ADA');
  await deliveryOrderPage.fillreceivedQty2('1');
  await expect(deliveryOrderPage.btnSubmit).toBeEnabled();
  await deliveryOrderPage.clickSubmit();
  await expect(deliveryOrderPage.validationSummaryPopup).toBeVisible();
  // await deliveryOrderPage.clickConfirm();
  await takeScreenshot(page, this, 'screenshot-validationButtonValidationSummaryEnable');
});

Then('User validation view if DO Status = SN Validated', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-TERUS2-KOMBINASI-01');
  await expect(deliveryOrderPage.btnValidationSummary).toBeEnabled();
  await deliveryOrderPage.clickValidationSummary();
  const allowedValues = ['Matched', 'Not Found'].map((v) => v.trim().toLowerCase());
  await page.waitForTimeout(500);
  const statuses = await deliveryOrderPage.getResultTexts();
  for (const status of statuses) {
    expect(
      allowedValues.some((val) => status.trim().toLowerCase() === val),
      `Nilai "${status}" tidak valid`
    ).toBeTruthy();
  }

  await takeScreenshot(page, this, 'screenshot-userValidateTheListSNButtonToBeEnable');
});

Then(
  'User click the validation summary button if there is a product that is different from the delivery one',
  async function () {
    await deliveryOrderPage.chooseIconViewByDOName('DO-TERUS2-KOMBINASI-01');
    await expect(deliveryOrderPage.btnBAReference).toBeEnabled();

    const [newPage] = await Promise.all([
      page.waitForEvent('popup'),
      deliveryOrderPage.clickBAReference(),
    ]);
    this.poTab = newPage;
    await this.poTab.waitForLoadState();
    await page.waitForTimeout(1000);
    const btnCreateDO = await this.poTab.locator("//button[normalize-space()='Create DO +']");
    const BAReturnText = await this.poTab.locator("//td[normalize-space(text())='BA Return']");
    await expect(btnCreateDO).toBeVisible();
    await expect(BAReturnText).toBeVisible();
    await takeScreenshot(page, this, 'screenshot-validateBAReferenceByRoleAndDONumber');
  }
);

Then('User validation of the DO created field displayed and DO Status', async function () {
  await deliveryOrderPage.clickNextPage();
  await page.waitForTimeout(1000);
  await expect(page.locator('tbody tr td:nth-child(4)')).toHaveCount(50);
  await expect(page.locator('//tbody/tr/td[6]')).toHaveCount(50);

  const statuses = await deliveryOrderPage.getDOStatusAllLocator();
  // Pastikan minimal 1 status mengandung "On Delivery"
  const adaOnDelivery = statuses.some((status) => status.toLowerCase().includes('on delivery'));
  await expect(adaOnDelivery, 'Tidak ada status yang mengandung "On Delivery"').toBeTruthy();

  await takeScreenshot(page, this, 'screenshot-validateDOCreatedAndDOStatusDisplayed');
});

Then(
  'User validation of the DO category table column field that appears when opened by {string} users',
  async function (role) {
    await page.waitForTimeout(1000);
    const statuses = await deliveryOrderPage.getDOKategoriAllLocator();
    for (const statusElement of statuses) {
      if (role === 'Inventory Leader') {
        await expect(statusElement.toLowerCase()).toContain('incoming');
      } else {
        await expect(statusElement.toLowerCase()).toContain('outgoing');
      }
    }

    await takeScreenshot(page, this, 'screenshot-validateDOCategoryByRole');
  }
);

Then('User Create new DO', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-NOSN-NOBARCODE-2');
  await createPOPage.clickCreateDOButton();
  await expect(createDOPage.iconUploadSN).toBeVisible();
  await createDOPage.clickUploadSN(1);

  await takeScreenshot(page, this, 'screenshot-createNewDO');
});

Then('User validation of remaining fulfillment column is automatically filled', async function () {
  await deliveryOrderPage.fillNomorDO('DO-SN-ADA-NIH-2');
  await deliveryOrderPage.clickSearch();
  await deliveryOrderPage.chooseIconViewByDOName('DO-SN-ADA-NIH-2');
  const remainingFullfilmentQty = await page
    .locator("//table[contains(@class,'w-full text-sm')]/tbody[1]/tr[1]/td[8]")
    .textContent();
  const Qty = await page
    .locator("//table[contains(@class,'w-full text-sm')]/tbody[1]/tr[1]/td[7]")
    .textContent();
  const deliveryQty = await page
    .locator("//table[contains(@class,'w-full text-sm')]/tbody[1]/tr[1]/td[9]")
    .textContent();
  const resultQty = Qty - deliveryQty;
  await expect(remainingFullfilmentQty).toBe(String(resultQty));
  await takeScreenshot(page, this, 'screenshot-remainingFulfillmentQtyAutomaticallyFilled');
});

Then('User verify upload SN from {string}', async function (poNumber) {
  await purchaseOrderPage.chooseIconViewByPOName(poNumber);
  await page.waitForTimeout(500);
  await createPOPage.clickCreateDOButton();
  if (poNumber === 'PO-KHUSUS-05') {
    await expect(createDOPage.iconUploadSN).not.toBeVisible();
  } else {
    await expect(createDOPage.iconUploadSN).toBeVisible();
    await createDOPage.clickUploadSN(1);
    await createDOPage.clickCancelPopupSN();
    await expect(createDOPage.popupSerialNumber).not.toBeVisible();
  }

  await takeScreenshot(page, this, 'screenshot-verifyUploadSNFromPO');
});

Then('User can validate confirm button enabled', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-SENIN-SN-001');
  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(2000);
  await createDOPage.clickUploadSN(1);
  await expect(createDOPage.popupSerialNumber).toBeVisible;
  await page
    .locator('input[type="file"]')
    .setInputFiles([path.resolve('C:/Users/Staffinc/Downloads/listSN_Dummy.xlsx')]);
  await expect(page.locator("//p[normalize-space()='Upload success']")).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-userValidateTheListSNButtonToBeEnable');
});

Then('User click confirm button', async function () {
  await createDOPage.clickConfirmButton();
  await takeScreenshot(page, this, 'screenshot-clickConfirmButtonDoPage');
});

Then('User click cancel button in create DO page', async function () {
  await createDOPage.clickUploadSN(1);
  await createDOPage.clickCancelPopupSN();

  await takeScreenshot(page, this, 'screenshot-cancelButtonInCreateDOPage');
});

Then(
  'User validation of the DO status field that is displayed when a delivery order is submitted with the received button',
  async function () {
    await takeScreenshot(
      page,
      this,
      'screenshot-doStatusDisplayedWhenDeliveryOrderHasBeenSubmitted '
    );
  }
);

Then(
  'User validation field DO status that is displayed when the Delivery order has been validated does not have SN',
  async function () {
    await takeScreenshot(
      page,
      this,
      'screenshot-doSTatusDisplayedWhenDeliveryOrderHasBeenValidatedNotHaveSN '
    );
  }
);

Then('User can click download button without filter', async function () {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    deliveryOrderPage.clickDownload(),
  ]);

  const resultDir = path.resolve(__dirname, '../download-results-filter-DO');
  if (!fs.existsSync(resultDir)) {
    fs.mkdirSync(resultDir);
  }
  // Simpan file hasil download ke folder
  const fileName = await download.suggestedFilename();
  const downloadPath = path.join(resultDir, fileName);
  await download.saveAs(downloadPath);

  const csvContent = fs.readFileSync(downloadPath, 'utf-8');
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  });

  expect(records.length).toBeGreaterThan(50);

  await takeScreenshot(page, this, 'screenshot-donwloadDOWithoutFilter');
});

Then('User filter DO by DO status {string}', async function (doStatus) {
  await deliveryOrderPage.chooseDOStatus(doStatus);
  await deliveryOrderPage.clickSearch();
  await page.waitForTimeout(1000);
  const statuses = await deliveryOrderPage.getDOStatusAllLocator();
  for (const statusElement of statuses) {
    await expect(statusElement.toLowerCase()).toContain(doStatus.toLowerCase());
  }
  await takeScreenshot(page, this, 'screenshot-filterDOByDOStatus');
});

Then('User filter DO by Vendor Name', async function () {
  await deliveryOrderPage.fillNamaVendor('Vendor Testing');
  await deliveryOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await deliveryOrderPage.getNamaVendorTexts();
  for (const status of statuses) {
    expect(status.toLowerCase()).toContain('Vendor Testing'.toLowerCase());
  }
  await takeScreenshot(page, this, 'screenshot-filterDOByVendorName');
});

Then(
  'User validation Vendor name filter not showing on DO page for role Vendor',
  async function () {
    await expect(deliveryOrderPage.namaVendor).not.toBeVisible();
    await takeScreenshot(page, this, 'screenshot-vendorNameFilterNotShowing');
  }
);

Then('User can search DO using all filter', async function () {
  await deliveryOrderPage.chooseDOStatus('Received');
  await deliveryOrderPage.fillNamaVendor('VISIONET PENGADAAN');
  await page.locator("//li[normalize-space(text())='VISIONET PENGADAAN']").click();
  await deliveryOrderPage.fillNomorDO('DO-BARCODE-002');
  await deliveryOrderPage.fillNomorPO('DATA-TESTING-PO-BARCODE-002');
  await page.waitForTimeout(500);
  await deliveryOrderPage.chooseDate(27, 'Juli', 2025);
  await deliveryOrderPage.clickSearch();
  await page.waitForTimeout(500);
  await expect(page.locator('tbody tr td:nth-child(1)')).toContainText('DO-BARCODE-002');
  await takeScreenshot(page, this, 'screenshot-searchDOUsingAllFilter');
});

Then('User can Search DO by DO Number', async function () {
  await deliveryOrderPage.fillNomorDO('DO-QA-01');
  await deliveryOrderPage.clickSearch();
  await page.waitForTimeout(500);
  await expect(page.locator('tbody tr td:nth-child(1)')).toContainText('DO-QA-01');
  await takeScreenshot(page, this, 'screenshot-searchDOByNumber');
});

Then('User can Search DO by PO Number', async function () {
  await deliveryOrderPage.fillNomorPO('PO-BARU-1');
  await deliveryOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await deliveryOrderPage.getNomorPOAllLocator();
  for (const statusElement of statuses) {
    await expect(statusElement.toLowerCase()).toContain('PO-BARU-1'.toLowerCase());
  }

  await takeScreenshot(page, this, 'screenshot-searchDOByPONumber');
});

Then('User can search DO by DO Number with a minimum input of 3 characters', async function () {
  await deliveryOrderPage.fillNomorDO('DO-');
  await expect(deliveryOrderPage.suggestionDropdown).toBeVisible();
  await deliveryOrderPage.chooseValueInDropdown('DO-01-dev-00011');
  await takeScreenshot(page, this, 'screenshot-searchDOByDoNumberWithMinimumInput3Characters');
});

Then('User can search DO by PO Number with a minimum input of 3 characters', async function () {
  await deliveryOrderPage.fillNomorDO('PO-');
  await expect(deliveryOrderPage.suggestionDropdown).toBeVisible();
  await deliveryOrderPage.chooseValueInDropdown('PO-NOBARCODE-NOSN-3');
  await takeScreenshot(page, this, 'screenshot-searchDOByPONumberWithMinimumInput3Characters');
});

Then('User can filter DO by Created Date', async function () {
  await deliveryOrderPage.chooseDate(8, 'Agustus', 2025);
  await deliveryOrderPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await deliveryOrderPage.getCreatedDateAllLocator();
  for (const status of statuses) {
    expect(status.toLowerCase()).toContain('08 August 2025'.toLowerCase());
  }

  await takeScreenshot(page, this, 'screenshot-filterDOByCreatedDate');
});

Then('User can filter by DO number and PO number', async function () {
  await deliveryOrderPage.fillNomorDO('DO-all-sn-yes');
  await deliveryOrderPage.fillNomorPO('PO-CTR-ALL-SN-YES');
  await deliveryOrderPage.clickSearch();
  const nomorDO = await page.locator(
    "//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[1]"
  );
  const nomorPO = await page.locator(
    "(//td[contains(@class,'py-5 px-4')]/following-sibling::td)[1]"
  );
  await expect(nomorDO).toContainText('DO-all-sn-yes');
  await expect(nomorPO).toContainText('PO-CTR-ALL-SN-YES');
  await takeScreenshot(page, this, 'screenshot-filterByDONumberAndPONumber');
});

Then('User can filter by DO number, PO number and Vendor name', async function () {
  await deliveryOrderPage.fillNomorDO('DO-NOBARCODE-NOSN-2');
  await deliveryOrderPage.fillNomorPO('PO-NOBARCODE-NOSN');
  await deliveryOrderPage.fillNamaVendor('cashlez Pengadaan');
  await deliveryOrderPage.clickSearch();
  const nomorDO = await page.locator(
    "//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[1]"
  );
  const nomorPO = await page.locator(
    "(//td[contains(@class,'py-5 px-4')]/following-sibling::td)[1]"
  );
  const namaVendor = await page.locator(
    "(//td[contains(@class,'py-5 px-4')]/following-sibling::td)[2]"
  );

  await expect(nomorDO).toContainText('DO-NOBARCODE-NOSN-2');
  await expect(nomorPO).toContainText('PO-NOBARCODE-NOSN');
  await expect(namaVendor).toContainText('cashlez Pengadaan');

  await takeScreenshot(page, this, 'screenshot-filterByDONumberPOVendor');
});

Then('User can filter by DO status and DO Created Date', async function () {
  await deliveryOrderPage.fillNomorDO('DO-QA-01');
  await page.waitForTimeout(500);
  await deliveryOrderPage.chooseDate(11, 'Agustus', 2025);
  await deliveryOrderPage.clickSearch();
  await page.waitForTimeout(1000);
  const nomorDO = await page.locator(
    "//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[1]"
  );
  const date = await page.locator("(//td[contains(@class,'py-5 px-4')]/following-sibling::td)[3]");

  await expect(nomorDO).toContainText('DO-QA-01');
  await expect(date).toContainText('11 August 2025');
  await takeScreenshot(page, this, 'screenshot-filterByDOStatusAndDOCreatedDate');
});

Then('User can click button search without filter in DO Page', async function () {
  await deliveryOrderPage.clickSearch();
  await expect(page.locator('tbody tr')).toHaveCount(50);
  await takeScreenshot(page, this, 'screenshot-clickButtonSearchWithoutFilter');
});

Then(
  'User can check No Result displayed information when there is no dropout data',
  async function () {
    await deliveryOrderPage.fillNomorDO('ABCDEF');
    await deliveryOrderPage.clickSearch();
    await deliveryOrderPage.deleteField();
    await expect(deliveryOrderPage.noResultData).toBeVisible();
    await takeScreenshot(page, this, 'screenshot-noResultDisplayedWhenThereIsNoDropoutData');
  }
);

Then(
  'User can click Download button with DO status data {string} filter',
  async function (doStatus) {
    await deliveryOrderPage.chooseDOStatus(doStatus);
    await deliveryOrderPage.clickSearch();
    const downloadDir = path.join(__dirname, '../download-results-filter-DO');
    const fileName = 'do-DOStatus.csv';

    const filePath = await waitForDownload(
      deliveryOrderPage.clickDownload(),
      downloadDir,
      fileName
    );
    validateCsvColumnValue(filePath, 'DO STATUS', doStatus);
    await takeScreenshot(page, this, 'screenshot-clickDonwloadButtonWithDOStatus');
  }
);

Then('User can click Download button with Vendor Name data filter', async function () {
  await deliveryOrderPage.fillNamaVendor('cashlez Pengadaan');
  await deliveryOrderPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter-DO');
  const fileName = 'do-filterVendorName.csv';

  const filePath = await waitForDownload(deliveryOrderPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'NAMA VENDOR', 'cashlez Pengadaan');
  await takeScreenshot(page, this, 'screenshot-clickDonwloadButtonWithVendorName');
});

Then('User can click Download button with input filter DO Number', async function () {
  await deliveryOrderPage.fillNomorDO('PO-NOBARCODE-NOSN-3');
  await deliveryOrderPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter-DO');
  const fileName = 'do-filterDONumber.csv';

  const filePath = await waitForDownload(deliveryOrderPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'NOMOR DO', 'PO-NOBARCODE-NOSN-3');
  await takeScreenshot(page, this, 'screenshot-clickDownloadButtonWithInputFilterDONumber');
});

Then('User can click Download button with input filter PO Number', async function () {
  await deliveryOrderPage.fillNomorPO('PO-DATA-02');
  await deliveryOrderPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter-DO');
  const fileName = 'do-filterPONumber.csv';

  const filePath = await waitForDownload(deliveryOrderPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'NOMOR PO', 'PO-DATA-02');
  await takeScreenshot(page, this, 'screenshot-clickDownloadButtonWithInputFilterPONumber');
});

Then('User can click Download button with filter by created date', async function () {
  await deliveryOrderPage.chooseDate(10, 'Agustus', 2025);
  await deliveryOrderPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter-DO');
  const fileName = 'do-filterCreatedDate.csv';

  const filePath = await waitForDownload(deliveryOrderPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'DO CREATED DATE', '10 Agt 2025');
  await takeScreenshot(page, this, 'screenshot-clickDownloadButtonWithFilterByCreatedDate');
});

Then('User can view data DO per page', async function () {
  await expect(page.locator('tbody tr')).toHaveCount(50);
  await expect(deliveryOrderPage.previousButtonPage).toHaveClass(/disabled/);

  await takeScreenshot(page, this, 'screenshot-viewDataDOPerPage');
});

Then('User click the next page button', async function () {
  await deliveryOrderPage.clickNextPage();
  await expect(page.locator('tbody tr')).toHaveCount(50);

  await takeScreenshot(page, this, 'screenshot-clickNextPageButton');
});

Then('User click the previous page button', async function () {
  await expect(deliveryOrderPage.previousButtonPage).toBeEnabled();
  await deliveryOrderPage.clickPreviousPage();
  await expect(page.locator('tbody tr')).toHaveCount(50);
  await takeScreenshot(page, this, 'screenshot-clickPreviousPageButton');
});

Then(
  'User can validate Delivery Realization Data section has not created DO in PO page',
  async function () {
    await purchaseOrderPage.fillNomorPO('PO-AUTOMATE-006');
    await purchaseOrderPage.clickSearch();
    await purchaseOrderPage.chooseIconViewByPOName('PO-AUTOMATE-006');
    await createPOPage.clickDelivery();
    await expect(page.locator('(//tbody)[3]//tr//td[7]')).toHaveText('-');
    await expect(page.locator('(//tbody)[3]//tr//td[8]')).toHaveText('-');

    await takeScreenshot(
      page,
      this,
      'screenshot-validateDeliveryRealizationDataSectionNotCreatedDO '
    );
  }
);

Then(
  'User can validate Delivery Realization data section already exists DO data in DO page',
  async function () {
    await deliveryOrderPage.fillNomorDO('DO-LIBUR-001-SN');
    await deliveryOrderPage.clickSearch();
    await deliveryOrderPage.chooseIconViewByDOName('DO-LIBUR-001-SN');
    await createDOPage.clickDelivery();
    await expect(page.locator('(//tbody)[3]//tr//td[7]')).not.toHaveText('-');
    await expect(page.locator('(//tbody)[3]//tr//td[8]')).not.toHaveText('-');

    await takeScreenshot(
      page,
      this,
      'screenshot-validateDeliveryRealizationDataSectionAlreadyExistsDO '
    );
  }
);

Then(
  'User can check Validation summary button with SN Validated status in Detail DO Page',
  async function () {
    await deliveryOrderPage.fillNomorDO('DO-LIBUR-001-SN');
    await deliveryOrderPage.clickSearch();
    await deliveryOrderPage.chooseIconViewByDOName('DO-LIBUR-001-SN');
    await expect(page.locator('//span[contains(text(), "SN Validated")]')).toBeVisible();
    await expect(deliveryOrderPage.btnValidationSummary).toBeEnabled();
    await deliveryOrderPage.clickValidationSummary();
    await expect(deliveryOrderPage.validationSummaryPopup).toBeVisible();
    await takeScreenshot(
      page,
      this,
      'screenshot-validationSummaryButtonSNValidatedValidationSummaryEnable '
    );
  }
);

Then(
  'User can check Validation summary button with Conditional Validated status in Detail DO Page',
  async function () {
    await deliveryOrderPage.fillNomorDO('DO-QA-RETURN-01');
    await deliveryOrderPage.clickSearch();
    await deliveryOrderPage.chooseIconViewByDOName('DO-QA-RETURN-01');
    await expect(page.locator('//span[contains(text(), "Condition Validated")]')).toBeVisible();
    await expect(deliveryOrderPage.btnValidationSummary).toBeEnabled();
    await deliveryOrderPage.clickValidationSummary();
    await expect(deliveryOrderPage.validationSummaryPopup).toBeVisible();
    await takeScreenshot(
      page,
      this,
      'screenshot-validationSummaryButtonConditionalValidatedValidationSummaryEnable '
    );
  }
);

Then('User can check order of Data displayed', async function () {
  await page.waitForTimeout(1000);
  const statuses = await deliveryOrderPage.getDoStatusTextsFixedColumn();
  expect(statuses.length, 'Tidak ada baris DO Status yang ditemukan').toBeGreaterThan(0);
  // validasi urutan non-decreasing sesuai PRIORITY_DEFAULT
  assertStatusOrder(statuses, PRIORITY_DEFAULT_DO);
  await takeScreenshot(page, this, 'screenshot-checkOrderOfDataDisplayed');
});

Then(
  'User cannot create a DO using an account other than Vendor Admin Pengadaan',
  async function () {
    await purchaseOrderPage.fillNomorPO('PO-001');
    await purchaseOrderPage.clickSearch();
    await purchaseOrderPage.chooseIconViewByPOName('PO-001');
    await expect(createPOPage.createDO).not.toBeVisible();

    await takeScreenshot(page, this, 'screenshot-createDOUsingAccountOtherThanVendorAdmin');
  }
);

Then('User create a Delivery Order transaction by clicking the cancel button', async function () {
  await purchaseOrderPage.fillNomorPO('PO-08-SN-GABUNGAN-01');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconViewByPOName('PO-08-SN-GABUNGAN-01');
  await expect(createPOPage.createDO).toBeVisible();
  await createPOPage.clickCreateDOButton();

  await expect(page).toHaveURL(
    'https://tst.yokke.co.id:3524/inbound-inventory/delivery-order/create'
  );
  await createDOPage.clickCancel();
  await expect(page).toHaveURL(
    'https://tst.yokke.co.id:3524/inbound-inventory/purchase-order/detail'
  );

  await takeScreenshot(page, this, 'screenshot-createDOTransactionByClickingTheCancelButton');
});

Then('User cannot create Delivery order leave blank field DO Number', async function () {
  await purchaseOrderPage.fillNomorPO('PO-TEST-OPEN-FILE-ATTACHMENT');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconViewByPOName('PO-TEST-OPEN-FILE-ATTACHMENT');
  await expect(createPOPage.createDO).toBeVisible();
  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(1000);

  await createDOPage.fillDeliveryQty(1, '1');
  await createDOPage.fillDeliveryQty(2, '1');
  await expect(createDOPage.btnSubmit).toBeDisabled();
  await takeScreenshot(page, this, 'screenshot-createDOLeaveBlankFieldDONumber');
});

Then(
  'User can create Delivery order - input DO Number with maximum number of characters',
  async function () {
    await purchaseOrderPage.fillNomorPO('PO-001');
    await purchaseOrderPage.clickSearch();
    await purchaseOrderPage.chooseIconViewByPOName('PO-001');
    await expect(createPOPage.createDO).toBeVisible();
    await createPOPage.clickCreateDOButton();
    await page.waitForTimeout(1000);
    await createDOPage.fillNomorDO(
      'ASDDDDDDDASDDDDDDDASDDDDDDDASDDDDDDDASDDDDDDDASDDDDDDDSSASDDDDDDDASDDDDDDDASDDDDDDDASDDDDDDDASDDDDDDDAS'
    );

    await expect(createDOPage.errMaxLength100).toBeVisible();
    await takeScreenshot(page, this, 'screenshot-inputDONumberWithMaximumNumberOfCharacters');
  }
);

Then('User input catatan with maximum quantity', async function () {
  await page.waitForTimeout(500);
  await createDOPage.fillCatatan(
    'asddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddasddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddasddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddasdd'
  );
  await expect(createDOPage.errMaxLength255).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-inputCatatanWithMaximumQuantity');
});

Then('User cannot create Delivery order inputting catatan with html characters', async function () {
  await purchaseOrderPage.fillNomorPO('PO-001');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconViewByPOName('PO-001');
  await expect(createPOPage.createDO).toBeVisible();
  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(1000);
  await createDOPage.fillCatatan('<h1>testing</h1>');

  await takeScreenshot(page, this, 'screenshot-createDOInputtingCatatanWithHtmlCharacters');
});

Then('User leave the SN upload field blank', async function () {
  await purchaseOrderPage.fillNomorPO('PO-SENIN-SN-001');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconViewByPOName('PO-SENIN-SN-001');
  await expect(createPOPage.createDO).toBeVisible();
  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(3000);
  await createDOPage.fillNomorDO('DO-NEW');
  await createDOPage.fillCatatan('Delivery Order baru');
  await expect(createDOPage.btnSubmit).toBeDisabled();

  await takeScreenshot(page, this, 'screenshot-leaveTheSNUploadFieldBlank');
});

Then('User upload serial number with size more than 1MB', async function () {
  await page.waitForTimeout(1000);
  await createDOPage.clickUploadSN(1);
  await page.locator('input[type="file"]');
  await page
    .locator('input[type="file"]')
    .setInputFiles([path.resolve('C:/Users/Staffinc/Downloads/Test Cases IMS Project Yokke.xlsx')]);
  await expect(
    page.locator("//p[normalize-space(text())='Ukuran file maksimum adalah 1MB']")
  ).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-uploadSerialNumberWithSizeMoreThan1MB');
});

Then('User upload serial number in Pdf format', async function () {
  await purchaseOrderPage.fillNomorPO('PO-001');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconViewByPOName('PO-001');
  await expect(createPOPage.createDO).toBeVisible();
  await page.waitForTimeout(1000);
  await createDOPage.clickCreateDOButton();
  await createDOPage.clickUploadSN(1);
  await page.locator('input[type="file"]');
  await page
    .locator('input[type="file"]')
    .setInputFiles([path.resolve('C:/Users/Staffinc/Downloads/dummy-pdf.pdf')]);
  await expect(
    page.locator("//p[normalize-space(text())='File harus berformat .xls atau .xlsx']")
  ).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-uploadSerialNumberInPdfFormat');
});

Then('User upload serial number in Jpg or png format', async function () {
  await createDOPage.clickIconRemoveFileSN();
  await page.locator('input[type="file"]');
  await page
    .locator('input[type="file"]')
    .setInputFiles([path.resolve('C:/Users/Staffinc/Downloads/dummyimage')]);
  await expect(
    page.locator("//p[normalize-space(text())='File harus berformat .xls atau .xlsx']")
  ).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-uploadSerialNumberInJpgOrPngFormat');
});

Then('User upload serial number with zip or rar format', async function () {
  await createDOPage.clickIconRemoveFileSN();

  await page.locator('input[type="file"]');
  await page
    .locator('input[type="file"]')
    .setInputFiles([path.resolve('C:/Users/Staffinc/Downloads/ScreenRecording.zip')]);
  await expect(
    page.locator("//p[normalize-space(text())='File harus berformat .xls atau .xlsx']")
  ).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-uploadSerialNumberWithZipOrRarFormat');
});

Then('User upload Serial Number with Duplicate Data', async function () {
  await createDOPage.clickIconRemoveFileSN();

  await page.locator('input[type="file"]');
  await page
    .locator('input[type="file"]')
    .setInputFiles([path.resolve('C:\\Users\\LENOVO\\Downloads\\ListSN-Duplicate.xlsx')]);
  await expect(
    page.locator("//p[normalize-space(text())='Ukuran file maksimum adalah 1MB']")
  ).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-uploadSerialNumberWithDuplicateData');
});

Then('User upload more serial numbers that are required in the PO', async function () {
  await purchaseOrderPage.fillNomorPO('PO-001');
  await purchaseOrderPage.clickSearch();
  await purchaseOrderPage.chooseIconViewByPOName('PO-001');
  await expect(createPOPage.createDO).toBeVisible();
  await page.waitForTimeout(1000);
  await createDOPage.clickCreateDOButton();
  await createDOPage.clickUploadSN(1);

  await page.locator('input[type="file"]');
  await page
    .locator('input[type="file"]')
    .setInputFiles([
      path.resolve('C:/Users/Staffinc/Downloads/listSN_moreThanRequired_Dummy.xlsx'),
    ]);
  await createDOPage.clickConfirmButton();
  await expect(
    page.locator(
      "//div[normalize-space(text())='Serial number quantity uploaded exceeds Fulfillment Qty. Please upload a file with the correct quantity.']"
    )
  ).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-uploadMoreSerialNumbersThatAreRequired');
});

Then(
  'User upload Serial Number with duplicate SIM Telephone number or Dial number',
  async function () {
    await createDOPage.clickCancelPopupSN();
    await homePage.clickPOMenu();

    await purchaseOrderPage.fillNomorPO('PO-CONTRACT-FLOW');
    await purchaseOrderPage.clickSearch();
    await purchaseOrderPage.chooseIconViewByPOName('PO-CONTRACT-FLOW');
    await expect(createPOPage.createDO).toBeVisible();
    await page.waitForTimeout(1000);
    await createDOPage.clickCreateDOButton();
    await createDOPage.clickUploadSN(1);
    await page.locator('input[type="file"]');
    await page
      .locator('input[type="file"]')
      .setInputFiles([path.resolve('C:/Users/Staffinc/Downloads/listSIM_Duplicate_Dummy.xlsx')]);
    await createDOPage.clickConfirmButton();
    await expect(
      page.locator(
        "//div[normalize-space(text())='Duplicate product Serial Number detected. Please upload a file without duplicates.']"
      )
    ).toBeVisible();
    await takeScreenshot(page, this, 'screenshot-uploadSerialNumberWithDuplicateData');
  }
);

Then('User Filter data without click the search button', async function () {
  await deliveryOrderPage.fillNomorDO('DO-RUMAH-001-RETURN-KE-1');
  await expect(
    page.locator("//tr[td[normalize-space()='DO-RUMAH-001-RETURN-KE-1']]")
  ).not.toBeVisible();
  await takeScreenshot(page, this, 'screenshot-filterDataWithoutClickTheSearchButton');
});

Then('User check the previous page button is inactive', async function () {
  await deliveryOrderPage.choosePage(1);
  await expect(deliveryOrderPage.btnBackward).toHaveClass(/pointer-events-none/);

  await takeScreenshot(page, this, 'screenshot-checkThePreviousPageButtonIsInactive');
});

Then('User check the next page button is inactive', async function () {
  await deliveryOrderPage.choosePage(4);
  await takeScreenshot(page, this, ' lastPagePagination');

  await expect(deliveryOrderPage.btnForward).toHaveClass(/pointer-events-none/);

  await takeScreenshot(page, this, 'screenshot-checkTheNextPageButtonIsInactive');
});

Then('User input delivery qty field with string format', async function () {
  await page.waitForTimeout(1000);
  await deliveryOrderPage.chooseIconViewByDOName('PO-NO-SN-01');
  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(500);
  await createDOPage.fillDeliveryQty(1, 'ABCD');
  await expect(createDOPage.deliveryQty).toHaveValue('0');
  await takeScreenshot(page, this, 'screenshot-inputDeliveryQtyFieldWithStringFormat');
});

Then('User input the delivery qty field with the maximum number format', async function () {
  await createDOPage.fillDeliveryQty(1, '');
  await createDOPage.fillDeliveryQty(1, '12345');
  await expect(createDOPage.iconInformationMaxQty).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-inputDeliveryQtyFieldWithTheMaximumNumberFormat ');
});

Then('User input delivery qty field with special characters', async function () {
  await createDOPage.fillDeliveryQty(1, '');
  await createDOPage.fillDeliveryQty(1, '!@#$');
  await expect(createDOPage.deliveryQty).toHaveValue('0');

  await takeScreenshot(page, this, 'screenshot-inputDeliveryQtyFieldWithSpecialCharacters');
});

Then('User search Unregistered vendor names', async function () {
  await deliveryOrderPage.fillNamaVendor('ABCDE');
  await deliveryOrderPage.clickSearch();
  await page.waitForTimeout(500);
  await expect(deliveryOrderPage.noResultData).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-searchUnregisteredVendorNames');
});

Then('User search for unregistered PO numbers', async function () {
  await deliveryOrderPage.fillNomorPO('ABCDE');
  await deliveryOrderPage.clickSearch();

  await expect(deliveryOrderPage.noResultData).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-searchForUnregisteredPONumbers');
});

Then('User search for unregistered DO numbers', async function () {
  await deliveryOrderPage.fillNomorPO('ABCDE');
  await deliveryOrderPage.clickSearch();
  await expect(deliveryOrderPage.noResultData).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-searchForUnregisteredDONumbers');
});

Then('User filter unregistered date', async function () {
  await deliveryOrderPage.clickDOCreatedDate();
  await deliveryOrderPage.chooseDate(30, 'Oktober', 2025);
  await deliveryOrderPage.clickSearch();

  await expect(deliveryOrderPage.noResultData).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-filterUnregisteredDate');
});

Then('User check Validation summary button with Received status', async function () {
  await deliveryOrderPage.chooseIconViewByDOName('DO-SN-ADA-NIH');

  await expect(deliveryOrderPage.btnValidationSummary).toBeDisabled();
  await takeScreenshot(page, this, 'screenshot-validationSummaryButtonReceivedStatus');
});

Then('User check Validation summary button with status On delivery', async function () {
  await deliveryOrderPage.chooseDOStatus('On Delivery');
  await deliveryOrderPage.fillNomorDO('DO-return-0001');
  await deliveryOrderPage.clickSearch();
  await deliveryOrderPage.chooseIconViewByDOName('DO-return-0001');
  await expect(deliveryOrderPage.btnValidationSummary).toBeDisabled();
  await takeScreenshot(page, this, 'screenshot-checkValidationSummaryButtonStatusOnDelivery');
});

Then('User check List SN button with On delivery status', async function () {
  await deliveryOrderPage.fillNomorDO('DO-SN-ADA-NIH-2');
  await deliveryOrderPage.clickSearch();
  await deliveryOrderPage.chooseIconViewByDOName('DO-SN-ADA-NIH-2');
  await expect(deliveryOrderPage.btnListSN).toBeEnabled();
  await deliveryOrderPage.clickListSN();
  await expect(deliveryOrderPage.serialNumberListText).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-checkListSNButtonWithOnDeliveryStatus');
});

Then('User check the List SN button with Received status', async function () {
  await deliveryOrderPage.fillNomorDO('DO-ADA-SN');
  await deliveryOrderPage.clickSearch();
  await deliveryOrderPage.chooseIconViewByDOName('DO-ADA-SN');
  await expect(deliveryOrderPage.btnListSN).toBeEnabled();
  await deliveryOrderPage.clickListSN();
  await expect(deliveryOrderPage.serialNumberListText).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-checkTheListSNButtonWithReceivedStatus');
});

Then(
  'User search filter with input of at least 3 characters in the vendor name field',
  async function () {
    await deliveryOrderPage.fillNamaVendor('cas');
    await expect(page.locator("//li[normalize-space(text())='cashlez Pengadaan']")).toBeVisible();
    await takeScreenshot(
      page,
      this,
      'screenshot-filterWithInputOfAtLeast3CharactersInTheVendorNameField '
    );
  }
);

Then('User Input Delivery Qty, with condition serial SN Existing', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-PESANAN-001');
  await page.waitForTimeout(500);

  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(1000);
  await expect(page.locator("(//div[@class='relative z-index']//input)[1]")).toHaveAttribute(
    'disabled'
  );
  await expect(createDOPage.iconUploadSN).toBeEnabled();

  await takeScreenshot(page, this, 'screenshot-inputDeliveryQtyWithConditionSerialSNExisting');
});

Then(
  'User verify submit button if delivery qty field input value 0, type not SN',
  async function () {
    await purchaseOrderPage.chooseIconViewByPOName('PO-NOBARCODE-NOSN-2');
    await createPOPage.clickCreateDOButton();
    await page.waitForTimeout(1000);
    await expect(createDOPage.btnSubmit).toBeDisabled();

    await takeScreenshot(
      page,
      this,
      'screenshot-verifySubmitButtonIfDeliveryQtyFieldInputValue0TypeNotSN '
    );
  }
);

Then(
  'User verify submit button remains disabled when delivery qty=0 for only 1 product type SN or not SN',
  async function () {
    await purchaseOrderPage.chooseIconViewByPOName('PO-08-SN-GABUNGAN-01');
    await createPOPage.clickCreateDOButton();

    await page.waitForTimeout(1000);

    await createDOPage.fillNomorDO('DO-NEW-1');
    await expect(createDOPage.btnSubmit).toBeDisabled();

    await takeScreenshot(
      page,
      this,
      'screenshot-verifySubmitButtonRemainsDisabledWhenDeliveryQty0ForOnly1ProductTypeSNOrNotSN '
    );
  }
);

Then('User verify the submit button to enable in create DO page', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-08-SN-GABUNGAN-01');
  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(1000);

  await createDOPage.fillNomorDO('DO-NEW-1');
  await createDOPage.fillDeliveryQty(2, '2');
  await expect(createDOPage.btnSubmit).toBeEnabled();
  await takeScreenshot(page, this, 'screenshot-verifyTheSubmitButtonToEnableInCreateDOPage');
});

Then(
  'User Validate received qty field for SIM and SAM DO product types with received status',
  async function () {
    await deliveryOrderPage.fillNomorDO('DO-SIM-SAM-3');
    await deliveryOrderPage.clickSearch();
    await page.waitForTimeout(500);
    await deliveryOrderPage.chooseIconViewByDOName('DO-SIM-SAM-3');
    await expect(deliveryOrderPage.qtyReceivedField2).toBeEnabled();
    await takeScreenshot(page, this, 'screenshot-validationButtonValidationSummaryEnable');
  }
);

Then(
  'User validate received qty field for SIM and SAM DO product types with on delivery status',
  async function () {
    await deliveryOrderPage.fillNomorDO('ADASD');
    await deliveryOrderPage.clickSearch();
    await page.waitForTimeout(500);
    await deliveryOrderPage.chooseIconViewByDOName('ADASD');
    await expect(deliveryOrderPage.btnReceive).toBeEnabled();
    await expect(deliveryOrderPage.qtyReceivedField).toBeDisabled();
    await takeScreenshot(page, this, 'screenshot-validationButtonValidationSummaryEnable');
  }
);

Then('User validate delivery qty field for SIM and SAM type product', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-SIM-SAM-2');
  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(1000);
  await createDOPage.fillNomorDO('DO-NEW-1');
  await expect(page.locator("(//div[@class='relative z-index']//input)[1]")).toHaveAttribute(
    'disabled'
  );
  await expect(page.locator("(//div[@class='relative z-index']//input)[2]")).toHaveAttribute(
    'disabled'
  );
  await expect(createDOPage.btnSubmit).toBeDisabled();

  await takeScreenshot(page, this, 'screenshot-validationButtonValidationSummaryEnable');
});

Then('User upload SN with duplicates exceeding 1 product with the same data', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-SIM-SAM-2');
  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(2000);
  await createDOPage.fillNomorDO('DO-NEW-1');
  await createDOPage.clickUploadSN(2);
  await page
    .locator('input[type="file"]')
    .setInputFiles([path.resolve('C:/Users/Staffinc/Downloads/listSAM_Dummy.xlsx')]);
  await createDOPage.clickConfirmButton();
  await createDOPage.clickSubmit();
  await expect(createDOPage.errSerialNumberRegistered).toBeVisible();
  await page.waitForTimeout(3000);
  await takeScreenshot(page, this, 'screenshot-uploadSerialNumberWithDuplicateExceedData');
});

Then('User input DO number with duplicate data', async function () {
  await purchaseOrderPage.chooseIconViewByPOName('PO-NO-SN-01');
  await createPOPage.clickCreateDOButton();
  await page.waitForTimeout(2000);
  await createDOPage.fillNomorDO('DO-SIM-SAM-3');
  await createDOPage.fillDeliveryQty(1, '2');
  await createDOPage.fillDeliveryQty(2, '2');
  await createDOPage.clickSubmit();
  await createDOPage.clickSimpan();
  await expect(createDOPage.alertDuplicateDONumber).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-inputDONumberWithDuplicateData');
});

Then(
  'User validate the submit button to disable at least 1 product that is filled with delivery qty',
  async function () {
    await purchaseOrderPage.chooseIconViewByPOName('PO-NO-SN-01');
    await createPOPage.clickCreateDOButton();
    await page.waitForTimeout(2000);
    await createDOPage.fillNomorDO('DO-SIM-SAM-3');
    await createDOPage.fillDeliveryQty(1, '2');

    await expect(createDOPage.btnSubmit).toBeEnabled();
    await takeScreenshot(page, this, 'screenshot-validateSubmitButtonDisableAtLeast1Product');
  }
);

Then('User verify DO parent field and BA Number appear on DO page', async function () {
  await beritaAcaraPage.fillNomorBA('BA/RT/INB/VPG/20250721/00003');
  await beritaAcaraPage.clickSearch();
  await beritaAcaraPage.createDO.scrollIntoViewIfNeeded();
  await beritaAcaraPage.clickCreateDOByBANumber('BA/RT/INB/VPG/20250721/00003');
  await createDOPage.fillNomorDO('DO-NEW-FROM-DO-LEMBUR1.2');
  await createDOPage.clickSubmit();
  // await createDOPage.clickSimpan();
  // await homePage.clickDOMenu();
  // await deliveryOrderPage.fillNomorDO("DO-NEW-FROM-DO-LEMBUR1.2");
  // await deliveryOrderPage.clickSearch();
  // await deliveryOrderPage.chooseIconViewByDOName("DO-NEW-FROM-DO-LEMBUR1.2");

  await takeScreenshot(page, this, 'screenshot-verifyDOParentFieldAndBANumber');
});

Then('User Opens the Preparation page with condition there is Data Preparation', async function () {
  await expect(page.locator('tbody tr')).toHaveCount(50);

  await takeScreenshot(page, this, 'screenshot-openPreparationPageWithDataPreparation');
});

Then(
  'User Opens the Preparation page with condition there is no data preparation',
  async function () {
    await preparationPage.fillNomorDO('ABCD');
    await preparationPage.clickSearch();
    await expect(preparationPage.noResultData).toBeVisible();
    await takeScreenshot(page, this, 'screenshot-openPreparationPageWithNoDataPreparation');
  }
);

Then('User click the eye icon in Data Preparation', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTING-06-RETURN-PREPAR-01');
  await expect(preparationPage.detailPreparationText).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-clickEyeIconInDataPreparation');
});

Then('User verify the dropdown value that appears in DO Status', async function () {
  await preparationPage.clickDOStatus();
  await expect(preparationPage.suggestionDropdown).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-verifyDropdownValueDOStatus');
});

Then('User verify filter input DO number with first 3 characters', async function () {
  await preparationPage.fillNomorDO('DO-');
  await expect(preparationPage.suggestionDropdown).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-filterInputDONumberWithFirst3Characters');
});

Then('User check sequence data in list Preparation', async function () {
  await page.waitForTimeout(1000);
  const statuses = await preparationPage.getPreparationDOStatusTexts();
  expect(statuses.length, 'Tidak ada baris DO Status yang ditemukan').toBeGreaterThan(0);
  assertStatusOrder(statuses, PRIORITY_DEFAULT_PREPARATION);

  await takeScreenshot(page, this, 'screenshot-checkSequenceDataInListPreparation');
});

Then('User check file format type when clicking download', async function () {
  await page.waitForTimeout(500);
  await preparationPage.clickDownload();

  await takeScreenshot(page, this, 'screenshot-checkfileFormatTypeWhenClickingDownload');
});

Then('User filter DO by DO Status {string}', async function (doStatus) {
  await preparationPage.chooseDOStatus(doStatus);
  await preparationPage.clickSearch();
  await page.waitForTimeout(500);
  const statuses = await preparationPage.getDOStatusAllLocator();
  for (const statusElement of statuses) {
    await expect(statusElement.toLowerCase()).toContain(doStatus.toLowerCase());
  }
  await takeScreenshot(page, this, 'screenshot-filterDOByDOStatusInPreparation');
});

Then('User search DO number', async function () {
  await preparationPage.fillNomorDO('DO-TERUS2-KOMBINASI-04-RETURN-DO-1');
  await preparationPage.clickSearch();
  await page.waitForTimeout(500);
  await expect(page.locator('tbody tr td:nth-child(1)')).toContainText(
    'DO-TERUS2-KOMBINASI-04-RETURN-DO-1'
  );
  await takeScreenshot(page, this, 'screenshot-searchDONumberInPreparation');
});

Then('User click Search button without filter', async function () {
  await preparationPage.clickSearch();
  await expect(page.locator('tbody tr')).toHaveCount(50);

  await takeScreenshot(page, this, 'screenshot-clickSearchButtonWithoutFilter');
});

Then('User click download button without data filter', async function () {
  const downloadDir = path.join(__dirname, '../download-results-filter-preparition');
  const fileName = 'do-withoutFilter.csv';
  const filePath = await waitForDownload(preparationPage.clickDownload(), downloadDir, fileName);
  const records = readCsv(filePath);
  expect(records.length).toBeGreaterThan(50);

  await takeScreenshot(page, this, 'screenshot-clickDownloadButtonWithoutDataFilter');
});

Then('User click Download button with DO status filter {string}', async function (doStatus) {
  await preparationPage.chooseDOStatus(doStatus);
  await preparationPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter-preparition');
  const fileName = `do-DOStatus-${doStatus}.csv`;
  const filePath = await waitForDownload(preparationPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'DO STATUS', doStatus);
  await takeScreenshot(page, this, 'screenshot-clickDownloadButtonWithDOStatusFilter');
});

Then('User click Download button with input filter DO Number', async function () {
  await preparationPage.fillNomorDO('DO-QA-REPRE-01');
  await preparationPage.clickSearch();
  const downloadDir = path.join(__dirname, '../download-results-filter-preparition');
  const fileName = 'do-filterDONumber.csv';
  const filePath = await waitForDownload(preparationPage.clickDownload(), downloadDir, fileName);
  validateCsvColumnValue(filePath, 'NOMOR DO', 'DO-QA-REPRE-01');
  await takeScreenshot(page, this, 'screenshot-clickDownloadButtonWithInputFilterDONumber');
});

Then('User verify filter input DO number with < 3 characters', async function () {
  await preparationPage.fillNomorDO('DO');
  await expect(preparationPage.suggestionDropdown).not.toBeVisible();
  await takeScreenshot(page, this, 'screenshot-verifyFilterInputDONumberWithLessThan3Characters ');
});

Then('User verify DO Number filter input with unregistered data', async function () {
  await preparationPage.fillNomorDO('ABCDE');
  await preparationPage.clickSearch();

  await expect(preparationPage.noResultData).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-verifyDONumberFilterInputWithUnregisteredData');
});

Then('User verify input filter DO number with 3 words special characters', async function () {
  await preparationPage.fillNomorDO('!@#');
  await preparationPage.clickSearch();
  await expect(preparationPage.noResultData).toBeVisible();

  await takeScreenshot(
    page,
    this,
    'screenshot-verifyInputFilterDONumberWith3WordsSpecialCharacters '
  );
});

Then('User input filters DO Number and DO Status without clicking search', async function () {
  await preparationPage.chooseDOStatus('SN Validated');
  await preparationPage.fillNomorDO('DOYG0001');
  await expect(page.locator('tbody tr')).toHaveCount(50);

  await takeScreenshot(
    page,
    this,
    'screenshot-inputFiltersDONumberAndDOStatusWithoutClickingSearch '
  );
});

Then('User input filters DO Number and DO Status by clicking enter', async function () {
  await preparationPage.chooseDOStatus('SN Validated');
  await preparationPage.fillNomorDO('DOYG0001');
  await page.keyboard.press('Enter');
  await expect(page.locator('tbody tr')).toHaveCount(50);
  await takeScreenshot(page, this, 'screenshot-inputFiltersDONumberAndDOStatusByClickingEnter ');
});

Then('User filter input DO number with 3 characters with space', async function () {
  await preparationPage.fillNomorDO('DO-SENIN-SN-001');
  await preparationPage.clickSearch();
  await expect(preparationPage.noResultData).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-inputDONumberWith3CharactersWithSpace');
});

Then('User check validation Summary button displays the validation summary', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTING-123');
  await preparationPage.clickValidationSummary();
  await expect(preparationPage.validationSummaryPopup).toBeVisible();
  await page.waitForTimeout(500);
  await takeScreenshot(
    page,
    this,
    'screenshot-checkValidationSummaryButtonDisplaysTheValidationSummary '
  );
});
Then('User check The List SN button displays a list of serial numbers', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTING-06-RETURN-PREPAR-01');
  await preparationPage.clickListSN();
  await preparationPage.clickDropdownListSN();
  await expect(preparationPage.valueDropdownListSN).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-checkTheListSNButtonDisplaysAListOfSerialNumbers ');
});

Then('User click Validation Summary while the previous popup is still closed', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTING-06-RETURN-PREPAR-01');
  await preparationPage.clickListSN();
  await page.locator("//div[contains(@class,'bg-white border')]/following-sibling::div[1]").click();
  await expect(preparationPage.validationSummaryPopup).not.toBeVisible();
  await takeScreenshot(
    page,
    this,
    'screenshot-clickValidationSummaryWhileThePreviousPopupIsStillClosed '
  );
});

Then('User check BA Reference button displays the Berita Acara reference', async function () {
  await preparationPage.chooseIconViewByDOName('DO-DATA-MODUL3-VISIONET');
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    preparationPage.clickBAReference(),
  ]);
  this.poTab = newPage;
  await this.poTab.waitForLoadState();
  await page.waitForTimeout(1000);

  await expect(this.poTab.locator('tbody tr td:nth-child(5)')).toHaveText(
    'DO-DATA-MODUL3-VISIONET'
  );
  await takeScreenshot(
    page,
    this,
    'screenshot-checkBAReferenceButtonDisplaysTheBeritaAcaraReference '
  );
});

Then('User click the BA Reference button on DO that do not have a BA', async function () {
  await preparationPage.chooseIconViewByDOName('DO-SENIN-SN-001');
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    preparationPage.clickBAReference(),
  ]);
  this.poTab = newPage;
  await this.poTab.waitForLoadState();
  await page.waitForTimeout(1000);
  // Ambil elemen yang berisi teks "No data available"
  const noDataAvailableText = this.poTab.locator('text=No data available');
  await expect(noDataAvailableText).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-clickBAReferenceButtonOnDOThatDoNotHaveABA');
});

Then('User check PO Reference button opens the related PO page', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTING-06-RETURN-PREPAR-01');
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    preparationPage.clickPoReferenceButton(),
  ]);
  this.poTab = newPage;
  await this.poTab.waitForLoadState();
  const currentUrl = this.poTab.url();
  await page.waitForTimeout(1000);
  expect(currentUrl).toContain(
    'https://tst.yokke.co.id:3524/inbound-inventory/purchase-order?poNumber=PO-08-SN-GABUNGAN-01'
  );
  await expect(
    this.poTab.locator("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[1]")
  ).toContainText('PO-08-SN-GABUNGAN-01');
  await takeScreenshot(page, this, 'screenshot-checkPOReferenceButtonOpensTheRelatedPOTable');
});

Then('User check DO Reference button opens all related DO', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTING-06-RETURN-PREPAR-01');
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    preparationPage.clickDoReferenceButton(),
  ]);
  this.poTab = newPage;
  await this.poTab.waitForLoadState();
  const currentUrl = this.poTab.url();
  await page.waitForTimeout(1000);
  await expect(
    this.poTab.locator("//table[contains(@class,'w-full table-auto')]/tbody[1]/tr[1]/td[1]")
  ).toContainText('DO-TESTING-06-RETURN-PREPAR-01');
  await takeScreenshot(page, this, 'screenshot-checkDOReferenceButtonOpensAllRelatedDO');
});

Then('User check validate button does not appear if SN Matched Qty=0', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTING-123');
  const snMatchQty = await page.locator('tbody tr td:nth-child(10)').allTextContents();
  for (const count of snMatchQty) {
    expect(count.trim()).toBe('0');
  }
  await expect(preparationPage.btnValidate).not.toBeVisible();
  await takeScreenshot(page, this, 'screenshot-checkValidateButtonDoesNotAppearIfSNMatchedQty0 ');
});

Then('User check Delivery Realization button is displayed and active', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTING-123');
  await expect(preparationPage.btnDeliveryRealization).toBeEnabled();
  await takeScreenshot(
    page,
    this,
    'screenshot-checkDeliveryRealizationButtonIsDisplayedAndActive '
  );
});

Then('User check Preparation History initial view without any data', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTING-123');
  await expect(preparationPage.noResult).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-checkPreparationHistoryInitialViewWithoutAnyData ');
});

Then('User check Activity History records the Submit Preparation action', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTDATA-001');

  await expect(preparationPage.noResult).not.toBeVisible();
  await expect(page.locator('(//tbody)[3]')).toBeVisible();
  await takeScreenshot(
    page,
    this,
    'screenshot-checkActivityHistoryRecordsTheSubmitPreparationAction '
  );
});

Then('User click the Submit button before validation is performed', async function () {
  await preparationPage.chooseIconViewByDOName('DO/BTR/Termos/9725');
  await expect(preparationPage.btnSubmit).toBeDisabled();
  await takeScreenshot(page, this, 'screenshot-clickTheSubmitButtonBeforeValidationIsPerformed ');
});

Then('User click submit button then Refresh the page', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TERUS2-KOMBINASI-04-RETURN-DO-1');
  await preparationPage.clickSubmit();
  await page.waitForTimeout(500);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  await takeScreenshot(page, this, 'screenshot-clickSubmitButtonThenRefreshThePage');
});

Then('User open Berita Acara menu with Inventory Role', async function () {
  const statuses = await beritaAcaraPage.getKategoriBAAllLocator();
  for (const statusElement of statuses) {
    await expect(statusElement.toLowerCase()).toContain('Inbound'.toLowerCase());
  }
  await page.waitForTimeout(500);

  await takeScreenshot(page, this, 'screenshot-openBeritaAcaraMenuWithInventoryRole');
});

Then('User open Berita Acara menu with Vendor Role', async function () {
  const statuses = await beritaAcaraPage.getKategoriBAAllLocator();
  for (const statusElement of statuses) {
    await expect(statusElement.toLowerCase()).toContain('Inbound'.toLowerCase());
  }
  await page.waitForTimeout(500);
  await takeScreenshot(page, this, 'screenshot-openBeritaAcaraMenuWithVendorRole');
});

Then(
  'User {string} check Create DO+ button in Berita Acara page is visible',
  async function (roles) {
    if (roles === 'Vendor Admin Pengadaan') {
      await beritaAcaraPage.fillNomorBA('BA/RT/INB/VPG/20250716/00001');
      await beritaAcaraPage.clickSearch();
      await page.waitForTimeout(500);
      await expect(beritaAcaraPage.kategoriBAAllLocator).toHaveText('Inbound');
      await expect(beritaAcaraPage.createDO).toBeVisible();
    } else {
      await beritaAcaraPage.fillNomorBA('BA/RT/OUT/MTI/20250804/00001');
      await beritaAcaraPage.clickSearch();
      await page.waitForTimeout(500);
      await expect(beritaAcaraPage.kategoriBAAllLocator).toHaveText('Outbound');
      await expect(beritaAcaraPage.createDO).toBeVisible();
    }

    await takeScreenshot(page, this, 'screenshot-checkCreateDOButtonInBeritaAcaraPageIsVisible ');
  }
);

Then('User verify filter BA Type {string}', async function (baType) {
  await beritaAcaraPage.chooseBAType(baType);
  await beritaAcaraPage.clickSearch();
  await page.waitForTimeout(1000);
  let baTypeText = await beritaAcaraPage.getBATypeAllLocator();
  for (const statusElement of baTypeText) {
    await expect(statusElement.toLowerCase()).toContain(baType.toLowerCase());
  }
  await takeScreenshot(page, this, 'screenshot-verifyFilterBAType');
});

Then('User verification of DO Number input', async function () {
  await beritaAcaraPage.fillNomorDO('DO-');
  await expect(beritaAcaraPage.suggestionDropdown).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-verificationOfDONumberInput');
});

Then('User verification input BA Number', async function () {
  await beritaAcaraPage.fillNomorBA('BA/');
  await expect(beritaAcaraPage.suggestionDropdown).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-verificationInputBANumber');
});

Then('User check Row per Page - Berita Acara Page less than equal 50', async function () {
  await expect(beritaAcaraPage.rowsPerPage).toHaveText('50');
  await expect(beritaAcaraPage.rowsPerPage).toBeDisabled();
  await takeScreenshot(page, this, 'screenshot-checkRowPerPageBeritaAcaraPageMoreThanEqual50');
});

Then('User check Row per Page - Berita Acara Page more than 50', async function () {
  await takeScreenshot(page, this, 'screenshot-checkRowPerPageBeritaAcaraPageLessThan50');
});

Then('User click Pagination in Berita Acara Page', async function () {
  await beritaAcaraPage.clickNextPage();
  await expect(beritaAcaraPage.previousButtonPage).toBeEnabled();
  await takeScreenshot(page, this, 'screenshot-clickPaginationInBeritaAcaraPage');
});

Then('User check Filter or Search in Berita Acara Page < 3 characters', async function () {
  await beritaAcaraPage.fillNomorBA('BA');
  await beritaAcaraPage.fillNomorDO('DO');
  await expect(beritaAcaraPage.suggestionDropdown).not.toBeVisible();
  await takeScreenshot(
    page,
    this,
    'screenshot-checkFilterOrSearchInBeritaAcaraPageLessThan3characters '
  );
});

Then('User verification DO Number in Berita Acara Page', async function () {
  await beritaAcaraPage.fillNomorDO('abcdefgh');
  await beritaAcaraPage.clickSearch();
  await expect(beritaAcaraPage.noDataAvailable).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-verificationDONumberInBeritaAcaraPage');
});

Then(
  'User verification BA Number in Berita Acara Page - BA does not match the format',
  async function () {
    await beritaAcaraPage.fillNomorBA('abcdefgh');
    await beritaAcaraPage.clickSearch();
    await expect(beritaAcaraPage.noDataAvailable).toBeVisible();
    await takeScreenshot(
      page,
      this,
      'screenshot-verificationBANumberInBeritaAcaraPage-BAdoesnotmatchtheformat '
    );
  }
);

Then(
  'User check Click the Download button in Berita Acara page after filter DO Number',
  async function () {
    await beritaAcaraPage.fillNomorDO('DO-BARU-1');
    await beritaAcaraPage.clickSearch();
    const downloadDir = path.join(__dirname, '../download-results-filter-BA');
    const fileName = 'ba-filterDONumber.csv';
    const filePath = await waitForDownload(beritaAcaraPage.clickDownload(), downloadDir, fileName);
    validateCsvColumnValue(filePath, 'NOMOR DO', 'DO-BARU-1');
    await takeScreenshot(
      page,
      this,
      'screenshot-clickTheDownloadButtonInBeritaAcaraPageAfterFilterDONumber '
    );
  }
);

Then(
  'User check Click the Download button in Berita Acara page after filter BA Number',
  async function () {
    await beritaAcaraPage.fillNomorBA('BA/ST/INB/VPG/20250801/00001');
    await beritaAcaraPage.clickSearch();
    const downloadDir = path.join(__dirname, '../download-results-filter-BA');
    const fileName = 'ba-filterBANumber.csv';
    const filePath = await waitForDownload(beritaAcaraPage.clickDownload(), downloadDir, fileName);
    validateCsvColumnValue(filePath, 'NOMOR BA', 'BA/ST/INB/VPG/20250801/00001');
    await takeScreenshot(
      page,
      this,
      'screenshot-clickTheDownloadButtonInBeritaAcaraPageAfterFilterBANumber '
    );
  }
);

Then(
  'User check Preparation History displays entries after preparation validation is performed',
  async function () {
    await preparationPage.chooseIconViewByDOName('DO-0010');
    await takeScreenshot(
      page,
      this,
      'screenshot-checkPreparationHistoryDisplaysEntriesAfterPreparationValidationIsPerformed '
    );
  }
);

Then('User check Prepared Qty auto-filled without validation', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTDATA-001');
  await expect(preparationPage.prepareQtyFirst).toBeDisabled();
  await expect(preparationPage.prepareQtyFirst).toHaveValue('2');
  await takeScreenshot(page, this, 'screenshot-checkPreparedQtyAutoFilledWithoutValidation');
});

Then('User validate button appears as per SN Matched Qty condition', async function () {
  await preparationPage.chooseIconViewByDOName('aaaaaaaaaaaaaa');
  await expect(preparationPage.btnValidate).toBeVisible();
  await preparationPage.clickValidate();
  await expect(preparationPage.noResult).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-validateButtonAppearsAsPerSNMatchedQtyCondition ');
});

Then('User validate button does not appear if Serial Number is missing', async function () {
  await preparationPage.chooseIconViewByDOName('DO-TESTDATA-001');
  await expect(preparationPage.btnValidate).not.toBeVisible();

  const row = page.locator('//table//tbody/tr').nth(1);

  const snMatchedText = await row.locator('td:nth-child(10)').innerText();
  const snQtyValue = Number(snMatchedText.trim());

  const preparedQtyValue = Number(await row.locator('td:nth-child(11) input').inputValue());
  const greenCheck = page.locator('div.bg-green-500 svg').nth(1);
  if (snQtyValue === 0 && preparedQtyValue === 0) {
    await expect(greenCheck).toBeVisible();
  } else {
    await expect(greenCheck).not.toBeVisible();
  }

  await takeScreenshot(
    page,
    this,
    'screenshot-validateButtonDoesNotAppearIfSerialNumberIsMissing '
  );
});

Then('User validate button does not appear if SN is completely preprepared', async function () {
  const row = page.locator('//table//tbody/tr').first();

  const snMatchedText = await row.locator('td:nth-child(10)').innerText();
  const snQtyValue = Number(snMatchedText.trim());

  const preparedQtyValue = Number(await row.locator('td:nth-child(11) input').inputValue());
  const greenCheck = row.locator('div.bg-green-500 svg');
  if (snQtyValue === preparedQtyValue) {
    await expect(greenCheck).toBeVisible();
  } else {
    await expect(greenCheck).not.toBeVisible();
  }
  await takeScreenshot(
    page,
    this,
    'screenshot-validateButtonDoesNotAppearIfSNIsCompletelyPreprepared '
  );
});

Then('User check SN Validation Berita Acara - BAST', async function () {
  await beritaAcaraPage.fillNomorDO('DO-BARU-LAGI-3');
  await beritaAcaraPage.clickSearch();
  await page.waitForTimeout(1000);

  await expect(page.locator("//td[normalize-space()='BAST']")).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-checkSNValidationBeritaAcara-BAST');
});

Then('User check SN Validation Berita Acara - BA Return', async function () {
  await beritaAcaraPage.fillNomorDO('DO-SN-123456');
  await beritaAcaraPage.clickSearch();
  await page.waitForTimeout(1000);

  await expect(page.locator("//td[normalize-space()='BA Return']")).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-checkSNValidationBeritaAcara-BAReturn');
});

Then('User check Condition Validation Berita Acara - BA Return', async function () {
  await beritaAcaraPage.fillNomorDO('17072025/DO/Sewa-EDC-Combine-Condition');
  await beritaAcaraPage.clickSearch();
  await page.waitForTimeout(1000);

  await expect(page.locator("//td[normalize-space()='BA Return']")).toBeVisible();

  await takeScreenshot(page, this, 'screenshot-checkConditionValidationBeritaAcara-BAReturn');
});

Then('User Filter or Search - Berita Acara Page', async function () {
  await beritaAcaraPage.fillNomorBA('BA/ST/INB/VPG/20250719/00001');
  await beritaAcaraPage.fillNomorDO('DO-BARU-LAGI-3');
  await beritaAcaraPage.clickSearch();
  await page.waitForTimeout(1000);
  const baNumber = await page.locator('//tbody/tr/td[1]');
  await expect(baNumber).toHaveText('BA/ST/INB/VPG/20250719/00001');
  const doNumber = await page.locator('//tbody/tr/td[5]');
  await expect(doNumber).toHaveText('DO-BARU-LAGI-3');

  await takeScreenshot(page, this, 'screenshot-filterOrSearch-BeritaAcaraPage');
});

Then('User Click the View eye icon - BAST when there is just 1 product', async function () {
  await beritaAcaraPage.fillNomorDO('DO-BARU-LAGI-3');
  await beritaAcaraPage.clickSearch();
  await beritaAcaraPage.chooseIconViewByDOName('DO-BARU-LAGI-3');

  const newPage = await page.waitForEvent('popup');
  this.newTab = newPage;
  await this.newTab.waitForLoadState();
  // klik tombol Download PDF di tab baru
  const { pdfData } = await downloadPdfAndRead(
    this.newTab,
    async () => {
      await this.newTab.locator("//button[normalize-space()='Download PDF']").click();
    },
    {
      outDir: path.join(process.cwd(), 'download-results-filter-BA'),
      fileName: 'berita-acara-bast.pdf',
    }
  );

  expect(pdfData.text).toContain('Berita Acara Serah Terima');
  expect(pdfData.text).toMatch('Complete Good');
  await takeScreenshot(
    this.newTab,
    this,
    'screenshot-clickTheViewEyeIcon-BASTWhenThereIsJust1Product '
  );
});

Then('User Click the View eye icon - BAST when there is more than 1 product', async function () {
  await beritaAcaraPage.chooseBAType('BAST');
  await beritaAcaraPage.fillNomorDO('DO-GABUNGAN-SN-005');
  await beritaAcaraPage.clickSearch();
  await beritaAcaraPage.chooseIconViewByDOName('DO-GABUNGAN-SN-005');

  const newPage = await page.waitForEvent('popup');
  this.newTab = newPage;
  await this.newTab.waitForLoadState();
  // klik tombol Download PDF di tab baru
  const { pdfData } = await downloadPdfAndRead(
    this.newTab,
    async () => {
      await this.newTab.locator("//button[normalize-space()='Download PDF']").click();
    },
    {
      outDir: path.join(process.cwd(), 'download-results-filter-BA'),
      fileName: 'berita-acara-bast.pdf',
    }
  );

  expect(pdfData.text).toContain('Berita Acara Serah Terima');
  const matches = pdfData.text.match(/Complete Good/gi) || [];

  // validasi harus sama dengan 3
  expect(matches.length).toBe(3);

  await takeScreenshot(
    this.newTab,
    this,
    'screenshot-clickTheViewEyeIcon-BASTWhenThereIsMoreThan1Product '
  );
});

Then('', async function () {
  await takeScreenshot(page, this, 'screenshot-validationButtonValidationSummaryEnable');
});

Then('', async function () {
  await takeScreenshot(page, this, 'screenshot-validationButtonValidationSummaryEnable');
});
