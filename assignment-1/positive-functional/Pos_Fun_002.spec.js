// Pos_Fun_002: Question form – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: இந்த பொய்யான உலகத்திலே ஏன் என்னை படைத்தாய் இறைவா?

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Intha poiyana ulakathile ean ennai padaithai iraiva?';
const EXPECTED_TAMIL = 'இந்த பொய்யான உலகத்திலே ஏன் என்னை படைத்தாய் இறைவா? ';

test('Pos_Fun_002 – Question form', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
