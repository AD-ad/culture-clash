const rows=s=>s.trim().split('\n').map(l=>l.split('|'))
const cinema=rows(`
Dans Le Dîner de cons, avec quoi Pignon construit-il ses maquettes ?|Des allumettes|Des cure-dents
Quel métier exerce Pignon dans Le Dîner de cons ?|Comptable|Architecte
Qui joue Driss dans Intouchables ?|Omar Sy|Ramzy Bedia
Dans Intouchables, pourquoi Driss vient-il au départ à l’entretien ?|Pour faire signer un papier|Pour demander une avance
Dans La Haine, qui répète « C’est à moi que tu parles ? » devant une glace ?|Vinz|Saïd
La Haine est tourné principalement…|En noir et blanc|En couleur
Dans Les Visiteurs, comment s’appelle le fidèle écuyer de Godefroy ?|Jacquouille|Perceval
Quel acteur joue Godefroy de Montmirail ?|Jean Reno|Gérard Depardieu
Dans Les Visiteurs, que prennent les deux voyageurs pour un engin du diable ?|Une camionnette de La Poste|Une rame de métro
Dans Mission Cléopâtre, qui doit construire le palais en trois mois ?|Numérobis|Amonbofis
Quel est le métier d’Otis dans Mission Cléopâtre ?|Scribe|Druide
Dans Mission Cléopâtre, qui casse le nez du Sphinx ?|Obélix|Astérix
Qui réalise Astérix et Obélix, Mission Cléopâtre ?|Alain Chabat|Jamel Debbouze
Dans Taxi, quelle voiture blanche Daniel conduit-il ?|Une Peugeot 406|Une Renault Laguna
Dans quelle ville se déroule le premier Taxi ?|Marseille|Nice
Dans Taxi, quel métier fait Daniel avant de conduire son taxi ?|Livreur de pizzas|Moniteur d’auto-école
Dans Bienvenue chez les Ch’tis, où Philippe est-il muté ?|À Bergues|À Lens
Pour qui travaille Philippe dans Bienvenue chez les Ch’tis ?|La Poste|La SNCF
Dans quel quartier de Paris travaille Amélie Poulain ?|Montmartre|Belleville
Dans Amélie Poulain, que collectionne Nino dans les Photomatons ?|Des photos déchirées|Des pièces oubliées
Quel objet du jardin du père d’Amélie Poulain fait le tour du monde ?|Un nain de jardin|Un flamant rose
Dans Les Bronzés font du ski, où Jean-Claude Dusse reste-t-il coincé ?|Sur un télésiège|Dans un sauna
Quel acteur joue Jean-Claude Dusse ?|Michel Blanc|Christian Clavier
Dans Le Père Noël est une ordure, quelle association répond au téléphone ?|SOS Détresse Amitié|Les Copains de Noël
Dans La Cité de la peur, avec quoi le tueur s’attaque-t-il aux projectionnistes ?|Une faucille et un marteau|Une perceuse et une scie
Quelle danse Alain Chabat et Gérard Darmon exécutent-ils à Cannes dans La Cité de la peur ?|La Carioca|La Macarena
Dans quel film un acteur vomit-il dès qu’il est content ?|La Cité de la peur|Les Trois Frères
Quel est le vrai nom de l’agent OSS 117 dans les films avec Jean Dujardin ?|Hubert Bonisseur de La Bath|Hubert de Montmirail
Dans quel pays OSS 117 enquête-t-il dans Le Caire, nid d’espions ?|En Égypte|Au Maroc
Dans Brice de Nice, qu’attend Brice sur la plage ?|La vague parfaite|Un bateau de croisière
De quelle couleur est le t-shirt de Brice de Nice ?|Jaune|Orange
Dans Les Choristes, comment s’appelle l’internat ?|Le Fond de l’étang|Les Hauts de la colline
Qui joue le surveillant Clément Mathieu dans Les Choristes ?|Gérard Jugnot|Kad Merad
Dans Le Grand Bain, dans quelle discipline les gars se lancent-ils ?|La natation synchronisée|Le plongeon
Dans Le Sens de la fête, quel événement Max organise-t-il ?|Un mariage|Un gala de boxe
Dans Le Prénom, quel prénom Vincent annonce-t-il à table pour provoquer ses proches ?|Adolphe|Napoléon
Dans Un p’tit truc en plus, le père et le fils cherchent à échapper à qui ?|À la police|À des journalistes
Qui a réalisé Un p’tit truc en plus ?|Artus|Franck Dubosc
Dans Babysitting, comment les parents découvrent-ils ce qui s’est passé chez eux ?|Grâce à une caméra|Grâce à un journal intime
Dans Alibi.com, que vend l’entreprise de Greg ?|Des excuses sur mesure|Des faux abonnés
Dans Les Tuche, comment la famille devient-elle riche ?|Elle gagne au loto|Elle hérite d’un château
Où les Tuche s’installent-ils dans le premier film ?|À Monaco|À Saint-Tropez
Quel plat Jeff Tuche réclame-t-il à longueur de temps ?|Des frites|Des crêpes
Dans Camping, comment s’appelle le camping de Patrick Chirac ?|Les Flots Bleus|Les Pins Dorés
Dans La Grande Vadrouille, quel métier exerce le personnage de Louis de Funès ?|Chef d’orchestre|Peintre en bâtiment
Dans Le Corniaud, quelle petite voiture est pulvérisée au début du film ?|Une 2 CV|Une Twingo
Dans quel film Louis de Funès joue-t-il le maréchal des logis-chef Cruchot ?|Le Gendarme de Saint-Tropez|L’Aile ou la Cuisse
Dans L’Aile ou la Cuisse, que note Charles Duchemin dans son guide ?|Les restaurants|Les campings
Dans La Boum, qu’est-ce que Mathieu pose sur les oreilles de Vic pendant la fête ?|Un casque audio|Des cache-oreilles
Quel métier exerce le père de la famille dans La Famille Bélier ?|Agriculteur|Boulanger
Dans La Famille Bélier, quel talent découvre-t-on chez Paula ?|Le chant|Le dessin
Dans Le Fabuleux Destin d’Amélie Poulain, où Amélie travaille-t-elle ?|Au Café des Deux Moulins|Au Café de Flore
Dans Le Grand Bleu, quel sport pratiquent Jacques et Enzo ?|L’apnée|La voile
Dans Le Chant du loup, où travaille le personnage surnommé « l’Oreille d’or » ?|Dans un sous-marin|Dans une tour de contrôle
Dans BAC Nord, dans quelle ville patrouillent les trois policiers ?|Marseille|Paris
Dans Anatomie d’une chute, comment s’appelle le chien de la famille ?|Snoop|Django
Qui joue Edmond Dantès dans Le Comte de Monte-Cristo sorti en 2024 ?|Pierre Niney|François Civil
Dans L’Amour ouf, quel duo joue Jackie et Clotaire adultes ?|Adèle Exarchopoulos et François Civil|Marion Cotillard et Guillaume Canet
Dans Jeanne du Barry, qui joue Louis XV ?|Johnny Depp|Vincent Cassel
Dans Le Cinquième Élément, quel est le métier de Korben Dallas quand Leeloo lui tombe dessus ?|Chauffeur de taxi|Livreur de sushis
Dans Ratatouille, quel est le prénom du rat qui veut devenir chef à Paris ?|Rémy|Émile
Dans Kirikou et la Sorcière, comment s’appelle la sorcière ?|Karaba|Kirikara
Dans Astérix et Obélix aux Jeux olympiques, qui joue Jules César ?|Alain Delon|Christian Clavier
Dans RRRrrrr!!!, quel prénom porte presque toute la tribu des Cheveux Propres ?|Pierre|Paul
Dans Didier, en quoi le chien se transforme-t-il ?|En homme|En chat
Qui joue les deux laveurs de vitres dans La Tour Montparnasse infernale ?|Éric et Ramzy|Kad et Olivier
Dans Les Trois Frères, quel trio incarne les frères Latour ?|Les Inconnus|Les Nuls
Dans La Vérité si je mens !, dans quel secteur Eddie se lance-t-il ?|Le textile|La restauration
Dans Camping, qui joue Patrick Chirac ?|Franck Dubosc|Gad Elmaleh
Dans Qu’est-ce qu’on a fait au Bon Dieu ?, combien de filles ont les Verneuil ?|Quatre|Six
Dans Nos jours heureux, que dirige Vincent pendant l’été ?|Une colo|Un camping
Dans Les Petits Mouchoirs, où la bande passe-t-elle ses vacances ?|Au Cap Ferret|À Deauville
Dans LOL, qui joue la mère de Lola dans la version française ?|Sophie Marceau|Vanessa Paradis
Dans Le Visiteur du futur, que tente d’empêcher le voyageur temporel ?|Une catastrophe nucléaire|Une invasion de zombies au lycée
Dans La Flamme, quel métier exerce Marc ?|Pilote de ligne|Moniteur de plongée
Dans Kaamelott, quel chevalier est inséparable de Karadoc ?|Perceval|Lancelot
Dans Bref, qui raconte sa vie à toute vitesse ?|Kyan Khojandi|Jonathan Cohen
Dans H, dans quel lieu travaille la bande de Jamel, Aymé et Sabri ?|Un hôpital|Un hôtel
Dans Lupin, quel héros des livres de Maurice Leblanc inspire Assane Diop ?|Arsène Lupin|Rouletabille
Dans Family Business, quel commerce familial les Hazan veulent-ils reconvertir ?|Une boucherie|Une pharmacie
`)
const music=rows(`
Sur quel monument PNL a-t-il tourné le clip d’Au DD ?|La tour Eiffel|L’Arc de triomphe
Quels sont les deux frères de PNL ?|Ademo et N.O.S|Lefa et Black M
Quel rappeur signe ses apparitions en faisant un signe avec ses deux mains pour écrire son nom ?|Jul|SCH
Quel collectif marseillais a sorti Bande organisée ?|13 Organisé|Le Classico organisé
Quel rappeur marseillais a lancé le label D’or et de platine ?|Jul|SCH
Dans quel groupe Nekfeu rappait-il aux côtés de Sneazzy ?|1995|113
Quel rappeur a sorti la trilogie d’albums JVLIVS ?|SCH|Naps
Quels rappeurs forment le duo Casseurs Flowters ?|Orelsan et Gringe|Bigflo et Oli
Quel rappeur est le frère du réalisateur Clément Cotentin ?|Orelsan|Vald
Dans quelle ville Bigflo et Oli ont-ils grandi ?|Toulouse|Nantes
Qui chante avec Vianney sur La Même ?|Gims|Soprano
Avec qui Angèle chante-t-elle Tout oublier ?|Roméo Elvis|Damso
Quel album réunit les voix de Ninho et Niska en 2024 ?|GOAT|Deux frères
Quel artiste entend-on avec Orelsan sur La pluie ?|Stromae|Vianney
Qui chante Balance ton quoi ?|Angèle|Clara Luciani
Quel rappeur a fait équipe avec Heuss L’Enfoiré sur Moulaga ?|Jul|Gradur
Quel groupe réunit notamment Black M, Lefa et Gims ?|Sexion d’Assaut|Sniper
Dans quel groupe JoeyStarr et Kool Shen rappaient-ils ensemble ?|Suprême NTM|IAM
Quel groupe marseillais réunit Akhenaton et Shurik’n ?|IAM|Fonky Family
Qui a composé la musique du film Le Fabuleux Destin d’Amélie Poulain ?|Yann Tiersen|DJ Snake
Quel duo français se cachait derrière deux casques de robots ?|Daft Punk|Justice
Quel duo français a fait d’une grande croix lumineuse sa signature sur scène ?|Justice|Air
Qui chante sur Get Lucky de Daft Punk ?|Pharrell Williams|Bruno Mars
Quel artiste français a collaboré avec Sia sur Titanium ?|David Guetta|Bob Sinclar
Quel album est signé IAM ?|L’École du micro d’argent|Mauvais Œil
Quel rappeur est surnommé le Duc de Boulogne ?|Booba|Rohff
Qui formait le duo Lunatic avec Booba ?|Ali|Kaaris
Quel rappeur a lancé la série de freestyles Rentre dans le Cercle ?|Fianso|Niska
Quel duo a enregistré le projet La Mélo est Gangx ?|Gazo et Tiakola|Ninho et Niska
De quel groupe Tiakola faisait-il partie avant sa carrière solo ?|4Keus|Psy 4 de la Rime
Dans quel groupe Soprano rappait-il avec Alonzo ?|Psy 4 de la Rime|113
Quel rappeur belge a sorti Ipséité ?|Damso|Hamza
Qui a sorti l’album QALF ?|Damso|SCH
Quel rappeur français a signé les albums Feu et Cyborg ?|Nekfeu|Lomepal
Sur quel album de PNL trouve-t-on Au DD ?|Deux frères|Dans la légende
Quel rappeur a sorti l’album Civilisation ?|Orelsan|Nekfeu
Qui se cache derrière l’album Carré sorti en 2023 ?|Werenoi|Gazo
Qui a sorti l’album Mélo en 2022 ?|Tiakola|Franglish
Qui a sorti l’album Flip en 2017 ?|Lomepal|Vald
Quel instrument accompagne souvent les chansons de Zaho de Sagazan sur scène ?|Le piano|Le banjo
Qui a chanté Pour que tu m’aimes encore à l’origine ?|Céline Dion|Lara Fabian
Qui a écrit Pour que tu m’aimes encore pour Céline Dion ?|Jean-Jacques Goldman|Pascal Obispo
Quelle chanteuse a joué dans La Famille Bélier ?|Louane|Jenifer
Quelle chanteuse jouait le rôle d’Esméralda dans la troupe originale de Notre-Dame de Paris ?|Hélène Ségara|Lara Fabian
Qui a gagné la toute première saison française de Star Academy ?|Jenifer|Nolwenn Leroy
Qui est le père de la chanteuse et comédienne Charlotte Gainsbourg ?|Serge Gainsbourg|Jacques Dutronc
Quel chanteur est surnommé le Taulier ?|Johnny Hallyday|Michel Sardou
Quel duo chante Sous le vent ?|Garou et Céline Dion|Florent Pagny et Lara Fabian
Qui chante Ramenez la coupe à la maison après la victoire des Bleus en 2018 ?|Vegedream|Magic System
Quel artiste a sorti Sapés comme jamais avec Niska ?|Gims|Black M
`)
const hits=rows(`
Djadja|Aya Nakamura|Wejdene
Copines|Aya Nakamura|Shay
Anissa|Wejdene|Eva
La Kiffance|Naps|Jul
Jefe|Ninho|Niska
Réseaux|Niska|Ninho
DIE|Gazo|Koba LaD
Chocolat|Lartiste|Soprano
Basique|Orelsan|Vald
Désaccordé|Vald|Lomepal
Yeux disent|Lomepal|Nekfeu
On verra|Nekfeu|Orelsan
Macarena|Damso|Hamza
Mwaka Moon|Kalash|Niska
Tchikita|Jul|Naps
Le monde ou rien|PNL|Djadja et Dinaz
À l’ammoniaque|PNL|Lunatic
Champs-Élysées|SCH|Jul
Boulbi|Booba|Kaaris
Zoo|Kaaris|Gradur
J’pète les plombs|Disiz la Peste|Doc Gynéco
La Boulette|Diam’s|Kenza Farah
Confessions nocturnes|Diam’s et Vitaa|Shy’m et Amel Bent
Ma Benz|Suprême NTM|IAM
Je danse le mia|IAM|113
Les Princes de la ville|113|Sniper
Gravé dans la roche|Sniper|Fonky Family
Caroline|MC Solaar|Oxmo Puccino
Laisse pas traîner ton fils|Suprême NTM|IAM
Lettre à une femme|Ninho|Soprano
La vie qu’on mène|Ninho|Maes
Bella|Gims|Kendji Girac
Sur ma route|Black M|Soprano
Cosmo|Soprano|Black M
Avant qu’elle parte|Sexion d’Assaut|Psy 4 de la Rime
J’fais mes affaires|Djadja et Dinaz|PNL
Alors on danse|Stromae|Gims
Papaoutai|Stromae|Corneille
La grenade|Clara Luciani|Angèle
La symphonie des éclairs|Zaho de Sagazan|Pomme
Dernière danse (2013)|Indila|Tal
Je veux|Zaz|Joyce Jonathan
Jour 1|Louane|Jenifer
Le sens de la vie|Tal|Amel Bent
Ma philosophie|Amel Bent|Vitaa
Désenchantée, la version de 1991|Mylène Farmer|Vanessa Paradis
Joe le taxi|Vanessa Paradis|France Gall
Ella, elle l’a|France Gall|Véronique Sanson
Résiste|France Gall|Françoise Hardy
Les Lacs du Connemara|Michel Sardou|Michel Berger
Quand la musique est bonne|Jean-Jacques Goldman|Francis Cabrel
Les Démons de minuit|Images|Début de soirée
Nuit de folie|Début de soirée|Images
L’Aventurier|Indochine|Téléphone
Un autre monde|Téléphone|Indochine
J’t’emmène au vent|Louise Attaque|Tryo
Désolé pour hier soir|Tryo|Louise Attaque
Tomber la chemise|Zebda|Manau
La Tribu de Dana|Manau|Zebda
Femme Like U|K.Maro|Tragédie
Hey Oh|Tragédie|Kyo
Dernière danse (2003)|Kyo|Indochine
Fous ta cagoule|Fatal Bazooka|Les Inconnus
Les Bêtises|Sabine Paturel|Jeanne Mas
La Bohème|Charles Aznavour|Jacques Brel
Ne me quitte pas, la version originale|Jacques Brel|Charles Aznavour
La Vie en rose|Édith Piaf|Dalida
Mistral gagnant|Renaud|Francis Cabrel
La Corrida|Francis Cabrel|Renaud
Allumer le feu|Johnny Hallyday|Florent Pagny
Les Sunlights des tropiques|Gilbert Montagné|Claude François
Alexandrie Alexandra|Claude François|Joe Dassin
Quand on arrive en ville, dans Starmania|Daniel Balavoine et Nanette Workman|Michel Berger et France Gall
La Salsa du démon|Le Grand Orchestre du Splendid|Les Forbans
Le Jerk|Thierry Hazard|Patrick Bruel
Voyage, voyage|Desireless|Jeanne Mas
Marcia Baïla|Les Rita Mitsouko|Niagara
Le Chanteur|Daniel Balavoine|Michel Berger
Sensualité|Axelle Red|Zazie
Moi… Lolita|Alizée|Lorie
Sur un air latino|Lorie|Alizée
Clandestino|Manu Chao|Renaud
Alors regarde|Patrick Bruel|Pascal Obispo
En apesanteur|Calogero|Florent Pagny
Le Chemin|Kyo et Sita|Superbus et Mika
Butterfly|Superbus|Kyo
L’Enfer|Stromae|Vianney
Bruxelles je t’aime|Angèle|Pomme
Beau-papa|Vianney|Claudio Capéo
Un homme debout|Claudio Capéo|Kendji Girac
Andalouse|Kendji Girac|Amir
J’ai cherché|Amir|Vianney
Un jour au mauvais endroit|Calogero|Florent Pagny
Sans contrefaçon|Mylène Farmer|Lorie
One More Time|Daft Punk|Justice
D.A.N.C.E.|Justice|Daft Punk
Lady (Hear Me Tonight)|Modjo|Stardust
Music Sounds Better with You|Stardust|Modjo
Lean On|Major Lazer et DJ Snake|Justice et David Guetta
Au soleil|Jenifer|Lorie
`)
const deck=(tag,data)=>data.map(([q,a,b])=>[tag,q,a,b,''])
export const fr=[deck('Ciné & séries · France',cinema),[
 ...deck('Scène francophone',music),
 ...deck('Le bon artiste',hits.map(([t,a,b],i)=>[['Qui chante « ','Qui a sorti « ','Tu entends « '][i%3]+t+' »'+(i%3===2?' à la radio. Qui écoute-t-on ?':' ?'),a,b]))
]]
// Les entrées rap de la sélection musicale utilisent le paquet expert.
export const rapSlots=new Set(fr[1].filter((_,i)=>i<10||i===12||i===13||(i>=15&&i<=18)||(i>=24&&i<=38)||i===48||i===49||(i>=53&&i<=85)))
