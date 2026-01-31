// Pos_Fun_014: Action movie convert – M (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: இடைவேளை காட்சி ல எதிர்பாக்காத திருப்பம் இருந்திச்சு, திரை இருட்டு ஆக நாங்க எல்லாரும் அதிர்ந்து போனோம்.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Idaivelai kaatchi la edhirpaakatha thiruppam irunthichu, thirai karuppana aaka naanka ellarum adhirndhu ponam.';
const EXPECTED_TAMIL = 'இடைவேளை காட்சி ல எதிர்பாக்காத திருப்பம் இருந்திச்சு, திரை இருட்டு ஆக நாங்க எல்லாரும் அதிர்ந்து போனோம். ';

test('Pos_Fun_014 – Action movie convert', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
