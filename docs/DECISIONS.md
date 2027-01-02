# Décisions techniques

Chaque entrée conserve le contexte, le choix, les limites et le test de référence. Ajouter une nouvelle entrée quand un choix change ou qu’une variante exige une implémentation distincte.

## r163 — Agendas masculins

Le quartier se reconstruit à partir de l’identité, du quartier et du jour simulé. Recalculer tous les agendas dans renew151, enfants en premier. Conserver la profession et deux préférences par homme. Varier les sorties, les rencontres et les horaires sans ajouter de champs de sauvegarde obligatoires.

Réutiliser plan117 et ses parcours. Les adultes partagent friends163, rooftop163 et escort163. Les hommes concernés suivent le trajet de l’enfant jusqu’à son immeuble, puis rejoignent leur propre logement. L’association est un rôle d’accompagnement pour les sorties directes, sans création d’un état civil familial. Le travail utilise les étapes existantes de type work. Aucune simulation de stock ou d’atelier.

Les longs parcours peuvent faire avancer le départ quand on planifie à rebours. Préserver le réveil et le départ, puis absorber les retards dans les créneaux suivants. Plafond de 1,5 m/s pour les trajets masculins planifiés. Tests dans electron/men163.cjs, women156.cjs et children154.cjs.

## r162 — Piscines

Le bassin privé avait un contrôle de plongée distinct. Partager la nage, le saut, l’eau et la jauge. Garder des sorties spécifiques à la géométrie ronde ou rectangulaire. Le bassin avec passage immergé conserve son plafond et sa réserve propres. Tests dans electron/swim162.cjs et pool161.cjs.

## r161 — Géométrie du penthouse

Exprimer les limites de nage et le dallage à partir de basin161. Depuis l’ascenseur, la gauche correspond à +X. Réutiliser le transat sun et le marbre de lobby97. Test dans electron/pool161.cjs.

## r160 — Éclairage et palier B5

Distinguer la possession de la lanterne de son émission pour garder le bonus d’Humanité. Calculer l’éclairage des lampes dans le matériau de la ville à partir de la progression des travaux. Les collisions se calculent dans le repère de chaque tour. Test dans electron/light160.cjs.

## r164 — Adoption et voyage entre scènes

L’adoption est acquise à la confirmation. La réponse suivante détermine uniquement le départ. Reporter ou fermer la question laisse Ling dans sa cachette, sans deuxième bonus. Le champ facultatif family111.trip164 porte les étapes, leur durée et la progression. Les adoptions antérieures sans ce champ poursuivent leur routine.

Deux minutes en jeu représentent 2,5 secondes de jeu actif. L’attente à l’ascenseur dure une seconde réelle hors pause. Le joueur peut précéder ou suivre Ling. Maintenir la première pose au lavabo jusqu’à ce que le joueur ait visité puis quitté son logement évite de manquer l’arrivée. Le graphe routier existant se parcourt en sens inverse depuis la porte de Victoria Heights vers la tour, car les tables de routage sont indexées par destination résidentielle.

## r165 — Une personne par boutique

Conserver les 48 habitants et réserver le numéro 48 à Ling. Un seul stand de M. Wong par quartier, sur le côté droit de la tour en (-1,1). Les autres emplacements accueillent les distributeurs habituels. Les horaires suivent des intervalles fermés à gauche et ouverts à droite. À la fermeture, suspendre les achats immédiatement et attendre la sortie du joueur avant de baisser le volet.

## r166 — Inspection des animations

L’atelier utilise une horloge locale pour parcourir les animations sans avancer le vendredi ni écrire la sauvegarde. Il reprend les fonctions de pose et la route d’adoption avec un quartier témoin. La question de Ling reste deux secondes à l’écran puis le parcours suit le choix Oui. La caméra suit les personnages dans un décor schématique pour examiner les articulations.

## r167

Les poses immobiles héritaient des rotations résiduelles du cycle de marche. Partager la correction de sit101 entre le jeu et l’atelier, en conservant la flexion du pied pendant la marche normale. Ne jamais modifier le maillage commun des enfants pour une expression de Ling.

### r168 · Vie privée
Retirer le personnage de la scène pendant les soins et les WC. Le masque reste purement décoratif, sans aucune image sous-jacente du PNJ. Verrouiller indépendamment du rendu, sur toute la hauteur. Déduire l’occupation de la routine sans modifier les sauvegardes ni mémoriser les robinets du PNJ.

### r169
Afficher les portes mémorisées par quartier, jamais de numéro fixe. Ne pas solder un contrat pour réduire le zoom de la mini-carte.

