// Neg_Fun_004: Negative sentences – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: call varala. Expected: கால் varala (mixed).

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'call varala';
const EXPECTED_TAMIL = 'கால் varala';

test('Neg_Fun_004 – Negative sentences', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
