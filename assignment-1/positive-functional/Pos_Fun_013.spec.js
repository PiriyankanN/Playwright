// Pos_Fun_013: Daily work – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: இன்னைக்கு வேலை முடிஞ்சு வெளிக்கிட்டு காத்து இருந்தேன்.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'innaikku  velai mudinju velikida kaathu irundhen.';
const EXPECTED_TAMIL = 'இன்னைக்கு வேலை முடிஞ்சு வெளிக்கிட்டு காத்து இருந்தேன்.';

test('Pos_Fun_013 – Daily work', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
