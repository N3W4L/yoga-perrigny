// Outils partagés par les scripts de vérification.
const { chromium } = require('playwright');
const URL_LOCALE = 'http://127.0.0.1:4321/yoga-perrigny/';
/** Ouvre l'accueil à une taille donnée ; images chargées d'office. */
async function ouvrir(b, w, h, url = URL_LOCALE, options = {}) {
  const p = await b.newPage({ viewport: { width: w, height: h }, ...options });
  p.on('pageerror', (e) => console.log(`${w}×${h} ⚠ erreur JS : ${e.message}`));
  await p.goto(url, { waitUntil: 'load' });
  await p.evaluate(async () => {
    const images = [...document.querySelectorAll('img')];
    images.forEach((i) => (i.loading = 'eager'));
    await document.fonts.ready;
  });
  await p.waitForTimeout(400);
  const mode = await p.evaluate(() => (document.documentElement.classList.contains('journey-3d') ? '3D' : 'à plat'));
  return { p, mode, n: await p.locator('.plane').count() };
}
/** Place la page exactement sur l'écran i. */
async function aller(p, i) {
  await p.evaluate((i) => {
    const planes = document.querySelectorAll('.plane');
    if (document.documentElement.classList.contains('journey-3d')) {
      const journey = document.querySelector('.journey');
      scrollTo(0, (i * (journey.offsetHeight - innerHeight)) / (planes.length - 1));
    } else planes[i].scrollIntoView({ behavior: 'instant' });
  }, i);
  await p.waitForTimeout(300);
}
module.exports = { chromium, URL_LOCALE, ouvrir, aller };
