# Catalogue des ressources réutilisables

Repères r163. Chercher le nom de la fonction dans index.html avant d’importer un modèle. Les ressources encodées sont souvent chargées par un script dans assets/. Conserver le cache, les crédits et les licences à la source.

## Modèles et interactions

| Besoin | Accès | Exemple ou précaution |
|---|---|---|
| Chaise de salle à manger | seat98 avec seat | 0,434 × 0,97 × 0,54 m |
| Chaise blanche de balcon | seat98 avec plastic | 0,64 × 0,88 × 0,62 m |
| Transat blanc | seat98 avec sun | 0,66 × 0,84 × 1,92 m au penthouse, sur le toit et à B1 |
| Canapé et fauteuil | seat98 avec couch, variante lobby97.arm108 | Le fauteuil modifie une copie du maillage |
| Baignoire | seat98 avec bath | Interaction bath145 |
| Plantes en pot et pierre | decor107, lobby97.decor100 | Plante Poly Haven potted_plant_02 et marbre marble_01 |
| Jardinières | gardenMesh155, pot155 | Conserver les volumes de collision des pots |
| Ville | assets/hk137.js, HK137.signs144 et HK137.staff144 | Associer enseigne et vendeur par le même indice |

seatAsset135 décode et met en cache les géométries. Pour une assise, passer à seat98 la scène, les cibles, les obstacles, le modèle, la position, la rotation, les dimensions puis la pose du joueur. Vérifier la sortie du siège et le contrôle d’occupation. Pour un nouveau matériau, éviter de modifier un maillage partagé.

## Personnages, surfaces et sons

| Besoin | Accès | Usage |
|---|---|---|
| Visage et modèle | look109, window.hk88.create | Identité stable quand le jour change |
| Tenues | uniform154, pupil101, night109 | Uniforme, pyjama et correction des pieds avec feet157 |
| Postures | rest117, pose135, bedtime127 | Repos, chaise, coucher |
| Portraits | face121, showFace121, face121-1.png à face121-4.png | Expressions en dialogue |
| Marbre veiné et acier | lobby97.marble155, lobby97.steel102 | Toit privé et portes d’ascenseur |
| Bois et mobilier | timber100, builder104, assets/interiors99.js | Vérifier les UV et le sens de la façade |
| Eau animée | poolWater319 | Géométrie horizontale XZ, horloge zn |
| Photos et souvenirs | assets/photos126.js, assets/swh_memories_11.js | Conserver les références de sauvegarde |
| Sons | assets/sounds.js, Ht, assets/swh_mattress_taps_7.js | Vérifier les niveaux et la répétition avant d’ajouter un son |
| Audio d’Emeyr | assets/emeyr054.m4a et assets/emeyr054.mp3 | Conserver les variantes de lecture |

Les jours r163 réutilisent les modèles, vêtements, poses, destinations et sons existants. Aucun nouvel asset binaire.

## r164 — Ling et Miel

Réutiliser look111 (modèle 2, tenue 23, taille 1,31 m), noBag151 et streetStep117. L’animation de joie dans step164 part de rest117 et emploie hand136 avec deux chaînes articulaires indépendantes. La traversée basse utilise les jambes du même squelette et ancre les orteils sur les marches. Les transitions emploient door136 et fade136. L’ours CC0 Brown Teddy Bear de Mint reste construit par bear111. Sa visibilité dépend de la prise de Miel et de l’arrivée au logement. Aucun nouveau modèle requis.

## r165 — Devantures

assets/hk137.js signale les cinq magasins et le stand à HK66.vendor. front165 crée la plaque horaire, le volet métallique et le plafonnier. Les commerçants réutilisent les variantes hk88 de leur comptoir et les pyjamas de night109.

## r166 — Atelier

Les 24 indices de chaque profil hk88, look111, vendorLook165 et les tenues de pupil101 et night109 sont réutilisés. Les volumes de référence du lit, des marches, de la porte et de la chaise servent au cadrage. Le fichier autonome embarque les trois modèles et leur chargeur. La version intégrée lit les ressources du jeu.

## r167

smile167 déforme temporairement les commissures sur une copie locale de la géométrie face de Walk88. Les coordonnées sont celles du maillage avant animation. Vérifier la zone des lèvres en cas de changement de modèle.

### r168
screen168 génère vapeur et mosaïque sans capture du personnage. Géométrie et matériaux partagés entre les plans d’un espace, libérés par dispose148. Douche compacte et lavabo de cave construits avec les primitives existantes.

### r169 · Shelf_01
La deuxième rangée de photos occupe une ouverture entre 1,2196 et 1,4773 m. Hauteur 0,240 m centrée à 1,341 m dans les deux orientations.

### r170
Les comptoirs réutilisent vendorLook165 et les meshes originaux de hk88 à moins de huit mètres. Conserver le rappel de track121.

### r171
K7 et mini-carte conservent leurs ressources. Les vendeurs utilisent la pose debout du modèle hk88 au centre du comptoir.

### r172 • Extensions
draw172 utilise les boîtes, collisions, façades, enseignes et ciel de cityDraw216. Les espaces publics partagent le banc de HK137.details et parkSeat. Aucune nouvelle ressource externe.

### r173 • Mobilier public
parks173 partage les maillages originaux de lampadaire et d’arbre et les textures procédurales de pelouse et marbre. Les sommets de la statue proviennent de look111 en pose rest117, sans modifier l’avatar. Aucun fichier externe supplémentaire.

### r174 • Aire de jeux et boutiques
build174 réutilise les volumes et enseignes de cityDraw216, le gazon de parks173 et les vendeurs de vendorLook165. install174 construit et partage les éléments mobiles de la balançoire, le toboggan, les gobelets et les accessoires. Géométries originales. L’atelier utilise les mêmes fonctions pour la balançoire et le toboggan.
