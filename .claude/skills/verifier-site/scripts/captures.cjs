// Captures de chaque écran du trajet (1440×900 et 1366×650) et de la page mobile entière.
// Usage : node captures.cjs <url> <dossier-de-sortie> [préfixe]
const { chromium, URL_LOCALE, ouvrir, aller } = require('./commun.cjs');
const [url = URL_LOCALE, out = '.', tag = 'ecran'] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  await Promise.all([
    ...[[1440, 900], [1366, 650]].map(async ([w, h]) => {
      const { p, n } = await ouvrir(b, w, h, url);
      for (let i = 0; i < n; i++) {
        await aller(p, i);
        await p.screenshot({ path: `${out}/${tag}-${w}-${i}.png` });
      }
      console.log(`${w}×${h} : ${n} écrans`);
    }),
    (async () => {
      const { p } = await ouvrir(b, 390, 844, url);
      await p.screenshot({ path: `${out}/${tag}-mobile.png`, fullPage: true });
      console.log('mobile : page entière');
    })(),
  ]);
  await b.close();
})();
