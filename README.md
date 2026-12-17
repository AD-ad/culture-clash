# TRINQUE • Party Club
Mix de 10 manches, Entre potes et Pop de 8 manches, Arcade de 6 manches. Pour ajouter une manche, chaque joueur peut soumettre une carte privée dans le salon. Une carte est tirée par partie, sans réutiliser les textes déjà joués tant que des propositions inédites existent. Seul le texte choisi est divulgué pendant la manche.

Les alliances gagnent deux points de fin de partie par membre si les deux marquent ensemble au moins une fois. Le joueur isolé doit marquer dans deux manches. Les signaux de réponse sont transmis au partenaire uniquement. Un joueur qui utilise la démo obtient un allié simulé qui suit la suggestion.

banque.mjs fournit 3 000 paires de dilemmes à partir de 10 thèmes de 25 options, 900 scénarios à partir de quatre thèmes avec 15 avantages et 15 inconvénients et 480 improvisations par croisement de 20 consignes et 24 scènes. Le tirage épuise les paquets par table et privilégie des options qui ne sont pas passées récemment. Les combinaisons sont vérifiées par node test.mjs. Les compteurs ne désignent pas des milliers de textes rédigés individuellement.

Les fontes locales Barlow Condensed et DM Sans sont distribuées sous licence OFL, voir FONTS.txt. Aucun compte, aucun paiement intégré. Les déconnexions conservent les pseudonymes et les données de partie en mémoire jusqu’à expiration. Les salles ne persistent pas après un redémarrage du processus.

## Historique
# TRINQUE • Mix

Accueil sur / et API /mix. Un téléphone par personne, 3 à 12 joueurs. Les modes Mix, Entre potes et Arcade proposent respectivement 7, 8 et 6 manches. La démo joue avec deux bots. Les sessions sont en mémoire et expirent après deux heures sans activité. En cas de redémarrage, recréer une table. Les mini-jeux de rapidité et de mémoire sont mesurés côté client pour éviter de dépendre de la latence. Ce prototype est prévu entre amis, sans classement certifié. Aucun score ne dépend de la consommation.

Les versions précédentes restent sur /verre et /alibi.

# TRINQUE !

Jeu de soirée 18+ pour 3 à 12 téléphones. Le verre circule selon les réponses secrètes. La première personne visitée deux fois peut répondre à voix haute, prendre une gorgée (soft ou alcool) ou passer. Le Miroir renvoie le piège et ne se consomme que lors du renvoi. Aucune récompense liée à la consommation. Les points comptent les pièges. Démo de trois manches avec deux votes simulés. Le serveur ne conserve aucun historique au redémarrage.

Route /verre et API /toast. ALIBI reste accessible sur /alibi. Lancer `node test.mjs`, puis `node server.mjs`.

# ALIBI
Jeu de soirée en français pour 3 à 12 téléphones. Le mode solo simule deux votes et donne toujours la mission au joueur. Les boissons sont facultatives.

Node.js 20 ou plus récent. Lancer `node test.mjs`, puis `node server.mjs`. Le serveur lit PORT et conserve les salons en mémoire sur une seule instance. Tout redémarrage efface les parties. Les salons inactifs expirent après quatre heures.

Cette branche est indépendante du jeu Culture Clash. Ne pas la fusionner dans main.

## Version 2
Mix intercale un quiz à mise secrète et un jeu de mots cachés entre les manches. Express dure quatre manches. Classique garde les votes et missions seuls avec Maître Matt. Pour inviter, partager le lien, le copier ou afficher son QR code. Une partie reste en mémoire jusqu’au redémarrage du service ou à son expiration.