### r170
Le rendu proche des vendeurs ne dépend plus du volume calculé lors de la première pose. Le rendu éloigné conserve le regroupement et les tests de visibilité.

### r171
La mission suivie détermine le zoom pendant le retour au payeur. Conserver les transitions aux portes et ne jamais mémoriser les détours image par image dans la sauvegarde.

### r172 • Périmètre souterrain
Étendre city216 ouvrirait également les limites de B5 et modifierait les parcours des habitants. Les parcelles de 8 m sont donc dans plots172, indexées par coordonnées absolues et rattachées au centre d’origine. Seules les façades de surface adjacentes sont adaptées. Les murs souterrains restent en place.

### r173 • Statue
Les boîtes de cityDraw216 ne décrivent pas le feuillage ni les profils circulaires. Utiliser des géométries partagées. Figer la pose existante de Ling une fois après load89 et libérer le personnage temporaire. Le matériau blanc utilise des veines neutres pour éviter la teinte beige de la terrasse.

### r174 • Visites et recettes
Le téléchargement du modèle présélectionné contenait une plaque d’avertissement. Les jeux sont modélisés avec des pivots indépendants pour synchroniser les enfants. Une vente nécessite une attente au comptoir pendant les heures d’ouverture. Chaque parcelle conserve ses tickets du jour, ses ventes, la part du vendeur et la part disponible. Le retrait ne modifie pas le total historique. Aucune recette forfaitaire pendant les absences.


### r175 • Ordre de démarrage
K1 examine aussi des cases visitées avant le premier rendu. Déclarer lots172 et faces172 au début du jeu pour toutes les sauvegardes, sans migration.

### r176 • Bras sur la balançoire
La rotation locale identique des deux bras les faisait traverser le torse. La cible de la main est définie dans le repère du siège. Contrairement au geste ponctuel de poignée de porte, il faut contraindre les deux coudes vers l’extérieur et orienter aussi les doigts autour des chaînes. La pose est calculée avant l’inclinaison commune du corps et du siège.

### r177 • Continuité de la caméra
Le HUD est dessiné avant la scène. Une exception récurrente entre ces deux étapes pouvait donc laisser la dernière image affichée. Utiliser le rendu direct de la même scène après restauration des objets, sans déplacement, réinitialisation de sauvegarde ou modification des réglages GPU. Ne pas substituer la scène de surface aux intérieurs et aux souterrains.

## r178 · Guidage des missions

Le panneau work31 affiche la porte de la cible GPS via data-door, y compris au retour pour paiement. Animation CSS désactivée en mode mouvement réduit. Aucun nouvel asset. Test dans electron/hud178.cjs.

## r179 · Porte de mission

Les cadres de markDoors57 couvrent plusieurs logements. Une plaque distincte suit la seule destination active sans modifier les textures partagées et respecte la réduction des animations.

## r180 · Paliers HK

Isoler vacancy157 du chargement du palier pour qu’une erreur d’affichage ne bloque ni les logements ni le rendu hors HK.

## r181 · Plaque de mission

La luminosité varie uniquement sur la plaque existante de la tour ciblée. Aucun texte ni plan supplémentaire sur la porte.

## r182 · Tournée de Bubble Tea et cadres PNJ

Les commandes occupées restent distinctes de sites, réservé aux chantiers vacants. Le comptoir est fixé à la prise de mission. Paiement séparé des ventes commerciales.

## r183 · Portée des achats
Une boutique intégrée à l’agence évite de déplacer une parcelle ou de retirer un commerce. Les achats restent attachés au bail du petit logement. Le meuble mural conserve son emprise dans art, pour interdire les intersections dans les deux sens. Les variantes de compilation utilisent les matériaux du jeu, une caméra temporaire et une zone de dessin de deux pixels de côté au titre. Aucune modification des seuils de visibilité ou de population.

## r184
Le palier public 8 évite de remplacer une boutique. Le dialogue modal partagé avec le circuit ascenseur isole les commandes. Le moteur de course est distinct du déplacement 3D car il simule une piste 2D en pixels. Démonstration sans son ni débit et avec fréquence réduite.

## r185 · Remplace la décision r183 pour la boutique
Local autonome sur une façade inactive. Les identifiants des vendeurs historiques restent inchangés. Les baux compacts sign145 sans largeur sont identifiés par leur identifiant canonique de logement ordinaire et vérifiés par rented15 et zone15.

