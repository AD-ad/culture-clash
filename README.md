# Culture Clash XI • 11.4 • PC et mobile

## Téléphone et application web

Ouvre https://culture-clash.onrender.com/ et ajoute le jeu à ton écran d’accueil depuis le menu de partage du navigateur. Sur PC, utilise Installer si le navigateur le propose. Une connexion reste nécessaire. Sur téléphone, pince pour zoomer, touche Vue globale puis glisse pour explorer. Mon pion recentre la caméra. Dans les épreuves réseau, utilise les flèches tactiles et le bouton d’action. Pour le kart, maintiens la flèche vers le haut et dirige à gauche ou à droite.

## Jouer tout de suite

1. Décompresse le ZIP en entier. Garde le dossier assets à côté de index.html.
2. Installe Node.js 22 ou 24. Ouvre un terminal dans le dossier contenant package.json et server.cjs.
3. Lance `npm start` ou `node server.cjs`. Aucun paquet à télécharger pour jouer. Garde le terminal ouvert.
4. Ouvre http://localhost:3000 dans Chrome ou Edge, avec WebGL 2 et accélération graphique. Dans ☰ Menu, choisis Plein écran. Pour sortir, appuie sur Échap.
5. Pour découvrir le plateau, choisis Solo avec bots, passe les règles si tu les connais, verrouille ton champion et ajoute un adversaire. Commence sur Îles corail.
6. Pour tester une épreuve simultanée en solo, choisis Créer un salon, ajoute un bot et sélectionne Arcade. Avec des amis, partage le lien du salon depuis le service hébergé. Chacun ouvre son propre navigateur. Discord sert à la voix.

Pour jouer sur un même réseau local, remplace localhost dans le lien par l’adresse locale du PC serveur. Pour jouer sur Internet, partage l’adresse HTTPS de Render. Le code identifie le salon. Une personne qui possède le lien peut le rejoindre tant qu'il est ouvert. Rafraîchis la même page dans le même profil de navigateur pour récupérer ta place. Aucun compte n’est nécessaire.

L'ouverture directe de index.html est prévue pour l'édition locale uniquement. Le chemin testé est celui du serveur Node. Dans l'édition locale, le plateau utilise des duels à tour de rôle. Les huit nouvelles épreuves simultanées demandent un salon Node, même pour jouer contre un bot.

## Mettre à jour GitHub et Render

1. Conserve une branche ou un tag de sauvegarde de la V10. Dans une branche de travail, copie le **contenu** du ZIP à la racine du jeu dans le dépôt. Remplace les anciens index.html, rules.cjs et server.cjs ensemble. Ajoute tous les scripts, manifest.webmanifest, package.json, game.css et le dossier assets complet. Le dossier captures et les tests peuvent rester dans le dépôt.
2. Depuis cette racine, exécute `npm run build`, puis `npm test`. Valide les fichiers et pousse le commit sur la branche reliée à ton service, après vérification. Vérifie que le jeu est servi comme service web Node. Un hébergement statique ne peut pas exécuter les salons.
3. Dans les paramètres du service Render existant, utilise les valeurs ci-dessous. Si les fichiers sont dans un sous-dossier, indique ce dossier dans Root Directory.
4. Attends que les parties V10 soient terminées avant de déployer. Si le déploiement automatique est activé, la mise à jour de la branche suffit. Sinon, lance Manual Deploy puis Deploy latest commit. Consulte les journaux et attend le démarrage de Culture Clash XI.
5. Sur l’URL HTTPS, ouvre une fenêtre normale et une fenêtre privée. Crée un salon, rejoins-le avec le lien, choisis Arcade et Buzzer culturel. Confirme les deux boutons Prêt et compare les scores. Après une mise à jour, les amis doivent recharger le client et créer un nouveau salon.
6. En cas de problème, redéploie le commit V10 complet avec ses anciens paramètres. Les parties en mémoire ne sont pas restaurées.

| Paramètre | Valeur |
| --- | --- |
| Service | Web Service Node.js |
| Version conseillée | Node 22 ou 24 |
| Build Command | `node build.cjs` |
| Start Command | `node server.cjs` |
| Health Check Path | `/` |
| Instances | 1 |

Le serveur écoute sur 0.0.0.0 et lit PORT, avec 3000 par défaut en local. Il faut une seule instance car les salons sont en mémoire. Un redémarrage, une mise en veille ou un redéploiement peut faire perdre les parties. Le flux HTTP /stream doit pouvoir arriver sans mise en mémoire tampon par un proxy. Les actions passent par /api/room. Pas de base de données ni de secret à configurer.

Documentation Render consultée pour le déploiement manuel • https://render.com/docs/deploys

## Commandes et modes

