// Pos_Fun_004: When meeting someone – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: வணக்கம் எப்படி இருக்கீங்க?

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Vanakkam eppadi irukkeenka?';
const EXPECTED_TAMIL = 'வணக்கம் எப்படி இருக்கீங்க?';

test('Pos_Fun_004 – When meeting someone', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
