## 12.2 • Duels privés et économie

- En ligne, seule la personne active reçoit la consigne du défi pendant la préparation, le jeu et le vote. La consigne figure dans le résultat du vote.
- Le buzzer et les huit face-à-face thématiques acceptent une réponse par personne et par question. Six questions, six secondes de réflexion et deux de correction chacune. Le serveur masque la solution et les points en cours, et renvoie le choix personnel après reconnexion.
- Les duels du plateau en ligne peuvent aussi proposer ces thèmes. Dans le salon Arcade, sélectionner une épreuve Face-à-face et le format souhaité.
- 160 entrées générales, 14 rap underground et 20 mots à faire deviner en plus. Les 36 derniers intitulés du processus sont évités quand le paquet le permet. Cet historique court est partagé entre salons et disparaît au redémarrage.
- Tour actif hors bonus • victoire 3 or, égalité 2, défaite 1. En riposte sur le plateau, 50 pts et 1 or pour une victoire, 25 pts pour une égalité, rien pour une défaite, hors talents. La série du défenseur reste intacte. Réduction des revenus de trois talents économiques.
- Les trois paires de bottes et les trois sceptres orientent les cases défi ou duel vers un quiz pour pouvoir déclencher leur effet. Correction du bonus de spécialité histoire, monde et sciences.
- Relancer les clients et créer un salon neuf. Les écrans locaux partagés ne permettent pas de cacher les choix de deux personnes sur le même appareil.

# Culture Clash XII · préversion jouable

Base 11.4 au commit edbdd9a. Les règles du plateau, les salons, le jeu local, les bots et le Comptoir 18+ restent disponibles.

## Plateau et présentation

- Relief déterministe FastNoise Lite, teintes calculées selon les hauteurs voisines, textures avec mipmaps, brume, particules, eau et lave animées. Les reflets sont approximés dans le shader. Orbite reçoit des astres à anneaux, Caldeira des coulées, Paris des façades et des arbres roses, les Îles corail des fleurs instanciées animées.
- Suivi amorti, dégagement du départ, atténuation tramée des obstacles, dé visible sur le plateau. cannon-es calcule douze trajectoires réutilisables sur un plan. La trajectoire est transposée entre les deux cases. Une rotation locale affecte la bonne face dès le début, sans modifier la décision du serveur. Le dé ne collisionne pas avec les autres pions.
- Vingt silhouettes voxel, portraits issus du modèle, poses de déplacement, d’utilisation, de victoire et de défaite. Accueil simplifié, accès par code, commandes tactiles. Musique synthétique facultative, volume et compteur de rendu.
- Automatique, Faible, Moyen, Élevé et Ultra. Résolution réduite en mode auto si le rendu ralentit. Réutilisation des géométries, ombres actualisées par intermittence sur le plateau. Aucun pack de textures externe.

## Progression

- 6 or au départ, 4/3/2 en cas de victoire, égalité ou défaite avant bonus. Retour au départ +45 points et +2 or, pas restants conservés.
- 42 objets. Filtrage par classe, prix, disponibilité et fabrication. Aperçu et coût avant validation. 18 évolutions de pièces à 2 or et une recette Éclipse à 5 or avec heaume et aura du soleil. Achat direct de la légendaire à 10 or, seuil commun aux deux voies de 300 à 800 points selon la partie. Les composants sont consommés, les points conservés. Une pièce de collection de la bonne classe donne 1 or supplémentaire par défaite, sans cumul.
- 96 questions ajoutées aux huit thèmes, soit 469 entrées dans le paquet principal et 27 dans le paquet spécialisé. Le troisième tirage rap utilise le paquet spécialisé. Les deux ensembles peuvent se recouper.

## Réseau et épreuves

- Contrôle des versions et des commandes, vues individuelles, votes masqués, reprise par jeton du même navigateur. Absence après 25 secondes, sortie de pause ou de préparation bloquée après 45 secondes sous conditions, passage de tour après 65 secondes d’absence. Pas de migration d’hôte ni de sauvegarde serveur permanente.
- Simulation des huit épreuves simultanées, ajustements du pilotage et des bots, accélérateurs, contacts, plateformes, buts et commandes tactiles. Le temps de réponse dépend du réseau. Les défis locaux sur écran partagé restent successifs.

## Vérifications

- npm test lance 100 parties simulées, vérifie les 42 achats et lancers, 19 recettes, 242 destinations de quiz, 32 combinaisons de jeu et format, le Comptoir, les droits et reprises réseau, huit scénarios d’épreuves et une égalité. Une horloge accélérée sert aux absences. Le dé est vérifié sur 72 couples face/trajectoire.
- Chromium local avec rendu logiciel SwiftShader. Quatre plateaux, accueil, boutique, achat du Dé de poche, lancer de 1 et gain de 5 points, consigne cinéma, plein écran. Sur Paris, une première capture montrait un arbre masquant le départ. La capture après correction montre le pion dégagé. Les autres captures illustrent des étapes de la préversion, avant les derniers ajustements de caméra ou de placement.
- Parcours solo avec bot et podium sur petit écran simulé. Huit mini-jeux réseau lancés avec un bot et commandes testées dans les premières secondes. Neuf duels locaux ouverts en émulation tactile sans WebGL. Deux contextes Chromium indépendants synchronisés sur le buzzer après rechargement et coupure simulée de 1,7 seconde.
- Relevés ponctuels de 2 à 30 FPS et de 40 à 43 appels de rendu sur les plateaux en logiciel, pendant le démarrage et le changement de résolution. Ces mesures ne certifient aucun seuil de fluidité. Aucun téléphone physique, GPU grand public ou test de charge longue durée. Aucun test exhaustif des objets dans chaque combinaison, ni de toutes les trajectoires caméra, ni campagne de matches complets en navigateur.

## Avant distribution commerciale

Six places restent actives. Les salons en mémoire disparaissent au redémarrage. Prévoir des essais sur appareils physiques, un profilage GPU, un contrôle des textes et droits antérieurs, des essais de charge et la validation de la distribution. Pas de client Steam, de classement persistant, de version native mobile, de système LOD généralisé ni de compression KTX2 dans cette livraison.
