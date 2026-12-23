# Backrooms — She Was There 0.5.7
Version Paliers incluant les révélations, la traversée du Styx, Rahab The Proud, la piscine, les façades HK et la correction des canapés avec K7.

Depuis ce dossier, reconstituer le ZIP prêt à jouer puis contrôler son empreinte avant publication.

```sh
cat Backrooms-0.5.7.zip.??? > Backrooms-0.5.7.zip
echo '15baeccb3cf0a9758808477fef46841fbb53aeef1da01c21c370c579821bdc7b  Backrooms-0.5.7.zip' | sha256sum -c -
```

Extraire le ZIP et ouvrir Backrooms-0.5.7-Paliers.html dans un navigateur WebGL 2. Pour tester le dépôt directement, servir la racine en HTTP. Le contenu JSON de src/emeyr057.json remplace DATA057 dans src/dialogue057.js lors de son intégration à index.html.
