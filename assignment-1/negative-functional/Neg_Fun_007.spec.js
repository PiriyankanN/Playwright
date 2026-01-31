// Neg_Fun_007: Questioning a person – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: Avan school la irukkana endu theriyala? Expected: நான் school ல இருக்கானா எண்டு தெரியல? (mixed).

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Avan school la irukkana endu theriyala?';
const EXPECTED_TAMIL = 'நான் school ல இருக்கானா எண்டு தெரியல? ';

test('Neg_Fun_007 – Questioning a person', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
