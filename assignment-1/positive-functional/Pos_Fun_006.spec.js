// Pos_Fun_006: Scheduled event – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: வெளிக்கிட்டு நில்லு செவ்வாய் கிழமை வருவான்

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Velikiddu nillu sevvai kilamai varuvan';
const EXPECTED_TAMIL = 'வெளிக்கிட்டு நில்லு செவ்வாய் கிழமை வருவான்';

test('Pos_Fun_006 – Scheduled event', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
