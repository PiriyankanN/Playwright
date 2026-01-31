// Pos_Fun_010: Explanation of daily routine – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: நான் வேலை க்கு போய்ட்டு சாப்பிடு கொஞ்சம் தூங்க போறான்.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Naan velai kku poidu saapidu konjam thoonka poran.';
const EXPECTED_TAMIL = 'நான் வேலை க்கு போய்ட்டு சாப்பிடு கொஞ்சம் தூங்க போறான்.';

test('Pos_Fun_010 – Explanation of daily routine', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
