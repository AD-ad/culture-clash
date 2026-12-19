# Culture Clash XIX • Atelier (aperçu)

Utilise « Orbite express » pour 10 minutes contre deux bots. Solo avec bots et Même écran permettent de choisir le personnage, la durée et les adversaires. La carte Orbite est sélectionnée par défaut.

GRAND PRIX • XVIII
Depuis l’accueil, ouvrir Arcade. Choisir le nombre de pilotes humains puis le tracé. En accès rapide, les bots complètent la grille à quatre. Après la course, Revanche relance le circuit et Circuit suivant change de tracé. Sur le plateau, le kart arrive à la fin de la deuxième manche, puis revient dans la rotation de quatorze finales. Le salon permet de choisir le premier circuit. En ligne, choisir le mode Arcade, Grand Prix et le circuit pour courir directement.

Trois tours de 250 m. Limite de 45 secondes, avec 8 secondes au maximum après la première arrivée. Les pilotes arrivés sont classés au temps, puis les autres à la distance. En format par équipes, le classement utilise le score moyen du groupe. Les adversaires qui franchissent la ligne quittent la piste.

• Sakura Express — Prends les tremplins roses pour sauter au-dessus des mines.
• Canyon Cuivré — Évite les rochers rayés de jaune à la sortie des virages.
• Station Zéro — Passe au centre des arches pour une poussée de vitesse.

La direction est assistée dans les courbes. Maintiens Z ou ↑ pour accélérer. Utilise Q/D ou ←/→ pour choisir ta trajectoire. S ou ↓ freine. À bonne vitesse, freine en tournant pendant au moins 0,45 seconde et relâche pour un mini-turbo. Les bandes turquoise accélèrent le kart. Les bordures le ralentissent. Sur mobile, une pression sur une direction active l’accélération automatique. Le bouton Objet utilise le bonus. Le format paysage est conseillé.

Une boîte dorée donne un seul objet si l’emplacement est libre. Espace, Entrée ou U selon le pilote. Le turbo accélère. La bulle arrête le prochain impact pendant cinq secondes. L’onde frappe le rival devant toi après un court délai ou te protège trois secondes si tu es en tête. La mine reste neuf secondes sur la piste. Plusieurs pilotes peuvent prendre un objet au même portail.

La caméra suit le kart en solo et en ligne. Sur un seul écran à plusieurs, la vue aérienne montre le circuit entier. WebGL 2 est nécessaire pour les univers 3D. Le rendu automatique ajuste la résolution, regroupe pilotes et châssis en course et réduit les détails. Les décors du projet https://higgsfield.ai/3d-jutsu/645a857d-6e92-4b44-b09a-2658eb0f0ad3 sont intégrés dans le jeu.

HORIZONS • Plateau
En mode classique, une option apparaît à chaque manche paire avant le lancer de chaque participant. Choisis l’événement, un achat ou le dé normal. Un achat désactive l’événement pour ce tour. Les événements ne remplacent pas la finale simultanée.

• Orbite — Saut orbital. Pour 1 or, avance de deux pas supplémentaires après le lancer. Choisis ta route aux carrefours. La tempête orbitale reste active toutes les trois manches.
• Caldeira — Réveil du dragon. Mise 2 or. Sur 4, 5 ou 6, marque 50 points. La mise est consommée dans les deux cas.
• Paris de nuit — Nuit des lumières. Pour 3 or, gagne 20 points et choisis le thème du quiz à la place de l’épreuve. Les gains et pertes de la case restent actifs.
• Îles corail — Marée aux perles. Lance gratuitement un dé de 1 à 3 et gagne autant d’or que de pas indiqués.

Le mode Automatique ajuste la résolution et allège les modèles en arène. Pour les petits appareils, le mode Éco réduit les particules, enlève le public animé et limite le rendu à environ 30 images/s. Le réglage de réduction des animations du système fige les spectacles de fond du plateau. Les nouvelles sculptures sont intégrées hors ligne depuis https://higgsfield.ai/3d-jutsu/3b655f0f-7fac-457b-a42f-ad3bc6cdfa19.

Ouvre Héros 3D, choisis une des cinq classes puis son héros. Le troisième bouton lance son geste signature. Les autres animations partagent un squelette et varient en rythme et en posture. Les anciens pouvoirs sont conservés.

Avant le dé, clique sur une proposition pour afficher son effet et confirmer l’achat. Tu peux aussi garder ton or et lancer directement le dé. Le catalogue contient 42 objets. Les cinq objets de classe restent réservés. Filtre par classe, prix accessible ou forge et recherche un nom ou un effet. Un achat active l’effet ce tour et conserve le style. Une pièce peut en remplacer une autre au même emplacement. En mode soirée, le bouton Boutique du panneau compact ouvre le même catalogue.

Les modèles stylisés et quatre décors de référence proviennent du projet https://higgsfield.ai/3d-jutsu/86378a62-ce3a-4ba5-8c94-c38ae4a5d074. Les volumes, couleurs et articulations sont assemblés localement en 3D. Aucune connexion à Higgsfield requise.

## Stratégie

