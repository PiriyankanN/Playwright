// Neg_Fun_008: Greetings – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: Ellarum welcome. Expected: எல்லாரும் welcome (mixed) or எல்லாரும் வெள்ளம் (Tamil).

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Ellarum welcome';

test('Neg_Fun_008 – Greetings', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});
