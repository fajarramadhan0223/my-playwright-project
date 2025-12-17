
const {  Then } = require('@cucumber/cucumber');
const { setDefaultTimeout } = require('@cucumber/cucumber');
setDefaultTimeout(60000);


const { expect } = require('@playwright/test');
const fs = require("fs");

  // ini bisa di gunakan untuk yang lain di halaman list data monitoring
  Then('user opens data menus preventive Maintenance', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "7424337100");
    await global.page.click('//button[contains(text(),"Search")]')
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
  });

  Then('User opens "Monitoring" detail page', async function () {
    await page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await expect(global.page.locator('//h2[contains(text(),"Detail")]')).toBeVisible();
    await global.page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });


  
  // secara real data belum menemukan data yang kosong
  Then('User opens data detail in riwayat status data no result', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "745299019");
    await global.page.click('//button[contains(text(),"Search")]')
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await expect(global.page.locator('//tr/td[text()="No data available"]')).toBeVisible();
    await global.page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-no-results.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status', async function () {
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();

    //  Ambil semua data tanggal dari kolom tabel
    const dateText = await page.locator("//table/tbody//td[2]").allTextContents();
    // Convert string → Date object
    const dates = dateText.map(text => new Date(text));
     // Buat array copy lalu sort descending
    const sortedDates = [...dates].sort((a, b) => b.getTime() - a.getTime());
    // Assertion: apakah array asli sudah sama dengan array sorted
    await expect(dates).toEqual(sortedDates);
    
    await global.page.waitForTimeout(2000); // Waits for 2 seconds
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show modal field kelengkapan edc and close modal', async function () {
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[17]/button[1]");
    await page.click("(//h2[normalize-space()='Detail Kelengkapan EDC'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-kelEdc-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status show modal kelengkapan edc and click back', async function () {
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[17]/button[1]");
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-kelEdc-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status show modal health check edc and close modal', async function () {
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[18]/button[1]");
    await page.click("(//h2[normalize-space()='Detail Health Check'])/following-sibling::div");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-hcheck-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status show modal health check edc and click back', async function () {
    
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[18]/button[1]");
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-hcheck-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status show modal data informasi aplikasi & jaringan and close modal', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    await page.click("(//h2[normalize-space()='Detail Informasi Aplikasi & Jaringan'])/following-sibling::div");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-a&j-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat statusdata informasi aplikasi & jaringan and click back', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-a&j-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status show modal data alasan bukan prioritas and close modal', async function () {

    await page.locator("//tbody/tr[1]/td[28]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[28]/button[1]");
    await page.click("(//h2[normalize-space()='Detail Alasan Bukan Prioritas'])/following-sibling::div");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-abp-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status data alasan bukan prioritas and click back', async function () {

    await page.locator("//tbody/tr[1]/td[28]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[28]/button[1]");
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-abp-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status show modal data informasi pic merchant and close modal', async function () {

    await page.locator("//tbody/tr[1]/td[30]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[30]/button[1]");
    await page.click("(//h2[normalize-space()='Detail Informasi PIC Merchant'])/following-sibling::div");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status data informasi pic merchant and click back', async function () {

    await page.locator("//tbody/tr[1]/td[30]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[30]/button[1]");
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status show modal data training material and close modal', async function () {

    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[31]/button[1]");
    await page.click("(//h2[normalize-space()='Detail Training Material'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-tm-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail in Monitoring page riwayat status data training material and click back', async function () {

    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[31]/button[1]");
    await page.waitForTimeout(1000);
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-tm-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  // Verifikasi link Latitude and Longitude
  Then('User opens data detail monitoring section riwayat status verify link Latitude and Longitude', async function () {

    await page.waitForSelector("//tbody/tr[1]/td[8]");
    await page.click("//tbody/tr[1]/td[8]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-l&l-click.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });



  // Verifikasi tanggal & jam pengerjaan
  Then('User opens data detail monitoring section riwayat status verify date task', async function () {

    const tanggalElement = page.locator("//tbody/tr[1]/td[2]");
    await expect(tanggalElement).toBeVisible();
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-verify-date-task.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });
  
  // verify foto ty tampil 
  Then('User opens data detail monitoring section riwayat status verify foto task', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "733403940");
    await global.page.click('//button[contains(text(),"Search")]')
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[35]/button");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-verify-date-task.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show field kelengkapan edc baik', async function () {
    await page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await page.click("//a[normalize-space(text())='Monitoring']");
    await page.fill("//input[@placeholder='Cari TID disini']", "80677356");
    await page.click('//button[contains(text(),"Search")]')
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    await page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[17]/button[1]")).toContainText('EDC Baik')
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-kelEdc-baik.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show field kelengkapan edc problem', async function () {
    await page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await page.click("//a[normalize-space(text())='Monitoring']");
    await page.fill("//input[@placeholder='Cari TID disini']", "7424337100");
    await page.click('//button[contains(text(),"Search")]')
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    await page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[17]/button[1]")).toContainText('EDC Problem');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-kelEdc-problem.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });
  // data lagi di cari
  Then('Monitoring details section riwayat status show label HC edc baik', async function () {
    await page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await page.click("//a[normalize-space(text())='Monitoring']");
    await page.fill("//input[@placeholder='Cari TID disini']", "733403941");
    await page.click('//button[contains(text(),"Search")]');
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    await page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[18]/button[1]")).toContainText('EDC Baik');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-hc-edcBaik.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show label HC edc problem', async function () {
    await page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await page.click("//a[normalize-space(text())='Monitoring']");
    await page.fill("//input[@placeholder='Cari TID disini']", "80677356");
    await page.click('//button[contains(text(),"Search")]');
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    await page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[18]/button[1]")).toContainText('EDC Problem');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-hc-edcProblem.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show label Training Material Dilakukan Training', async function () {
    await page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await page.click("//a[normalize-space(text())='Monitoring']");
    await page.fill("//input[@placeholder='Cari TID disini']", "80677356");
    await page.click('//button[contains(text(),"Search")]');
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    await page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[31]/button[1]")).toContainText('Dilakukan Training');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-dilakukanTraining.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  // lagi di cari
  Then('Monitoring details section riwayat status show label Training Material Tidak Dilakukan Training', async function () {
    await page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await page.click("//a[normalize-space(text())='Monitoring']");
    await page.fill("//input[@placeholder='Cari TID disini']", "742743371");
    await page.click('//button[contains(text(),"Search")]');
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    await page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();;
    await expect(global.page.locator("//tbody/tr[1]/td[31]/button[1]")).toContainText('Tidak Dilakukan Training');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-tidakDilakukanTraining.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User click pagination list riwayat status', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "80677356");
    await global.page.click('//button[contains(text(),"Search")]')
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await expect(global.page.locator('//form/div[contains(text(),"Riwayat Status")]')).toBeVisible();
    await page.click('//li[normalize-space()="2"]');
    await global.page.waitForTimeout(3000); // Waits for 2 seconds
    await expect(global.page.locator('//td[normalize-space()="3"]')).toBeVisible();
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-paging.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show modal field kelengkapan edc', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "80677356");
    await global.page.click('//button[contains(text(),"Search")]')
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[17]/button[1]");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-kelEdc-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show modal field Health Check', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "80677356");
    await global.page.click('//button[contains(text(),"Search")]')
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[18]/button[1]");
    // await page.click("(//h2[normalize-space()='Detail Health Check'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-hcheck-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show modal field informasi aplikasi & jaringan', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    // await page.click("(//h2[normalize-space()='Detail Informasi Aplikasi & Jaringan'])/following-sibling::div");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-a&j-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show modal field alasan bukan prioritas', async function () {

    await page.locator("//tbody/tr[1]/td[28]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[28]/button[1]");
    // await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-abp-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show modal field informasi pic merchant', async function () {

    await page.locator("//tbody/tr[1]/td[30]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[30]/button[1]");
    // await page.click("(//h2[normalize-space()='Detail Informasi PIC Merchant'])/following-sibling::div");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status show modal field training material', async function () {

    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[31]/button[1]");
    // await page.click("(//h2[normalize-space()='Detail Training Material'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-tm-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status verify selected konven', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    await expect(global.page.locator("//button[normalize-space(text())='Konven']")).toBeVisible();
    // await page.click("(//h2[normalize-space()='Detail Informasi Aplikasi & Jaringan'])/following-sibling::div");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-konven.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status verify selected android', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "7452990190");
    await global.page.click('//button[contains(text(),"Search")]')
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    await expect(global.page.locator("//button[normalize-space(text())='Android']")).toBeVisible();
    // await page.click("(//h2[normalize-space()='Detail Informasi Aplikasi & Jaringan'])/following-sibling::div");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-android.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('Monitoring details section riwayat status verify field recon result unmatch', async function () {
    // await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    // await global.page.click("//a[normalize-space(text())='Monitoring']");
    // await global.page.fill("//input[@placeholder='Cari TID disini']", "71003495691");
    // await global.page.click('//button[contains(text(),"Search")]');
    // await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//tbody/tr[1]/td[13]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[13]")).toBeVisible();
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-unmatch.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  // ini bisa di gunakan untuk yang lain di halaman list data monitoring
  Then('access menus Corrective Maintenance', async function () {
    await global.page.click("//h1[normalize-space(text())='Corrective Maintenance']");
  });

  Then('search data by case ID {string}', async function (caseId) {
    await page.click("//input[@placeholder='Cari di sini']");
    await page.fill("//input[@placeholder='Masukan Case ID']", caseId);
    await page.click("(//button[contains(@class,'flex justify-between')])[1]");
    await page.click("//li[normalize-space(text())='All']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.locator("//tbody/tr[1]/td[18]/div/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[18]/div/button[1]");
  });

  Then('verify detail data CM', async function () {
    await expect(global.page.locator("//h2[normalize-space(text())='Detail Corrective Maintenance']")).toBeVisible();
    await page.waitForTimeout(3000);
    const screenshotPath = `test-results/screenshot-detail-cm.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('verify status history data based on the most recent date', async function () {
    await page.locator("//div[normalize-space(text())='Riwayat Status']").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[2]")).toBeVisible();
    await page.waitForTimeout(3000);
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-by-desc.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('click link latitude and longitude detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[8]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[8]");
    await page.waitForTimeout(3000);
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-link-maps.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('details CM section riwayat status verify field recon result unmatch', async function () {
    await page.locator("//tbody/tr[1]/td[13]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[13]")).toContainText('Unmatch');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-unmatch.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('details CM section riwayat status verify field jenis pekerjaan filled cm-visit', async function () {
    await page.locator("//tbody/tr[1]/td[15]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[15]")).toContainText('CM - VISIT');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-jk-visit.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('verify detail CM field jenis pekerjaan filled cm-thermal', async function () {
    await page.locator("//tbody/tr[1]/td[15]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[15]")).toContainText('CM - THERMAL');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-jk-thermal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('details CM section riwayat status verify field kesesuaian case id filled tidak', async function () {
    await page.locator("//tbody/tr[1]/td[32]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[32]")).toContainText('Tidak');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-kci-tidak.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('details CM section riwayat status verify field Butuh EDC pengganti filled YA', async function () {
    await page.locator("//tbody/tr[1]/td[33]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[33]/button[1]")).toContainText('Ya');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-bep-ya.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('details CM section riwayat status verify field Butuh EDC pengganti filled Tidak', async function () {
    await page.locator("//tbody/tr[1]/td[33]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[33]/button[1]")).toContainText('Tidak');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-bep-ya.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('details CM section riwayat click pagination list riwayat status', async function () {
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await expect(global.page.locator('//form/div[contains(text(),"Riwayat Status")]')).toBeVisible();
    await page.click('//li[normalize-space()="2"]');
    await global.page.waitForTimeout(3000); // Waits for 2 seconds
    await expect(global.page.locator('//td[normalize-space()="3"]')).toBeVisible();
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-paging.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('opens data detail CM section riwayat status verify foto task', async function () {

    await page.click("//tbody/tr[1]/td[35]/button");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-cm-verify-foto-task.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details section riwayat status show field kelengkapan edc problem', async function () {
    
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[17]/button[1]")).toContainText('EDC Problem');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-kelEdc-problem.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('verify cm show label label HC edc problem', async function () {
    
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[18]/button[1]")).toContainText('EDC Problem');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-hc-edcProblem.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('verify CM show label Training Material Dilakukan Training', async function () {
    
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[31]/button[1]")).toContainText('Dilakukan Training');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-dilakukanTraining.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('verify CM show label Training Material Tidak Dilakukan Training', async function () {
    
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[31]/button[1]")).toContainText('Tidak Dilakukan Training');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-tidakDilakukanTraining.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details section riwayat status show modal field kelengkapan edc', async function () {
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[17]/button[1]");
    await expect(global.page.locator("(//h2[normalize-space()='Detail Kelengkapan EDC'])")).toBeVisible();
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-kelEdc-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details section riwayat status show modal field Health Check', async function () {
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[18]/button[1]");
    await expect(global.page.locator("(//h2[normalize-space()='Detail Health Check'])")).toBeVisible();
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-hcheck-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details section riwayat status show modal field informasi aplikasi & jaringan', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    await expect(global.page.locator("(//h2[normalize-space()='Detail Informasi Aplikasi & Jaringan'])")).toBeVisible();
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-a&j-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details section riwayat status show modal field alasan bukan prioritas', async function () {

    await page.locator("//tbody/tr[1]/td[28]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[28]/button[1]");
    await expect(global.page.locator("(//h2[normalize-space()='Detail Alasan Bukan Prioritas'])")).toBeVisible();
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-abp-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details section riwayat status show modal field informasi pic merchant', async function () {
    await page.locator("//tbody/tr[1]/td[30]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[30]/button[1]");
    await expect(global.page.locator("(//h2[normalize-space()='Detail Informasi PIC Merchant'])")).toBeVisible();
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-ipm-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details section riwayat status show modal field training material', async function () {
    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[31]/button[1]");
    await expect(global.page.locator("(//h2[normalize-space()='Detail Training Material'])")).toContainText('Detail Training Material');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-tm-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });
  
  Then('User download archieve data riwayat status', async function() {
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.click("//span[normalize-space(text())='Download']");
    await global.page.waitForTimeout(2000); // Waits for 2 seconds
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-download.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('search datas by case ID {string}', async function (caseId) {
    await page.click("//input[@placeholder='Cari di sini']");
    await page.fill("//input[@placeholder='Masukan Case ID']", caseId);
    await page.click("(//button[contains(@class,'flex justify-between')])[1]");
    await page.click("//li[normalize-space(text())='All']");
    await page.click("//button[normalize-space(text())='Search']");
    await page.locator("//tbody/tr[1]/td[17]/div/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[17]/div/button[1]");
  });

  Then('User download archieve data riwayat status cm', async function() {
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await global.page.waitForTimeout(3000);
    await page.click("//span[normalize-space(text())='Download']");
    await global.page.waitForTimeout(2000); // Waits for 2 seconds
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-download.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details section riwayat status show field kelengkapan edc baik', async function () {
    
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[17]/button[1]")).toContainText('EDC Baik');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-kelEdc-baik.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details section riwayat status show field health check baik', async function () {
    
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[18]/button[1]")).toContainText('EDC Baik');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-hcedc-baik.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and close field kelengkapan edc in detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[17]/button[1]");
    await page.waitForTimeout(2000);
    await page.click("(//h2[normalize-space()='Detail Kelengkapan EDC'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-kelEdc-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and back field kelengkapan edc in detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[17]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[17]/button[1]");
    await page.waitForTimeout(2000);
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-kelEdc-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and close field health check in detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[18]/button[1]");
    await page.waitForTimeout(2000);
    await page.click("(//h2[normalize-space()='Detail Health Check'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-hc-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and back field health check in detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[18]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[18]/button[1]");
    await page.waitForTimeout(2000);
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-hc-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and close field aplikasi & jaringan in detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    await page.waitForTimeout(2000);
    await page.click("(//h2[normalize-space()='Detail Informasi Aplikasi & Jaringan'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-a&j-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and back field aplikasi & jaringan in detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    await page.waitForTimeout(2000);
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-a&j-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user verify selected konven in detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    await expect(global.page.locator("//button[normalize-space(text())='Konven']")).toHaveClass(/bg-gray-400 text-gray-800/);
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-CM-riwayat-status-konven.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user verify selected Android in detail CM', async function () {
    
    await page.locator("//tbody/tr[1]/td[22]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button[1]");
    await expect(global.page.locator("//button[normalize-space(text())='Android']")).toHaveClass(/bg-gray-400 text-gray-800/);
    // await page.click("(//h2[normalize-space()='Detail Informasi Aplikasi & Jaringan'])/following-sibling::div");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-CM-riwayat-status-android.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  //  ini data nya masih kosong jadi belum bisa running automation nya, mulai dari line ini
  Then('user show modal and close field alasan bukan prioritas in detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[28]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[28]/button[1]");
    await page.waitForTimeout(2000);
    await page.click("(//h2[normalize-space()='Detail Alasan Bukan Prioritas'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-abp-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and back field alasan bukan prioritas in detail CM', async function () {
    await page.locator("//tbody/tr[1]/td[28]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[28]/button[1]");
    await page.waitForTimeout(2000);
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-abp-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and close field informasi pic merchant in detail CM', async function () {

    await page.locator("//tbody/tr[1]/td[30]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[30]/button[1]");
    await page.click("(//h2[normalize-space()='Detail Informasi PIC Merchant'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and back field informasi pic merchant in detail CM', async function () {

    await page.locator("//tbody/tr[1]/td[30]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[30]/button[1]");
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and close field training material in detail CM', async function () {

    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[31]/button[1]");
    await page.click("(//h2[normalize-space()='Detail Training Material'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and back field training material in detail CM', async function () {

    await page.locator("//tbody/tr[1]/td[31]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[31]/button[1]");
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal field Kesesuaian CaseId Tidak in detail CM', async function () {

    await page.locator("//tbody/tr[1]/td[32]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[32]/button[1]");
    await expect(page.locator("(//h2[normalize-space()='Detail Kejadian/Kerusakan Sebenarnya'])")).toContainText('Detail Kejadian/Kerusakan Sebenarnya');
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and close field Kesesuaian CaseId Tidak in detail CM', async function () {

    await page.locator("//tbody/tr[1]/td[32]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[32]/button[1]");
    await page.click("(//h2[normalize-space()='Detail Kejadian/Kerusakan Sebenarnya'])/following-sibling::div");
    await page.waitForTimeout(3000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal-close.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('user show modal and back field Kesesuaian CaseId Tidak in detail CM', async function () {

    await page.locator("//tbody/tr[1]/td[32]/button[1]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[32]/button[1]");
    await page.click("(//button[@type='button'][normalize-space()='Back'])[2]");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-ipm-modal-back.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('opens data detail CM section riwayat status verify liink wo digital', async function () {

    await page.click("//tbody/tr[1]/td[14]/button");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-cm-verify-link-wo.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('User opens data detail monitoring section riwayat status verify link wo digital', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "7424337100");
    await global.page.click('//button[contains(text(),"Search")]')
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//form/div[contains(text(),'Riwayat Status')]").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[14]/button");
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-verify-link-wo.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  // data yang ready belum ada
  Then('Monitoring details section riwayat status verify field recon result Match', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "7424337100");
    await global.page.click('//button[contains(text(),"Search")]');
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//tbody/tr[1]/td[13]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[13]")).toBeVisible();
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-verify-link-wo.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  // data yang ready belum ada
  Then('Monitoring details section riwayat status verify field test transaction rp12', async function () {
    await global.page.click("//h1[normalize-space(text())='Preventive Maintenance']");
    await global.page.click("//a[normalize-space(text())='Monitoring']");
    await global.page.fill("//input[@placeholder='Cari TID disini']", "7424337100");
    await global.page.click('//button[contains(text(),"Search")]');
    await global.page.click("//tbody/tr[1]/td[13]/div/button[1]");
    await page.locator("//tbody/tr[1]/td[11]").scrollIntoViewIfNeeded();
    await expect(global.page.locator("//tbody/tr[1]/td[11]")).toBeVisible();
    await page.waitForTimeout(3000); // Waits for 3 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-monitoring-riwayat-status-verify-link-wo.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details verify value Com Line Not GPRS', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button");
    await expect(global.page.locator("(//h2[normalize-space()='Detail Informasi Aplikasi & Jaringan'])")).toBeVisible();
    await expect(global.page.locator("//div[text()='Provider SIM Card yang saat ini digunakan']/following-sibling::div")).toBeEmpty();

    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-a&j-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });

  Then('CM details verify value Com Line Not GPRS or Wi-Fi', async function () {
    await page.locator("//tbody/tr[1]/td[22]/button").scrollIntoViewIfNeeded();
    await page.click("//tbody/tr[1]/td[22]/button");
    await expect(global.page.locator("(//h2[normalize-space()='Detail Informasi Aplikasi & Jaringan'])")).toBeVisible();
    await expect(global.page.locator("//div[text()='Type Signal EDC Dilokasi?']/following-sibling::div")).toBeEmpty();

    await page.waitForTimeout(2000); // Waits for 2 seconds (use sparingly)
    const screenshotPath = `test-results/screenshot-detail-cm-riwayat-status-a&j-modal.png`;
    await page.screenshot({ path: screenshotPath });
    const image = fs.readFileSync(screenshotPath);
    this.attach(image, "image/png");
  });


  


