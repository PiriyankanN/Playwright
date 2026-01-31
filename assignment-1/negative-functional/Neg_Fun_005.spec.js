// Neg_Fun_005: Excitement quote – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: Signal la cross aakum neram ennudaiya nanbana kanden. Expected: Signal ல cross ஆகும் நேரம்... (mixed).

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Signal la cross aakum neram ennudaiya nanbana kanden';
const EXPECTED_TAMIL = 'Signal ல cross ஆகும் நேரம் என்னுடைய நண்பனை  கண்டேன் ';

test('Neg_Fun_005 – Excitement quote', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
