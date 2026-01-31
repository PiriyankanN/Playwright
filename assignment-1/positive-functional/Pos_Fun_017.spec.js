// Pos_Fun_017: Ending story – L (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Multi-line input; expected Tamil paragraph.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'climax kaatchi la avan villainoda sandai podura neram\npaattu saththam vegamaa adichuthu.\nAvan pesina sila vaartthaigal ellaroda manasula nalla pathinjiduchu. \npadam mudinja piraku ellarum gai thatti sandhoshama kondadinom.';
const EXPECTED_TAMIL = 'கடைசி காட்சி ல அவன் வில்லனோட சண்டை போடுற நேரம். \nபாட்டு சத்தம் வேகமா அடிச்சுது. \r\nஅவன் பேசின சில வார்த்தைகள் எல்லாரோட மனசுல நல்ல பதிஞ்சிடுச்சு.  \r\nபடம் முடிஞ்சா பிறகு  எல்லாரும் கை தட்டி சந்தோஷமா கொண்டாடினோம். ';

test('Pos_Fun_017 – Ending story', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
