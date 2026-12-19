# Contrat technique — vrais modèles et équipement modulaire

## 1. Audit et décision de design
Le code lu est un atelier voxel procédural, pas un pipeline d'assets GLB. `models.js` crée des faces externes en `BufferGeometry` et un `MeshLambertMaterial` avec couleurs de sommets. `figure(root,p)` module les mêmes volumes par `rank(id)` (= floor(id/4)), `id % 4`, palette, cheveux et `p.look`, puis expose `obj.userData.tick(t,walk)`. `paintHero` rend la figure dans une vue orthographique et garde un cache.

Les IDs 0–19 et l'ordre des classes sont contractuels. 20 champions, 5 classes de 4. Ne pas changer leurs passifs. Un nouveau joueur dispose de 6 or ; le salon est actuellement limité à 6 dans `join`. Dimensionner néanmoins pour 10 avatars affichés à l'écran.

`rules.cjs` expose 42 objets (0–41). Les cinq premiers sont réservés à leur classe ; les autres sont ouverts à tous sous conditions. Le serveur stocke l'apparence dans `p.look`, applique `outfit` (remplacement même slot), un seul achat par tour via `s.item` ; l'effet actif ne dure que ce tour, l'apparence est persistante dans la partie. Les objets 40/41 touchent immédiatement le rival et se remplacent visuellement. Ne pas confondre apparence conservée et bonus actif.

**Changement proposé, non appliqué :** remplacer la formule `bonus11/effect11`, paliers de score 100/200/300 et prix 3/5/7 par neuf valeurs fixes par emplacement (27 choix esthétiques). Recif, crépuscule et soleil sont trois thèmes d'atelier, pas des niveaux. Tous coûtent 4 or et s'ouvrent à 100 points de meilleur score historique ; pas d'upgrade, de rareté de puissance, de bonus de set automatique. Ces chiffres sont des hypothèses de départ, à simuler avant deployment. Les objets historiques 0–12 et 40–41 gardent leur économie, leurs effets et accès, y compris le cas spécial Éclipse (achat unique, seuil dynamique 300–800). Le terme légendaire ne désigne plus un palier de collection ; éventuellement renommer l'interface en « objet unique » (ID inchangé).

| Emplacement | Bonus fixe par achat, toutes collections | Événement |
|---|---|---|
| Heaume | +16 pts | défaite, hors égalité |
| Cuirasse | +18 pts | victoire |
| Cape | +3 or | victoire |
| Bottes | +5 s | quiz |
| Bouclier | +2 or | défaite, hors égalité |
| Ailes | +22 pts | victoire avec série >=2 |
| Sceptre | +21 pts | quiz réussi |
| Couronne | +18 pts | victoire si derrière au score, selon snapshot avant lancer |
| Aura | +12 pts | lancer |

Changer les textes de boutique et `offer/unlockAt`, `effect11`, `costs` ; supprimer le bloc de bonus de collection +5 dans `reward`. Éviter d'avoir des valeurs dupliquées entre interface et serveur : source de vérité dans rules.cjs. Prévoir migration depuis sauvegardes en conservant tous IDs et `p.look`, conserver le meilleur score et refuser tout ID invalide. Les joueurs doivent pouvoir acheter leurs formes favorites sans progression de puissance. Les prix de l'Éclipse et des malédictions ne sont ni des niveaux ni une progression obligatoire.

