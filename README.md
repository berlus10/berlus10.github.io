# Portfolio de Berlus Djongon

Site statique (HTML, CSS, JavaScript). Aucune étape de build.

## Mettre en ligne (GitHub Pages)
1. Copier tout le contenu de ce dossier à la racine du dépôt `berlus10.github.io`.
2. `git add . && git commit -m "Nouveau portfolio" && git push`

## Ajouter les captures des projets
Le site affiche un visuel de remplacement tant que les images n'existent pas.
Une commande les génère depuis les sites en ligne :

    npm init -y && npm i -D playwright && npx playwright install chromium
    node tools/capture.mjs

Fichiers attendus dans `assets/projects/` : `fyn.png`, `notes-frais.png`, `la-recette.png`, `positivuss.png`.
Positivuss n'étant pas hébergé, lancer le projet en local et faire une capture d'écran à 1440 x 900 px.

## Modifier le contenu
Tout est dans `index.html` : projets (section `#projets`), parcours (`#parcours`), compétences et outils (`#expertises`), contact (`#contact`).
Portrait : remplacer `assets/berlus.webp` (720 x 720 px) et `assets/berlus-sm.webp` (360 x 360 px).
