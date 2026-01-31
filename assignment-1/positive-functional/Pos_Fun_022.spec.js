// Pos_Fun_022: Daily life froutine – L (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Multi-line input; expected Tamil paragraph.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'andha naal saadhaarana naal thaan. \noffice pogum vazhakkam, saalai saththam, manasu full ah kelvigal. \nsignal la nikkumbodhu, yaarum mukkiyam illa nu thonichu. \rappo thaan, edhir pakkam oru mugam paathen.';
const EXPECTED_TAMIL = 'அந்த நாள் சாதாரண நாள் தான். வேலை க்கு போகும் வழக்கம். சாலை சத்தம், மனசு நிறைய கேள்விகள். பாதை கடக்க la நிக்கும்போது, யாரும் முக்கியம் இல்ல னு தோணிச்சு.\r\nஅப்போ தான், எதிர் பக்கம் ஒரு முகம் பாத்தேன்.';

test('Pos_Fun_022 – Daily life froutine', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
