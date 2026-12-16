# Illustrations des engagements et de l’industrie

## Sources et droits d’utilisation

Les cinq photographies ci-dessous proviennent de Pexels et d’Unsplash. Les pages des photographies et leurs licences officielles ont été vérifiées le **16 décembre 2026**. Ces licences permettent l’utilisation gratuite sur un site commercial et les adaptations nécessaires à sa présentation. L’attribution n’est pas obligatoire ; les auteurs et les sources sont conservés ici pour la traçabilité.

Les photographies illustrent des métiers et des engagements. Les personnes et les installations représentées ne sont pas présentées comme l’équipe ou les réalisations d’ECG PLUS. Aucun soutien de ces personnes ou des marques visibles n’est revendiqué.

| Usage | Photographie et auteur | Dimensions de l’original | Fichiers WebP du site |
|---|---|---|---|
| Qualité et sécurité | [Architect Putting Level on Wall — Pavel Danilyuk](https://www.pexels.com/photo/architect-putting-level-on-wall-7937751/) | 5990 × 3999 | `controle-chantier-640.webp`, `controle-chantier-1280.webp` |
| Respect de l’environnement | [Person with Gloves Planting Plant in Soil — Helena Lopes](https://www.pexels.com/photo/person-with-gloves-planting-plant-in-soil-27176069/) | 5472 × 3648 | `environnement-vegetation-640.webp`, `environnement-vegetation-1280.webp` |
| Dialogue et suivi | [A group of people sitting on a couch looking at a laptop — Iwaria Inc., Unsplash](https://unsplash.com/photos/a-group-of-people-sitting-on-a-couch-looking-at-a-laptop-M7ALc3UuX_g) | 5568 × 3712 | `dialogue-suivi-iwaria-640.webp`, `dialogue-suivi-iwaria-1280.webp` |
| Industrie, carte et détail du service | [Electrician installing wiring with yellow hardhat — Emmanuel Ikwuegbu, Unsplash](https://unsplash.com/photos/electrician-installing-wiring-with-yellow-hardhat-_2AlIm-F6pw) | 4000 × 2670 | `technicien-installation-nigeria-640.webp`, `technicien-installation-nigeria-1280.webp` |
| Industrie, carrousel de l’accueil | [Large Industrial Warehouse with Overhead Crane — Cemrecan Yurtman](https://www.pexels.com/photo/large-industrial-warehouse-with-overhead-crane-29224552/) | 6240 × 4160 | `structures-metalliques-640.webp`, `structures-metalliques-1600.webp` |

Licences : **Pexels License**, https://www.pexels.com/license/, pour les trois photographies Pexels ; **Unsplash License**, https://unsplash.com/license, pour les photographies d’Iwaria Inc. et d’Emmanuel Ikwuegbu. La page Unsplash d’Iwaria décrit la photographie par les mots-clés « african », « black people », « business » et « meeting ». La source du technicien situe la prise de vue au Nigeria. Ces indications proviennent des pages des photographies. Les usages retenus sont des illustrations de services dans un site d’entreprise, sans revente des photographies, sans réédition comme banque d’images et sans incorporation dans une marque.

## Présentation et optimisation

Les fichiers sont hébergés dans `public/images/illustrations/`. Ils sont redimensionnés en WebP, sans ajout de contenu ni modification du sujet. Les descripteurs responsives et les dimensions intrinsèques sont centralisés dans `src/data/siteImages.js`. Les petits formats de 640 pixels évitent de charger systématiquement les variantes plus grandes sur mobile. Les photos de dialogue et du technicien utilisent de nouveaux noms de fichier pour éviter que le cache conserve les illustrations précédentes.

Les trois cartes des engagements ont un cadrage centré de 3:2. Les sujets retenus restent lisibles dans ce format : contrôle d’un mur au niveau, plantation dans la terre et échange de trois professionnelles autour de documents et d’un ordinateur portable. L’image du service industriel montre un technicien protégé par un casque, des lunettes et des gants, intervenant sur un boîtier et des fils électriques au mur ; celle du carrousel montre la manutention d’une ossature métallique dans un atelier. Les descriptions FR/EN correspondent à ces scènes, sans les attribuer à un projet du client.

## Séparation avec les réalisations

Ces illustrations ne font pas partie des galeries de projets. Les photographies transmises par le client, les maquettes, les comparaisons maquette/réalisation et les fiches de références restent inchangées.

La référence du hangar reste accessible par un lien distinct dans le texte du service industriel. La photographie d’illustration possède sa propre légende et n’affiche aucun badge de vue 3D.

## Contrôles de publication

Exécuter le lint, le build et `check:build`, puis vérifier explicitement les dix chemins actifs `/images/illustrations/` dans `public` et dans `dist`. Le contrôle historique des assets du build porte sur `/assets/` et ne suffit pas, à lui seul, à confirmer la présence de ces fichiers publics.
