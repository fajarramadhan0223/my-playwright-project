const { Then } = require('@cucumber/cucumber');
const fs = require('fs');
const { expect } = require('@playwright/test');
const path = require('path');
const { takeScreenshot } = require('../utils/screenShotHelper');

// Then Section //
Then('User opens data product sub-menu', async function () {
  await page.click("//h1[normalize-space(text())='Registrasi']");
  await page.click(`//nav[contains(.,'Data Produk')]`);
  await takeScreenshot(page, this, 'screenshot-openDataProduct');
  await page.waitForLoadState('networkidle');
});

Then('User wants to approve the product', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.click("//button[normalize-space(text())='Setuju']");
  await page.click("//button[text()='Batal']/following-sibling::button");
  await page.waitForLoadState('networkidle');
  await takeScreenshot(page, this, 'screenshot-approve');
});

Then('User wants to reject the product', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.click("//button[normalize-space(text())='Tolak']");
  await page.fill("//textarea[@placeholder='Tulis alasan di sini']", 'Test');
  await page.click("//button[text()='Batal']/following-sibling::button");
  await page.waitForLoadState('networkidle');

  await takeScreenshot(page, this, 'screenshot-reject');
});

Then('User wants to cancel or back', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.click("//button[normalize-space(text())='Back']");
  await page.waitForLoadState('networkidle');
  await takeScreenshot(page, this, 'screenshot-cancel');
});

Then('User cannot input more than 200 characters', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.click("//button[normalize-space(text())='Tolak']");
  await page.fill(
    "//textarea[@placeholder='Tulis alasan di sini']",
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor.'
  );
  await expect(
    page.locator("//p[normalize-space(text())='Input max 255 characters.']")
  ).toBeVisible();
  await page.waitForLoadState('networkidle');
  await takeScreenshot(page, this, 'screenshot-cannotInputMoreThan200');
});

Then('User wants to close the modal and cancel the modal', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.click("//button[normalize-space(text())='Tolak']");
  await page.click("(//div[contains(@class,'flex items-start')]/following-sibling::button)[1]");
  await page.click("//button[normalize-space(text())='Tolak']");
  await page.click("//button[normalize-space(text())='Batal']");
  await takeScreenshot(page, this, 'screenshot-closeModal');
});

Then('User view details with waiting approval', async function () {
  const firstData = await page.locator(`//button[@class="hover:text-primary"]`).first();
  await firstData.click();
  await page.waitForTimeout(2000);
  await expect(page.locator("//span[normalize-space(text())='Waiting Approval']")).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-waitingApproval');
});

Then('User view details with approved', async function () {
  const firstData = await page.locator(`//button[@class="hover:text-primary"]`).first();
  await firstData.click();
  await page.waitForTimeout(2000);
  await expect(page.locator('//span[normalize-space(text())="Approved"]')).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-viewDetailApproved');
});

Then('User view details with rejected', async function () {
  const firstData = await page.locator(`//button[@class="hover:text-primary"]`).first();
  await firstData.click();
  await page.waitForTimeout(2000);
  await expect(page.locator('//span[normalize-space(text())="Rejected"]')).toBeVisible();
  await takeScreenshot(page, this, 'screenshot-viewDetailRejected');
});

Then('User view details and back or next', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.click("//button[normalize-space(text())='Back']");
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowLeft');
  await takeScreenshot(page, this, 'screenshot-backOrNext');
});

Then('User wants to recreate product data', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.click("//button[normalize-space(text())='Buat Ulang']");
  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Update']");
  await takeScreenshot(page, this, 'screenshot-recreate');
});

Then('User wants to cancel recreate product data', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.click("//button[normalize-space(text())='Buat Ulang']");
  await page.click("//button[normalize-space(text())='Cancel']");
  await takeScreenshot(page, this, 'screenshot-cancelRecreate');
});

