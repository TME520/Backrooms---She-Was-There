# Backrooms — She Was There 0.6.3

Récupérer la branche entière ou tous les fragments numérotés de sa plateforme avec le script correspondant et SHA256SUMS-0.6.3. Depuis ce dossier, assembler le jeu une fois. Chaque script vérifie le SHA-256 avant de livrer le fichier final.

## Windows x64

Dans PowerShell, exécuter `.\Windows-0.6.3.ps1`. Extraire entièrement **Backrooms-0.6.3-Windows-x64.zip** et ouvrir **Backrooms.exe**. Python est inclus.

## Linux x86_64

```sh
sh Linux-0.6.3.sh
./Backrooms-0.6.3-Linux-x86_64.AppImage
```

Sans FUSE, ajouter `--appimage-extract-and-run` à la seconde commande.

## Sauvegardes

Garder le lanceur ouvert pendant la partie. Les sauvegardes se trouvent par défaut dans `~/Backrooms/saves`. Le dossier se choisit dans les paramètres.

## Développement

À la racine du dépôt, lancer une fois `python3 launcher/prepare.py` puis `python3 launcher/launch.py` avec Tk installé. Le premier script extrait le HTML autonome commun aux deux éditions depuis les fragments Windows. Le jeu web avec ressources séparées reste accessible via index.html.
