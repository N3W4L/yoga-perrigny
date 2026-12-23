# Audit et refonte du site — 23 décembre 2026

Remplace l'audit du 28 novembre 2026 (consultable dans l'historique Git).

## Ce qui n'allait pas

| Constat | Réponse |
| --- | --- |
| Texte trop petit pour le public du club (certains élèves ont plus de 90 ans), et beaucoup de vide autour | Texte de 15 à 30 px selon la fenêtre (20 px sur un écran 1440 × 900), 18 px sur téléphone |
| Douze écrans composés de la même façon | Une mise en page par sujet : planning, fiche pratique, équipe, prix, citation, photos en grand |
| Traits du logo sur le titre et les textes | Logo entier à côté du titre ; traits très atténués derrière les textes |
| Ordinateur tout sombre, téléphone clair | Même lumière partout : nuit à l'accueil, au stage et au contact, papier clair pour lire |
| Stage du 4 au 6 décembre encore annoncé après sa date | Date de fin dans l'administration : retrait automatique la nuit suivante, comme les interruptions de cours |
| Blocs décalés (Contact, Yoga adapté), « Défiler » sur l'anneau de progression, numéros 01, 02… sans utilité | Une seule grille ; anneau et numéros retirés |
| Phrases de remplissage pour deux professeures | Retirées ; nom et créneaux seulement, en attendant leur présentation |
| 3 288 lignes de CSS en couches qui se corrigeaient, deux en-têtes, deux pieds de page, code mort | Styles réécrits en trois feuilles, un composant par écran, en-tête et pied communs |

## Mesures après refonte

- Lighthouse, mobile et ordinateur : performance 100, accessibilité 100, bonnes pratiques 100, référencement 92.
- axe-core (WCAG 2.2 AA) : aucune violation sur l'accueil (ordinateur et mobile), les pages légales et la 404.
- 15 tailles d'écran contrôlées. Seul défaut : à 1024 × 600, le bloc Professeures passe 8 px sous l'en-tête.
- Défilement 3D : 16,7 ms par image en médiane (60 images/s).
- Menu, flèches, molette, clavier, lien direct vers une rubrique et menu mobile vérifiés.

## Limites connues

- Référencement à 92 : `robots.txt` doit être à la racine du domaine. Réglé quand yoga-perrigny.com pointera sur ce site.
- La 3D reste active même si l'appareil demande moins d'animations : choix du club.
- GitHub peut suspendre la republication de nuit d'un dépôt resté longtemps sans activité ; tout enregistrement dans l'administration republie aussi le site.
- Informations à fournir par l'association : voir `A-COMPLETER.md`.
