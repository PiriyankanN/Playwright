// Neg_Fun_006: Greetings – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: Hi. Expected: Hi (may remain as-is or convert to ஹாய்; site-dependent).

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Hi';

test('Neg_Fun_006 – Greetings', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  // Expected: Hi or Tamil equivalent - output should be non-empty
  expect(output.trim()).toBeTruthy();
});
