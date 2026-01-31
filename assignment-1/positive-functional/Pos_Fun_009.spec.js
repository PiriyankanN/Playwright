// Pos_Fun_009: Money related – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: நான் காசு குடுத்து இருக்கான், மீதி நாளைக்கு தாறன்

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Naan kaasu kuduthu irukkan, meedhi naalaikku thaaran';
const EXPECTED_TAMIL = 'நான் காசு குடுத்து இருக்கான், மீதி நாளைக்கு தாறன்';

test('Pos_Fun_009 – Money related', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
