# Culture Clash • Atlas des mondes

Cette déclinaison visuelle de la V19 RC1 conserve les règles, les serveurs et les embranchements des quatre plateaux. theatre.js construit les décors 3D et le lettrage. world.js orchestre la caméra, les médaillons et la vue globale. Les nouveaux portiques de kart et les cadrans des arènes sont décoratifs. Les héros, les circuits et les mini-jeux s’appuient sur les modèles et les mécaniques de la V19.

## Jouer

Dans le dossier décompressé, avec Node 20 ou plus récent, lancer npm run build puis npm test et npm start. Ouvrir http://localhost:3000. Pour regénérer le fichier autonome local, exécuter python portable.py après le build. Le HTML est créé dans le dossier parent. Les salons distants nécessitent le serveur Node et une seule instance en mémoire.

## Validation

Le dossier Atlas contient les captures réelles de Chromium 143 avec rendu logiciel, les contrôles du menu, des quatre plateaux et des vues globales, le lancement de 16 scènes d’arcade et les résultats de npm test. La dernière correction des pointes sur Caldeira a fait l’objet d’un second contrôle de ce plateau. Les mesures sur téléphones physiques, les sessions Discord et la qualification Render restent à faire.
