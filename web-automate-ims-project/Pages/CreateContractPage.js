const { selectDropdownMenu, clickButton } = require('../utils/filter-contract.js');
const { expect } = require('@playwright/test');

class CreateContractPage {
  constructor(page) {
    this.page = page;
    this.namaVendor = page.getByPlaceholder('Pilih nama vendor di sini');
    this.rentangTanggal = page.locator(`(//input[@placeholder= "Pilih rentang tanggal"])[2]`);
    this.nextMonth = page.locator('.flatpickr-next-month');
    this.prevMonth = page.locator('.flatpickr-prev-month');
    this.tipeKontrak = page.locator("//span[text()='Pilih Tipe Kontrak']");
    this.nomorKontrak = page.getByPlaceholder('Masukkan Nomor Kontrak/SPK/SPP/Adendum');
    this.tipeProduk = page.locator("//span[text()='Pilih Tipe Produk']");
    this.namaProduk = page.locator("//span[text()='Pilih Produk']");
    this.qtyProduk = page.getByPlaceholder('Qty Produk');
    this.warnaEDC = page.locator("//span[text()='Pilih Warna EDC']");
    this.btnTambahProduk = page.locator("//button[normalize-space(text())='Add Product']");
    this.btnTambahBuffer = page.locator("//button[normalize-space(text())='Add Buffer']");
    this.btnCancel = page.locator("//button[text()='Cancel']");
    this.btnCreate = page.locator("//button[text()='Create']");
    this.btnReject = page.locator("//button[text()='Reject']");
    this.btnApprove = page.locator("//button[text()='Approve']");
    this.btnBack = page.locator("//button[text()='Back']");
    this.btnSave = page.locator("//button[text()='Save']");
    this.btnBatal = page.locator("//button[text()='Batal']");
    this.btnSetuju = page.locator("//button[text()='Setuju']");
    this.btnTolak = page.locator("//button[text()='Tolak']");
    this.popUpKonfirmasi = page.locator(`//h2[contains(text(), "Konfirmasi")]/parent::*`);
    this.iconX = page.locator(`(//*[name()='svg'][@class='h-6 w-6'])[1]`);
    this.errMaxLength = page.locator(`//span[text()='Input max 100 characters.']`).first();
    this.catatan = page.getByPlaceholder('Masukkan Catatan');
    this.errContractNumberSameName = page.locator('#toast-bottom-right').first();
    this.toastNotif = page.locator('#toast-bottom-right').first();
    this.btnAddProduct = page.locator("//button[normalize-space(text())='Add Product']");// fajar 22 oct 2025
    this.productRows = page.locator('tbody.relative tr.border-t');// fajar 22 oct 2025
  }

  selectVendor = async (vendor) => {
    await this.namaVendor.click();
    await this.page.locator(`//li[normalize-space()="${vendor}"]`).click();
  };

  chooseRangeDate = async (startDay, startMonth, startYear, endDay, endMonth, endYear) => {
    const months = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];

    const getAriaLabel = (day, month, year) => `${month} ${day}, ${year}`;
    const startLabel = getAriaLabel(startDay, startMonth, startYear);
    const endLabel = getAriaLabel(endDay, endMonth, endYear);

    // 1. Klik field date range (ubah sesuai selector kamu)
    await this.rentangTanggal.click();

    // 2. Tunggu kalendar muncul
    const calendar = this.page.locator('.flatpickr-calendar:visible');
    await calendar.waitFor({ state: 'visible' });

    // 3. Klik start date
    const startDateLocator = calendar.locator(`.flatpickr-day[aria-label="${startLabel}"]`);
    if ((await startDateLocator.count()) === 0) {
      throw new Error(`Start date ${startLabel} tidak ditemukan`);
    }
    await startDateLocator.first().click();

    // 4. Jika end date berbeda bulan/tahun, klik panah kanan sampai bulan cocok
    const endMonthIndex = months.indexOf(endMonth);
    const rightMonthText = await calendar
      .locator('.flatpickr-month:nth-child(2) .cur-month')
      .textContent();
    const rightYearText = await calendar
      .locator('.flatpickr-month:nth-child(2) .numInput.cur-year')
      .inputValue();

    let currentRightMonthIndex = months.indexOf(rightMonthText.trim());
    let currentRightYear = parseInt(rightYearText);