- Glisser avec le bouton gauche pour orbiter. Bouton droit ou Maj + glisser pour déplacer le point de vue. Molette et boutons ± pour le zoom. Vue globale pour examiner les embranchements et Mon pion pour revenir.
- ☰ Menu donne accès au plein écran, au son, aux règles et aux paramètres. Éco réduit le rendu et retire les ombres, Ultra augmente la résolution. Le changement s’applique à la prochaine scène. L’hôte peut mettre en pause le plateau en ligne. Une manche simultanée lancée se termine pour tous.
- Classic garde le tour par tour. Hardcore réduit le délai de base à 12 secondes et désactive les variantes vrai/faux. Custom permet de choisir Facile (26 s, deux choix), Intermédiaire (20 s) ou Hardcore. Les bonus de champion et d'équipement peuvent modifier ces valeurs. Les trois niveaux utilisent le même fonds de questions.
- En Arcade, choisis l'épreuve et les équipes. La durée de plateau affichée dans le salon ne s'applique pas à la manche Arcade. Les formats 1 contre 1 et 2 contre 2 exigent respectivement deux et quatre participants. Les équipes alternent dans l'ordre du salon. En 1 contre tous, le premier joue seul. Le score collectif est la moyenne des scores. Le foot répartit automatiquement les participants en deux équipes si aucun format d'équipe n'est choisi.
- Drinking Party 18+ alterne vote, chifoumi et quiz collectif avant chaque tour de table. Les jetons du Comptoir servent aux bonus collectifs. Le Zinc propose une action gratuite ou payante en or avant le dé. La batte vise le plus proche par les chemins, la bouteille laisse un piège et le bouclier renvoie le prochain envoi. Un classement séparé compte les gorgées virtuelles. Les cases Défi peuvent proposer un gage. Les gages se passent sans pénalité avant démarrage. En salon, les autres joueurs disposent de 18 s pour voter. Aucune consommation n'est demandée ou récompensée. On peut jouer avec de l'eau ou sans boisson. Le mode repose sur le choix des participants, sans vérification d’identité.
- Chaque joueur commence avec 6 or. Victoire +3, nul +2, défaite +1 avant bonus. Les collections demandent 100, 200 et 300 points atteints, puis 3, 5 et 7 or respectivement. Éclipse coûte 10 or et nécessite entre 300 et 800 points selon la durée et le nombre de joueurs. Les points ne sont jamais dépensés. Le Dé de poche et les auras créditent les points au lancer. Inventaire montre les accessoires. La boutique présente l’objet de classe, les objets communs et les trois collections. Les accessoires de collection d’un même emplacement se remplacent. Le pouvoir dure le tour de l'achat. Avec deux emplacements différents d’une même collection, le nouvel achat ajoute 5 points si le tour est gagné.
- Karting, sumo, football, parkour, survie et arène utilisent ZQSD ou les flèches. Espace sert à sauter ou à charger selon l'épreuve. Le kart suit la direction générale du circuit. Z accélère, S freine et Q/D permettent de rester dans la piste. Buzzer et Cibles se jouent à la souris. Les deux joueurs doivent confirmer avant le départ.
- Le serveur conserve la vérité des scores des épreuves en salon. Les performances dépendent du réseau, particulièrement pour les cibles et le buzzer. Pas de classement persistant ni de protection complète contre les automates. Utilisation recommandée entre amis.

## Maintenance

Modifie les fichiers sources, puis exécute `npm run build` pour reconstruire game.js. Ne modifie pas game.js à la main. Le client et le serveur utilisent les mêmes règles. Les sources des modèles et du monde sont dans models.js et world.js. Les épreuves réseau sont dans live.cjs et extras.js. Le serveur ne publie pas les captures et les rapports.

Les rendus et textures voxel sont générés par le code du jeu. Three.js 0.169.0 est inclus dans assets/three.js sous licence MIT. Les polices Barlow et Barlow Condensed sont incluses sous licence OFL. Les textes des licences sont dans assets. La V11 réutilise le contenu de la V10 fournie.

## Nouveautés 11.4

- Le parcours continue après la balise (+3 or, +6 pour Rune). Le franchissement du départ donne 45 points et conserve les pas restants. L’Éclat astral vaut 30 points et 1 or.
- La boutique affiche un aperçu avant confirmation. Dans Entraves, le Tribut du corbeau coûte 3 or dès 100 points et retire 1 or. La Marque du néant coûte 5 or dès 200 points et retire 12 points. La cible est le rival ayant le plus de points, puis le plus d’or. Une cible sans les ressources nécessaires bloque l’achat. Les paliers déjà atteints restent acquis.
- La vue globale masque le panneau de jeu. Retour ou Mon pion permet de reprendre la main. Les modes Normal et Éco réduisent la résolution si le rendu ralentit durablement. En cas d’échec de l’initialisation WebGL des arènes réseau, une vue 2D simplifiée prend le relais.
