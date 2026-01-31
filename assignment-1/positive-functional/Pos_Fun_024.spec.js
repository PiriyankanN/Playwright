// Pos_Fun_024: Social life – L (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Multi-line input; expected Tamil paragraph.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'kootathula nadandhukitte irundhen. \nyaarum yaaraiyum paakkala. \nthideernu oru gai en gai mela pattathu \rIruvarum ninnu paathom. \roru siru thalai asai. \randha oru nodi la purinjathu, \nindha ulagathula ellarum thaniya illa, \rsila nodi sandhippu podhum nu.';
const EXPECTED_TAMIL = 'கூட்டத்துல நடந்துக்கிட்டே இருந்தேன். \r\nயாரும் யாரையும் பாக்கல.\r\nதிடீர்னு ஒரு கை என் கை மேல பட்டது. \r\nஇருவரும் நின்னு பாத்தோம். \r\nஒரு சிறு தலை ஆசை.\r\nஅந்த ஒரு நொடி ல புரிஞ்சது,\r\nஇந்த உலகத்துல எல்லாரும் தனியா இல்ல, \r\nசில நொடி சந்திப்பு போதும் னு.';

test('Pos_Fun_024 – Social life', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
