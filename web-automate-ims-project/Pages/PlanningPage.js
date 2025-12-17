const { selectDropdownMenu } = require('../utils/filter-contract.js');

class PlanningPage {
  constructor(page) {
    this.page = page;
    this.tipeProduk = page.locator('(//div[@class="relative w-full"])[1]');
    this.approvalStatus = page.locator('(//div[@class="relative w-full"])[2]');
    this.statusSO = page.locator('(//div[@class="relative w-full"])[3]');
    this.kategoriBAAllLocator = page.locator('//tbody/tr/td[3]');
    this.nomorDOAllLocator = page.locator('tbody tr td:nth-child(1)');
    this.baTypeAllLocator = page.locator('//tbody/tr/td[4]');
    this.doCreatedDateAllLocator = page.locator('tbody tr td:nth-child(4)');
    this.rowsPerPage = page.locator("//select[contains(.,'50')]");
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

    this.suggestionDropdown = page.locator(`//ul[contains(@class,'suggestions-dropdown')]`);
    this.qtyReceivedField = page.locator(
      "(//label[normalize-space(text())='Expected Arrival Date']/following::input)[2]"
    );
    this.qtyReceivedField2 = page.locator(
      "(//label[normalize-space(text())='Expected Arrival Date']/following::input)[3]"
    );
    this.btnDeliveryRealization = page.locator(
      "//button[normalize-space()='Delivery Realization']"
    );
    this.nomorBA = page.getByPlaceholder('Cari Nomor BA disini');
    this.nomorDO = page.getByPlaceholder('Cari Nomor DO disini');
    this.doCreatedDate = page.getByPlaceholder('DO Created Date');
    this.namaVendor = page.getByPlaceholder('Cari Nama Vendor di sini');
    this.namaKontrak = page.getByPlaceholder('Cari Nomor Kontrak/SPK/SPP/Addendum disini');
    this.deleteIcon = page.locator("//div[contains(@class, 'input-wrapper')]//button");
    this.noResultData = page.locator("//div[normalize-space(text())='Tidak ada data.']");
    this.noDataAvailable = page.locator("//table[contains(@class,'table-auto min-w-max')]");
    this.btnDownload = page.locator("//button[contains(.,'Download')]");
    this.btnDownloadPDF = page.locator("//button[normalize-space()='Download PDF']");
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
    this.btnCancel = page.locator("//button[normalize-space(text())='Cancel']");
    this.btnSearch = page.locator("//div[@role='button']");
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
    this.btnDocument = page.locator("//button[@type='button']//div[1]");
    this.nextPagination = page.locator("//li[normalize-space(text())='›']");
    this.backPagination = page.locator("//li[normalize-space(text())='‹']");
  }

  clickCreateDOByBANumber = async (baNumber) => {
    await this.page
      .locator(
        `//tr[td[normalize-space()='${baNumber}']]//button[normalize-space()='Create DO +']
`
      )
      .click();
  };

  clickIconExpandSOResult = async (urutan) => {
    await this.page.locator(`(//tbody/tr/td[@class="text-center w-6"])[${urutan}]`).click();
  };
  chooseTipeProduk = async (name) => {
    await this.tipeProduk.click();
    await selectDropdownMenu(this.page, name);
  };
  chooseApprovalStatus = async (name) => {
    await this.tipeProduk.click();
    await selectDropdownMenu(this.page, name);
  };
  chooseStatusSO = async (name) => {
    await this.tipeProduk.click();
    await selectDropdownMenu(this.page, name);
  };

  chooseIconViewBySONumber = async (soNumber) => {
    await this.page
      .locator(
        `//tr[td[normalize-space()='${soNumber}']]//button[@class='hover:text-primary']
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
  clickDocument = async () => {
    await this.btnDocument.click();
  };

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
  clickDownloadPDF = async () => {
    await this.btnDownloadPDF.click();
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
    await this.createDO.click();
  };
  clickNextPage = async () => {
    await this.nextButtonPage.click();
  };
  clickPreviousPage = async () => {
    await this.previousButtonPage.click();
  };
  fillNamaVendor = async (namaVendor) => {
    await this.namaVendor.fill(namaVendor);
  };
  fillNomorBA = async (nomorBA) => {
    await this.nomorBA.fill(nomorBA);
  };
  deleteField = async () => {
    await this.deleteIcon.click();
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

  chooseValueInDropdown = async (value) => {
    await this.page.locator(`//li[normalize-space(text())='${value}']`).click();
  };
  getKategoriBAAllLocator = async () => {
    return await this.kategoriBAAllLocator.allTextContents();
  };
  getBATypeAllLocator = async () => {
    return await this.baTypeAllLocator.allTextContents();
  };
}

module.exports = PlanningPage;
