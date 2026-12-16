# Illustrations des engagements et de l’industrie

## Sources et droits d’utilisation

Le client a fourni les photos des rubriques « Respect de l’environnement » et « Dialogue et suivi ». Les trois autres images proviennent de Pexels et d’Unsplash. Leurs pages et licences ont été vérifiées le 16 décembre 2026.

Les photographies illustrent des métiers et des engagements. Les personnes et les installations représentées ne sont pas présentées comme l’équipe ou les réalisations d’ECG PLUS. Aucun soutien de ces personnes ou des marques visibles n’est revendiqué.

| Usage | Photographie et auteur | Dimensions de l’original | Fichiers WebP du site |
|---|---|---|---|
| Qualité et sécurité | [Architect Putting Level on Wall — Pavel Danilyuk](https://www.pexels.com/photo/architect-putting-level-on-wall-7937751/) | 5990 × 3999 | `controle-chantier-640.webp`, `controle-chantier-1280.webp` |
| Respect de l’environnement | Photo fournie du chantier derrière les palmiers | 2048 × 1365 | `environnement-chantier-640.webp`, `environnement-chantier-1280.webp` |
| Dialogue et suivi | Photo fournie de la réunion autour d’un ordinateur | 2048 × 1504 | `dialogue-suivi-chantier-640.webp`, `dialogue-suivi-chantier-1280.webp` |
| Industrie, carte et détail du service | [Electrician installing wiring with yellow hardhat — Emmanuel Ikwuegbu, Unsplash](https://unsplash.com/photos/electrician-installing-wiring-with-yellow-hardhat-_2AlIm-F6pw) | 4000 × 2670 | `technicien-installation-nigeria-640.webp`, `technicien-installation-nigeria-1280.webp` |
| Industrie, carrousel de l’accueil | [Large Industrial Warehouse with Overhead Crane — Cemrecan Yurtman](https://www.pexels.com/photo/large-industrial-warehouse-with-overhead-crane-29224552/) | 6240 × 4160 | `structures-metalliques-640.webp`, `structures-metalliques-1600.webp` |

Les deux photographies de Pavel Danilyuk et de Cemrecan Yurtman relèvent de la [licence Pexels](https://www.pexels.com/license/). Celle d’Emmanuel Ikwuegbu, prise au Nigeria, relève de la [licence Unsplash](https://unsplash.com/license).

## Présentation et optimisation

Les fichiers sont hébergés dans `public/images/illustrations/`. Ils sont redimensionnés en WebP, sans ajout de contenu ni modification du sujet. Les descripteurs responsives et les dimensions intrinsèques sont centralisés dans `src/data/siteImages.js`. Les petits formats de 640 pixels évitent de charger systématiquement les variantes plus grandes sur mobile. Les photos de l’environnement, du dialogue et du technicien utilisent de nouveaux noms de fichier pour éviter que le cache conserve les illustrations précédentes.

Les trois cartes des engagements ont un cadrage centré de 3:2. Les sujets retenus restent lisibles dans ce format : contrôle d’un mur au niveau, grues à l’arrière-plan des palmiers et échange de trois hommes casqués autour d’un ordinateur portable. L’image du service industriel montre un technicien protégé par un casque, des lunettes et des gants, intervenant sur un boîtier et des fils électriques au mur ; celle du carrousel montre la manutention d’une ossature métallique dans un atelier. Les descriptions FR/EN correspondent à ces scènes, sans les attribuer à un projet du client.

## Séparation avec les réalisations

Ces illustrations ne font pas partie des galeries de projets. Les photographies transmises par le client, les maquettes, les comparaisons maquette/réalisation et les fiches de références restent inchangées.

La référence du hangar reste accessible par un lien distinct dans le texte du service industriel. La photographie d’illustration possède sa propre légende et n’affiche aucun badge de vue 3D.

## Contrôles de publication

Exécuter le lint, le build et `check:build`, puis vérifier explicitement les dix chemins actifs `/images/illustrations/` dans `public` et dans `dist`. Le contrôle historique des assets du build porte sur `/assets/` et ne suffit pas, à lui seul, à confirmer la présence de ces fichiers publics.
