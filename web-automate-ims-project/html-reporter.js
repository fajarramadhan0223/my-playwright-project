const report = require('cucumber-html-reporter');

const options = {
  theme: 'bootstrap',
  jsonFile: './test-results/results.json',
  output: './test-results/report.html',
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: true,
  metadata: {
    'Test Environment': 'https://tst.yokke.co.id:3524',
    Browser: 'Chrome',
    Platform: 'Windows',
    Parallel: 'Scenarios',
    Executed: 'Local',
  },
};

report.generate(options);
