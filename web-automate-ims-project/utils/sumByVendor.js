// utils/sumByVendorSimple.js
function toNum(s) {
  const t = (s ?? '').toString().replace(/[^\d.-]/g, '');
  return t ? Number(t) : 0;
}

/**
 * tableSel   : selector tabel
 * vendorName : mis. "CASHLEZ"
 * colIndex   : indeks kolom (1-based), mis. kolom "Not Found Qty" = 10 (contoh)
 */
async function assertSumForVendorSimple(page, { tableSel, vendorName, colIndex }) {
  const table = page.locator(tableSel);
  const rows = table.locator('tbody tr');

  // cari baris biru vendor (punya td.font-semibold & kolom-2 berisi vendor)
  const vendorRow = rows
    .filter({ has: table.locator('td.font-semibold') })
    .filter({ has: table.locator('td:nth-child(2)', { hasText: vendorName }) })
    .first();

  // indeks baris biru di tbody
  const startIdx = await vendorRow.evaluate((tr) =>
    Array.from(tr.parentElement.children).indexOf(tr)
  );

  // total di baris biru (kolom ke-n)
  const totalText = await vendorRow.locator(`td:nth-child(${colIndex})`).innerText();
  const totalBlue = toNum(totalText);

  // jumlahkan baris putih sampai ketemu baris biru berikutnya
  const sumWhite = await rows.evaluate(
    (trs, { startIdx, colIndex }) => {
      const toNum = (s) => {
        const t = (s ?? '').toString().replace(/[^\d.-]/g, '');
        return t ? Number(t) : 0;
      };
      let sum = 0;
      for (let i = startIdx + 1; i < trs.length; i++) {
        const tr = trs[i];
        // stop kalau ini baris biru berikutnya (punya td.font-semibold)
        if (tr.querySelector('td.font-semibold')) break;
        const td = tr.querySelector(`td:nth-child(${colIndex})`);
        sum += toNum(td?.textContent || '');
      }
      return sum;
    },
    { startIdx, colIndex }
  );

  if (sumWhite !== totalBlue) {
    throw new Error(
      `[${vendorName}] Kolom ke-${colIndex}: total biru = ${totalBlue}, jumlah putih = ${sumWhite}`
    );
  }
}

module.exports = { assertSumForVendorSimple };
