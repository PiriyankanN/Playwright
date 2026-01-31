// Pos_Fun_021: Life rules – L (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: பாதை கடக்கும் போது பச்சை ஆனா பிறகு எல்லாரும் முன்னாடி போனாங்க நானும் அவங்களோட போனான். எல்லாரும் போக நான் போகாம இருக்க முடியாது தானே. நானும் நடந்து போனான். சேர்ந்து  வாழனும் தானே.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Pathai kadakkum bothu pachai aana piraku ellarum munnadi ponanka naanum avankaloda ponan. Ellarum poka naan pokama irukka mudiyaathu thane. Apa naanum nadanthu poidan. Sernthu vaazhanum thane.';
const EXPECTED_TAMIL = 'பாதை கடக்கும் போது பச்சை ஆனா பிறகு எல்லாரும் முன்னாடி போனாங்க நானும் அவங்களோட போனான். எல்லாரும் போக நான் போகாம இருக்க முடியாது தானே. நானும் நடந்து போனான். சேர்ந்து  வாழனும் தானே. ';

test('Pos_Fun_021 – Life rules', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
