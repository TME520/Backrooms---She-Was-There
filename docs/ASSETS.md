
### r176 • Prise des chaînes
Le jeu et l’atelier partagent grip176 et le squelette Walk88. Conserver le décalage latéral de 0,258 m et le pivot du siège à 2,06 m sous la traverse lors des changements de géométrie.

## r178 · Guidage des missions

Le panneau work31 affiche la porte de la cible GPS via data-door, y compris au retour pour paiement. Animation CSS désactivée en mode mouvement réduit. Aucun nouvel asset. Test dans electron/hud178.cjs.

## r179 · Porte de mission

Plaque dorée de 68 × 28,3 cm générée avec canvas157 et réutilisée par scène. Aucune ressource externe.

## r180 · Paliers HK

Les affiches paper157 sont indépendantes par porte. Le logement B peut recevoir la première affiche. Réutilisation des cartons parcel44.

## r181 · Plaque de mission

streetAtlas216 contient déjà les numéros dans les textures 32 à 51. La plaque en laiton occupe les pixels 68–187 et 55–93 de chaque case.

## r182 · Tournée de Bubble Tea et cadres PNJ

Réutilisation des comptoirs Pearl et Tak Kee, des plaques et du guidage existant. Commandes suivies dans la mission, sans modèle supplémentaire.

## r183 · Jade Décor
Le panneau sign183 réutilise le support de vitrine existant. pattern183 génère quatre textures de 512 pixels de côté mises en cache. Les rideaux conservent les plis et commandes de curtainPair. Les panneaux muraux conservent leur position. rug183 et plant183 partagent la géométrie des éléments 5 et 8 du chantier. shelf183 assemble du bois et des livres avec builder104. Aucun fichier de modèle supplémentaire.

## Arcade r184
assets/midnight184.js dessine le pixel art original 320 × 240. La borne utilise builder104, une CanvasTexture et le synthétiseur Ht pour la boucle et les effets.

## r185 · Jade Décor
assets/hk137.js réutilise shop144 et ses vitrines, enseigne, panneaux et comptoir avec des présentoirs de tissus. Le plan de HK indique JADE.

## r186
Midnight Courier • Illustration et sprites originaux en Canvas. assets/midnight186.mp3 est le thème instrumental fourni par tme520, fichier original inchangé.

## r187
Modèle original cabinet187 dans assets/midnight184.js. Maillage triangulé coloré par sommet, joystick et boutons de révolution. Écran CanvasTexture et plaques gérés par lobby97.

## r188
Réemploi de vendorLook165, pupil101, hand136, du CRT de Midnight Courier et du cadre entrance60. Aucun nouvel actif externe.

## r189 — Espaces publics
Réutilisation des bancs, de la statue de Ling, des jeux et des poses existantes. Aucun nouvel actif.

## r190 — Bibliothèque
Réemploi de shop144, des rayonnages en volumes groupés, du canapé Poly Haven seat98 couch et des douze volumes de volumes065 et poolBooks068.

## r192 — Agence
Réemploi du modèle masculin 10, de la façade front94 et des éléments de front165. Le rideau du guichet mesure 3,80 m de large.

## r193 — Rendu
Réemploi des textures de volet et des matériaux de Victoria Heights, sans nouveaux modèles ni éclairage dynamique supplémentaire.

## r194 — Mobilier
Réutilisation de seat98, round_wooden_table_01, parks173 et decor107. Piano droit décoratif en volumes simples. Bruitages synthétiques Ht pour le café.

## r195 — Extérieurs de Victoria Heights
Céramique HK de cityDraw216, dalles tile98, sièges plastic, sun et couch de seatAsset135. Aucun nouvel asset externe.

## r196 — Lampadaires et piano
Kenney, Furniture Kit, CC0 https://kenney.nl/assets/furniture-kit
lampRoundFloor.glb via https://github.com/laanlabs/openPlan3D/blob/main/static/models/lampRoundFloor.glb
SHA-256 50fe1b5b588edf15bfa9cc880f71a02a4fda6036350b24733d0ef4de5cc5e908
Positions recentrées et redimensionnées à 1,91 m, deux groupes de triangles recolorés. Piano droit et atlas des reliures originaux générés en JavaScript.

## r197 — Piano et lecture
Notes isolées déclenchées par le joueur via Ht. Livre ouvert construit par item117, squelettes hk88 et piano du salon réutilisés. Aucun enregistrement ajouté.

## r198 — Néons
Géométrie et matériaux des immeubles existants. Aucun nouvel asset externe.

## r199 — Ressources de HK
Cinq modèles légers créés dans litterMesh199, avec couleurs de sommets. Textes fournis par le propriétaire du projet, Série des philosophes I à III, trois pages par ouvrage. Les enseignes reprennent les textures existantes.

## r200 · Paliers
fabric200 partage six géométries de vêtements pliés selon les coupes et couleurs de night109. Les attaches sont dans hk137, la corde et les vêtements dans laundry200. Ne pas réintroduire les rectangles fixes sur les paliers.

