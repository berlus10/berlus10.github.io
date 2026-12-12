// Génère les captures des projets dans assets/projects/
// Usage (à lancer depuis le dossier du portfolio) :
//   npm init -y && npm i -D playwright && npx playwright install chromium
//   node tools/capture.mjs
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const sites = [
  ['fyn', 'https://fyn-jobs.netlify.app/'],
  ['notes-frais', 'https://notes-frais-ffs.vercel.app/'],
  ['la-recette', 'https://maison-la-recette.vercel.app/'],
];

mkdirSync('assets/projects', { recursive: true });
const browser = await chromium.launch();
for (const [name, url] of sites) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(3000); // laisse finir les animations d'entrée
    await page.screenshot({ path: `assets/projects/${name}.png` });
    console.log('OK  ', name);
  } catch (e) {
    console.log('ECHEC', name, e.message.split('\n')[0]);
  }
  await page.close();
}
await browser.close();
