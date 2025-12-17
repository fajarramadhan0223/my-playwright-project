async function selectDropdownMenu(page, text) {
  await page
    .locator('[aria-label="Dropdown options"]')
    .getByText(text, { exact: true })
    .click();
}

async function clickButton(name) {
  await page.getByRole("button", { name: name }).click();
}

async function selectDateByPlaceholder(page, placeholder, day, month, year) {
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  // month bisa angka (1–12) atau string ("Juli")
  let monthIndex =
    typeof month === "number"
      ? month - 1
      : months.indexOf(String(month).trim());
  if (monthIndex < 0 || monthIndex > 11) {
    throw new Error(`Bulan tidak valid: ${month}`);
  }

  const targetLabel = `${months[monthIndex]} ${parseInt(day, 10)}, ${year}`;

  // 1) Klik input berdasarkan placeholder
  const input = page.getByPlaceholder(placeholder).first();
  await input.scrollIntoViewIfNeeded();
  await input.click({ force: true });

  // 2) Scope: pakai kalender yang benar-benar terlihat/terbuka
  const calendar = page.locator(".flatpickr-calendar:visible").first();
  await calendar.waitFor({ state: "visible" });
  // tunggu transisi (beberapa tema pakai animasi)
  await page.waitForTimeout(50);

  // 3) Set bulan & tahun langsung (tanpa next/prev)
  const monthSelect = calendar.locator("select.flatpickr-monthDropdown-months");
  if (await monthSelect.count()) {
    await monthSelect.selectOption(String(monthIndex));
  } else {
    // fallback kalau dropdown bulan tidak ada: lewati (nanti kita klik tanggal via aria-label)
  }

  const yearInput = calendar.locator(".numInput.cur-year");
  if (await yearInput.count()) {
    await yearInput.fill(String(year));
  }

  // biarkan flatpickr re-render grid tanggal
  await page.waitForTimeout(50);

  // 4) Klik tanggal yang aktif (bukan prev/next/disabled)
  const dayLocator = calendar.locator(
    `.flatpickr-day[aria-label="${targetLabel}"]:not(.prevMonthDay):not(.nextMonthDay):not(.flatpickr-disabled)`
  );

  await dayLocator.first().waitFor({ state: "visible", timeout: 5000 });
  await dayLocator.first().scrollIntoViewIfNeeded();

  // Trial klik untuk memastikan actionable; lalu klik beneran
  await dayLocator.first().click({ trial: true });
  await dayLocator.first().click();
}

async function selectDateByIndex(page, index, day, month, year) {
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const targetLabel = `${months[month - 1]} ${day}, ${year}`;

  const input = page.locator(
    `(//input[@placeholder='Pilih tanggal'])[${index}]`
  );
  await input.click();

  for (let i = 0; i < 12; i++) {
    const labelLocator = page.locator(`[aria-label="${targetLabel}"]`);
    if ((await labelLocator.count()) > 0) {
      await labelLocator.first().click();
      break;
    }

    const currentMonthText = await page
      .locator(".flatpickr-current-month")
      .first()
      .innerText();
    const [currentMonthName, currentYearText] = currentMonthText
      .trim()
      .split(" ");
    const currentMonthIndex = months.indexOf(currentMonthName);
    const currentYear = parseInt(currentYearText, 10);

    const isBeforeTarget =
      currentYear > year ||
      (currentYear === year && currentMonthIndex > month - 1);

    if (isBeforeTarget) {
      await page.locator(".flatpickr-prev-month").click();
    } else {
      await page.locator(".flatpickr-next-month").click();
    }

    await page.waitForTimeout(200);
  }
}

module.exports = {
  selectDropdownMenu,
  clickButton,
  selectDateByPlaceholder,
  selectDateByIndex,
};
