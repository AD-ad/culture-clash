const lines=s=>s.trim().split('\n').map(l=>l.split('|'))
export const votes=lines(`
Qui va envoyer « bonne année ❤️ » à la seule personne à qui il ne fallait pas écrire ?|Dicte le message de rattrapage.
Qui va lancer le décompte avec 12 secondes d’avance ?|Refais le décompte en commentateur de foot.
Qui prétend déjà avoir un plan pour le 31 prochain ?|Vends-nous ta soirée en une phrase.
Qui a le plus de chances de finir sur la photo de famille des voisins ?|Quelle serait ta pose ?
Qui va dire « dernière musique » quatre fois de suite ?|Annonce ton vrai dernier morceau.
Qui prendrait un Uber pour aller dans la rue d’à côté ?|Justifie la dépense devant la table.
Qui va garder son manteau trois heures en disant qu’il part ?|Imite ton faux départ.
Qui saurait faire croire à un inconnu qu’on fête des fiançailles ?|Invente le nom du couple et le lieu de la rencontre.
Qui a déjà choisi la personne à côté de qui se mettre à minuit ?|Décris ta technique de placement.
Qui mettrait son réveil à 11 h 59 juste pour dire « bonne année » à midi ?|Imite ta voix au réveil.
Qui fait dix photos du groupe et poste la seule où il est bien ?|Donne ta consigne de photographe.
Qui va demander le code du Wi-Fi avant de dire bonjour ?|Invente le pire mot de passe possible.
Qui va envoyer le même vocal de bonne année à toute sa famille ?|Enregistre-le dans le vide, sans téléphone.
Qui pourrait nous faire croire qu’il connaît le DJ ?|Raconte votre première rencontre en dix secondes.
Qui repartirait avec le plat en verre de quelqu’un d’autre ?|Fais la pub de ton nouveau plat.
Qui organise un after et s’endort avant tout le monde ?|Présente le programme de ton after.
Qui a le plus de chances de croiser son ex en allant chercher des glaçons ?|Joue la scène des retrouvailles.
Qui va proposer un footing le 1er janvier et annuler à 9 h ?|Donne ta meilleure excuse.
Qui pourrait passer minuit dans la file des toilettes ?|Fais ton discours de bonne année depuis la file.
Qui serait capable de monter une cagnotte pour rembourser les chips ?|Présente les comptes de la soirée.
`)
export const talks=lines(`
Tu as déjà envoyé « bonne année » juste pour rouvrir une conversation ?
Tu as déjà répondu « toi aussi » à un message d’anniversaire ?
Tu as déjà fait semblant de connaître les paroles en fixant la bouche d’un pote ?
Tu as déjà dit « on arrive » sans avoir encore choisi ta tenue ?
Tu as déjà recopié les vœux de quelqu’un pour les envoyer à quelqu’un d’autre ?
Tu as déjà quitté une soirée pour aller manger sans prévenir tes potes ?
Tu as déjà fait semblant de chercher ton téléphone pour éviter la photo ?
Tu as déjà regretté ta tenue en voyant comment les autres étaient habillés ?
Tu as déjà changé de place à minuit pour te rapprocher d’un crush ?
Tu as déjà inventé une résolution pendant qu’on faisait le tour de table ?
Tu as déjà coupé la musique en te connectant au Bluetooth par erreur ?
Tu as déjà mis une story en amis proches pour une seule personne ?
Tu as déjà envoyé tes vœux au mauvais groupe ?
Tu as déjà fait semblant de ne pas voir un message pour garder tes options de soirée ouvertes ?
Tu as déjà oublié chez qui tu avais laissé ton manteau ?
Tu as déjà filmé le feu d’artifice en mode selfie sans faire exprès ?
Tu as déjà demandé son prénom à quelqu’un après trois heures de discussion ?
Tu as déjà souhaité une bonne année à quelqu’un à qui tu ne voulais plus parler ?
Tu as déjà proposé un jeu sans connaître les règles ?
Tu as déjà annulé tous tes plans du 1er janvier avant même minuit ?
`).flat()
export const choices=lines(`
Minuit pile|Être dans un ascenseur avec ton ex|Être en visio avec ton patron
Le dernier morceau|Les Lacs du Connemara|Bande organisée
À 4 h du matin|Un kebab sur le trottoir|Des pâtes au beurre dans la cuisine
Premier SMS de l’année|Ton dernier brouillon envoyé à ton crush|Ta dernière recherche envoyée au groupe famille
Demain matin|Ranger seul tout l’appart|Raccompagner tout le monde en transports
Ton cadeau de janvier|Un mois sans payer de loyer|Un week-end tous frais payés avec tes potes
La photo officielle|La tête de ta carte d’identité|La tenue de ta photo de sixième
Ta résolution|Un mois sans TikTok|Un mois sans livraison de repas
Pendant un an|Arriver 40 minutes trop tôt partout|Devoir finir tous tes messages par « cordialement »
Le dernier invité|Ton prof principal de quatrième|Ton premier amour avec sa moitié
Premier jour de l’année|Brunch avec 20 personnes|Canapé jusqu’à 18 h
Le son de la soirée|Ton titre le plus écouté en boucle|La playlist de tes parents
Ta prochaine soirée|Thème mariage sans mariés|Thème entretien d’embauche
Pour rentrer|Une heure de marche avec tes potes|Un taxi avec un chauffeur qui te fait chanter
Ton superpouvoir|Annuler un message déjà lu|Revoir une soirée sous tous les angles
`)
export const deals=lines(`
Un chauffeur te ramène gratuitement toute l’année.|À chaque arrivée, il klaxonne jusqu’à ce que tu lui fasses un cœur.
Tu gagnes un an de concerts gratuits.|Tu dois y aller avec ton prof de sport du collège.
Tu peux effacer une photo de toi sur Internet.|Ta mère choisit ta photo de profil pendant un an.
Ton loyer est payé jusqu’au prochain réveillon.|Ta famille a un double des clés et passe sans prévenir.
Ton crush t’écrit à minuit.|Le groupe choisit ta réponse.
Tu ne feras plus jamais la vaisselle.|Tu dois appeler le serveur « papa » à chaque resto.
Tu peux revivre ta meilleure soirée.|Les autres voient tes pensées en sous-titres.
Tu reçois 500 € par mois.|Ton historique de recherche est lu au repas du dimanche.
Tu peux te téléporter chez toi après chaque soirée.|Tu arrives toujours au milieu du salon de tes parents avant de rentrer.
Tu gagnes un voyage à Tokyo.|C’est ton ex qui prépare ta valise.
Tu peux connaître l’avis de ton crush sur toi.|Ton crush reçoit une copie de tes notes de téléphone.
Tu as une place au premier rang pour tous tes matchs.|La caméra du stade te filme chaque fois que tu manges.
Tu n’as plus jamais de batterie faible.|Ta sonnerie est un vocal de toi à 4 h du matin, volume maximal.
Tu obtiens une semaine de congés en plus.|Chaque lundi, tu racontes ton week-end au micro devant toute la boîte.
Tu ne payes plus jamais le train.|Tu dois faire toutes les annonces en gare à chaque arrêt.
`)
export const skits=lines(`
Tu es le maire. Annonce très sérieusement la disparition de la dernière chips.|La mairie ouvre un numéro vert. Ne touchez pas aux miettes.|Nos pensées vont au guacamole, désormais seul.
Invente une excuse pour avoir raté minuit.|J’attendais que le four du studio affiche la bonne heure.|J’étais déjà en janvier dans un autre fuseau.
Fais parler le canapé après la soirée.|On avait dit six personnes. J’ai compté neuf fesses à gauche.|Celui qui a perdu ses clés, on peut négocier.
Vends les restes du buffet comme un plat étoilé.|Duo de chips souples sur son lit de serviette.|Réduction de pizza froide, parfum de lendemain.
Invente une résolution qui ne tiendra pas dix minutes.|Cette année je finis mes phrases sans dire genre.|Je ne touche plus à mon téléphone. Attends, il est quelle heure ?
Tu es chauffeur de taxi. Refuse poliment un trajet de 80 mètres.|Mon GPS vient de passer en mode piéton par respect pour vous.|Vous êtes arrivé avant que j’aie fini ma phrase.
Commente comme un match de foot la course vers la dernière part de pizza.|Il déborde côté croûte, il centre, personne à la sauce !|La main est flagrante. On demande la vidéo au groupe WhatsApp.
Fais un discours de mariage pour deux objets du salon.|Prise et chargeur, vous étiez faits pour vous brancher.|Cher plaid, le canapé te supporte depuis trois ans déjà.
Trouve un slogan pour un parfum qui sent la fin de soirée.|Dernier métro. Une fragrance qui vous passe sous le nez.|Eau de canapé. Demain, vous la porterez encore.
Tu présentes le journal de 20 h. Annonce que le Wi-Fi est revenu.|Les familles vont enfin pouvoir cesser de se parler.|La France respire. Douze stories viennent de partir en même temps.
`)
