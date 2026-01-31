// Pos_Fun_019: Own experience – L (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Expected: நான் நல்லா இருக்குறதுக்கு நிரைய பேர் காரணமா இருப்பாங்க ஆனா நான் நல்ல வாழுறதுக்கு நான் தான் காரணம். எனக்கு இருக்குற திறமை தான் இந்த இடத்துக்கு வர காரணம்.இது நிறைய பேருக்கு விளங்காது.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'Naan nallaa irukkurathukku niraiya per kaaranama iruppanka aana naan nalla vaazhurathukku naan thaan kaaranam.Enakku irukkura thiramai thaan naan intha idathukku vara kaaranam. Ithu niraiya perukku vilankaathu.';
const EXPECTED_TAMIL = 'நான் நல்லா இருக்குறதுக்கு நிரைய பேர் காரணமா இருப்பாங்க ஆனா நான் நல்ல வாழுறதுக்கு நான் தான் காரணம். எனக்கு இருக்குற திறமை தான் இந்த இடத்துக்கு வர காரணம்.இது நிறைய பேருக்கு விளங்காது.';

test('Pos_Fun_019 – Own experience', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
