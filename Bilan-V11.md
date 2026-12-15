# Culture Clash XI • État de livraison

## Périmètre

Base utilisée • Culture-Clash-V10.zip, quatre fichiers. Le README de cette archive mentionnait V7 et V9. Les règles, les données et le client du ZIP V10 ont servi de référence. Le serveur Node continue d’accepter les salons par code et invitation. Le protocole V11 demande à tous les joueurs d'utiliser la même version.

| Domaine | Fonctionnel | Limites |
| --- | --- | --- |
| Plateau | Îles corail, 88 cases, vue derrière le personnage, survol, rotation et zoom, routes A/B, relief, village, ponts et mine | La mine est un décor. Les quatre tracés sont repris. Orbite, Caldeira et Paris ont des couleurs et événements spécifiques, mais partagent le générateur et plusieurs décors. Les vignettes du salon sont des plans stylisés hérités. |
| Personnages | 20 champions, cinq classes, passifs d’origine, mouvements, noms et portraits du même modèle WebGL | Les quatre membres d’une classe partagent un squelette et une silhouette générale. Animation par groupes articulés. La solution 2D de repli ne montre pas tout l’équipement. |
| Inventaire | 13 objets d’origine et 27 variantes de collection sur neuf emplacements. Raretés, synergies et effets visuels | Les 40 entrées ne représentent pas 40 sculptures distinctes. Les armes sont des sceptres et griffes fantastiques décoratifs. Des accessoires volumineux peuvent se chevaucher. |
| Culture G | 189 entrées distinctes, dont la sélection rap pointue, huit thèmes, QCM, vrai/faux et buzzer | Les niveaux règlent le temps et les choix. Pas de calibration de difficulté question par question. Pas de vérification éditoriale exhaustive des questions d’origine. |
| Jeu | Classic, Hardcore, Custom, Drinking Party 18+ et Arcade en salon | Le mode Custom règle le niveau, la carte, le temps et les adversaires. Pas d’éditeur de règles. Arcade en salon dure une manche. L’entraînement local est distinct. |
| Duels | Huit épreuves simultanées en salon. Les cases Duel lancent un 1 contre 1. Les autres formats sont disponibles via Arcade. Les neuf épreuves historiques restent dans le moteur local. | Le kart suit automatiquement le tracé, avec contrôle latéral et vitesse. Les déplacements et collisions sont des mécaniques d’arcade. Les décors des petites arènes sont plus simples que le plateau. |
| Dé | Gravité, rebonds amortis sur le socle, ombre selon le réglage, caméra et orientation finale sur le résultat serveur | Animation physique guidée. La trajectoire ne choisit pas le résultat. |
| Interface | Fullscreen API, HUD, menu, pause de plateau, son activable, trois réglages de qualité, salon animé et podium | Navigateur PC récent avec WebGL 2 recommandé. Pas de client Steam natif, de manette ni de garantie mobile. |
| Réseau | Salons en mémoire, jetons de session, versions d’état, règles et points en salon calculés par Node. Simulation à pas de 20 ms et flux visé de 20 mises à jour par seconde pendant les épreuves. | Pas de migration d’hôte, de reprise après redémarrage, d’anti-triche complet ou de compensation du ping. Les textes des quiz font partie du client local. Les gages dépendent des votes. |

## Contrôles effectués

Tests navigateur locaux sous Chromium headless avec WebGL 2 logiciel, automatisés via Playwright. Les captures JPEG proviennent du jeu exécuté pendant la mise au point. Le contenu aléatoire et quelques détails d’interface peuvent varier. Les scènes en qualité Éco n’utilisent pas les ombres.

- Ouverture puis fermeture de la Fullscreen API vérifiées sur l’élément HTML du document. Pas de contrôle sur un moniteur physique.
- Sélection, choix de bot, mouvement de caméra, vue globale, recentrage, boutique, achat de Paratonnerre et du 50/50, aperçu des ailes et de la visière, ouverture de l’inventaire et réponse à un quiz Nature.
- Deux contextes indépendants de Chromium sur le serveur local. Création et jonction d’un salon, choix du buzzer, confirmations, même question et même classement des deux côtés. Le test du buzzer s’est conclu sur une égalité à zéro.
- Sur le plateau en réseau, vérification de la valeur renvoyée par le serveur et du dé affiché (4), déplacement, choix A, thème Nature, mêmes choix et résultat après une réponse erronée sur les deux clients. Pour les essais isolés du plateau et du kart, les sessions ont été préparées par la véritable API du serveur.
- Karting réseau sur 30 secondes, deux clients, commandes clavier et résultats concordants. Lors du dernier essai les deux pilotes ont terminé deux tours, puis 188 et 236 mètres. Les captures sont prises pendant la course.
- Football, sumo, survie, parkour, cibles et arène ouverts avec un client piloté et un deuxième participant inscrit par API. Envoi de commandes et contrôle du rendu en cours de jeu. Aucun test de bout en bout avec deux joueurs actifs sur ces six épreuves.
- Tests Node rejouables par npm test. 100 parties locales avec bots, vérification des 40 achats et lancers, 32 simulations des huit épreuves sur quatre choix de format, deux sessions HTTP avec refus d’actions hors tour et de score arbitraire, version obsolète, pause, quiz et synchronisation. En football, chacun pour soi est converti en deux équipes.
- Aucun déploiement GitHub ou Render, test de charge, audit de sécurité indépendant, session Discord à six humains, mesure sur PC gamer ou validation du niveau de finition commercial. La V11 est une version jouable à tester entre amis. L’équilibrage et la fluidité dépendent encore des essais réels.