## r186
Le thème est réservé à l’écran-titre interactif. La démo de la borne reste silencieuse. Rendu statique du décor mis en cache à 320 × 240.

## r187
Le téléchargement du modèle externe étant inaccessible, le meuble utilise un maillage original adapté au CRT et au palier. Entrée valide et Échap ferme, ce qui libère la lettre E pour le classement.

## r188
Identifiants stables et calendrier du vendredi. Un résultat de borne par visite et par quartier, sans débit du joueur. La règle globale des paragraphes hérite du texte du conteneur. Les fonds complexes restent soumis à revue visuelle.

## r189 — Fréquentation des espaces publics
Les sorties utilisent les habitants existants. Les obligations scolaires et professionnelles et la durée des trajets priment sur les loisirs. Réserver les places par créneau.

## r190 — Compatibilité
Les anciennes sauvegardes ne suivent pas les titres. Commencer le suivi à la première ouverture, sans consommer les indices des Backrooms. Ajouter Mme Leung après les autres vendeurs pour préserver leurs identifiants.

## r192 — Horaires
Ajouter M. Tang après les autres vendeurs conserve les identifiants existants. Mettre à jour les rideaux des commerces construits même si les trajets PNJ sont indisponibles.

## r193 — Éclairage nocturne
Atténuer la réflexion de la pierre et simuler une lumière chaude au porche dans le shader existant. Éviter une passe supplémentaire par source de lumière.

## r194 — Implantation
Le café reste constructible sur une parcelle de 8 × 8 m, sans adresse prédéfinie. Prix 3 000 HK$, vente 20 HK$. Pondération double près des espaces verts ou places adjacents. Les anciennes notes Emeyr sont cumulées une seule fois, avec les dates les plus récentes par interaction.

## r195 — Vue de rue
room145 installe aussi interactions et collisions. Pour éviter sept appartements actifs, la vue de rue utilise des volumes statiques intégrés à la géométrie de rue. Les sièges seuls réutilisent directement seat98, sans interactions. Les habitants et changements de rideaux ne sont pas simulés depuis la rue.

## r196 — Salon
Un maillage par meuble, avec couleurs de sommets. Piano original adapté au tabouret et aux collisions existantes. Les rayonnages conservent le volume des livres et partagent une seule texture créée au premier usage.

## r197 — Interactions
Le piano dépend du siège actif et des touches numériques, sans capturer les actions courantes. La TV des PNJ est temporaire et conserve les réglages manuels. Les rideaux retrouvent leur état précédent au réveil. La pause au palier ne raccourcit aucun trajet.

## r198 — Éclairage
Calcul analytique limité aux deux tubes proches par fragment, sans ajout de sources dynamiques ni de passes de rendu. Conserver landing04 pour les niveaux négatifs.

## r199 — Collecte en continu
Le paiement de chaque série vide uniquement le compteur de dix. La suspension conserve la progression. Arrêter retire le contrat. Le délai de 105 secondes de jeu utilise le même temps que les commerces. Les enseignes dynamiques restent hors des regroupements statiques.

## r200 · Lessive
Les anciens rectangles fixes ne pouvaient pas refléter le résident ou l’heure. Deux pièces par lessive permettent de conserver les horaires de travail et d’école. Réutiliser les transitions 136 et leur solveur pour les mains. Quatre minutes de HK correspondent à cinq secondes de jeu actif.

## r201 · Adoption
Ne pas lier le départ du lavabo à la sortie du joueur. Les horaires ordinaires pouvaient placer Ling à l’école dès la fin de la douche. plan117 lui réserve donc le reste de la journée chez elle. Les arrivées avant 6 h 30 permettent de dormir avant le premier jour d’école.

## r203 · Appuis
La descente de la cave est constituée de 36 boîtes dont la dernière rejoint le sol. Les volées suivantes comptent neuf marches par demi-étage de 1,50 m. Les marches des appartements conservent leur hauteur précédente. La baie vitrée suit le trajet de Ling sans modifier le choix enregistré du joueur.

## r205 · Réveil
Fixer la cible absolue à 525 secondes dans le cycle de 1 800 secondes évite les erreurs d’arrondi juste avant 07 h 00. Avant cette heure, conserver le jour en cours. À partir de cette heure, passer au lendemain.

## r206 · Adoption pendant le sommeil
L’ancienne mise à jour séparée de la séquence d’adoption ignorait le saut à 7 h. Conserver une seule horloge et le format de sauvegarde existant. Une réponse en attente au dialogue ne doit jamais être déduite du temps écoulé.

## r208 · The Quiet Leaf et Kam Wah

