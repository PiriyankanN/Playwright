// Pos_Fun_012: Emotional vibe – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: இண்டைக்கு பாட்டு எல்லாம் கவலை பாட்டு தன, நீ போன அப்புறம் அமைதி கூட பாட்டு மாதிரி மாறிட்டு.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Indaikku paatu ellam kavalai paatu than, nee pona apuram amaithi kooda paatu maathiri maariddu.';
const EXPECTED_TAMIL = 'இண்டைக்கு பாட்டு எல்லாம் கவலை பாட்டு தன, நீ போன அப்புறம் அமைதி கூட பாட்டு மாதிரி மாறிட்டு.';

test('Pos_Fun_012 – Emotional vibe', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
