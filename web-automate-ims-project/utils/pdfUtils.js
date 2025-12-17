const fs = require("fs");
const path = require("path");
const pdf = require("pdf-parse");

function normalizeText(text, { trim = true, collapseWhitespace = true } = {}) {
  let t = text;
  if (collapseWhitespace) t = t.replace(/\s+/g, " ");
  if (trim) t = t.trim();
  return t;
}
async function readPdf(filePath, opts = { normalize: true }) {
  const buf = fs.readFileSync(filePath);
  const data = await pdf(buf);
  const text = opts?.normalize ? normalizeText(data.text) : data.text;
  return { ...data, text, raw: buf };
}

async function downloadPdfAndRead(
  page,
  triggerFn,
  {
    outDir = path.join(process.cwd(), "test-results"),
    fileName = null, // kalau null, pakai suggestedFilename()
    normalize = true,
  } = {}
) {
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    triggerFn(),
  ]);

  const suggested = await download.suggestedFilename();
  const finalName = fileName ? fileName : suggested || `file.pdf`;
  const filePath = path.join(outDir, finalName);
  await download.saveAs(filePath);

  const pdfData = await readPdf(filePath, { normalize });
  return { filePath, pdfData };
}

async function readPdfFromUrl(requestContext, url, opts = { normalize: true }) {
  const res = await requestContext.get(url);
  if (!res.ok()) {
    throw new Error(
      `Gagal fetch PDF. Status: ${res.status()} ${res.statusText()}`
    );
  }
  const buf = await res.body();
  const data = await pdf(buf);
  const text = opts?.normalize ? normalizeText(data.text) : data.text;
  return { ...data, text };
}
module.exports = {
  readPdf,
  downloadPdfAndRead,
  readPdfFromUrl,
};
