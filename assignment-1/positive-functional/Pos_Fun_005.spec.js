// Pos_Fun_005: Routine – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: நான் பாடசாலை சென்று வருகிறேன்

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Naan paadasaalai senru varukiren';
const EXPECTED_TAMIL = 'நான் பாடசாலை சென்று வருகிறேன் ';

test('Pos_Fun_005 – Routine', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
