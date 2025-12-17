const { selectDropdownMenu } = require('../utils/filter-contract.js');
const { expect } = require('@playwright/test');


class ContractPage {
  constructor(page) {
    this.page = page;
    this.selectContractStatus = page.locator('(//div[@class="relative w-full"])[1]');
    this.iconView = page.locator('//button[@class="hover:text-primary"]');
    this.selectApprovalStatus = page.locator('(//div[@class="relative w-full"])[2]');
    this.selectStartDate = page.locator("//input[@placeholder='Select start date']");
    this.selectEndDate = page.locator("//input[@placeholder='Select end date']");
    this.namaVendor = page.getByPlaceholder('Cari Nama Vendor disini');
    this.nomorKontrak = page.getByPlaceholder('Cari Nomor Kontrak/SPK/SPP/Addendum disini');
    this.btnCreate = page.getByRole('button', { name: 'Create New' });
    this.prevMonth = page.locator("(//span[@class='flatpickr-prev-month'])[1]");
    this.nextMonth = page.locator("(//span[@class='flatpickr-next-month'])[1]");
    this.btnSearch = page.getByRole('button', { name: 'Search' });
    this.btnBackward = page.locator('li.prev-btn.pointer-events-none');
    this.btnForward = page.locator('li.flex.justify-center.pointer-events-none');
    this.btnDownload = page.locator("//button/span[.='Download']");
    // this.btnPagination = page.click(`//li[normalize-space(text())='${pageNumber}']`);
    this.noResultData = page.locator("//td[text()='Tidak ada data.']");
    this.suggestionDropdown = page.locator(`//ul[contains(@class, 'suggestions-dropdown')]`);
    this.deleteInput = page.locator("//div[contains(@class, 'input-wrapper')]//button");
    this.contractStatusList = page.locator('td:nth-child(4) span.inline-flex');
  }

  chooseContractStatus = async (status) => {
    await this.selectContractStatus.click();
    await selectDropdownMenu(this.page, status);
  };

  clickDetail = async (urutan) => {
    await this.page.locator(`(//button[@class="hover:text-primary])[${urutan}]`).click();
  };

  deleteInput = async () => {
    await this.deleteInput.click();
  };

  chooseApprovalStatus = async (status) => {
    await this.selectApprovalStatus.click();
    await selectDropdownMenu(this.page, status);
  };

  fillNamaVendor = async (namaVendor) => {
    await this.namaVendor.fill(namaVendor);
  };

  fillNomorKontrak = async (nomor) => {
    await this.nomorKontrak.fill(nomor);
  };

  clickCreate = async () => {
    await this.btnCreate.click();
  };

  checkButtonCreateDisable = async () =>{
    await expect(this.btnCreate).toHaveCount(0);
  } 

  clickDownload = async () => {
    await this.btnDownload.click();
  };

  chooseRangeDate = async (startDate, endDate) => {
    await this.selectStartDate.click();
    await page.click(`(//span[@aria-label="${startDate}"])[1]`);
    await this.selectEndDate.click();
    await page.click(`(//span[@aria-label="${endDate}"])[2]`);
  };

  clickSearch = async () => {
    await this.btnSearch.click();
  };

  expandContractAdendum = async () => {
    await this.page.locator(`(//button[@class='ml-2'])[1]`).click();
  };

  choosePage = async (pageNumber) => {
    await this.page.locator(`//li[normalize-space()='${pageNumber}'s]`).click();
  };

  chooseIconView = async (urutanKontrak) => {
    await this.page.locator(`(//button[@class="hover:text-primary"])[${urutanKontrak}]`).click();
  };

  chooseIconViewByContractName = async (contract) => {
    await this.page
      .locator(`//tr[td[normalize-space()="${contract}"]]//button[@class="hover:text-primary"]`)
      .click();
  };

  async verifyListStatus(expectedStatus) {
    await page.waitForSelector('//td//span[contains(@class,"inline-flex")]', { state: 'visible' });
    const allStatuses = await page.$$eval('//td//span[contains(@class,"inline-flex")]',
    els => els.map(el => el.textContent.trim())
    );
    expect(allStatuses).toContain(expectedStatus);
  }

  async verifyVendorName(expectedVendorName) {
    const allVendorNames = await page.$$eval('td.p-3.border-b.whitespace-nowrap',
    els => els.map(el => el.textContent.trim())
    );
    expect(allVendorNames).toContain(expectedVendorName);
  }

  async nextPage() {
    await page.btnBackward().click();
  }
  


}

module.exports = ContractPage;
