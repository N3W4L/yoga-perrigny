// Contraste du texte (WCAG AA), en 3D et à plat. Le fond est celui de l'élément
// ou, à défaut, la lumière de l'écran (nuit ou jour). Rien d'affiché = aucun défaut.
// Usage : node contraste.cjs [url]
const { chromium, URL_LOCALE, ouvrir } = require('./commun.cjs');
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const { p, mode } = await ouvrir(b, w, h, process.argv[2] || URL_LOCALE);
    const rows = await p.evaluate(() => {
      const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const rgba = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data]; };
      const lum = (c) => { const f = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
      const out = [];
      let n = 0;
      for (const el of document.querySelectorAll('.plane *')) {
        const t = [...el.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent.trim()).join(' ');
        if (!/[\p{L}\p{N}]/u.test(t) || el.closest('.sr-only')) continue;
        n++;
        const cs = getComputedStyle(el);
        let bg = null;
        for (let e = el; e && !e.classList.contains('plane'); e = e.parentElement) { const c = rgba(getComputedStyle(e).backgroundColor); if (c[3] > 200) { bg = c; break; } }
        // Point le plus défavorable du dégradé de nuit : son centre, plus clair ; de jour : le bord, plus sombre.
        bg ||= rgba(el.closest('.plane').classList.contains('tone-night') ? '#22332a' : '#e9e1d1');
        const [a, z] = [lum(rgba(cs.color)), lum(bg)];
        const cr = (Math.max(a, z) + 0.05) / (Math.min(a, z) + 0.05);
        const px = parseFloat(cs.fontSize);
        if (cr < (px >= 24 ? 3 : 4.5)) out.push(`${el.closest('.plane').id} ${cr.toFixed(2)} « ${t.slice(0, 40)} »`);
      }
      return { out: [...new Set(out)], n };
    });
    console.log(`${mode} : ${rows.n} textes contrôlés, ${rows.out.length} défaut(s)`);
    rows.out.forEach((r) => console.log('  ' + r));
  }
  await b.close();
})();
