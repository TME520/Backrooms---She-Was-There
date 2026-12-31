# Backrooms — She Was There

Ces consignes s’appliquent à tout le dépôt. Les demandes explicites du propriétaire priment sur ces conventions de projet.

## Avant de modifier le jeu

1. Lire [les systèmes](docs/SYSTEMS.md), [les ressources](docs/ASSETS.md) et [les décisions](docs/DECISIONS.md) pour le domaine concerné.
2. Rechercher dans le code les fonctions citées, leurs appels et la fonctionnalité jouable la plus proche. Vérifier le comportement actuel, y compris les collisions et les commandes.
3. Réutiliser le système et les ressources de référence. Si deux variantes partagent une logique, extraire leur partie commune et fournir les différences par paramètres.
4. Si une nouvelle implémentation est nécessaire, documenter dans les décisions la limite rencontrée et les alternatives vérifiées.

## Pendant le développement

- Préserver les anciennes sauvegardes, le nombre d’habitants, la qualité visuelle et les commandes existantes. Référence de performance : ThinkStation P510, Linux, GTX 750 Ti, 720p, objectif 60 FPS.
- Respecter le vendredi 13 avril 1990 à Hong Kong. Les cycles peuvent varier sans changer la date affichée.
- Utiliser les coordonnées locales du lieu. Vérifier les rotations et les dimensions physiques des meshes, collisions, sièges et points d’interaction.
- Garder les identifiants historiques des fonctions partagées. Ne pas remplacer globalement les numéros de révision dans index.html ou les ressources encodées.
- Actualiser les deux catalogues à chaque évolution du domaine et consigner les choix durables. Préserver crédits et licences.

## Avant de livrer

- Ajouter un test de régression ciblé dans electron/ et le lancer dans le workflow. Tester le cas d’origine et la nouvelle variante. Vérifier la syntaxe du script principal extrait de index.html et de electron/main.js.
- Vérifier les horaires sur plusieurs quartiers et jours, les anciennes sauvegardes et les interactions en jeu quand l’environnement le permet. Préciser les vérifications manquantes.
- Pour une nouvelle version autorisée, synchroniser titre, diagnostics, mise à jour, paquet, script Bash et notes. Suivre le circuit Linux décrit dans SYSTEMS.md. Aucune publication Windows jusqu’à nouvel ordre.
