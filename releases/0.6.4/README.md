# Backrooms — She Was There 0.6.4

Depuis ce dossier, réunir les 35 fragments de la version Linux x86_64, puis vérifier le résultat.

```sh
file=Backrooms-0.6.4-Electron-x86_64.AppImage
cat "$file".[0-9][0-9][0-9] > "$file" && sha256sum -c SHA256SUMS && chmod +x "$file" && "./$file"
```

Les lancements suivants se font par double-clic. F11 active le plein écran. Sans FUSE, lancer avec `--appimage-extract-and-run`. Si WebGL 2 est indisponible, `--software` permet de tester le rendu logiciel hors ligne.

Le jeu utilise le dossier configuré dans ~/Backrooms/settings.json ou, par défaut, ~/Backrooms/saves et ~/Backrooms/screenshots. Fermer les autres versions du jeu avant de jouer.

## Développement

Depuis la racine du dépôt, dans un arbre propre, avec Python 3 pour la préparation et Electron 45.8.2 pour Linux x64.

```sh
python3 launcher/prepare.py
python3 electron/build.py launcher/Backrooms.html electron/game.html
node tests/drawer064.cjs electron/game.html
electron electron
```

La préparation utilise les ressources autonomes des fragments 0.6.3. Le jeu distribué embarque Electron et démarre directement via AppRun, sans Python ni serveur HTTP. Pour assembler le paquet, placer game.html, package.json, main.js, preload.js et store.js dans resources/app du runtime Electron, puis AppRun, backrooms.desktop et backrooms.png à sa racine. Conserver les licences Electron et Chromium.