## 2. Direction artistique / modélisation
- Chibi de 3 à 3,5 têtes ; apparence voxel premium : formes simples, facettes angulaires, biseaux discrets et texture peinte. Les refs 2D ont une finition illustrée, pas de vrais voxels garantis. Recréer les volumes et silhouettes, pas une surface texturée par l'image complète.
- Palette par héros dans manifest ; surfaces mates, métal limité, lisibilité de l'équipe/pseudo indépendante de la couleur du personnage. Modifier chaque silhouette (tête, torse, manteau, posture) ; 20 bases, pas cinq meshes recolorés.
- Créer séparément `base_body`, `base_headwear`, `base_torso`, `base_feet_L/R` et éventuels accessoires identitaires ; ne jamais fusionner avec les équipements échangeables. Garder visage/signature lisibles lorsque le couvre-chef est remplacé : petit symbole ou couleur sur torse/visage, cornes remappées à la bordure du casque si nécessaire.
- Les objets changent réellement géométrie, épaisseur, contour et accessoires. Aucun changement de teinte seul. Prévoyez des pièces amovibles ou des variantes ajustées pour chacune des cinq gabarits ; pas 42 x 20 modèles intégralement duplicatifs.
- Chaque personnage : face, dos, deux profils orthographiques (planches de concept) ; vérifier même costume, asymétries, proportions et lignes d'appui. Refaire une image isolée A-pose par vue si désaccord. Pour conversion mesh, **ne jamais** envoyer une planche multi-personnages ni un collage multi-vues comme un sujet unique.

## 3. Fichiers et référentiel
- Format livraison : GLB glTF 2.0, une unité = 1 mètre, Y haut, +Z avant (le code voxel montre la face côté +Z), origine au sol entre les pieds. Hauteur corps hors couvre-chef 1,70 m canonique, plage 1,50–1,85 m ; normaliser à taille ludique actuelle via bounding box, ne pas influer sur règles ou collisions.
- Fichiers `assets/characters/00-atlas/body.glb` ... 19-onyx ; `assets/gear/00-egide.glb` ... 41-marque-du-neant. `assets/portraits/{slug}.webp` statique 256x256 à générer depuis GLB validé. Chemins d'exemple dans manifest.json : inexistants tant que les meshes n'ont pas été produits.
- Mèches d'équipement rigide avec pivot au socket, transform identité à l'export, scale=1, apply transforms, pas de scène, caméra, lumière ou sol. Pour armure/cape : mesh skiné aux mêmes bones ; pour bottes/ailes, deux sous-meshes. Éviter matériaux inutilisés et textures embarquées dupliquées.
- Squelette humanoïde commun `CC_Humanoid_v1` : Root, Pelvis, Spine, Chest, Neck, Head ; UpperArm.L/R, LowerArm.L/R, Hand.L/R ; UpperLeg.L/R, LowerLeg.L/R, Foot.L/R, Toe.L/R. Orientations identiques, bind pose A, 4 poids max/vertex, pas de bone scale animé. 1–3 bones de cape ou aile optionnels par côté ; version rigide possible mobile.
- Clips in-place : Idle (2 s boucle), Walk (0,8–1 s), Run (0,6 s), Win (2 s), Lose (1,5 s), Roll (1 s), Emote (2 s) ; pas de root motion ; déplacement autoritaire par plateau. Les animations existantes restent fallback.
- LOD0 <= 8 000 triangles par corps, LOD1 <= 4 000, LOD2 <= 1 500 ; accessoires simples <= 800 triangles, cape/armure/ailes <= 1 800 par paire. Viser total ~12 000 triangles par avatar équipé proche mobile, ~5 000 par avatar vu de loin ; contrôler réellement les combos les plus chargés. Préférer LOD simplifié dynamique, pas de particules coûteuses.
- Matériaux : 1–2 par héros, 1 atlas par collection 1024², PBR metallic-roughness (albedo sRGB, normal/ORM linéaires). Si normales peintes, rester à 512², éviter 4K. KTX2/BasisU (ETC1S couleur, UASTC normales si nécessaire), Meshopt ou Draco selon charge de décodage (tester mobile). Export d'atelier GLB non compressé + master Blender, puis GLB web compressé. Ne jamais prescrire les deux compressions de géométrie au même primitive.
- Cibles de transfert : ~0,8–1,5 Mo par corps LOD0 compressé, ~100–250 Ko par petit accessoire, gros <= 400 Ko. Initialiser seulement skins équipés et avatars du salon ; les autres en chargement progressif. Objectifs et non mesures attestées.

