// Pos_Fun_001: Question form – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: அவனுக்கு வேற வேலை இல்லையா?

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Avanukku vera vela illaya?';
const EXPECTED_TAMIL = 'அவனுக்கு வேற வேலை இல்லையா?';

test('Pos_Fun_001 – Question form', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