Then('User wants to edit a product that has already been approved', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.waitForLoadState();
  await page.click("//button[normalize-space(text())='Edit']");
  await page.click("//span[normalize-space(text())='Inactive']");
  await page.click("//button[normalize-space(text())='Save Change']");
  await page.click("//button[normalize-space(text())='Update']");

  await page.waitForLoadState();

  await takeScreenshot(page, this, 'screenshot-verifyLogActivity');
});

Then('User wants to edit a product but canceled', async function () {
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.waitForLoadState();
  await page.click("//button[normalize-space(text())='Edit']");
  await page.click("//span[normalize-space(text())='Inactive']");
  await page.click("//button[normalize-space(text())='Cancel']");
  await takeScreenshot(page, this, 'screenshot-editProductCancel');
});

Then('Super admin creates a new user', async function () {
  let randomName = 'User-' + Math.random().toString(36).substring(2, 10);
  let randomEmail = 'user_' + Math.random().toString(36).substring(2, 10) + '@mail.com';
  let randomPhoneNumber =
    '8' +
    Math.floor(Math.random() * 10000000000)
      .toString()
      .padStart(10, '0');

  await page.click("//h1[normalize-space(text())='User Management']");
  await page.click("//button[normalize-space()='Create New']");
  await page.click("//button[contains(.,'Pilih Role')]");
  await page.click("//li[normalize-space(text())='Delivery Operation Leader']");
  await page.fill("//input[@placeholder='Masukkan Nama lengkap']", '');
  await page.type("//input[@placeholder='Masukkan Nama lengkap']", randomName, {
    force: true,
  });
  await page.fill("//input[@placeholder='Masukkan Nomor telepon']", randomPhoneNumber);
  await page.fill("//input[@type='email']", randomEmail);
  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Save']", {
    force: true,
  });
  await page.waitForTimeout(2000);
  await takeScreenshot(page, this, 'screenshot-createuser');
});

// And Section //
Then('User move to created product page', async function () {
  await page.click("//button[normalize-space()='Create New']");
  await takeScreenshot(page, this, 'screenshot-moveToCreatedProduct');
});

Then(
  'User checks session timeout after 10 minutes of inactivity',
  { timeout: 720000 },
  async function () {
    await page.waitForTimeout(720000);
    await page.reload();
    const screenshotPath = `test-results/screenshot-timeout`;
    await page.screenshot({ path: screenshotPath });
  }
);

