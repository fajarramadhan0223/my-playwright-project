module.exports = {
  default: '--require ./steps/**.js',
  format: ['progress', 'summary', 'json:test-results/results.json'],
  formatOptions: {
    resultsDir: 'allure-results',
  },
};
