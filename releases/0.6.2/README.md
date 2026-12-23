# Backrooms — She Was There 0.6.2

Le menu propose Nouvelle partie et Continuer. Le jeu conserve trois copies locales de la progression et contrôle leur contenu et leur CRC32 avant la reprise. Le CRC32 détecte les corruptions accidentelles. Effacer les données du navigateur supprime aussi les copies.

Pour reconstituer le ZIP autonome, depuis ce dossier, exécuter

```sh
cat Backrooms-0.6.2.zip.??? > Backrooms-0.6.2.zip
echo '625b29b9860a478824de7bc0ac7f88699b7f4ce2ff37098b41913ab455f6b67e  Backrooms-0.6.2.zip' | sha256sum -c -
```

Extraire le ZIP et ouvrir Backrooms-0.6.2.html. Pour retrouver une partie existante, conserver le même profil de navigateur et la même origine. En ouverture locale, le chemin du fichier HTML peut aussi déterminer le stockage accessible.

Pour exécuter les tests de sauvegarde avec Node.js, lancer `node tests/sauvegarde062.cjs` depuis la racine du dépôt.
