---
name: verifier-site
description: Vérifier le site Chemins d'Éveil après une modification - build, captures de chaque écran du trajet 3D (ordinateur et mobile), contraste du texte et fluidité du défilement. À lancer avant tout commit qui touche la présentation, le CSS ou trajet.ts.
---

# Vérifier le site

Le site est une page unique en « trajet » : sur ordinateur (partout
sauf smartphone), chaque section est un écran et le défilement plonge de l'une
à l'autre. Sur mobile, la page est à plat. Il faut vérifier les deux.

## 1. Construire et servir

```bash
npm run build
npx astro preview --host 127.0.0.1 --port 4321 &   # sert dist/ sur /yoga-perrigny/
```

Le build doit finir par `Complete!` sans erreur.

## 2. Captures et débordements

```bash
node .claude/skills/verifier-site/scripts/captures.cjs http://127.0.0.1:4321/yoga-perrigny/ <dossier> <préfixe>
```

- Une capture par écran en 1440×900 et 1366×650, plus la page mobile entière (390 px).
- Regarder les captures (assemblées en planche si besoin) : alignements, espace vide,
  lisibilité du texte sur les traits du logo.

Pour une comparaison avant/après, copier `dist/` avant la modification, la servir
sur un autre port (`python3 -m http.server 4400 --directory <copie-parente>`) et
comparer les mêmes captures pixel par pixel.

## 2 bis. Toutes les tailles d'écran

```bash
node .claude/skills/verifier-site/scripts/tailles.cjs
```

15 tailles, du petit mobile (320 px) au grand écran (2560 px). Toute ligne autre
que « OK » signale un contenu coupé (rien ne défile à l'intérieur d'un écran 3D),
passé sous l'en-tête ou qui déborde à droite. Accepté : Professeures à 1024×600
(8 px sous l'en-tête).

## 3. Contraste

```bash
node .claude/skills/verifier-site/scripts/contraste.cjs http://127.0.0.1:4321/yoga-perrigny/
```

Textes sous le seuil WCAG AA (4,5:1, ou 3:1 pour les grands), en 3D et à plat,
sur les fonds de nuit et de jour. « 0 défaut » = tout passe.

## 3 bis. Retours à la ligne évitables

```bash
node .claude/skills/verifier-site/scripts/lignes.cjs http://127.0.0.1:4321/yoga-perrigny/ 1366 650
```

Liste, écran par écran, les textes coupés sur 2 ou 3 lignes dont la dernière
est courte. Raccourcir le texte, élargir la colonne ou passer en une colonne.
Faux positifs connus : le grand titre de l'accueil (deux lignes voulues), le
pied de l'accueil, les boutons, l'adresse e-mail du contact. Pour des
citations ou de la prose, quelques retours sont normaux.

## 4. Fluidité (si on touche au trajet, au CSS des écrans ou à trajet.ts)

```bash
node .claude/skills/verifier-site/scripts/perf.cjs http://127.0.0.1:4321/yoga-perrigny/ [url-de-comparaison]
```

Repère (Chromium sans carte graphique, 1440×900) : médiane 16,7 ms par image
(60 images/s). La 3D d'origine, abandonnée, était à 40-48 ms. Une médiane
au-dessus de 17 ms signale une régression : voir la compétence `plongee-3d`.

## 4 bis. Accessibilité

- axe-core (WCAG 2.2 AA) : l'injecter avec un contexte Playwright
  `bypassCSP: true` (la CSP bloque les scripts injectés), sur l'accueil en
  1440 et 390 px et sur les deux pages légales. Objectif : aucune violation.
- Parcours au clavier en mode 3D : appuyer sur Tab jusqu'au retour à
  « Aller au contenu » ; chaque élément atteint doit être visible
  (dans l'écran, opacité de son écran > 0,6). Tout le site doit être parcouru.

## 5. Avant de conclure

- Console sans erreur ni violation de CSP (la CSP interdit les attributs `style`
  et les scripts en ligne, sauf le bloc JSON-LD).
- Smartphone : la page est à plat. `prefers-reduced-motion` ne coupe pas la 3D (choix du club).
- Les captures sont des fichiers de travail : ne pas les commiter.
