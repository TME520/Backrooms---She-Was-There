# Systèmes du jeu

Point de départ r163. Les symboles ci-dessous se trouvent dans index.html sauf indication contraire. Rechercher leur nom dans le code, les numéros de ligne changent à chaque révision.

| Besoin | Référence à réutiliser | Contrôle utile |
|---|---|---|
| Population et adresses HK | residents109, streets65, cityProfile216 | 48 habitants par quartier, éviter les appartements indisponibles |
| Agendas et déplacements | plan117, activity117, sample117, travel109 | Trajets mesurés, escaliers et temps des fondus aux portes |
| École et proches | schoolTime101, profile154, escort163, uniform154, school121 | Réserver le même segment temporel à l’enfant et à son accompagnant |
| Vie sociale et sorties | friends163, rooftop163, visit et meal dans plan117 | Positions opposées au café, accès au toit par les escaliers |
| Retour et sommeil | returning142, arrival142, evening127, bedtime127, night109 | Tenue, lumière et lit occupé |
| Ling | lingAgenda117, indoor151, path152, bond148, tier148, requirements148, poster148 | Tester avant et après adoption |
| Dialogues et commerces | merchants144, purchase144, face121, showFace121 | Vérifier identité, expression, inventaire et monnaie |
| Petites annonces | notices159, all40, offer157, aim157, finish157, panels157 | Contrôler la mission active, celles en attente et la reprise |
| Sièges | seat98, occupied121, aim145, use145 | Assise, orientation, collision et retour debout |
| Appartements | room145, builder104, walk145, frame145, lobby97 | Distinguer les coordonnées intérieures de celles de la ville |
| Nage | swimVector319, launch319, integrate319, poolWater319, poolHud319 | Bassin rond et B1 partagent la physique. lip319 et lip162 gèrent les bords. tick628 gère la géométrie immergée du second bassin |
| Escaliers et sous-sol | towerLocal216, surface216, cityMove216, b5Clear160, recover160 | Tester les quatre orientations et la sortie vers la caverne |
| Lumière | lightState160, lantern121, beam217 dans assets/hk137.js | Distinguer possession, émission et éclairage réel des surfaces |
| Paquet et mises à jour | electron/main.js, latest125, install125, updater125 | Vérifier le numéro courant et la somme du binaire |

## Horaires HK

