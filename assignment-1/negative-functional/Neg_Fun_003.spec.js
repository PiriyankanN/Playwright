// Neg_Fun_003: Questioning someone – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: School pona avan innum varala. Expected: School போன அவன் இன்னும் வரல (mixed).

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'School pona avan innum varala';
const EXPECTED_TAMIL = 'School போன அவன் இன்னும் வரல ';

test('Neg_Fun_003 – Questioning someone', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
