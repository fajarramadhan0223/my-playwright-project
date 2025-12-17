const { selectDropdownMenu, selectDateByPlaceholder } = require('../utils/filter-contract.js');

class PurchaseOrder {
  constructor(page) {
    this.page = page;
    this.poCompletion = page.locator('(//div[@class="relative w-full"])[1]');
    this.poCompletionAllLocator = page.locator('tbody tr td:nth-child(8) span');
    this.nomorPOAllLocator = page.locator('tbody tr td:nth-child(1)');
    this.approvalStatusAllLocator = page.locator('tbody tr td:nth-child(9) span');
    this.kategoriAllLocator = page.locator('tbody tr td:nth-child(7) span');
    this.namaVendorAllLocator = page.locator('tbody tr td:nth-child(2)');
    this.nomorKontrakAllLocator = page.locator('tbody tr td:nth-child(3)');
    this.poCreatedDateAllLocator = page.locator('tbody tr td:nth-child(4)');
    this.iconView = page.locator('//button[@class="hover:text-primary"]');
    this.selectApprovalStatus = page.locator('(//div[@class="relative w-full"])[2]');
    this.suggestionDropdown = page.locator(`//ul[contains(@class, 'suggestions-dropdown')]`);
    this.nomorPO = page.getByPlaceholder('Cari Nomor PO disini');
    this.poCreatedDate = page.getByPlaceholder('PO Created Date');
    this.namaVendor = page.getByPlaceholder('Cari Nama Vendor disini');
    this.namaKontrak = page.getByPlaceholder('Cari Nomor Kontrak/SPK/SPP/Addendum disini');
    this.deleteIcon = page.locator("//div[contains(@class, 'input-wrapper')]//button");
    this.noResultData = page.locator("//td[text()='Tidak ada data.']");
    this.btnDownload = page.locator("//button/span[.='Download']");
    this.btnCreate = page.getByRole('button', { name: 'Create New' });
    this.btnSearch = page.locator("(//button[normalize-space()='Search'])[1]");
    this.prevMonth = page.locator("(//span[@class='flatpickr-prev-month'])[1]");
    this.nextMonth = page.locator("(//span[@class='flatpickr-next-month'])[1]");
  }

  choosePOCompletion = async (status) => {
    await this.poCompletion.click();
    await selectDropdownMenu(this.page, status);
  };

  deleteField = async () => {
    await this.deleteIcon.click();
  };

  fillNamaVendor = async (namaVendor) => {
    await this.namaVendor.fill(namaVendor);
  };

  fillNamaKontrak = async (namaKontrak) => {
    await this.namaKontrak.fill(namaKontrak);
  };
  fillNomorPO = async (nomorPO) => {
    await this.nomorPO.fill(nomorPO);
  };

  chooseApprovalStatus = async (status) => {
    await this.selectApprovalStatus.click();
    await selectDropdownMenu(this.page, status);
  };

  clickCreate = async () => {
    await this.btnCreate.click();
  };

  clickSearch = async () => {
    await this.btnSearch.click();
  };

  clickPOCreatedDate = async () => {
    await this.poCreatedDate.click();
  };
  clickDownload = async () => {
    await this.btnDownload.click();
  };
  chooseIconView = async (urutanData) => {
    await this.page.locator(`(//button[@class="hover:text-primary"])[${urutanData}]`).click();
  };
  chooseIconViewByPOName = async (poName) => {
    await this.page
      .locator(`//tr[td[normalize-space()="${poName}"]]//button[@class="hover:text-primary"]`)
      .click();
  };

  async selectDate(placeholder, day, month, year) {
    await selectDateByPlaceholder(this.page, placeholder, day, month, year);
  }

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

    await this.page.getByPlaceholder('PO Created Date').click();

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

  getApprovalStatusTexts = async () => {
    return await this.approvalStatusAllLocator.allTextContents();
  };
  getKategoriTexts = async () => {
    return await this.kategoriAllLocator.allTextContents();
  };

  getPOCompletionTexts = async () => {
    return await this.poCompletionAllLocator.allTextContents();
  };

  getNomorKontrakTexts = async () => {
    return await this.nomorKontrakAllLocator.allTextContents();
  };
  getNomorPOTexts = async () => {
    return await this.nomorPOAllLocator.allTextContents();
  };
  getNamaVendorTexts = async () => {
    return await this.namaVendorAllLocator.allTextContents();
  };

  getPOCreatedDateTexts = async () => {
    return await this.poCreatedDateAllLocator.allTextContents();
  };
  getRowCount = async () => {
    return await this.page.locator('tbody tr').count();
  };
}

module.exports = PurchaseOrder;