Les bibliothèques de effects.js sont servies localement. Le fichier inclut leurs licences et provient des distributions npm de [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) (dist/qrcode.js) et [canvas-confetti 1.9.4](https://github.com/catdad/canvas-confetti) (dist/confetti.browser.js), concaténées et minifiées via Terser. Aucun service tiers ne reçoit les codes de salon.

## Édition bistrot
Choix Alcool ou Soft à l’entrée, modifiable via le bouton en haut de l’écran. Boire une gorgée, faire un gage ou passer reste facultatif et sans effet sur les points. Entre nous affiche seulement les totaux à partir de trois réponses valides. Les réponses individuelles sont traitées par le serveur.

80 questions Entre nous et 2 400 cartes Pop. apero.mjs formule les questions en français à partir des données factuelles compactées dans pop.json.gz. Titres et années américains, année de première apparition dans le classement pour les chansons. Les modèles se répètent. Sources des faits à vérifier avant commercialisation, y compris les conditions de réutilisation :
- https://github.com/servant-42/wikipedia-movie-data
- https://github.com/rfordatascience/tidytuesday/tree/master/data/2021/2021-09-14

## Durée de la partie
Dans le salon, l’hôte choisit le nombre de manches classique ou 5, 10, 15, 20, 30, 45 ou 60 minutes. Le serveur fixe une échéance commune au lancement. Les résultats et les discussions comptent dans le temps de jeu. Le paquet se renouvelle sans remettre à zéro le score ni les alliances. À la fin du temps, le serveur comptabilise les réponses reçues et affiche le podium. Le mode solo propose deux répliques écrites à départager dans Face à face.

## Cartes francophones et podium
france.mjs contient 80 cartes cinéma et séries et 150 cartes musique. Dans chaque série de 8 quiz Pop, 6 sont tirés de ces paquets et 2 du catalogue américain. Les tirages restent en mémoire sur la même table. Les cartes ont des formats récurrents. Une vérification éditoriale des faits reste nécessaire avant diffusion commerciale.

Les gorgées virtuelles sont des jetons. Quand la manche désigne une cible, elle reçoit la mise (1 à 3). La table donne pour les Dossiers, ou si aucun gagnant distinct ne peut donner. Les autres manches tirent le donneur parmi les gagnants. Les totaux ne comptent aucune consommation. À la fin, les rangs 1 à 3 gagnent respectivement 3, 2 et 1 jetons à attribuer en une fois ou à garder. Les égalités partagent le même rang. Garder son bonus augmente uniquement les jetons reçus. Le podium se trie par points, jetons donnés et jetons reçus.

## Rap FR et jeu en équipe
Rap FR tire 7 cartes expert et 3 underground par bloc de 10, dans un ordre aléatoire. Quatre réponses, un seul bon choix. Les paquets de 700 et 300 questions ne sont remélangés qu’une fois épuisés à la même table. Les emplacements de rap des cartes francophones utilisent aussi ce tirage. Références de vérification partielle :
- https://music.apple.com/us/album/adibou-single/6775872730
- https://music.apple.com/fr/song/1707175694
- https://music.apple.com/us/album/8gang/1585341218
- https://music.apple.com/us/album/exit/1728900529

Les duos sont tirés au sort pour 4 à 12 joueurs en nombre pair. La somme des scores finaux décide du classement des équipes. Le podium individuel conserve les bonus à donner ou à garder. Maître Matt permet de garder un jeton et de donner le reste. Le serveur change à chaque manche.

Une mission sociale par partie hors démo, à valider sur l’honneur ou à passer. Réussite +2, accusation correcte +2 pour l’enquêteur et −1 pour la cible au podium. Un essai par personne. Les Dossiers ne donnent plus de points. La cible a un joker par partie pour lire un seul bulletin avant la manche suivante. Les cartes personnalisées restent privées jusqu’à validation, sauf pour leur auteur. Les modes de boisson ne modifient pas les points.

## Catalogue Rap FR étendu

Le paquet totalise 1 000 questions à quatre choix, dont les 60 originales et 940 cartes générées à partir de métadonnées musicales. Le fichier rap.json.gz contient les deux nouvelles séries (282 underground, 658 expert). Chaque ligne conserve la question, la bonne réponse, trois autres propositions, le rappel après le verdict, l’artiste, l’identifiant du morceau et le type de question. Les catégories artistiques sont des choix éditoriaux. Les éditions peuvent différer.

Les faits ont été sélectionnés à partir du catalogue français iTunes Search et Lookup. Pour contrôler un morceau, utiliser https://itunes.apple.com/lookup?country=fr&id= suivi de son identifiant. Aucun extrait ni pochette. Vérifier les données et les conditions de réutilisation avant commercialisation.

La manche Rap FR arrive dans les trois premiers tours de chaque cycle Mix (10 manches, 13 pour la démo, hors défi personnalisé). Le tirage des questions est commun à tous les modes dans une même table, y compris après un changement de mode. Les cartes déjà jouées restent écartées jusqu’à épuisement du paquet de leur catégorie. Une nouvelle table ou un redémarrage du serveur repart à zéro.