Une seconde réelle représente 0,8 minute de jeu. Les agendas couvrent [0, 1440[. Les enfants sont planifiés avant les adultes. À chaque changement de day17, renew151 recalcule les agendas. Les parcours prennent en compte 0,64 minute à la sortie et 1,52 minute à l’entrée. La vitesse de marche se mesure sur le temps restant.

Les profils masculins sont salarié, commerçant, indépendant et sans emploi. Les commerçants résidents travaillent selon leur agenda. Les vendeurs interactifs ont leur propre système. Les livraisons sont des étapes de trajet, sans transaction automatique.

## Vérification et publication Linux

Exécuter depuis la racine avec Node.js et Bash.

```bash
set -e
node --check electron/main.js
for suite in men163 women156 children154 ling148 warm150 civic158 light160 pool161 swim162; do
  node "electron/$suite.cjs"
done
bash -n electron/package-r163.sh
bash -n releases/0.6.14/Backrooms-r163.sh
```

Pour la révision suivante, adapter les noms des fichiers de version et conserver les tests ciblés. Le workflow .github/workflows/backrooms-r163.yml illustre le déclenchement par modification du fichier de workflow sur br-swt-0.6.14. Il construit l’AppImage x86_64, publie le tag v0.6.14-r163, le binaire, son SHA-256 et le script Bash, puis compare le digest distant. Vérifier la conclusion du job avant d’annoncer la publication.

## r164 — Premier trajet de Ling

- adopt111 conserve les conditions et le gain de réputation. begin164 part de la position courante. ask164 utilise talk055. Reporter le départ permet de relancer la question avec E.
- route164 assemble les trajets locaux de path152, les volées de la tour et le graphe streets65 via town.road164. Le trajet utilise les coordonnées de la racine de cave, puis celles de HK et enfin celles du hall.
- advance164 fait progresser un seul itinéraire par sauvegarde, même hors champ. position164 et step164 servent les scènes. Suspendre la routine habituelle et la présence à l’école durant cette transition.
- Depuis r201, après le fondu de l’ascenseur, sleep111 affiche Ling au lavabo puis reserve168 prend en charge sa première douche. tick164 termine la séquence, même si le joueur reste dans le logement.
- Vérifier avec node electron/ling148.cjs et node electron/adoption164.cjs. Pour publier, voir .github/workflows/backrooms-r164.yml.

## r165 — Commerçants de Hong Kong

hours165 donne ouverture, fermeture, début et fin de pause en minutes du vendredi. open165 et during165 alimentent les interactions et les visites. plan117 réutilise les trajets et l'agenda des habitants 49 à 54. Le modèle de comptoir de sellers72 prend le relais pendant le service. Le logement est mémorisé dans vendorHomes165 par quartier. L'identifiant de réputation reste celui de la boutique. Tester avec node electron/vendors165.cjs.

## r166 — Atelier 3D

Bouton Atelier 3D ou F7 au titre. Échap détruit la vue isolée. electron/studio166.py extrait les fonctions du jeu pour la page locale et pour Atelier-r166.html autonome. Les deux pages se testent avec node electron/studio166.cjs suivi de leur chemin. Lors de l’ajout d’un mouvement, l’exposer dans chooseModel, setup et draw, puis tester le déplacement du curseur dans les deux sens.

## r167 — Pieds et expression de Ling

plant167 réapplique les orientations de référence des chevilles et des orteils au repos, en fin de flexion et pendant le passage bas. Appeler cette fonction après les rotations des jambes. Le test electron/feet167.cjs compare les articulations du modèle Walk88 à leur pose initiale sans charger les textures dans Node.

### r168 · Intimité
routine168 découpe les plages de toilette de plan117. Les retours au lavabo passent par evening127. privacy168 arbitre le rendu via sleep109 et sleep111. Dans la cave, tick110 suit cavePath151. Utiliser space168 en coordonnées locales, crosses168 pour les déplacements et outside168 à la reprise. Vérifier avec node electron/privacy168.cjs et la séquence Intimité de l’atelier.

### r169
directory169 lit vendorHomes165 dans le quartier courant sans attribuer de nouveaux logements. Dans mini319, working169 dissocie le zoom du suivi de la paie. Test electron/hk169.cjs.

### r170
sellers72.ensure vérifie le chargement et évite les doublons. tick165 rétablit la présence du vendeur en service. Test de cycle simulé dans electron/counters170.cjs.

### r171
mini319 partage sa largeur avec nowPlaying jusqu’au paiement. follow171 utilise path152 pour rejoindre le trajet depuis la position effective en cave. step171 borne les corrections de déplacement de avoid121. Test electron/motion171.cjs.

### r172 • Parcelles de surface
Depuis openPlan216 ou office94, plan172 prévisualise la grille. check172 contrôle le voisinage orthogonal et les exclusions. buy172 valide de nouveau le quartier et wallet144. commit172 invalide les cinq cellules concernées avant nn et mt. Et lit plots172 avant la génération ordinaire. Tester avec node electron/urban172.cjs.

### r173 • Jardin et place
draw172 enregistre props173 avec les collisions. Après HK137.draw, parks173 installe les modèles en coordonnées locales. Tester avec node electron/urban172.cjs, puis vérifier Ling sur la place en jeu.

### r174 • Commerces et jeux de plein air
Les identifiants 4 à 6 complètent lots172 sans renuméroter les achats. roads174 prolonge streets65 par les couloirs périphériques. visit174 réserve les places et plan117 ajoute les trajets. ride174 est commun aux personnages et aux sièges. tick174 traite les passages effectifs au comptoir quand le quartier est simulé. Les séances de jeu restent après l’école. Tests dans trade174.cjs, urban172.cjs et feet167.cjs.


### r175 • Reprise sur une extension
Le catalogue et les directions sont initialisés avant la lecture des parcelles par Et. Tester avec node electron/start175.cjs sur index.html et sur game.html après assemblage.

### r176 • Balançoire
pose174 appelle grip176 pour les deux sièges. Les tests de feet167.cjs mesurent sur Ling la distance entre chaque paume et sa chaîne pendant le cycle, et vérifient que les coudes restent à l’extérieur.

### r177 • Reprise de l’affichage à HK
scene177 isole les mises à jour secondaires. world177 retente le rendu optimisé après cinq secondes si render123 lève une erreur. F9 bascule le rendu direct en surface ou dans les escaliers de HK. Les erreurs incluent l’étape et la minute dans Backrooms.log et le journal de stabilité. Le test render177.cjs injecte des exceptions sans exiger de GPU.

## r178 · Guidage des missions

Le panneau work31 affiche la porte de la cible GPS via data-door, y compris au retour pour paiement. Animation CSS désactivée en mode mouvement réduit. Aucun nouvel asset. Test dans electron/hud178.cjs.

## r179 · Porte de mission

plaque179 suit pickup1430 via markDoors57 et hallDoor136. Test dans electron/door179.cjs.

## r180 · Paliers HK

landingView148 valide les deux logements du palier. Test de régression dans electron/landing180.cjs.

## r181 · Plaque de mission

plaque179 cible le matériau de la tour et le panneau existant de Victoria Heights. Test actualisé dans electron/door179.cjs.

## r182 · Tournée de Bubble Tea et cadres PNJ

notices159, track35, offer182, order182, handover182 et targets182 gèrent la tournée. Test dans electron/tea182.cjs. badges121 projette la hauteur de posture depuis la racine.

## r183 · Intérieurs et chargement
Le menu office94 et la vitrine de gauche ouvrent store183. Les droits d’achat passent par small183, rented15 et wallet144. Le bail porte decor183 et la liste art accueille shelf183. La pose utilise preview45, aim45 et tick45. La signature du cache inclut les achats. size183 est commune aux deux boucles et au paiement. warm214 prépare les matériaux avec prepareTower183 et priority183 avant les échantillons sample183. Tests home183 et warm150.

## Midnight Courier r184
level97 et hall97 ouvrent la salle au 8e. lobby97 construit la borne, aim145 et ev lancent Midnight184.open avec wallet144 et mt. Le top dix arcade184 est initialisé pour les anciennes sauvegardes. Test electron/arcade184.cjs.

## r185 · Jade Décor
HK137.jade185 réserve le local décoratif (-2,-2). shop144 dessine la boutique en libre-service. aim94 vise le catalogue, store183 partage la fenêtre modale de office94 sans entrée à l’agence. Test electron/jade185.cjs.

## r186
Midnight184.open lance le titre gratuitement. Entrée achète le crédit, E ferme la modale. Test electron/arcade184.cjs.

## r187
Entrée ou clic sur la borne, Échap pour sortir. cue187 utilise le délai du synthétiseur Ht. Le test arcade184 vérifie le maillage et la collecte.

## r188
rounds188 suit les visites de plan117 en temps simulé. guest188 place les visiteurs entre ascenseur et borne. Le résultat enregistré dans courier188.done passe par Midnight184.submit. Jade Décor utilise le vendeur 7 (6 reste réservé au Canyon), résident 55. Les commandes en attente de tea182 alimentent entrance60 par tour. contrast188 contrôle les fenêtres modales lors des changements de contenu.

## r189 — Sorties à HK
Le planificateur plan117 réserve les visites avec outing189. Les trajets utilisent roads174. Conserver la synchronisation des deux agendas pour les sorties accompagnées. Tester avec node electron/parks189.cjs.

## r190 — Intérieurs et bibliothèque
G utilise le résultat de aim145 et filtre decorMenu183 par slot190. Garder E pour les rideaux et cadres. Bibliothèque au lot (2,-2), commerçante 8, objectif 16. library190 utilise le rayon du commerce. paintBook065 enregistre chaque titre ouvert dans books190. Tester avec electron/library190.cjs.

## r191 — Démarrage
F1 crée le canapé de la bibliothèque dès le premier nn(). Initialiser assets98 et cache98 avant cet appel. electron/start191.cjs vérifie cet ordre et exerce seat98 avec des doublures sur le HTML empaqueté.

## r192 — Agence
Harbour Property au (0,-4) utilise le vendeur 9, objectif 10, hours165 et front165. Son guichet extérieur ne doit jamais déclencher la protection de sortie des boutiques intérieures. available192 contrôle les invitations. Le plan de construction reste accessible depuis la carte. Tests agency192 et counters170.

## r193 — Volets et éclairage
roll193 utilise les minutes de jeu et garde le linteau fixe. Préouvrir deux minutes avant le service. Les horaires de vente et les sorties restent indépendants. Tester electron/rollers193.cjs. lobbyLight193 quantifie la lumière des paliers. sunShader14 limite la lueur des matériaux clairs au centre de HK.

## r194 — Salon, café et identité
Le salon utilise hall97, lobby97 et vista136 à 28,72 m au-dessus de la case centrale du quartier courant. The Quiet Leaf est le lot 7, soumis à check172. Les tables utilisent tables194 et les visites réservent la chaise intérieure. Les recettes passent par sale174 et collect174. merge194 unifie les anciennes fiches Emeyr. Exécuter electron/quiet194.cjs.

## r195 — Victoria Heights
Dans cityDraw216, interior195 utilise les coordonnées locales des logements. Le groupe transparent 195 termine les indices. equipment195 est enfant du modèle orienté de la tour et utilise balcony195 comme room145. Tester avec node electron/victoria195.cjs.

## r196 — Salon et bibliothèque
salon196 construit les lampes et le piano du salon dans lobby97. bindings196 produit un atlas partagé par les deux rayonnages du commerce 8. Test dans electron/salon196.cjs.

## r197 — Soirées
untilSeven197 utilise l’horloge existante de 1800 secondes. piano197 vérifie le siège, le mode et l’étage. plan117 réserve six minutes sur un créneau de retour suffisamment long. travel109 place le passant à la rambarde en coordonnées locales tournées et conserve le fondu de porte. curtains197 accompagne lights127. evening127 utilise les créneaux existants, la TV de effects40 et la pose éveillée de night109. Test electron/evening197.cjs.

## r198 — Escaliers résidentiels
stairShader04 appelle flights198 en coordonnées locales au-dessus du sous-sol. top198 indique la hauteur du dernier étage habité. Les positions suivent les tubes de cityDraw216. electron/stairs198.cjs vérifie le raccordement et les phases des travaux municipaux.

## r199 — Collecte et enseignes
notices159 et track35 gèrent le contrat litter199. Le lot en cours, les gains et les délais par emplacement suivent la sauvegarde. sites199 exclut le campus et utilise les axes de shopRow91 et les parcelles publiques du quartier. signs199 consulte open165 et open174 pour chaque matériau. Les trois livres de philosophers199 passent par recommend190 et paintBook065. Test electron/collection199.cjs.

## r200 · Lessive
wash200 superpose deux sorties à des créneaux à domicile de plan117. activity117, travel109 et homeDoor136 utilisent les mêmes trajets. pieces200 déduit le contenu du fil de l’heure locale, sans minuterie ni champ de sauvegarde. Tester avec electron/laundry200.cjs.

## r201 · Installation de Ling
Le mode sink de trip164 dure 15 secondes de jeu actif, dont 12 sous la douche. Le champ seen des anciennes sauvegardes est ignoré. move201 mémorise le jour et la minute de sortie. L’agenda est recalculé pour Ling seule. Tester avec electron/arrival201.cjs et electron/adoption164.cjs.

## r202 · École de Ling
restDay202 compare le jour d’adoption au jour courant et à la fin de la douche. Utiliser cette même condition pour le planning et la présence en classe. Ne pas prolonger le congé après une nuit passée.

## r203 · Escaliers et balcon de Ling
flight203 déduit les marches du trajet de position164, même pour une sauvegarde en cours. tread121 mesure les sommets animés dans le repère du parent après la pose accroupie. pause203 emprunte la plage Temps libre et le mobilier de balcony195(false). Tester electron/ling203.cjs et electron/adoption164.cjs.

## r204 · Atelier
Les deux poses du balcon dans le menu de Ling appellent balconyLing203 avec un instant de repos du créneau de temps libre. Le bouton Décor masque le mobilier pour inspecter le squelette habillé.

## r205 · Sommeil du joueur
sleep205 avance le temps jusqu’au prochain 07 h 00. tick1414 préserve les effets du changement de jour et suspend la progression de HK durant le fondu. Ao libère le lit au réveil. Tester electron/sleep205.cjs.

## r206 · Horloge d’adoption
tick1414 transmet à tick164 le temps réellement écoulé à HK, saut de sommeil compris. Après le fondu de l’ascenseur, le temps restant compte pour le lavabo et la douche. move201 enregistre le jour et l’heure de fin réels. Tester electron/sync206.cjs.

## r207 · Bibliothèque
series207 regroupe les séries affichées au comptoir et alimente les recommandations. Conserver les titres comme clés de lecture pour la compatibilité des sauvegardes. Tester electron/library190.cjs.

## r208 · The Quiet Leaf et Kam Wah

plan117 appelle terrace208 après les cours et durant la pause des vendeurs. visit174 réserve le trajet et le siège selon le temps restant pour rentrer. Vérifier electron/terrace208.cjs, quiet194.cjs et hk188.cjs.


## r209 · Stand et aire de jeu

plan117 rejoint le stand par son axe frontal. ride174 définit les cibles des pieds et pose174 résout les jambes de Walk88. Tester electron/contact209.cjs.


## r210 · Sommeil de Ling

night109 utilise ling210 pour la pose ventrale du 50 m². Le coucher et sleep111 partagent le décalage de l’oreiller. Tester electron/bed210.cjs.


## r211 · Atelier et cordes à linge

Atelier Ling : edge211 et toe211 appellent night109 avec les nuits 0 et 4. wash200 fournit le déport du fil et des prises de main. Tester studio166.cjs et laundry200.cjs.


## r212 · Atelier et déplacements

Étendre et récupérer utilisent wash200, travel109 et pose200. tread121 cale aussi les femmes sur les marches. step171 amortit l’orientation de marche sur le plus court arc. Tester electron/landing212.cjs.

## r213 · Vie de quartier

queues213 construit les réservations après plan117, y compris après renouvellement. travel109 échantillonne la file et les arrêts, avoid121 coordonne les répliques. Tester electron/bench213.cjs et electron/social213.cjs.


## r214 · Horloge et vie de quartier
Jade Décor vend une horloge par bail (15 HK$). G sur un mur puis E maintenu. dial214 suit schoolTime101. park189 réserve une pause sur gazon à la promenade. life214 échantillonne les acteurs suivis près du joueur. Test electron/life214.cjs.


## r215 · Mode Spectateur
F10 en jeu bascule key215. rt appelle view215 à chaque transition. Test electron/spectator215.cjs.


## r216 · Coucou de Ling
homeDoor136 réserve 4,1 secondes avant la sortie matinale de Ling dans le logement du joueur présent. Deux pivots de 0,55 s encadrent le salut de trois secondes. Test electron/farewell216.cjs.


## r217 · Soirées de Ling
pause203 alterne chaise et transat chaque jour. plan117 prévoit le dessin de 19 h 30 à 19 h 45. tick1414 franchit ce seuil même durant le sommeil. finishSketch217 enregistre le prochain dessin. talk110 propose le premier exemplaire en attente, friends148 montre les dessins reçus.


## r218 · Ling assise
pause203 échantillonne le retour en sens inverse avec une phase croissante. grip176 reçoit support218 pour les appuis. electron/ling203.cjs contrôle mains et marche.


## r219 · Mains au repos
grip176 résout les appuis en position assise pour les deux squelettes. Test electron/hands219.cjs sur 72 profils et dix commerçants. Conserver les gestes actifs du journal et du dessin.


## r220 · Ling
item117 oriente la feuille selon la chaise. night109 appelle grip176 avant de figer les os du transat. Test electron/ling203.cjs.


## r221 · Ling
sketch221 conserve offered221 et accepted221 dans sketch217 avec day17. L’onglet 7 lit owned. share221 combine consume48 et les ingrédients de recipes51 disponibles via free51.


## r222 · Décoration murale
gallery146 ajoute les dessins reçus (frame, id ling:N). Dans le 50 m², face222 résout le plan visé, position222 sert à aim45 et art146. side ±1 désigne X, ±2 désigne Z, z est la position tangentielle.


## r223 · Penthouse et dessins
Le penthouse utilise mount222 et face222 avec gap223 sur la façade d’entrée. Zf et Ys acceptent la collection de dessins avec un index de départ et conservent zoom065 et les flèches.


## r224 · Petits logements et conversations
smallWall224 marque les surfaces sèches dans les deux orientations de flat145. Le clic passe de wo à hit224, nearby115 et talk055. Le dialogue partage identity115, encounter115 et les boutiques existantes. E garde ses fonctions spécialisées.


## r225 · Rencontres à Hong Kong
personal225 étend conversation224 et talk055. asked225 indexe les propositions par identité et par jour. errand225 et date225 restent sérialisables. Les trajets utilisent roads174, le réseau de rues, les créneaux de plan117 et sample123. Les missions utilisent apartment04, gardenMesh155 et la décoration du logement.


### r226 · Activités
games226 suit les branches game et special224. game226 garde la progression sérialisable, games226 le plafond de réputation par personne et jour. tick226 utilise les minutes du jeu et les créneaux plan117. Test via node electron/play226.cjs.


### r227 · Portraits et reprise de marche
profile227 sélectionne le modèle actif (y compris dans un groupe), index227 associe le résident et sa tenue. Tests faces227 et pose227. Restaurer les angles Euler complets avant le prochain pas.

### r229 · Emploi chez les commerçants
employer229 et run229 partagent les opérations work17, veg34, notices159 et handover182 entre les dialogues du comptoir et ceux des habitants. Voir electron/employer229.cjs.
