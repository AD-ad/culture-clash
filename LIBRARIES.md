# Dépendances et choix techniques

Le client reste sur Three.js et le serveur Node sans dépendances à installer pour jouer. Les modèles et les effets spécifiques au jeu sont construits dans les sources. Aucune ressource de jeu commercial tiers n’a été importée pour cette version.

## Distribué

- [Three.js](https://github.com/mrdoob/three.js) r169, MIT, licence dans assets/Three-LICENSE.txt. [Barlow](https://github.com/jpt/barlow), SIL OFL, avis dans assets/Barlow-LICENSE.txt. Conserver ces fichiers. Les polices sont fournies avec le jeu, sans revente isolée.
- [FastNoise Lite](https://github.com/Auburn/FastNoiseLite) 1.1.1, MIT, génération du relief dans world.js. [cannon-es](https://github.com/pmndrs/cannon-es) 0.20.0, MIT, simulation du dé dans dice.js. Usage commercial permis avec conservation des avis de droits et de licence, inclus en tête de assets/noise.js et assets/physics.js.
- Pour régénérer uniquement ces deux bundles, utiliser dans un dossier de travail la commande en première ligne de vendor.cjs puis lancer node vendor.cjs et npm run build. [esbuild](https://github.com/evanw/esbuild) 0.28.2 sert à la construction, aucune exécution côté joueur.

## Autres dépôts étudiés

| Dépôt | Licence principale | Décision |
| --- | --- | --- |
| [JoltPhysics](https://github.com/jrouwe/JoltPhysics) et [JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js) | MIT | Le port WebAssembly est envisageable pour de grandes scènes physiques. Pour le dé seul, les trajectoires cannon-es évitent le chargement d’un moteur natif. |
| [Terrain3D](https://github.com/TokisanGames/Terrain3D) et [godot_voxel](https://github.com/Zylann/godot_voxel) | MIT | Extensions Godot. Le terrain utilise le maillage Three.js existant. |
| [Effekseer](https://github.com/effekseer/Effekseer) et [EffekseerForWebGL](https://github.com/effekseer/EffekseerForWebGL) | MIT, composants à auditer séparément | Le port web nécessite ses effets et son runtime. Particules et shaders intégrés au moteur actuel. |
| [Recast Navigation](https://github.com/recastnavigation/recastnavigation) | zlib | Les trajets suivent un graphe de cases, sans navigation libre à calculer. |
| [Material Maker](https://github.com/RodZill4/material-maker) | MIT | Éditeur Godot utilisable en amont. Vérifier les droits de chaque preset. |
| [ozz-animation](https://github.com/guillaumeblanc/ozz-animation) | MIT | Animation squelettique C++ peu pertinente pour les groupes rigides de ces personnages. |
| [meshoptimizer](https://github.com/zeux/meshoptimizer) | MIT | Pas de scène glTF à décoder. Maillages regroupés à la génération. |
| [bgfx](https://github.com/bkaradzic/bgfx) | BSD à deux clauses | Remplacer le moteur de rendu obligerait à réécrire les matériaux. |

Pistes de modèles non importés dans cette édition — [Kenney](https://kenney.nl/assets) et [Quaternius](https://quaternius.com/). Pour tout ajout, contrôler la licence du pack choisi et conserver la provenance. Les licences principales des dépôts non intégrés ne couvrent pas automatiquement leurs exemples, sous-modules ou bibliothèques. Pour MIT, conserver les avis avec les copies substantielles. Pour BSD, conserver aussi les conditions et exclusions dans la documentation des binaires. Pour zlib, préserver la notice source, identifier les modifications et respecter la paternité. Cette revue ne valide pas les droits de tout le contenu des versions précédentes.
