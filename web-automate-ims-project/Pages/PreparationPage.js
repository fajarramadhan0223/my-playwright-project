const { selectDropdownMenu } = require('../utils/filter-contract.js');

class Preparation {
  constructor(page) {
    this.page = page;
    this.doStatus = page.locator('(//div[@class="relative w-full"])[1]');
    this.nomorDOAllLocator = page.locator('tbody tr td:nth-child(1)');
    this.nomorPOAllLocator = page.locator('tbody tr td:nth-child(2)');
    this.namaVendorAllLocator = page.locator('tbody tr td:nth-child(3)');
    this.doCreatedDateAllLocator = page.locator('tbody tr td:nth-child(4)');
    this.doStatusAllLocator = page.locator('//tbody/tr/td[8]/span');
    this.doKategoriAllLocator = page.locator('//tbody/tr/td[5]/span');
    this.namaProdukAllLocatorInDetailPrep = page.locator(
      "//table[contains(@class,'w-full text-sm')]/tbody[1]/tr/td[4]"
    );
    this.namaProdukAllLocatorInListSN = page.locator(
      "//table[contains(@class,'w-full table-fixed')]/tbody[1]/tr/td[4]"
    );
    this.iconView = page.locator('//button[@class="hover:text-primary"]');
    this.createDO = page.locator("//button[normalize-space()='Create DO +']");
    this.previousButtonPage = page.locator("//ul[@aria-label='Pagination']//li[1]");
    this.nextButtonPage = page.locator("//ul[contains(@aria-label,'Pagination')]/li[last()]");
    this.detailDeliveryOrderText = page.locator(
      "//span[normalize-space(text())='Detail Delivery Order']"
    );
    this.detailPreparationText = page.locator(
      "//span[normalize-space(text())='Detail Preparation']"
    );
    this.resultAllLocatorValidationSummary = page.locator("(//td[@class='border p-2'])");
    this.quantityProductText = page.locator("//span[normalize-space(text())='Quantity Product']");
    this.statusReceive = page.locator("//span[normalize-space(text())='Received']");
    this.buatDeliveryOrderText = page.locator(
      "//span[normalize-space(text())='Buat Delivery Order']"
    );
    this.deliveryOrderValidationText = page.locator(
      "//span[normalize-space(text())='Delivery Order Validation']"
    );
    this.deliveryOrderText = page.locator("//span[normalize-space(text())='Delivery Order']");
    this.serialNumberListText = page.locator("//h2[normalize-space(text())='Serial Number List']");

    this.suggestionDropdown = page.locator(`//ul[contains(@class, 'suggestions-dropdown')]`);
    this.prepareQtyFirst = page.locator('((//tbody)[1]/tr/td/input)[1]');
    this.qtyReceivedField = page.locator(
      "(//label[normalize-space(text())='Expected Arrival Date']/following::input)[2]"
    );
    this.qtyReceivedField2 = page.locator(
      "(//label[normalize-space(text())='Expected Arrival Date']/following::input)[3]"
    );
    this.btnDeliveryRealization = page.locator(
      "//button[normalize-space()='Delivery Realization']"
    );
    this.nomorPO = page.getByPlaceholder('Cari Nomor PO disini');
    this.nomorDO = page.getByPlaceholder('Cari Nomor DO disini');
    this.doCreatedDate = page.getByPlaceholder('DO Created Date');
    this.namaVendor = page.getByPlaceholder('Cari Nama Vendor disini');
    this.namaKontrak = page.getByPlaceholder('Cari Nomor Kontrak/SPK/SPP/Addendum disini');
    this.deleteIcon = page.locator("//div[contains(@class, 'input-wrapper')]//button");
    this.noResultData = page.locator("//div[normalize-space(text())='Tidak ada data.']");
    this.noDataAvailable = page.locator("//table[contains(@class,'table-auto min-w-max')]");
    this.btnDownload = page.locator("//button[normalize-space()='Download']");
    this.btnReceive = page.locator("(//button[normalize-space()='Receive'])[1]");
    this.btnBatal = page.locator("//button[normalize-space()='Batal']");
    this.btnTerima = page.locator("//button[normalize-space()='Terima']");
    this.btnCreate = page.getByRole('button', { name: 'Create New' });
    this.btnBack = page.locator("//button[text()='Back']");
    this.btnSimpan = page.locator("//button[normalize-space()='Simpan']");
    this.btnSubmit = page.locator("//button[text()='Submit']");
    this.validationSummaryPopup = page.locator("(//div[@role='dialog'])[1]");
    this.btnBAReference = page.locator("//button[normalize-space(text())='BA Reference']");
    this.btnValidationSummary = page.locator(
      "//button[normalize-space(text())='Validation Summary']"
    );
    this.btnListSN = page.locator("(//button[normalize-space()='List SN'])[1]");
    this.dropdownListSN = page.locator("(//td[contains(@class,'border-b p-2')])[1]");
    // this.doStatus = page.locator("//button[contains(.,'DO Status')]");
    this.btnCancel = page.locator("//button[normalize-space(text())='Cancel']");
    this.btnSearch = page.getByRole('button', { name: 'Search' });
    this.btnConfirm = page.locator("//button[normalize-space()='Confirm']");
    this.prevMonth = page.locator("(//span[@class='flatpickr-prev-month'])[1]");
    this.nextMonth = page.locator("(//span[@class='flatpickr-next-month'])[1]");
    this.popupConfirmation = page.locator("//div[contains(@class,'bg-white rounded-xl')]");
    this.btnValidate = page.locator("(//button[normalize-space()='Validate'])[1]");
    this.valueDeliveryQty = page.locator(
      "//table[contains(@class,'w-full text-sm')]/tbody[1]/tr[1]/td[9]"
    );
    this.valueDropdownListSN = page.locator("//table[contains(@class,'w-full border')]/tbody[1]");
    this.QtyValidationSummaryMatch = page.locator(
      "(//td[@class='border p-2']/following-sibling::td)[1]"
    );
    this.QtyValidationSummaryUnmatch = page.locator(
      "(//td[@class='border p-2']/following-sibling::td)[2]"
    );
    this.btnBackward = page.locator('li.prev-btn.pointer-events-none');
    this.btnForward = page.locator('li.flex.justify-center.pointer-events-none');
    this.poReference = page.locator("//button[normalize-space()='PO Reference']");
    this.doReference = page.locator("//button[normalize-space()='DO Reference']");
    this.noResult = page.locator("//td[normalize-space(text())='No Result']").first();
    this.greenCheckIcon = page.locator('div.bg-green-500 svg');
  }

