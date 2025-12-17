// steps/hooks.js
const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const LandingPage = require('./Pages/LandingPage');
const HomePage = require('./Pages/HomePage');
const ContractPage = require('./Pages/ContractPage');
const CreateContractPage = require('./Pages/CreateContractPage');
const purchaseOrderPage = require('./Pages/PurchaseOrderPage');
const createPOPage = require('./Pages/CreatePOPage');
const DeliveryOrderPage = require('./Pages/DeliveryOrderPage');
const CreateDOPage = require('./Pages/CreateDOPage');
const PreparationPage = require('./Pages/PreparationPage');
const BeritaAcaraPage = require('./Pages/BeritaAcaraPage');
const PlanningPage = require('./Pages/PlanningPage');
const SOTaskPage = require('./Pages/SOTaskPage');
const ApprovalContractPage = require('./Pages/ApprovalContractPage');

setDefaultTimeout(30000);

Before(async function () {
  this.browser = await chromium.launch({ headless: false });
  const context = await this.browser.newContext();
  const page = await context.newPage();
  // await page.setViewportSize({
  //   width: Math.round(1536 / 0.65),
  //   height: Math.round(864 / 0.65),
  //   // width: 1536,
  //   // height: 864,
  // });

  // Set globally
  global.page = page;
  global.landingPage = new LandingPage(page);
  global.homePage = new HomePage(page);
  global.contractPage = new ContractPage(page);
  global.createContractPage = new CreateContractPage(page);
  global.purchaseOrderPage = new purchaseOrderPage(page);
  global.createPOPage = new createPOPage(page);
  global.deliveryOrderPage = new DeliveryOrderPage(page);
  global.createDOPage = new CreateDOPage(page);
  global.preparationPage = new PreparationPage(page);
  global.beritaAcaraPage = new BeritaAcaraPage(page);
  global.planningPage = new PlanningPage(page);
  global.soTaskPage = new SOTaskPage(page);
  global.approvalContractPage = new ApprovalContractPage(page);
});

// AfterStep(async function ({ result }) {
//   if (result?.status === Status.FAILED && this.page) {
//     const buf = await this.page.screenshot({ fullPage: true });
//     await this.attach(buf, 'image/png'); // << embed ke results.json
//   }
// });

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});