## 4. Sockets et arbitrage
Sockets normalisés nommés sur bones/modèle (positions ajustées au gabarit dans un fichier de fit par héros). Tous les IDs gardent l'ancienne logique d'occupation de slot :

| Socket | Parent | Comportement |
|---|---|---|
| head | Head | masque base_headwear et cheveux gênants, casque ouvert |
| crown | Head | diadème à monter sur casque si équipé ; point secondaire crown_on_helmet |
| face | Head | visière cache lunettes de base, jamais les yeux par erreur |
| torso | Chest/Pelvis | cuirasse substitue vêtement externe, éventuellement sous-mesh skiné |
| feet_L_R | Foot.L/R | masque chaussures natives, deux pivots séparés |
| hand_R | Hand.R | sceptre/gauntlet suit prise, clip de main compatible |
| shield_L | LowerArm.L | bouclier centré sur bras gauche, garde le champ du visage |
| back_cape | Chest | cape proche corps, évite ailes, manteau éventuel désactivé |
| back_wings | Chest | ailes à +/- X, derrière cape ; deux pivots |
| chest_charm | Chest | pendentif au-dessus de cuirasse |
| shoulder_R | Chest | métronome au-dessus de l'épaule, offsets contre cuirasse |
| back_right | Chest | prisme à droite de cape, vérifier ailes ; flottement simple |
| hip_R | Pelvis | bourse à la hanche |
| orbit_side | Root | dé à hauteur du torse ; animation locale |
| aura_upper | Head | Éclipse au-dessus, pas sur couronne |
| aura_ground | Root | cercle discret près des pieds, un mesh instanciable |
| hex_halo | Head | marque latérale, deux objets 40/41 exclusifs |

Pas de collision gameplay d'équipement. Le fit définit comment éviter intersection en idle, marche, course, victoire. Respecter pseudo et lisibilité de case. Pour taille extrême (Pico/Atlas), géométrie ajustée avec réemploi matière et sockets. LOD des accessoires basé sur taille projetée : réduire/désactiver seulement petits effets non essentiels, conserver couronne/ailes/armure visibles.

## 5. Intégration Three.js (proposition, pas patch appliqué)
Le jeu appelle `figure(root,p)` synchroniquement. Précharger catalogue minimal puis créer le rendu réel de façon asynchrone sans casser cette signature.
1. Stocker templates par asset ID dans une Map de Promises ; loader GLTFLoader de la **même version Three.js** que window.THREE, extensions de compression cohérentes. Précharger corps des joueurs au lobby. Cloner squelettes avec SkeletonUtils.clone, pas Object3D.clone seul pour skinned meshes.
2. Retourner immédiatement un Group et l'actuel fallback voxel. À la résolution du GLB, vérifier encore le token de montage + joueur actif, monter le clone et remplacer le fallback (sur erreur garder fallback). Conserver le parent utilisé par plateau.
3. `obj.userData.tick(t,walk)` pilote AnimationMixer avec delta borné (<=0,05 s), transitions idle/walk/run et pose spécifique. Appliquer interpolation du serveur sur obj, pas sur Root animé. Éviter les mixers recréés à chaque frame.
4. Mettre à jour uniquement gear modifiés : `next = new Set(p.look)`, retirer les anciens, attacher clone au socket selon manifest ; pour skinning réutiliser bones homologues et vérifier bind matrices. Comparer snapshot ordonné, ignorer réponse async obsolète. N'appliquer aucun bonus côté client.
5. Le serveur reste autoritaire : `p.id`, `p.look`, `s.item`, résultat/points/or. À reconnexion, réconcilier tous slots via état reçu. La minimap et l'identité restent lisibles. Pas de transmission de GLB entre clients.
6. Portraits hors écran : régénérer depuis le modèle final équipé lors d'un changement d'outfit, ou fallback pré-rendu ; cache LRU limité, clé `id/look/assetVersion`. Ne pas conserver une référence mutable de canvas ; utiliser ImageBitmap ou copie. Limiter mémoire GPU : matériaux partagés, géométries partagées, libérer au dernier usage ; mixers.stopAllAction + uncacheRoot à la suppression. Ne pas disposer d'un template utilisé par un autre joueur.
7. Afficher l'objet actif distinct (petite animation, UI), mais apparence permanente pour la partie. Une seule transaction achat/tour ; clic rapide, double réseau et rechargement ne doivent pas déclencher deux bonus.
8. Versionner `/assets/v1/` et manifest/cache ; hébergement statique/CDN, Content-Type model/gltf-binary, cache immutable sur hash. Ancienne version et assets manquants doivent rester jouables.

