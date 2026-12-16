# Images des galeries

Les 80 images retenues disposent de deux versions WebP, soit 160 fichiers : une image complète et une miniature de 640 pixels de large. Les originaux ont été regroupés par sujet et les correspondances maquette/réalisation vérifiées visuellement. Les vues très proches, captures d’écran et doublons ne figurent pas tous dans la sélection.

## Développement et déploiement

Les fichiers sont conservés dans `assets/portfolio/portfolio-*.json.gz` pour faciliter leur transfert. `npm run dev` et `npm run build` extraient automatiquement les WebP dans `public/images/portfolio/` avec les modules intégrés à Node.js. Aucune dépendance supplémentaire n’est nécessaire. Chaque image est vérifiée par son empreinte SHA-256 avant écriture. Les paquets restent dans les sources ; le site publie les fichiers WebP séparés, avec chargement différé et variantes selon la taille d’écran.

Le dossier `public/images/portfolio/` est généré et ignoré par Git. Le workflow de déploiement existant reste le même.

## Mettre à jour les images

1. Lancer `npm run dev` ou `node scripts/portfolio-assets.mjs` pour retrouver les WebP.
2. Ajouter ou remplacer les fichiers dans `public/images/portfolio/`, avec des noms en minuscules sans espaces.
3. Mettre à jour les données de galerie et leurs textes français/anglais.
4. Exécuter `node scripts/portfolio-assets.mjs --pack`, puis les commandes de validation du projet.
5. Commiter les paquets modifiés avec le code. Ne pas commiter le dossier généré.

Les nouvelles comparaisons confirmées sont le bâtiment en L autour d’une cour et la maison à façade grise. Les photographies de l’immeuble à balcons arrondis enrichissent la référence Ansoumaniah existante. Aucun lieu, client, budget, date ou statut de livraison supplémentaire n’a été déduit des images.
