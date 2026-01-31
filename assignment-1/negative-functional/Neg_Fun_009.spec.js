// Neg_Fun_009: Informing perspns – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: office la irukkan. Expected: office ல இருக்கான் (mixed).

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'office la irukkan';
const EXPECTED_TAMIL = 'office ல இருக்கான்';

test('Neg_Fun_009 – Informing perspns', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