Les tables de terrasse ont des places limitées. Conserver les priorités d’école et de service, annuler une visite sans créneau suffisant. Les volumes simples existants du Kam Wah ne permettaient pas de modeler les rembourrages. Les nouveaux profils locaux conservent les empreintes de collision.


## r209 · Stand et aire de jeu

La marche standard glisse sur les marches courtes du toboggan. Utiliser la pose de cheville plant167 et deux cibles indépendantes. La selle et la prise des mains gardent le même pivot malgré la correction de hauteur du bassin.


## r210 · Sommeil de Ling

Le cycle de sommeil comporte quatre poses. Alterner les deux variantes ventrales par blocs de quatre nuits et conserver la même nuit après minuit sans modifier les sauvegardes.


## r211 · Atelier et cordes à linge

Incliner les deux supports de 20° depuis la rambarde à 1,09 m. Les habits restent suspendus à la verticale et suivent le déplacement du fil vers la rue.


## r212 · Atelier et déplacements

Conserver la position de navigation et les angles imposés aux interactions. Interpoler uniquement les orientations des pas consécutifs sur le CPU.

## r213 · Vie de quartier

Calculer les places et rencontres à partir des agendas de tout le quartier indépendamment de la visibilité. Ne jamais décaler école et travail. Si la plage de visite est trop courte, le client repart sans attendre davantage.


## r214 · Horloge et vie de quartier
Conserver les restrictions des autres articles pour les grands appartements. Utiliser le bail et preview45 pour préserver les cadres. Limiter les sons à 7 m, les clignements à 4 m et rétablir les matériaux en fin de trame.


## r215 · Mode Spectateur
Masquage CSS sans altérer les états hidden, les sauvegardes ni le verrouillage de la souris. Suspendre dans les menus et réinitialiser au titre.


## r216 · Coucou de Ling
Échantillonner le salut sur l’horloge scolaire. Garder le départ, la prise de poignée et le fondu de porte synchronisés avec le palier.


## r217 · Soirées de Ling
Stocker les nombres de dessins terminés et acceptés et le jour du dernier dessin. Aucune image dans la sauvegarde. Réserver un siège libre avant le trajet. Multiplier le gain des pas proches par quatre avec atténuation jusqu’à 7 m.


## r218 · Ling assise
Cibler les cuisses en coordonnées du squelette et les plateaux en hauteur locale du meuble. Préserver les gestes actifs, notamment le dessin.


## r219 · Mains au repos
Adapter la portée au meuble et au squelette. La chaise de la maîtresse se trouve à z = −6,14 m pour rendre le plateau accessible.


## r220 · Ling
Sur le transat, utiliser le repère du siège pour viser les cuisses, indépendamment de la rotation du squelette allongé.


## r221 · Ling
Une proposition par journée, y compris après refus. Les dessins en attente restent disponibles les jours suivants. Un ingrédient brut ne valide pas un repas partagé.


## r222 · Décoration murale
Les faces sont décrites sur les murs construits par room145. Les cadres et horloges gardent les contrôles de aim45 et tick45. Sans plane222, conserver la position historique sur le mur latéral.


## r223 · Penthouse et dessins
Sur le mur continu derrière la salle de bains, borner la largeur de la décoration au segment sec visé. Le visionnage des dessins ne consomme aucun cadre. La pose reste disponible dans le logement.


## r224 · Petits logements et conversations
La face de pose est en coordonnées locales réelles après symétrie. Les murs historiques sans plane222 gardent leur convention de signe. Un clic vise le modèle dans un rayon de trois mètres. Les questions sociales sont des répliques, sans créer de mission ni de rendez-vous.


## r225 · Rencontres à Hong Kong
Les cinq seuils suivent mood115. Un engagement privé de chaque type à la fois. Les consommations au café se paient pour deux sauf invitation. Le paiement et la réputation sont validés une seule fois. Le compteur de présence s’arrête hors de portée.


### r226 · Activités
Un seul engagement ludique à la fois, annulation libre via Amis. Pas de téléportation ni de duplication de Miel. Les sorties ne remplacent pas les cours, repas ou le coucher.


### r227 · Portraits et reprise de marche
Aucun portrait générique de propriétaire en secours. Le visage reste lié au résident, la couleur dépend du costume. Les variantes expressives approuvées restent disponibles.

### r229 · Emploi chez les commerçants
Priorité au salaire exigible. Une seconde offre de Mme Chan reste dans les choix du dialogue. Les tâches suspendues restent accessibles par Inventaire → Jobs.