- Un dé classique est gratuit. Sans objet actif, 3 or permettent de choisir une face de 1 à 6.
- À chaque carrefour, décide si tu veux payer 2 or pour capturer la station avant de choisir ta route. Chaque rival qui la traverse te verse jusqu’à 2 or, puis peut te la reprendre. Le premier contrôle simultané de trois stations vaut 120 points à chaque joueur qui y arrive.
- En mode classique sur Orbite, une tempête survient toutes les trois manches. Sans objet actif, les quiz ordinaires deviennent des duels. La vue globale indique les propriétaires.
- Cibles néon accélère et rétrécit par paliers. Pulse alterne contraction et expansion après quatre vagues. En Arcade simultanée, les turbos consécutifs du kart durent plus longtemps. En esquive, les frôlements rapportent 5 points, les impacts en coûtent 25. Utilise la charge pour traverser un danger.

## Serveur web

Node 22 ou 24. Exécuter npm run build puis npm test et npm start depuis cette racine. Ouvrir http://localhost:3000 avec WebGL 2. Sur un même réseau privé, utiliser l’adresse locale du PC avec le port 3000 pour rejoindre depuis le téléphone. Pour les parties sur Internet, héberger le serveur Node complet. Le fichier HTML autonome couvre le jeu local et les entraînements, sans salons.

## Graphismes

Les cinq maillages de basalte dans orbital.js proviennent de la scène de travail https://higgsfield.ai/3d-jutsu/ca6955b2-bca2-4388-80b6-bf35a6d5c258. Le moteur Three.js assemble le plateau, anime la ceinture extérieure, les cristaux et les personnages. Le mode Éco réduit les débris. Le réglage de réduction des animations du système fige les rochers.

## Festival XVIII

Arcade permet de tester les quatorze finales contre trois bots. Sur le plateau, après le dernier joueur de chaque manche, les quatorze épreuves reviennent par rotation. Le classement départage les joueurs sur le score de l’épreuve. Les ex æquo touchent les mêmes récompenses. Le temps de la finale est exclu du chrono du plateau. La dernière manche a également sa finale.

1. Ruée prismatique. Récupère les cristaux à 10 ou 25 points avant leur renouvellement toutes les trois secondes.
2. Marée de lave. Quand le sol vire au rouge, reste dans le cercle, charge pour écarter un rival.
3. Sumo. Pousse les autres hors du cercle qui rétrécit.
4. Survie. Esquive les orbes ou frôle-les pour marquer.
5. Arène. Percute les autres pendant ta charge et évite les chutes.

Sur le même écran, les trois premiers humains jouent respectivement avec ZQSD + Espace, flèches + Entrée et IJKL + U. Les humains 4 à 6 utilisent chacun une manette standard, stick gauche et bouton principal. Sur téléphone, privilégier un appareil par personne dans un salon, en paysage. Sur le même appareil, la commande tactile pilote uniquement le premier joueur. En réseau, chaque joueur confirme sa disponibilité. En local, une personne valide pour tout le groupe.

L’atelier https://higgsfield.ai/3d-jutsu/de566dce-d0fa-4f7e-b282-8d35d91847a7 contient les emblèmes, les éléments de décor et le cycle de course utilisés dans atelier.js. Les héros voxel existants restent la base. Les options de qualité et le compteur de FPS sont accessibles via le menu. Le profil automatique allège les gradins et désactive les ombres dynamiques en arène.

Les 1 189 questions incluent 41 questions du paquet rap spécialisé. Un historique local des 200 derniers énoncés limite les répétitions. Sur le serveur, la mémoire des énoncés récents est partagée entre les salons du processus. Chaque partie a aussi son propre suivi.


Arcade propose huit nouveautés de 24 secondes contre trois bots. Retrouve ces épreuves dans les finales de manche à plusieurs. Active l’accélération graphique WebGL et passe en mode Éco dans le menu si nécessaire.
- Double hélice. Saute au-dessus des deux bras rouges avec Espace. Ils accélèrent. Une collision coûte 25 points. Reste sur l’anneau.
- Guerre des couleurs. Recouvre le sol en marchant. Charge avec Espace pour voler les dalles adverses. Chaque dalle à ta couleur vaut un point au coup de sifflet.
- Livraison express. Récupère un colis doré à gauche puis traverse jusqu’au quai vert à droite. Évite les chariots rouges, ils font tomber le colis. Espace pour accélérer.
- Bombe minute. Le porteur doit toucher un rival. La bombe explose toutes les six secondes. Échappe à chaque explosion pour marquer 30 points. Espace pour charger.
- Slalom polaire. Gauche et droite pour passer entre les drapeaux. Relâche pour freiner. Chaque porte réussie vaut 15 points. Les portes défilent de plus en plus vite.
- Défense stellaire. Déplace-toi à gauche et à droite. Maintiens Espace pour tirer. Détruis les météorites violettes avant les autres. Les dorées valent le triple.
- Feu de piste. Cours vers la droite en maintenant D ou → au vert. Relâche à l’orange. Bouger au rouge te fait reculer. Franchis la ligne autant de fois que possible.
- Mémoire flash. Repère le symbole annoncé en haut de l’écran. Les quatre dalles se retournent après 1,3 s. Rejoins la bonne avant le gong. Espace pour accélérer. Six manches de quatre secondes.
