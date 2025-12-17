const { selectDateByIndex } = require('../utils/filter-contract.js');

class CreateDeliveryOrder {
  constructor(page) {
    this.page = page;
    this.namaVendor = page.getByPlaceholder('Cari Nama Vendor disini');

    this.nextMonth = page.locator('.flatpickr-next-month');
    this.prevMonth = page.locator('.flatpickr-prev-month');
    this.nomorKontrak = page.getByPlaceholder('Cari Nomor Kontrak/SPK/SPP/Addendum disini');
    this.fieldAlasan = page.getByPlaceholder('Tulis alasan di sini');
    this.detailPOText = page.locator("//span[text()='Detail Purchase Order']");
    this.createPOText = page.locator("//span[text()='Buat Purchase Order']");
    this.btnReject = page.locator("//button[text()='Reject']");
    this.btnTolak = page.locator("//button[text()='Tolak']");
    this.btnApprove = page.locator("//button[text()='Approve']");
    this.btnBack = page.locator("//button[text()='Back']");
    this.btnCancel = page.locator("//button[text()='Cancel']");
    this.btnConfirm = page.locator("//button[text()='Confirm']");
    this.btnCancelPopupSN = page.locator("(//button[text()='Cancel'])[2]");
    this.btnCancelPopup = page.locator("(//button[text()='Cancel'])[1]");
    this.btnCancelPopupConfirmation = page.locator("(//button[text()='Cancel'])[2]");
    this.iconXPopupConfirmation = page.locator("//button[contains(@class,'absolute top-4')]");
    this.btnCreate = page.locator("(//button[normalize-space()='Create'])[1]");
    this.btnBackDelivery = page.locator("(//button[text()='Back'])[2]");
    this.btnSave = page.locator("//button[text()='Save']");
    this.btnSubmit = page.locator("//button[text()='Submit']");
    this.btnSimpan = page.locator("//button[normalize-space(text())='Simpan']");
    this.btnSearch = page.locator("//button[text()='Search']");
    this.popUpKonfirmasi = page.locator(`//h2[contains(text(), "Konfirmasi")]/parent::*`);
    this.nomorDO = page.getByPlaceholder('Input nomor DO');
    this.pilihKontrak = page.getByPlaceholder('Klik untuk memilih kontrak');
    this.catatan = page.getByPlaceholder('Masukkan catatan');
    this.nomorPO = page.getByPlaceholder('Masukkan nomor PO');
    this.createDate = page.locator("(//input[@placeholder='Pilih tanggal'])[1]");
    this.expectedDate = page.locator("(//input[@placeholder='Pilih tanggal'])[2]");
    this.startDate = page.locator("//input[@placeholder='Select start date']");
    this.endDate = page.locator("//input[@placeholder='Select end date']");
    this.addBatch = page.locator("//button[text()='+ Add Batch']");
    this.qty = page.locator("(//input[@value='0'])[1]");
    this.qtyMainHasValue = page.locator('(//input)[9]');
    this.qtyBuffer = page.locator("(//input[@value='0'])[2]");
    this.batch1QtyAvailable = page.locator('(//td[@class="p-2 align-middle"])[8]');
    this.btnRecreate = page.locator(`//button[normalize-space()='Re-Create']`);
    this.batch1QtyInput = page.locator('(//td[@class="p-2 align-middle"]/input)[1]');
    this.batch2Tab = page.getByText('Batch 2');
    this.batch2QtyAvailable = page.locator('(//td[@class="p-2 align-middle"])[8]');
    this.suggestionDropdown = page.locator(`//ul[contains(@class, 'suggestions-dropdown')]`);
    this.btnDeliveryRealization = page.locator(
      "//button[normalize-space()='Delivery Realization']"
    );
    this.iconView = page.locator('//button[@class="hover:text-primary"]');
    this.rowPopupCariKontrak = page.locator('(//tbody)[3]/tr');
    this.namaVendorAllLocator = page.locator('tbody tr td:nth-child(4)');
    this.poReference = page.locator("//button[normalize-space()='PO Reference']");
    this.doReference = page.locator("//button[normalize-space()='DO Reference']");
    this.createDO = page.locator("//button[normalize-space()='Create DO +']");
    this.deliveryQty = page.locator(
      "(//label[normalize-space(text())='Expected Arrival Date']/following::input)[2]"
    );
    this.errMaxLength100 = page.locator("//span[normalize-space()='Input max 100 characters.']");
    this.errMaxLength255 = page.locator("//span[normalize-space()='Input max 255 characters.']");
    this.errFileFormat = page.locator("//p[normalize-space(text())='Only PDF files are allowed.']");
    this.errMaxFileSize = page.locator(
      "//p[normalize-space(text())='File must be less than 1MB.']"
    );
    this.errMaxQty = page.locator(
      "//div[normalize-space(text())='Order Quantity more than Availability Quantity']"
    );
    this.noResultData = page.locator("//td[text()='Tidak ada data.']");
    this.iconUploadSN = page.locator("(//td[contains(@class,'px-2 py-3')]//button)[1]");
    this.iconUploadSN2 = page.locator("(//td[contains(@class,'px-2 py-3')]//button)[2]");
    this.serialNumberListText = page.locator("//h2[normalize-space(text())='Serial Number List']");
    this.popupSerialNumber = page.locator("(//div[contains(@class,'fixed inset-0')]//div)[1]");
    this.iconRemoveFileSN = page.locator("(//button[contains(@class,'absolute top-4')])[2]");
    this.iconInformationMaxQty = page.locator("svg[aria-label='Information']");
    this.errSerialNumberRegistered = page.locator(
      "//h2[normalize-space(text())='Serial Number/ICCID/SIM Telephone No. Sudah Terdaftar']"
    );
    this.alertDuplicateDONumber = page.locator("(//div[@role='alert'])[2]");
  }

