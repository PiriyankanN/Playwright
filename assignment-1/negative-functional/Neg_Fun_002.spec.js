// Neg_Fun_002: Greetings – S (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Input: Good morning. Expected: Invalid input (no Tamil conversion or validation message).

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Good morning';

test('Neg_Fun_002 – Greetings', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  // Expected: Invalid input - output may be empty, "Invalid input", or no Tamil script
  const hasTamil = /[\u0B80-\u0BFF]/.test(output);
  const isInvalid = !output.trim() || /invalid/i.test(output);
  expect(hasTamil === false || isInvalid).toBe(true);
});