  chooseDOStatus = async (doStatus) => {
    await this.doStatus.click();
    await selectDropdownMenu(this.page, doStatus);
  };

  chooseIconViewByDOName = async (doName) => {
    await this.page
      .locator(
        `//tr[td[normalize-space()='${doName}']]//button[@class='hover:text-primary me-6']
`
      )
      .click();
  };
  choosePage = async (pageNumber) => {
    await this.page.locator(`(//li[normalize-space()='${pageNumber}'])[1]`).click();
  };
  clickSearch = async () => {
    await this.btnSearch.click();
  };
  clickSubmit = async () => {
    await this.btnSubmit.click();
  };
  clickSimpan = async () => {
    await this.btnSimpan.click();
  };

  clickDOStatus() {
    this.doStatus.click();
  }

  clickDOCreatedDate = async () => {
    await this.doCreatedDate.click();
  };
  clickListSN = async () => {
    await this.btnListSN.click();
  };
  clickDropdownListSN = async () => {
    await this.dropdownListSN.click();
  };
  clickDownload = async () => {
    await this.btnDownload.click();
  };
  clickCancel = async () => {
    await this.btnCancel.click();
  };
  clickConfirm = async () => {
    await this.btnConfirm.click();
  };
  clickValidationSummary = async () => {
    await this.btnValidationSummary.click();
  };
  clickBAReference = async () => {
    await this.btnBAReference.click();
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
  clickBatal = async () => {
    await this.btnBatal.click();
  };
  clickTerima = async () => {
    await this.btnTerima.click();
  };
  clickReceive = async () => {
    await this.btnReceive.click();
  };
  clickValidate = async () => {
    await this.btnValidate.click();
  };
  clickDOStatus = async () => {
    await this.doStatus.click();
  };
  clickBack = async () => {
    await this.btnBack.click();
  };
  clickCreateDOButton = async () => {
    this.createDO.click();
  };
  clickNextPage = async () => {
    await this.nextButtonPage.click();
  };
  clickPreviousPage = async () => {
    await this.previousButtonPage.click();
  };
  fillNomorDO = async (nomorDO) => {
    await this.nomorDO.fill(nomorDO);
  };
  fillNomorPO = async (nomorPO) => {
    await this.nomorPO.fill(nomorPO);
  };
  deleteField = async () => {
    await this.deleteIcon.click();
  };
  fillreceivedQty = async (qty) => {
    await this.qtyReceivedField.fill(qty);
  };
  fillreceivedQty2 = async (qty) => {
    await this.qtyReceivedField2.fill(qty);
  };

  chooseDate = async (day, month, year) => {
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

    await this.page.getByPlaceholder('DO Created Date').click();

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

  labelUserLogin = async (userRole) => {
    await this.page.locator(`//label[normalize-space()='${userRole}']`);
  };

  getNamaVendorTexts = async () => {
    return await this.namaVendorAllLocator.allTextContents();
  };
  getResultTexts = async () => {
    return await this.resultAllLocatorValidationSummary.allTextContents();
  };
  getCreatedDateAllLocator = async () => {
    return await this.doCreatedDateAllLocator.allTextContents();
  };
  getDOStatusAllLocator = async () => {
    return await this.doStatusAllLocator.allTextContents();
  };
  getDOKategoriAllLocator = async () => {
    return await this.doKategoriAllLocator.allTextContents();
  };
  getNomorPOAllLocator = async () => {
    return await this.nomorPOAllLocator.allTextContents();
  };
  getNamaProdukAllLocatorInDetailPrep = async () => {
    return await this.namaProdukAllLocatorInDetailPrep.allTextContents();
  };
  getQtyAllLocatorInListSN = async () => {
    return await this.namaProdukAllLocatorInListSN.allTextContents();
  };

  fillNamaVendor = async (namaVendor) => {
    await this.namaVendor.fill(namaVendor);
  };
  chooseValueInDropdown = async (value) => {
    await this.page.locator(`//li[normalize-space(text())='${value}']`).click();
  };
  async getPreparationDOStatusTexts() {
    await this.page.waitForLoadState('networkidle');
    const cellLocator = this.page.locator(`//div[@class="w-full text-center"]/span`);
    return await cellLocator.allTextContents();
  }
}

module.exports = Preparation;
