const fs = require("fs");
const path = require("path");
const { parse } = require("csv-parse/sync");

async function waitForDownload(
  downloadButtonLocator,
  downloadDir,
  expectedFileName
) {
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    downloadButtonLocator,
  ]);

  const savePath = path.join(downloadDir, expectedFileName);
  await download.saveAs(savePath);

  return savePath;
}

function readCsv(filePath) {
  const content = fs.readFileSync(filePath);
  const records = parse(content, {
    columns: true,
    skip_empty_lines: true,
  });
  return records;
}

function validateCsvColumnValue(filePath, columnName, expectedValue) {
  const records = readCsv(filePath);
  for (const row of records) {
    if (row[columnName] !== expectedValue) {
      throw new Error(
        `Expected ${columnName} to be "${expectedValue}" but got "${row[columnName]}"`
      );
    }
  }
}

module.exports = {
  waitForDownload,
  readCsv,
  validateCsvColumnValue,
};
