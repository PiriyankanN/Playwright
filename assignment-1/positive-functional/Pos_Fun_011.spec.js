// Pos_Fun_011: Chat with friend – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: நண்பரே இண்டைக்கு போட்டி நல்ல இருந்த,  கடைசி ல தான் முடிவு தெரிஞ்ச

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'nanbare indaikku potti nalla iruntha,  kadasi over la than mudivu therinja';
const EXPECTED_TAMIL = 'நண்பரே இண்டைக்கு போட்டி நல்ல இருந்த,  கடைசி ல தான் முடிவு தெரிஞ்ச ';

test('Pos_Fun_011 – Chat with friend', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
