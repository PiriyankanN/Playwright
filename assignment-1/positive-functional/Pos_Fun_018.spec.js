// Pos_Fun_018: Life experience – L (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Multi-line input; expected Tamil paragraph.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'ooru vittu thirumba pogumbodhu manasu konjam bhaaramavum konjam amaithiyavum irukku.\nedho onnu serndhu pochu nu thonichu. \nindha payanam oru mudivu illa, \nithu oru ninaivu. \r\nIthu oru aarambam thaan innum paarka vendiyathu niraiya irukku.';
const EXPECTED_TAMIL = 'ஊரு விட்டு திரும்ப போகும்போது மனசு கொஞ்சம் பாரமாவும் கொஞ்சம் அமைதியாவும் இருக்கு. \r\nஏதோ ஒன்னு சேர்ந்து போச்சு னு தோணிச்சு. \r\nஇந்த பயணம் ஒரு முடிவு இல்ல,இது ஒரு நினைவு. \r\nஇது ஒரு ஆரம்பம் தான் இன்னும் பார்க்க வேண்டியது நிறைய இருக்கு  ';

test('Pos_Fun_018 – Life experience', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