  getBatch1QtyAvailable = async () => {
    const text = await this.batch1QtyAvailable.textContent();
    return parseInt(text.trim());
  };

  getBatch1QtyInput = async () => {
    const val = await this.batch1QtyInput.inputValue();
    return parseInt(val);
  };

  goToBatch2 = async () => {
    await this.batch2Tab.click();
    await this.batch2QtyAvailable.waitFor();
  };

  getBatch2QtyAvailable = async () => {
    const text = await this.batch2QtyAvailable.textContent();
    return parseInt(text.trim());
  };
  getNamaVendorTexts = async () => {
    return await this.namaVendorAllLocator.allTextContents();
  };

  fillVendorName = async (vendor) => {
    await this.namaVendor.fill(vendor);
  };

  async selectDate(index, day, month, year) {
    await selectDateByIndex(page, index, day, month, year);
  }

  clickExpandAdendum = async (namaKontrak) => {
    await this.page
      .locator(`//tr[td[normalize-space()='${namaKontrak}']]//button[@aria-label='Expand adendum']`)
      .click();
  };
  selectAdendum = async (namaAdendum) => {
    await this.page.locator(`//input[@aria-label='Select adendum ${namaAdendum}']`).click();
  };

  chooseBatch = async (batchName) => {
    await this.page.getBytext(`${batchName}`).click();
  };

  fillNomorKontrak = async (contract) => {
    await this.nomorKontrak.fill(contract);
  };
  fillNomorPO = async (po) => {
    await this.nomorPO.fill(po);
  };
  fillNomorDO = async (doNumber) => {
    await this.nomorDO.fill(doNumber);
  };
  fillNamaVendor = async (namaVendor) => {
    await this.namaVendor.fill(namaVendor);
  };

  fillCatatan = async (catatan) => {
    await this.catatan.fill(catatan);
  };

  fillQtyProduk = async (qty) => {
    if (await this.qty.isDisabled()) {
      await this.qtyBuffer.fill(qty);
    } else {
      await this.qty.fill(qty);
    }
  };

  fillAlasan = async (alasan) => {
    await this.fieldAlasan.fill(alasan);
  };

  clickCreate = async () => {
    await this.btnCreate.click();
  };
  clickUploadSN = async (urutan) => {
    await this.page.locator(`(//td[contains(@class,'px-2 py-3')]//button)[${urutan}]`).click();
  };

  clickCancel = async () => {
    await this.btnCancel.click();
  };
  clickCancelPopup = async () => {
    await this.btnCancelPopup.click();
  };
  clickCancelPopupSN = async () => {
    await this.btnCancelPopupSN.click();
  };
  clickCancelPopupConfirmation = async () => {
    await this.btnCancelPopupConfirmation.click();
  };
  clickIconXPopupConfirmation = async () => {
    await this.iconXPopupConfirmation.click();
  };
  clickSimpan = async () => {
    await this.btnSimpan.click();
  };
  clickConfirmButton = async () => {
    await this.btnConfirm.click();
  };
  clickIconRemoveFileSN = async () => {
    await this.iconRemoveFileSN.click();
  };

