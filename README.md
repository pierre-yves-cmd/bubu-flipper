# Berry Picnic · Pinball

**V7** · [Jouer à 35°](https://pierre-yves-cmd.github.io/bubu-flipper/) · [Vue mobile](docs/mobile.png) · [Prompt de référence](prompts/v7.md) · [Essais](docs/PLAYTEST_REPORT.md)
![Berry Picnic](docs/game.png)

[Jouer sur GitHub Pages](https://pierre-yves-cmd.github.io/bubu-flipper/) · [Règles](docs/RULE_SHEET.md)

Aide la lapine et le renard à préparer leur goûter. Trois billes pour battre ton record local. Le bouton EN change la langue.

Maintiens ↓ et relâche dans la zone jaune. Les flèches ← et → actionnent les batteurs. Espace secoue la table, Échap met en pause. Sur écran tactile, utilise les boutons ou les deux moitiés du plateau.

Ouvre index.html dans ton navigateur ou lance `python3 -m http.server 8000` puis visite http://localhost:8000. Aucun téléchargement de ressources en jeu. Pour les tests, installe Playwright pour Python et Chromium dans /usr/bin/chromium puis exécute `python3 test.py`.

Garde index.html, missions.js, playfield.js et assets/ ensemble pour la V7. Lance python3 bake.py pour régénérer les trois décors depuis la V4. Dessins originaux et sons synthétisés avec Web Audio. Aucune licence de redistribution spécifiée.

Dans Settings → Pages, sélectionner Deploy from a branch, main, / (root), puis Save.

## Nouveautés 1.1
Enchaîne la rampe de gauche et le trou de droite en huit secondes. Le multibille reste à deux billes jusqu’à la première perte.

[Prompt initial](prompts/v1-original.txt) · [Prompt pour les prochaines tables](prompts/v2.md) · [Tests](docs/PLAYTEST_REPORT.md)

## V3 · Night Picnic
[Analyse et prompt V3](prompts/v3.md) · [Capture mobile](docs/mobile.png)

Vise la rampe verte, le pont rose ou la grande orbite dorée avec un batteur. Ce tir peut précéder ou suivre la collecte des trois fraises et des deux étoiles. Le cœur déclenche désormais 15 secondes de score double après le jackpot. La banque JAM et le spinner offrent des tirs bonus.

## V4 • Clairière 3D
[Jouer en 3D](https://pierre-yves-cmd.github.io/bubu-flipper/v4/) · [Comparer avec la V3](https://pierre-yves-cmd.github.io/bubu-flipper/v3/) · [Prompt](prompts/v4.md)

Choisis 25°, 30° ou 35° et le niveau Eco, HD ou Ultra. Trois rampes, deux orbites et deux trous. Vise la rampe du milieu et maintiens → au sommet pour gagner le bonus du mini-plateau. Le spinner accélère le moulin et réduit la vitesse nécessaire à l'entrée pendant une seconde.

La V4 charge table.js et Three.js 0.160.1 depuis vendor/ (licence MIT fournie). Conserver ces fichiers avec index.html. La simulation plane utilise des chemins guidés pour les étages. WebGL requis. Si l’affichage est lent, essayer Eco ou la V3 en 2D.

## V5 • Rendu mobile
[Prompt V5](prompts/v5.md) · [Capture mobile](docs/mobile.png) · [Mesures](docs/PLAYTEST_REPORT.md)

La V5 utilise un décor précalculé par angle et projette les éléments mobiles sur un canvas transparent. Aucun contexte WebGL requis. Le réglage HD convient pour commencer. Le compteur FPS indique la cadence observée sur cet appareil. Le bouton V4 ouvre la version 3D.
