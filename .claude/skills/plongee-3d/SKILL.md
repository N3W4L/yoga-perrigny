---
name: plongee-3d
description: Comprendre et régler l'effet de plongée 3D au défilement du site Chemins d'Éveil (trajet.css, trajet.ts, logo.ts) - profondeur, logo traversé, nuit et jour, ajout ou retrait d'un écran - sans perdre la fluidité.
---

# La plongée 3D

Active partout sauf sur smartphone (`phone` dans `trajet.ts`), même avec
« réduire les animations » : demande du club.

## Principe

- **Un calque plat par écran** (`.plane`) : seules l'échelle et l'opacité
  changent (`@keyframes dive` dans `trajet.css`, mêmes paliers dans `DIVE` de
  `trajet.ts` pour les navigateurs sans animation liée au défilement).
- `--stop` (150dvh) sépare deux écrans : plus grand = plongée plus lente.
- `trajet.ts` pose `--n` (nombre d'écrans) et `--i` (rang) : rien à renuméroter.
- **De la nuit à l'éveil** : chaque écran a un ton (`<Ecran ton="nuit">` ou jour).
  Le calque `.nuit` se fond sur le papier à mi-chemin entre deux écrans
  (`nightAt`), quand aucun texte n'est lisible ; l'en-tête et les traits suivent.
- **Le logo** (`logo.ts`, canevas `.lignes`) est découpé en traits posés à des
  profondeurs différentes. Depuis l'accueil il est entier, à droite du titre
  (`HOME_X`) ; on le traverse trait par trait. Réglages en tête de fichier :
  `NEAREST`, `SWAY_X`, `REST_PRESENCE` (discrétion derrière le texte).
- **Unité `--u`** : toutes les tailles en dérivent ; elle suit la fenêtre, donc
  les écrans gardent leurs proportions. Un écran doit tenir dans environ 38 × `--u`.

## Défilement

- Pas de `scroll-snap` (il ramène la molette en arrière). À l'arrêt (`IDLE`,
  140 ms) on se pose toujours sur un écran ; `COMMIT` (6 %) décide du sens.
- `glideTo` : courbe de Hermite qui reprend la vitesse en cours. Ne pas la
  remplacer par `behavior: 'smooth'`. Molette ou toucher rendent la main.
- Saut par le menu : `is-jumping`, seuls départ et arrivée restent visibles.

## Fluidité

1. N'animer que `transform` et `opacity` ; pas de filtre ni de flou.
2. Échelle maximale d'un écran : environ 1,3.
3. `animation-timeline` reste **dans son bloc `@supports` séparé** : sinon le
   minifieur le fusionne dans `animation` et l'effet disparaît sans erreur.
4. Mesurer avec `perf.cjs` (compétence `verifier-site`) avant et après.

## Ajouter un écran

1. Un composant dans `src/components/ecrans/`, avec `<Ecran id="…">` et `<Titre>`.
2. Le placer dans `src/pages/index.astro` ; l'ajouter à `sectionIds` et `menu`
   (`src/contenu/index.ts`). Un sous-écran sans entrée de menu prend `parent="…"`.
3. Sa mise en page dans `ecrans.css` : d'abord à plat, puis « fenêtre large ».
4. Lancer `tailles.cjs`.
