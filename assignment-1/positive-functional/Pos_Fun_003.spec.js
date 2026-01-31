// Pos_Fun_003: Question form – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: நீ எங்கே போய்ட்டு வருகிறாய்?

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Nee enke poidu varukirai? ';
const EXPECTED_TAMIL = 'நீ எங்கே போய்ட்டு வருகிறாய்?';

test('Pos_Fun_003 – Question form', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
