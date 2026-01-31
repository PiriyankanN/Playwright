// Neg_Fun_001: Informing – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: Naan office la irunthu vanthaa piraku povam. Expected: நான் office ல இருந்து வந்தா பிறகு போவம். (mixed Tanglish + English)

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Naan office la irunthu vanthaa piraku povam';
const EXPECTED_TAMIL = 'நான் office ல இருந்து வந்தா பிறகு போவம்.';

test('Neg_Fun_001 – Informing', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
