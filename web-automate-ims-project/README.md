# Automation Yokke

Automation testing project for Yokke application using Cucumber.js and Playwright.

## Prerequisites

- Node.js (v18 or higher)
- npm

## Getting Started

```bash
git clone <repository-url>
cd automation-yokke
npm install
```

## Project Structure

```
automation-yokke/
├── features/modul-1.feature     # Feature files
├── steps/modul-1.js             # Step definitions
├── test-results/                # Test results & reports
├── html-reporter.js             # HTML report generator
└── cucumber.js                  # Cucumber configuration
```

## Running Tests

### Basic test

```bash
npx cucumber-js features/modul-1.feature --require hooks.js --require steps/modul-1.js
```

### Running just 1 test case

```bash
npx cucumber-js features/modul-2.feature --require hooks.js --require steps/modul-2.js --name

```

### Test with progress

```bash
npx cucumber-js features/modul-1.feature --require hooks.js --require steps/modul-1.js --format progress --format summary
```

### Generate JSON results

```bash
npx cucumber-js features/modul-1.feature --require hooks.js --require steps/modul-1.js --format json:test-results/results.json
```

### Generate HTML report

```bash
node html-reporter.js
```

### Complete workflow (test + report)

```bash
npx cucumber-js features/modul-1.feature --require hooks.js --require steps/modul-1.js --format json:test-results/results.json && node html-reporter.js
```

```
## Reports

- **JSON Results**: `test-results/results.json`
- **HTML Report**: `test-results/report.html` (opens automatically)
- **Alure Report**: `npm run allure:report`
- For Open Allure Report: `npm run open-report`


## Features

- ✅ Cucumber.js for BDD testing
- ✅ Playwright for browser automation
- ✅ HTML test reports
- ✅ Progress tracking

## Troubleshooting

1. **Node.js version**: Ensure Node.js v18+
2. **Dependencies**: Run `npm install` if module errors
3. **Browser issues**: Check browser installation

## Contributing

1. Fork repository
2. Create feature branch
3. Make changes
4. Run tests
5. Submit pull request
```
