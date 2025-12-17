class HomePage {
  constructor(page) {
    this.page = page;
    this.menuInbound = page.locator(`//h1[normalize-space(text())='Inbound Inventory']`);
    this.coMenu = page.locator('a[href="/inbound-inventory/contract"]');
    // .filter({ hasText: 'Inbound Inventory' });
    this.contractTitle = page.locator('//span[text()="Contract"]');
    this.listContract = page.locator('.divide-y');
    this.pagination = page.getByLabel('Pagination');
    this.poMenu = page.locator(`a[href='/inbound-inventory/purchase-order']`);
    this.doMenu = page.locator(`//a[normalize-space(text())='Delivery Order']`);
    this.preparationMenu = page.locator("//a[normalize-space(text())='Preparation']");
    this.beritaAcaraMenu = page.locator("//h1[normalize-space()='Berita Acara']");
  }

  clickPOMenu = async () => {
    await this.poMenu.click();
  };

  clickMenuInbound = async () => {
    await this.menuInbound.click();
  };

  clickDOMenu = async () => {
    await this.doMenu.click();
  };
  clickPreparationMenu = async () => {
    await this.preparationMenu.click();
  };
  clickBeritaAcaraMenu = async () => {
    await this.beritaAcaraMenu.click();
  };

  clickCOMenu = async () => {
    await this.coMenu.click()
  }
}

module.exports = HomePage;
