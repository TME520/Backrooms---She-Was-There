# Backrooms — She Was There · 0.6.5 r4

Linux x86_64 · Electron

Téléchargez les 35 fragments (.001 à .035) et SHA256SUMS dans le même dossier. Ouvrez un terminal dans ce dossier puis exécutez

```bash
file=Backrooms-0.6.5-Electron-r4-x86_64.AppImage
cat "$file".[0-9][0-9][0-9] > "$file" && sha256sum -c SHA256SUMS && chmod +x "$file" && "./$file"
```

Pour les lancements suivants, double-cliquez sur l’AppImage reconstituée.
