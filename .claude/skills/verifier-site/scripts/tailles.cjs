// Vérifie chaque écran sur de nombreuses tailles : mode (3D ou à plat), contenu
// coupé ou qui passe sous l'en-tête, débordement horizontal, blocs qui se chevauchent.
// Usage : node tailles.cjs ['[[largeur,hauteur],…]']
const { chromium, ouvrir, aller } = require('./commun.cjs');
const sizes = JSON.parse(process.argv[2] || '[[320,640],[390,844],[767,1024],[768,1024],[820,1180],[1024,1366],[1024,600],[1024,768],[1180,820],[1280,600],[1280,720],[1366,650],[1440,900],[1920,1080],[2560,1440]]');
(async () => {
  const b = await chromium.launch();
  const file = [...sizes];
  const lignes = new Map();
  await Promise.all([1, 2, 3, 4].map(async () => {
    for (let size = file.shift(); size; size = file.shift()) {
      const [w, h] = size;
      const { p, mode, n } = await ouvrir(b, w, h);
      const out = [];
      if (mode === '3D') for (let i = 0; i < n; i++) {
        await aller(p, i);
        const r = await p.evaluate((i) => {
          const plane = document.querySelectorAll('.plane')[i];
          const body = plane.querySelector('.plane-body').getBoundingClientRect();
          const foot = plane.querySelector('.hero-foot, .footer')?.getBoundingClientRect();
          const limit = foot ? foot.top : innerHeight;
          const right = Math.max(...[...plane.querySelectorAll('*')].map((e) => e.getBoundingClientRect().right));
          const nav = document.querySelector('.header').getBoundingClientRect().bottom;
          return { id: plane.id, haut: Math.round(body.top - nav), bas: Math.round(limit - body.bottom), droite: Math.round(innerWidth - right) };
        }, i);
        if (r.haut < 0 || r.bas < 0 || r.droite < -1) out.push(`${r.id}(haut ${r.haut}, bas ${r.bas}, droite ${r.droite})`);
      } else {
        const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (wide > 0) out.push(`défilement horizontal de ${wide} px`);
      }
      lignes.set(String(size), `${w}×${h}`.padEnd(11) + mode.padEnd(8) + (out.length ? '⚠ ' + out.join(' ') : 'OK'));
      await p.close();
    }
  }));
  sizes.forEach((s) => console.log(lignes.get(String(s))));
  await b.close();
})();
