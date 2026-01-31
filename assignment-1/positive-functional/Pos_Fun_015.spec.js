// Pos_Fun_015: Twist convert – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: இரண்டாம் பாதி ல இருந்த திருப்பத்தை யாரும் எதிர் பார்க்கவே இல்ல, ஆனா செம்ம படம்.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Irandam paathi la iruntha thiruppatha yaarum ethir paakave illa, aana semma padam.';
const EXPECTED_TAMIL = 'இரண்டாம் பாதி ல இருந்த திருப்பத்தை யாரும் எதிர் பார்க்கவே இல்ல, ஆனா செம்ம படம்.';

test('Pos_Fun_015 – Twist convert', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
