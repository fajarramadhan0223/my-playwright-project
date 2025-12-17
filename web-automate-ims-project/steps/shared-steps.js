// Given Section //
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('User opens Yokke dashboard', async function () {
  await page.goto('https://tst.yokke.co.id:3524/login');
  await expect(page).toHaveTitle('Login');
});

When('User logs in with {string} and {string}', async function (email, password) {
  await landingPage.fillEmail(email);
  await landingPage.fillPassword(password);
  await landingPage.clickMasuk();
});

Then('User enters the contract submenu', async function () {
  await page.click("//h1[normalize-space(text())='Inbound Inventory']");
  await page.click("//a[normalize-space(text())='Contract']");
});

Then('User select the contract submenu', async function () {
  await expect(homePage.menuInbound).toContainText('Inbound Inventory');
  await homePage.clickMenuInbound();
  await homePage.clickCOMenu();
  await expect(page).toHaveURL('https://tst.yokke.co.id:3524/inbound-inventory/contract');
});

Then('User select the purchase order submenu', async function () {
  await expect(homePage.menuInbound).toContainText('Inbound Inventory');
  await homePage.menuInbound.click();

  await homePage.clickPOMenu();
  await expect(page).toHaveURL('https://tst.yokke.co.id:3524/inbound-inventory/purchase-order');
});

Then('User select the Delivery Order submenu', async function () {
  await expect(homePage.menuInbound).toContainText('Inbound Inventory');
  await homePage.menuInbound.click();

  await homePage.clickDOMenu();
  await expect(page).toHaveURL('https://tst.yokke.co.id:3524/inbound-inventory/delivery-order');
});

Then('User select the Preparation submenu', async function () {
  await expect(homePage.menuInbound).toContainText('Inbound Inventory');
  await homePage.menuInbound.click();

  await homePage.clickPreparationMenu();
  await expect(page).toHaveURL('https://tst.yokke.co.id:3524/inbound-inventory/preparation');
});

Then('User select the Berita Acara menu', async function () {
  await homePage.clickBeritaAcaraMenu();
  await expect(page).toHaveURL('https://tst.yokke.co.id:3524/berita-acara');
});
