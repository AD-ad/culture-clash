CULTURE CLASH V7 — build jouable

SOLO / MÊME ÉCRAN : ouvrir index.html dans Chrome ou Edge. Internet nécessaire pour charger Three.js (CDN). Sans WebGL, le rendu et la course V6 restent disponibles.

MULTIJOUEUR : installer Node.js 20+ (https://nodejs.org/), ouvrir un terminal dans ce dossier puis exécuter : node server.cjs
Ouvrir http://localhost:3000 et créer un salon. Sur le même réseau, les autres joueurs utilisent http://ADRESSE-IP-DU-PC:3000 (autoriser le pare-feu si nécessaire). Pour jouer à distance, utilisez un tunnel HTTPS ou un réseau privé partagé (ex. Tailscale), ou hébergez le serveur Node sur un service compatible. Partagez l'adresse accessible et le code du salon, pas localhost. Discord sert à communiquer, ce n'est pas une Activity Discord intégrée. Le serveur stocke les salons en mémoire : un redémarrage les efface.

CAMÉRA : glisser à la souris pour orbiter, molette pour zoomer, Vue globale pour survoler, Mon pion pour recentrer sur le joueur actif.
GRAND PRIX : ZQSD, WASD ou flèches ; 30 secondes, tours et progression affichés. Les autres défis V6 restent disponibles.

Les personnages sont des modèles 3D procéduraux (pas des assets de studio). Les équipements achetés persistent visuellement pendant la partie. Le jeu reste au tour par tour ; les duels sont joués successivement. Le serveur valide les actions, mais pas les scores physiques des mini-jeux : jouer entre amis de confiance. La 3D n'a pas été testée visuellement dans un navigateur ici ; les tests serveur sont des tests de base, pas une certification de production.
