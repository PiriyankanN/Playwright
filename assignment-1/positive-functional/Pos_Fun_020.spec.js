// Pos_Fun_020: Explantion – L (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: அந்த காட்சில காட்டின சம்பவம் இருக்கு தானே அந்த பாட்டு

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Antha kaatchi la kaadina sambavam irukku thane antha paatu ';
const EXPECTED_TAMIL = 'அந்த காட்சில காட்டின சம்பவம் இருக்கு தானே அந்த பாட்டு ';

test('Pos_Fun_020 – Explantion', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
