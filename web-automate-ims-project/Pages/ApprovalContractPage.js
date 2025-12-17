const { expect } = require('@playwright/test');

class ApprovalContractPage {
  constructor(page) {
    this.page = page;
    this.userHistoryActivity = page.locator("td.p-3.border-b.whitespace-nowrap");

    
  }// fajar 21 oct 2025

   async checkApprovalStatusContractDetail(approvalStatusContract) {
    const approvalBadge = this.page.locator(`//span[normalize-space(text())='${approvalStatusContract}']`);
    await expect(approvalBadge).toBeVisible();
   };//fajar 21 oct 2025

   async checkStatusContartdetail (statusContract) {

       const radio = this.page
      .locator('label')
      .filter({ hasText: statusContract })
      .locator('input[type="radio"]');
    await expect(radio).toBeChecked();
  } // fajar 21 oct 2025

  async checkUserHistoryActivity (user,action) {
    await this.page.waitForSelector('td.p-3.border-b.whitespace-nowrap', {
    state: 'visible',
    timeout: 30000,
  });
    const userActivity = await this.userHistoryActivity.allTextContents();
    expect(userActivity).toContain(user);
    expect(userActivity).toContain(action);
  }

}
module.exports = ApprovalContractPage;