## r201 · Ling
caveClothes201 réutilise le matériau de la cave sur les instances du trajet, du hall et du lavabo. La première tenue propre est créée après la douche, indépendamment de l’uniforme scolaire.

## r203 · Balcon
Réutiliser les modèles sun et plastic, la tenue de ville de Ling, sa pose assise et la pose dorsale 116 avec un buste incliné pour le dossier. Aucun nouveau fichier de modèle.

## r204 · Atelier
studio166.py extrait plastic et sun de interiors99.js pour les deux éditions de l’atelier. Utiliser seat98 et balcony195 pour conserver les dimensions et les orientations du 50 m².

## r207 · Livres
Les trois textes de la Série des boxeurs ont été fournis par le propriétaire. boxeurs207 conserve leurs titres, sous-titres, paragraphes et trois pages par volume.

## r208 · The Quiet Leaf et Kam Wah

Dans assets/hk137.js, shop144 utilise les profils arrondis part208 du Kam Wah (tables, banquettes, comptoir, caisse et distributeurs). Les deux faces de blade208 partagent une texture Canvas par boutique et suivent sign199.


## r209 · Stand et aire de jeu

Les six marches de build174 ont un giron de 23 cm. Le plateau est à 1,43 m. Le siège pivote à 2,06 m de la traverse.


## r210 · Sommeil de Ling

Le coussin existant du second lit makeBed95 est référencé par scene.userData.pillow210 dans le 50 m².


## r211 · Atelier et cordes à linge

buildBed211 reprend directement makeBed95 du logement de 50 m². Les supports de linge sont inclinés dans la géométrie groupée de cityDraw216.


## r212 · Atelier et déplacements

rail212 présente la rambarde du palier et les supports à 20°. laundry200 partage les géométries du fil, des pinces et des vêtements.

## r213 · Vie de quartier

Morning News est dessiné sur une texture partagée par item117. paper213 place les mains avec hand136. Sur les bancs, rest117 ajuste les genoux selon la taille du modèle féminin.


## r214 · Horloge et vie de quartier
Cadran Canvas 256 px sur support mural art146. Pas synthétiques Ht avec bruit filtré selon les chaussures visibles. Pose assise rest117 adaptée au gazon. Paupières temporaires sur les yeux des modèles proches.


## r215 · Mode Spectateur
Le canvas WebGL porte data-world215. Le grain et les effets de vision restent visibles. Les calques HUD sont des enfants de body, y compris le canvas des badges.


## r216 · Coucou de Ling
farewell216 utilise le squelette Walk88, smile167 et la position locale de l’écran tv145.


## r217 · Soirées de Ling
picture217 dessine 40 illustrations originales sur Canvas. item117 en fait une feuille 3D. Les nouvelles poses de l’atelier utilisent les fonctions du jeu et les mêmes modèles.


## r218 · Ling assise
Walk88 partage les articulations de la balançoire et des appuis au repos. Atelier de Ling, retour depuis la chaise et mains sur la table.


## r219 · Mains au repos
Normaliser les noms des os CC_Base et rig dans grip176. L’atelier utilise le même solveur et les hauteurs des plateaux du jeu.


## r220 · Ling
Le jeu et l’atelier partagent la feuille du dessin et la pose sur le transat. picture217 conserve son orientation pour la galerie.


## r221 · Ling
Les 40 dessins restent produits par picture217 en 640 × 440. La classe art221 conserve leur format dans le dialogue et le livre.


## r222 · Décoration murale
picture217 génère la miniature et la texture Canvas du dessin. Le cadre de 62 × 44,5 cm expose 56 × 38,5 cm (16:11).


## r223 · Penthouse et dessins
Les images 640 × 440 de picture217 alimentent la visionneuse des fosses. album223 conserve les images déjà générées en mémoire et limite les entrées aux dessins reçus dans la sauvegarde courante.


## r224 · Petits logements et conversations
smallWall224 lit les dimensions des murs existants. Les dialogues directs utilisent les portraits existants de Ling et des vendeurs correspondants. Les habitants sans portrait dédié restent visibles dans la scène.


## r225 · Rencontres à Hong Kong
portrait225 cadre le visage du modèle 3D à la demande. Les portraits existants restent utilisés pour Ling et les vendeurs correspondants. stand225 mesure la hauteur des semelles sur le squelette. Le test pose225 charge Alina, Wong et les deux variantes de Walk.


### r226 · Activités
Réutilisation des dessins picture217, de la borne Midnight Courier et des équipements existants. Aucun nouvel asset externe.


### r227 · Portraits et reprise de marche
Quatre planches originales IA WebP intégrées dans portraits227. Grilles 4×4, 6×6, 6×6 et 4×4. Vert réservé à la teinture des vêtements par paint227.

### r229 · Emploi chez les commerçants
Le bouton central réutilise la grille river06 et le style depart06 du dialogue existant.