    while (
      currentRightYear < endYear ||
      (currentRightYear === endYear && currentRightMonthIndex < endMonthIndex)
    ) {
      await calendar.locator('.flatpickr-next-month').click();
      await this.page.waitForTimeout(100);

      // Refresh nilai bulan & tahun setelah klik
      currentRightMonthIndex = months.indexOf(
        (await calendar.locator('.flatpickr-month:nth-child(2) .cur-month').textContent()).trim()
      );
      currentRightYear = parseInt(
        await calendar.locator('.flatpickr-month:nth-child(2) .numInput.cur-year').inputValue()
      );
    }

    // 5. Klik end date
    const endDateLocator = calendar.locator(`.flatpickr-day[aria-label="${endLabel}"]`);
    if ((await endDateLocator.count()) === 0) {
      throw new Error(`End date ${endLabel} tidak ditemukan`);
    }
    await endDateLocator.first().click();
  };

  selectContract = async (contract) => {
    await this.tipeKontrak.click();
    await selectDropdownMenu(this.page, contract);
  };

  selectTipeProduk = async (row, tipeProduk) => {
    await this.page
      .locator(
        `((//tr[@class="border-t"])[${row}]//button[@aria-labelledby="select-label"])[1]
`
      )
      .click();
    await selectDropdownMenu(this.page, tipeProduk);
  };

  getTipeProdukValue = async () => {
    return await this.page.locator(`(//span[@id='select-label' and text()='EDC'])[1]`);
  };

  selectNamaProduk = async (row, produk) => {
    await this.page
      .locator(`((//tr[@class="border-t"])[${row}]//button[@aria-labelledby="select-label"])[2]`)
      .click();
    await selectDropdownMenu(this.page, produk);
  };

  selectEDCColor = async (row, produk) => {
    await this.page
      .locator(`((//tr[@class="border-t"])[${row}]//button[@aria-labelledby="select-label"])[3]`)
      .click();
    await selectDropdownMenu(this.page, produk);
  };

  fillNomorKontrak = async (contract) => {
    await this.nomorKontrak.fill(contract);
  };

  fillQtyProduk = async (urutanQty, qty) => {
    await this.page.locator(`(//input[@placeholder='Qty Produk'])[${urutanQty}]`).fill(qty);
  };

  clickCreate = async () => {
    await this.btnCreate.click();
  };

  clickCancel = async () => {
    await this.btnCancel.click();
  };

  clickSave = async () => {
    await this.btnSave.click();
  };
  clickReject = async () => {
    await this.btnReject.click();
  };
  clickApprove = async () => {
    await this.btnApprove.click();
  };
  clickBack = async () => {
    await this.btnBack.click();
  };

  clickBatal = async () => {
    await this.btnBatal.click();
  };

  clickSetuju = async () => {
    await this.btnSetuju.click();
  };

  selectWarnaEDC = async (warna) => {
    await this.warnaEDC.click();
    await selectDropdownMenu(this.page, warna);
  };
  clickIconX = async () => {
    await this.iconX.click();
  };
  clickTambahProduk = async () => {
    await this.btnTambahProduk.click();
  };
  clickTambahBuffer = async () => {
    await this.btnTambahBuffer.click();
  };

  fillCatatan = async (catatan) => {
    await this.catatan.fill(catatan);
  };

  
  async addProducts(totalProduct) {
    for (let i = 0; i < totalProduct; i++) {
      await this.btnAddProduct.click();
      await this.page.waitForTimeout(500);
    }
  }// fajar 22 oct 2025

  async checkTotalProduct(totalProduct) {
    const expectedCount = 1 + totalProduct;
    await expect(this.productRows).toHaveCount(expectedCount);
  }// fajar 22 oct 2025

//   async clickIconDelete(barisButtom) {
//   // semua tombol delete di baris produk
//   const deleteButtons = this.page.locator('tbody.relative tr.border-t button.justify-center.items-center.bg-red-100');

//   // klik tombol delete sesuai urutan (1 = baris pertama, 2 = baris kedua, dst)
//   await deleteButtons.nth(barisButtom - 1).click();
// }


async clickIconDelete(totalProduct) {
  const row = this.page.locator('tbody.relative tr.border-t').nth(totalProduct - 1);
  // Cari button delete yang memiliki warna merah (class bg-red)
  const deleteButton = row.locator('button[class*="bg-red"]');
  await deleteButton.click();
}



  };




module.exports = CreateContractPage;
