// Pos_Fun_023: Nature related convert – L (from Playwrightsadasdfdsfsdfds (1).xlsx)
// Multi-line input; expected Tamil paragraph.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'mazhai peithiddu irundhuchu. \nthideernu adhu ninniduchu. \nsaalai la irundha thanni amaithiya nikkudhu. \randha oru nodi la, \nsaththam illadha ulagam romba azhaga therinjiduchu. \rappo thaan purinjiduchu, \nellaa neramum ippadi odina nalla irukkum.';
const EXPECTED_TAMIL = 'மழை பெய்திட்டு இருந்துச்சு. \r\nதிடீர்னு அது நின்னுடுச்சு.  \r\nசாலை ல இருந்த தண்ணி அமைதியா நிக்குது. \r\nஅந்த ஒரு நொடி ல, \r\nசத்தம் இல்லாத உலகம் ரொம்ப அழகா தெரிஞ்சிடுச்சு. \r\nஅப்போ தான் புரிஞ்சிடுச்சு, \r\nஎல்லா நேரமும் இப்படி ஓடினா நல்லா இருக்கும் என்று.';

test('Pos_Fun_023 – Nature related convert', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').replace(/\r\n?/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
