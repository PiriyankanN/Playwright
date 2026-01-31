// Neg_Fun_010: Information sharing – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: Signal irukku. Expected: சிக்னல் இருக்கு (Tamil) or Signal இருக்கு (mixed).

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Signal irukku';
const EXPECTED_TAMIL = 'சிக்னல் இருக்கு ';

test('Neg_Fun_010 – Information sharing', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
