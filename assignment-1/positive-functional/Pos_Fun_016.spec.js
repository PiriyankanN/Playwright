// Pos_Fun_016: Mass Action – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: பட்டைய கிளப்பி ட போ

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Pattaiya kilappida po';
const EXPECTED_TAMIL = 'பட்டைய கிளப்பி ட போ';

test('Pos_Fun_016 – Mass Action', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