  clickSave = async () => {
    await this.btnSave.click();
  };
  selectKontrak = async (nomorKontrak) => {
    await this.page
      .locator(`//input[contains(@aria-label,'Select contract ${nomorKontrak}')]`)
      .click();
  };

  chooseNomorKontrak = async (nomorKontrak) => {
    await this.page.locator(`//li[normalize-space()="${nomorKontrak}"]`).click();
  };

  clickSubmit = async () => {
    await this.btnSubmit.click();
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

  clickSearch = async () => {
    await this.btnSearch.click();
  };

  clickPilihKontrak = async () => {
    await this.pilihKontrak.click();
  };

  clickPoReferenceButton = async () => {
    // tombolnya membuka tab baru
    await Promise.all([
      this.page.waitForEvent('popup'), // tangkap tab baru
      this.poReference.click(),
    ]);
  };

  clickDoReferenceButton = async () => {
    // tombolnya membuka tab baru
    await Promise.all([
      this.page.waitForEvent('popup'), // tangkap tab baru
      this.doReference.click(),
    ]);
  };

  clickCreateDOButton = async () => {
    this.createDO.click();
  };

  chooseTipePO = async (tipePO) => {
    if (tipePO === 'khusus') {
      await this.page.locator(`//input[@value='khusus']`).click();
    } else {
      await this.page.locator(`//input[@value='standar']`).click();
    }
  };

  clickCreateDate = async () => {
    await this.createDate.click();
  };

  clickExpectedDate = async () => {
    await this.expectedDate.click();
  };

  clickBackDelivery = async () => {
    await this.btnBackDelivery.click();
  };

  clickStartDate = async () => {
    await this.startDate.click();
  };

  clickEndDate = async () => {
    await this.endDate.click();
  };
  clickRecreate = async () => {
    await this.btnRecreate.click();
  };

  chooseDate = async (month, day, year) => {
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
    const monthIndex = months.indexOf(month);
    if (monthIndex === -1) throw new Error(`Nama bulan tidak valid: ${month}`);
    const ariaLabelDate = `${month} ${day}, ${year}`;

    const calendar = this.page.locator('.flatpickr-calendar:visible');

    await calendar.locator('select.flatpickr-monthDropdown-months').selectOption(`${monthIndex}`);

    const yearInput = calendar.locator('.numInput.cur-year');
    const currentYear = parseInt(await yearInput.inputValue());
    const yearDiff = year - currentYear;
    const arrow = yearDiff > 0 ? '.arrowUp' : '.arrowDown';

    for (let i = 0; i < Math.abs(yearDiff); i++) {
      await calendar.locator(arrow).click();
      await this.page.waitForTimeout(100);
    }

    const dateLocator = calendar.locator(`.flatpickr-day[aria-label="${ariaLabelDate}"]`);
    if ((await dateLocator.count()) === 0)
      throw new Error(`Tanggal tidak ditemukan: ${ariaLabelDate}`);
    await dateLocator.first().click();
  };

  resetQtyMainProduct = async () => {
    await this.qtyMainHasValue.clear();
  };
  clickAddBatch = async () => {
    await this.addBatch.click();
  };
  clickDelivery = async () => {
    await this.btnDeliveryRealization.click();
  };

  deletePOAttachment = async (urutanData) => {
    await this.page.locator(`(//button[normalize-space()='Delete'])[${urutanData}]`).click();
  };
  chooseIconView = async (urutanData) => {
    await this.page.locator(`(//button[@class="hover:text-primary"])[${urutanData}]`).click();
  };

  chooseIconViewByPOName = async (poName) => {
    await this.page
      .locator(
        `//tr[td[normalize-space()='${poName}']]//button[@class='hover:text-primary']
`
      )
      .click();
  };

  getRowCount = async () => {
    return await this.page.locator('tbody tr').count();
  };

  fillDeliveryQty = async (baris, qty) => {
    await this.page.locator(`(//div[@class='relative z-index']//input)[${baris}]`).fill(qty);
  };
}

module.exports = CreateDeliveryOrder;
