# Illustrations des engagements et de l’industrie

## Sources et droits d’utilisation

Les cinq photographies ci-dessous proviennent de Pexels. Les pages des photographies et la [licence officielle Pexels](https://www.pexels.com/license/) ont été vérifiées le **16 décembre 2026**. Cette licence permet l’utilisation gratuite sur un site commercial et les adaptations nécessaires à sa présentation. L’attribution n’est pas obligatoire ; les auteurs et les sources sont conservés ici pour la traçabilité.

Les photographies illustrent des métiers et des engagements. Les personnes et les installations représentées ne sont pas présentées comme l’équipe ou les réalisations d’ECG PLUS. Aucun soutien de ces personnes ou des marques visibles n’est revendiqué.

| Usage | Photographie et auteur | Dimensions de l’original | Fichiers WebP du site |
|---|---|---|---|
| Qualité et sécurité | [Architect Putting Level on Wall — Pavel Danilyuk](https://www.pexels.com/photo/architect-putting-level-on-wall-7937751/) | 5990 × 3999 | `controle-chantier-640.webp`, `controle-chantier-1280.webp` |
| Respect de l’environnement | [Person with Gloves Planting Plant in Soil — Helena Lopes](https://www.pexels.com/photo/person-with-gloves-planting-plant-in-soil-27176069/) | 5472 × 3648 | `environnement-vegetation-640.webp`, `environnement-vegetation-1280.webp` |
| Dialogue et suivi | [A Man and a Woman Working at a Construction Site — Mikael Blomkvist](https://www.pexels.com/photo/a-man-and-a-woman-working-at-a-construction-site-8961070/) | 7927 × 5285 | `dialogue-projet-640.webp`, `dialogue-projet-1280.webp` |
| Industrie, carte et détail du service | [A Person Working with Industrial Machinery — cang hai](https://www.pexels.com/photo/a-person-working-with-industrial-machinery-4440143/) | 3000 × 2000 | `industrie-maintenance-640.webp`, `industrie-maintenance-1280.webp` |
| Industrie, carrousel de l’accueil | [Large Industrial Warehouse with Overhead Crane — Cemrecan Yurtman](https://www.pexels.com/photo/large-industrial-warehouse-with-overhead-crane-29224552/) | 6240 × 4160 | `structures-metalliques-640.webp`, `structures-metalliques-1600.webp` |

Licence commune : **Pexels License**, https://www.pexels.com/license/. Les usages retenus sont des illustrations de services dans un site d’entreprise, sans revente des photographies, sans réédition comme banque d’images et sans incorporation dans une marque.

## Présentation et optimisation

Les fichiers sont hébergés dans `public/images/illustrations/`. Ils sont redimensionnés en WebP, sans ajout de contenu ni modification du sujet. Les descripteurs responsives et les dimensions intrinsèques sont centralisés dans `src/data/siteImages.js`. Les petits formats de 640 pixels évitent de charger systématiquement les variantes plus grandes sur mobile.

Les trois cartes des engagements ont un cadrage centré de 3:2. Les sujets retenus restent lisibles dans ce format : contrôle d’un mur au niveau, plantation dans la terre et échange entre professionnels sur chantier. L’image du service industriel montre une intervention sur des équipements et tuyauteries ; celle du carrousel montre la manutention d’une ossature métallique dans un atelier. Les descriptions FR/EN correspondent à ces scènes, sans les attribuer à un projet du client.

## Séparation avec les réalisations

Ces illustrations ne font pas partie des galeries de projets. Les photographies transmises par le client, les maquettes, les comparaisons maquette/réalisation et les fiches de références restent inchangées.

La référence du hangar reste accessible par un lien distinct dans le texte du service industriel. La photographie d’illustration possède sa propre légende et n’affiche aucun badge de vue 3D.

## Contrôles de publication

Exécuter le lint, le build et `check:build`, puis vérifier explicitement les dix chemins `/images/illustrations/` dans `public` et dans `dist`. Le contrôle historique des assets du build porte sur `/assets/` et ne suffit pas, à lui seul, à confirmer la présence de ces fichiers publics.
