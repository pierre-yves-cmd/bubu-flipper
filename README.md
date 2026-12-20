# Berry Picnic · Pinball

![Berry Picnic](docs/game.png)

[Adresse prévue sur GitHub Pages](https://pierre-yves-cmd.github.io/bubu-flipper/) · [Règles](docs/RULE_SHEET.md)

Aide la lapine et le renard à préparer leur goûter. Trois billes pour battre ton record local. Le bouton EN change la langue.

Maintiens ↓ et relâche dans la zone jaune. Les flèches ← et → actionnent les batteurs. Espace secoue la table, Échap met en pause. Sur écran tactile, utilise les boutons ou les deux moitiés du plateau.

Ouvre index.html dans ton navigateur ou lance `python3 -m http.server 8000` puis visite http://localhost:8000. Aucun téléchargement de ressources en jeu. Pour les tests, installe Playwright pour Python et Chromium dans /usr/bin/chromium puis exécute `python3 test.py`.

Le fichier autonome index.html contient les commandes, les règles, la simulation et le rendu Canvas 2D. Dessins originaux et sons synthétisés avec Web Audio. Aucune licence de redistribution spécifiée.

Dans Settings → Pages, sélectionner Deploy from a branch, main, / (root), puis Save.