## 6. Pipeline de fabrication (hors crédits d'essai non couverts)
1. Valider concept de chaque héros et allonger les planches si incohérences ; cible de prod : une image isolée par vue front, side, back. Higgsfield Nano Banana 3 sait recevoir référence ; utiliser prompt individuel. Conserver job ID, prompt, modèle, résultat et validation.
2. Blender : modeler les volumes facettés d'après les images ou conversion image-to-3D à partir d'une seule vue propre, idéalement 3–4 vues séparées de même sujet. Le catalogue connecté expose Meshy image_to_3d / multi_image_to_3d, vraie sortie GLB avec should_remesh, target_polycount, should_texture, enable_pbr, enable_rigging, pose_mode. **Ces services ne sont pas inclus parmi les modèles de l'essai vérifié** ; demander devis et accord avant soumission. Ne pas payer avec l'essai pour des modèles non listés.
3. Conversion optionnelle : Meshy multi-image ; should_remesh=true, target_polycount=8000 (objectif et non garantie), topology=triangle, symmetry_mode=off pour personnages asymétriques, should_texture=true, enable_pbr=true, enable_rigging=true pour humanoïdes, pose_mode=a-pose. Pour accessoires, pas de rigging sauf re-skin dans Blender. Ne pas supposer qu'un GLB brut est game-ready.
4. Blender : retopologie, UV atlas, normals, reconstruction des éléments du visage et des parties cachées, contrôle poids & poses, sockets, export. Ne pas cuire l'image de référence en façade. LOD, compression, test d'animation, validation glTF, vérification orientation.
5. Produire vertical slice Atlas + Mix, un équipement de chaque slot, puis industrialiser les 20 et 42. Aucune production de maillage en cours dans ce dossier.

## 7. Critères d'acceptation
- Visuel : silhouette identifiable à 64 px sans nom et couleurs ; 20 portraits distincts. A/B avec même animation/caméra et mêmes éclairages : un bouclier, cape, couronne, ailes ou sceptre modifient le contour, cuirasse/heaume/bottes remplacent la géométrie. Pas de simple recolor.
- Tech : glTF Validator sans erreurs critiques, aucune texture manquante, budget triangles vérifié ; acquisition/remplacement/équipement multiple sans pénétration majeure, pas de crash avec assets échoués. Vérifier 42 objets seuls puis combos casque + couronne + lunettes ; cape + ailes ; armure + pendentif.
- Gameplay : test de tous les passifs, bonus 42 IDs, égalité/défaite/victoire, série >=2, condition retard, score minimum, or débité, remplacement visuel, achat refusé 2e fois même tour, Éclipse unique, rival sans or/points, reconnexion. Trois collections égales mécaniquement.
- Perf : mesurer 6 puis 10 avatars équipés, plateau lourd, 3 styles de map ; cible 30 fps stable mobile milieu de gamme et 60 fps PC avec dégradation LOD ; Android Chrome et iPhone Safari ; profil GPU/draw calls, 3 s pour lobby après cache chaud (objectif). Test sur matériel réel, pas une promesse.
- Après accord : travailler sur branche feature/art-pack-v1 ; pas de modification de main ni déploiement sans validation.