Then('User filters product {string} type', async function (filter) {
  await page.click('//button[contains(.,"Tipe Produk")]');
  await page.click(`//li[normalize-space(text())="${filter}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector(`text=${filter}`);
  await takeScreenshot(page, this, 'screenshot-filterProduct');
});

Then('User filters category product {string}', async function (filter) {
  await page.click("//button[contains(.,'Kategori Produk')]");
  await page.click(`//li[normalize-space(text())="${filter}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector(`text=${filter}`);
});

Then('User filters serial number {string}', async function (filter) {
  await page.click("//button[contains(.,'Serial Number')]");
  await page.click(`//li[normalize-space(text())="${filter}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector(`text=${filter}`);
  await takeScreenshot(page, this, 'screenshot-filterSerialNumber');
});

Then('User filters barcode {string}', async function (filter) {
  await page.click("//button[contains(.,'Barcode')]");
  await page.click(`//li[normalize-space(text())="${filter}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector(`text=${filter}`);
  await takeScreenshot(page, this, 'screenshot-filterBarcode');
});

Then('User filters status {string}', async function (filter) {
  await page.click("//button[contains(.,'Status')]");
  await page.click(`//li[normalize-space(text())="${filter}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector(`text=${filter}`);
  await takeScreenshot(page, this, 'screenshot-filterStatus');
});

Then('User filters approval {string}', async function (filter) {
  await page.click("//button[contains(.,'Approval Status')]");
  await page.click(`//li[normalize-space(text())="${filter}"]`);
  await page.click("//button[normalize-space(text())='Search']");
  await takeScreenshot(page, this, 'screenshot-filterApproval');
});

Then('User filter by search field {string}', async function (product) {
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");
  await page.waitForSelector(`text=${product}`);
  await takeScreenshot(page, this, 'screenshot-filterBySearch');
});

Then('User check suggestion search dropdown {string}', async function (suggestion) {
  await page.fill("//input[@placeholder='Cari nama produk di sini']", suggestion);
  if (suggestion !== 'Ne') {
    await page.waitForSelector(`//ul[contains(@class,'suggestions-dropdown')]`);
    await takeScreenshot(page, this, 'screenshot-SUGGESTIONSearch');
  }
});

Then('User filter search field without select filter', async function () {
  await page.click("//button[normalize-space(text())='Search']");
  await takeScreenshot(page, this, 'screenshot-archivedataproduct');
});

Then('User filter search field with invalid data {string}', async function (product) {
  await page.fill("//input[@placeholder='Cari nama produk di sini']", product);
  await page.click("//button[normalize-space(text())='Search']");

  await takeScreenshot(page, this, 'screenshot-invalidproduct');
});

Then('User check show suggestion search dropdown {string}', async function (suggestion) {
  await page.fill("//input[@placeholder='Cari nama produk di sini']", suggestion);
  await page.click("//button[normalize-space(text())='Search']");

  await takeScreenshot(page, this, 'screenshot-suggestionSearchDropdown');
});

Then('User move another page', async function () {
  await page.click("//li[normalize-space(text())='2']");
  await page.click("//li[normalize-space(text())='1']");

  await takeScreenshot(page, this, 'screenshot-pagination');
});

Then('User download archieve data product', async function () {
  await page.click("//span[normalize-space(text())='Download']");

  await takeScreenshot(page, this, 'screenshot-downloadarchievedataproduct');
});

Then('The user views data according to their role leader', async function () {
  await page.waitForSelector('//table/tbody/tr/td[11]');
  // Ambil semua teks kolom ke-11 (Approval Status)
  const raw = await page.locator('//table/tbody/tr/td[11]').allTextContents();

  // Mapping
  const order = { 'waiting approval': 0, approved: 1, rejected: 2 };
  const norm = (s) => s.replace(/\s+/g, ' ').trim().toLowerCase();

  // Ubah ke angka
  const nums = raw.map((s) => order[norm(s)]);

  // Pastikan semua dikenal
  expect(nums.includes(undefined), `Ada status tak dikenal: ${raw.join(', ')}`).toBeFalsy();

  // Validasi: tiap langkah hanya boleh tetap (0) atau naik satu (1)
  const ok = nums.every((v, i, a) => i === 0 || (v >= a[i - 1] && v - a[i - 1] <= 1));

  expect(ok, `Urutan salah. Dapat: ${raw.join(' → ')}`).toBeTruthy();

  await takeScreenshot(page, this, 'screenshot-viewDataTheirRoleLeader');
});

Then('The user views data according to their role staff', async function () {
  const statusElements = await page.$$('//table/tbody/tr/td[9]');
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
  await takeScreenshot(page, this, 'screenshot-viewDataTheirRoleStaff');
});

Then('The user views the product data details', async function () {
  await page.locator('//tr[1]/td[12]').scrollIntoViewIfNeeded();
  await page.locator('//tr[1]/td[12]//button').click({ force: true });
  await takeScreenshot(page, this, 'screenshot-detaildataproduk');
  // await page.click("//button[normalize-space(text())='Back']");
});

Then('User logout of the application', async function () {
  await page.locator("(//button[@type='submit'])[1]").click();
  await expect(page.locator("//h2[normalize-space(text())='Konfirmasi']")).toBeVisible();
  await page.click("//button[normalize-space(text())='Exit']");
  await takeScreenshot(page, this, 'screenshot-logout');
  await page.waitForLoadState();
});

Then('User wants to create a product {string}', async function (tag) {
  await page.click("//button[normalize-space()='Create New']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  randomProductName = `${tag}-Produk-` + Math.random().toString(36).substring(2, 10);
  await page.fill("//input[@placeholder='Masukkan Nama Produk']", randomProductName);
  await page.click("(//input[@value='Tidak ada'])[1]");
  await takeScreenshot(page, this, 'screenshot-createProduct');

  if (tag.toLowerCase() === 'single') {
    await page.click(`//span[normalize-space(text())='${tag}']`);
  } else if (tag.toLowerCase() === 'bundle') {
    await page.click(`//span[normalize-space(text())='${tag}']`);
    await page.click("(//input[@type='checkbox'])[1]");
    await page.click("//span[normalize-space(text())='Pilih Baterai']");
    await page.click("//li[normalize-space(text())='Automation Baterai']");
    await page.click("(//input[@type='checkbox'])[3]");
    await page.click("(//input[@type='checkbox'])[4]");
    await page.click("(//input[@type='checkbox'])[5]");
  } else {
    console.log('data tidak sesuai');
  }

  await page.click("(//input[@value='Tidak ada'])[2]");
  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Save']");

  await takeScreenshot(page, this, 'screenshot-createproduct');
});

Then('User wants to verify product type', async function () {
  await page.click("//button[normalize-space()='Create New']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.waitForSelector("//li[normalize-space(text())='Dongle']");
  await page.waitForSelector("//li[normalize-space(text())='EDC']");
  await page.waitForSelector("//li[normalize-space(text())='SIM Card']");
  await page.waitForSelector("//li[normalize-space(text())='SAM Card']");
  await page.waitForSelector("//li[normalize-space(text())='Baterai']");
  await page.waitForSelector("//li[normalize-space(text())='Adaptor']");
  await page.waitForSelector("//li[normalize-space(text())='Thermal']");
  await page.waitForSelector("//li[normalize-space(text())='Stop Kontak']");
  await page.waitForSelector("//li[normalize-space(text())='Sticker']");
  await page.waitForSelector("//li[normalize-space(text())='Kabel ECR']");
  await takeScreenshot(page, this, 'screenshot-verifyDataProduct');
});

Then('User wants to input all characters', async function () {
  await page.click("//button[normalize-space()='Create New']");
  await page.fill("//input[@placeholder='Masukkan Nama Produk']", 'Aa!@#1');
  await takeScreenshot(page, this, 'screenshot-inputAllCharacter');
});

Then('User wants to add a new product category', async function () {
  await page.click("//button[normalize-space()='Create New']");
  await page.fill("//input[@placeholder='Pilih Kategori Produk']", 'lorem 123!@#');

  await takeScreenshot(page, this, 'screenshot-addNewCategoryProduct');
});

Then('User creates a product that has a serial number', async function () {
  await page.click("//button[normalize-space()='Create New']");
  await page.click("(//input[@value='Ada'])[1]");
  await page.waitForLoadState();
  await page.click("(//input[@value='Tidak ada'])[1]");
  await takeScreenshot(page, this, 'screenshot-productHasSerialNumber');
});

Then(
  'User adds a new product by selecting both single and bundle types {string}',
  async function (tag) {
    await page.click("//button[normalize-space()='Create New']");
    await page.click("//button[contains(.,'Pilih Tipe Produk')]");
    await page.click("//li[normalize-space(text())='EDC']");
    randomProductName = `${tag}-Produk-` + Math.random().toString(36).substring(2, 10);
    await page.fill("//input[@placeholder='Masukkan Nama Produk']", randomProductName);
    await page.click("(//input[@value='Tidak ada'])[1]");

    if (tag === 'Single') {
      await page.click(`//span[normalize-space(text())='${tag}']`);
      await expect(page.locator("(//button[@aria-labelledby='select-label'])[2]")).toBeDisabled();
    } else if (tag === 'Bundle') {
      await page.click(`//span[normalize-space(text())='${tag}']`);
      await expect(page.locator("//p[contains(@class,'font-semibold text-xs')]")).toBeVisible();
    } else {
      console.log('data tidak sesuai ');
    }

    await takeScreenshot(page, this, 'screenshot-createbytypeproduct');
  }
);

Then(
  'User wants to ensure that bundle product validation requires at least one item',
  async function () {
    await page.click("//button[normalize-space()='Create New']");
    await page.click("//span[normalize-space(text())='Bundle']");

    await takeScreenshot(page, this, 'screenshot-validationBundle');
  }
);

Then('User wants to create a product that has a barcode', async function () {
  await page.click("//button[normalize-space()='Create New']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  randomProductName = `Produk-` + Math.random().toString(36).substring(2, 10);
  await page.fill("//input[@placeholder='Masukkan Nama Produk']", randomProductName);
  await page.click("(//input[@value='Tidak ada'])[1]");
  await page.click("//span[normalize-space(text())='Single']");
  await page.click("(//input[@value='Ada'])[2]");
  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Save']");
  await page.fill("//input[@placeholder='Cari nama produk di sini']", randomProductName);
  await page.click("//button[normalize-space(text())='Search']");
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.waitForSelector("//button[normalize-space(text())='Print']");
  await page.click("//button[normalize-space(text())='Print']");

  await takeScreenshot(page, this, 'screenshot-createbarcodeproduct');
});

Then('User creates a bundle product {string}', async function (bundle) {
  await page.click("//button[normalize-space()='Create New']");
  await page.click("//button[contains(.,'Pilih Tipe Produk')]");
  await page.click("//li[normalize-space(text())='EDC']");
  randomProductName = `Produk-` + Math.random().toString(36).substring(2, 10);
  await page.fill("//input[@placeholder='Masukkan Nama Produk']", randomProductName);
  await page.click("(//input[@value='Tidak ada'])[1]");
  await page.click("//span[normalize-space(text())='Bundle']");

  if (bundle === 'battery') {
    await page.click("(//input[@type='checkbox'])[1]");
    await page.click("//button[contains(.,'Pilih Baterai')]");
    await page.click("//li[normalize-space(text())='Automation Baterai']");
  } else if (bundle === 'adaptor') {
    await page.click("(//input[@type='checkbox'])[2]");
    await page.click("//button[contains(.,'Pilih Adaptor')]");
    await page.click("//ul[@aria-label='Dropdown options']//li[1]");
  } else if (bundle === 'Tutup Baterai') {
    await page.click("(//input[@type='checkbox'])[3]");
  } else if (bundle === 'Cover Print') {
    await page.click("(//input[@type='checkbox'])[4]");
  } else if (bundle === 'Kabel (Dongle)') {
    await page.click("(//input[@type='checkbox'])[5]");
  } else {
    console.log('Pilih bundle yang terdaftar');
  }
  await page.click("(//input[@value='Ada'])[2]");
  await page.click("//button[normalize-space(text())='Create']");
  await page.click("//button[normalize-space(text())='Save']");
  await takeScreenshot(page, this, 'screenshot-createBundleProduct');
});

Then('User inputs more than 255 characters', async function () {
  await page.click("//button[normalize-space()='Create New']");
  await page.waitForSelector("//input[@placeholder='Masukkan Nama Produk']");
  await page.fill(
    "//input[@placeholder='Masukkan Nama Produk']",
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor.'
  );

  await takeScreenshot(page, this, 'screenshot-validationmaxlenght');
});

Then('User wants to verify the activity log', async function () {
  await page.fill("//input[@placeholder='Cari nama produk di sini']", 'SAM Card Dummy 1');
  await page.click("//button[normalize-space(text())='Search']");
  await page.click(`//button[@class="hover:text-primary"]`);
  await page.locator("(//h4[normalize-space()='Riwayat Aktivitas'])[1]").scrollIntoViewIfNeeded();
  await page.waitForLoadState();

  await takeScreenshot(page, this, 'screenshot-verifyLogActivity');
});
