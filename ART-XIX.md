# Atelier XIX — intégration artistique
Branche d'apercu basée sur release/v18. Aucun service de production n'est modifié.

- 20 personnages 3D préexistants, 11 articulations, animations conservées. Les 5 planches orthographiques sont des références 2D et non des GLB; elles ne correspondent pas au pixel près aux meshes actuels. Galerie Héros 3D: essai de 42 pièces et planches par classe.
- 42 pièces ont une géométrie dédiée, attachée au rig dont 27 alternatives dans les familles Récif/Crépuscule/Soleil. Aucun niveau entre les collections: même coût (4 or), même seuil (100 points), mêmes bonus par slot. L'affinité de classe demeure, les bonus de set +5 et recettes d'amélioration ont été retirés; recette spéciale Éclipse conservée. Achat par tour inchangé.
- 10 panoramas Higgsfield (Nano Banana 3, 21:9 généré puis compressé en 1536x768 WebP), chargés localement à la demande : 4 plateaux, 3 circuits, 3 familles d'arènes. Les images sont des textures 2D avec couture adoucie, pas des HDRI calibrés ou des objets de collision. Les bâtiments, circuits, obstacles et personnages existants restent de vrais meshes 3D.
- Ambiance animée en géométrie instanciée Three.js : 7 instances en Éco/Auto, 19 ailleurs, sans ombres, mouvement réduit respecté. Géométries dédiées : satellites, lanternes, pétales, oiseaux, ballons, roches volcaniques et balises. Aucun flux vidéo, aucune requête à Higgsfield pendant la partie.
- WebGL et mode secours conservés. Une texture de ciel par scène active; destruction en sortie, chargement asynchrone, fallback en cas d'erreur. Les menus Arcade montrent les univers.
- Tests: npm run build; node --check game.js; npm test (règles, réseau, mini-jeux, dé, orbite, festivals, saisons, kart); node art-test.cjs (géométrie des 20 héros et 42 équipements, indices, positions, décor instancié).
- Le test de rendu WebGL navigateur devra être fait sur un PC et un mobile réels; Chromium n'était pas disponible sur le runner.
- Prochaine étape: maquettes GLB retopologisées / UV / rig, export de tout matériel 3D externe, validation des collisions. Les contraintes de production sont dans ART-TECHNIQUE.md; les prompts dans ART-PROMPTS.md.
