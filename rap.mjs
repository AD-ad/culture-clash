import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
export const additions=JSON.parse(gunzipSync(readFileSync(new URL('./rap.json.gz',import.meta.url))))
export const context=new Map(additions.flat().map(([q,,,,,note,artist,id,type])=>[q,{note,artist,id,type}]))
const parse=s=>s.trim().split('\n').map(l=>l.split('|'))
export const underground=parse(`
Sur ADIBOU, qui partage l’affiche avec Jwles ?|8ruki|JMK$|NeS|Luther
Avec quel producteur Jwles a-t-il sorti Le Zin Dans La Maison ?|Mad Rey|Le Motel|Myth Syzer|Kosei
Lequel de ces titres figure sur Le Zin Dans La Maison ?|Falbala|ADIBOU|Joe Da Zin|RADIOMAN
En quelle année Mad Rey et Jwles ont-ils sorti Alcool & Soda ?|2023|2021|2022|2024
Qui invite Jwles sur Joe Da Zin ?|Mad Rey|JMK$|8ruki|Yvnnis
Qui partage le projet 8GANG avec 8ruki ?|JMK$|Jwles|La Fève|So La Lune
Combien de titres compte 8GANG à sa sortie ?|13|10|12|15
Quel projet de 8ruki est sorti en 2019 ?|Steam|8GANG|Lobby|ADIBOU
Qui a sorti le projet Le Zin & les Autres ?|Jwles|8ruki|Prince Waly|H JeuneCrack
Sous quel label Luther a-t-il sorti EXIT ?|Sublime|Don Dada|Le Zin Records|75e Session
Combien de morceaux sur EXIT de Luther à sa sortie ?|10|8|11|13
Lequel de ces projets est sorti le premier ?|ERRR de La Fève|GARÇON de Luther|24 de La Fève|merci de Wallace Cleaver
Quelle année pour la première version de GARÇON de Luther ?|2022|2020|2021|2023
Quel projet de La Fève est sorti fin 2023 ?|24|ERRR|KOLAF|BIGLAF
Qui a sorti ÇA VA ALLER en 2023 ?|NeS|Yvnnis|Wallace Cleaver|Rounhaa
Lequel de ces projets est signé Wallace Cleaver ?|merci|GARÇON|ERRR|Steam
Qui signe le single RADIOMAN en mars 2026 ?|Rounhaa|Luther|Jwles|NeS
Lequel est sorti en 2021 ?|8GANG|EXIT|Le Zin Dans La Maison|24
`)
export const classic=parse(`
Quel morceau ouvre Deux frères de PNL ?|Au DD|Autre monde|Chang|Blanka
Sur quel projet de PNL trouve-t-on Le monde ou rien ?|Le Monde Chico|Que la famille|Dans la légende|Deux frères
Sur quel album de PNL se trouve Onizuka ?|Dans la légende|Le Monde Chico|Deux frères|Que la famille
Quel projet PNL a-t-il sorti avant Le Monde Chico ?|Que la famille|Deux frères|Dans la légende|Le monde ou rien
Quel morceau de PNL a un clip tourné à Scampia, à Naples ?|Le monde ou rien|Au DD|Tempête|À l’ammoniaque
Quel album solo de Nekfeu est sorti en plein concert à Bercy en 2016 ?|Cyborg|Feu|Les Étoiles vagabondes|Expansion
Quel groupe a sorti Seine Zoo en 2013 ?|$-Crew|1995|L’Entourage|5 Majeur
Quel groupe a sorti Paris Sud Minute ?|1995|$-Crew|L’Entourage|La Rumeur
Sur quel disque de Nekfeu entends-tu le duo avec Damso, Tricheur ?|Les Étoiles vagabondes|Feu|Cyborg|Seine Zoo
Qui accompagne Nekfeu sur Princesse, sur Feu ?|Nemir|Népal|Alpha Wann|Hugo TSR
Quel est le titre complet du disque UMLA d’Alpha Wann ?|Une main lave l’autre|Une main lève l’autre|Un monde loin après|Une minute loin avant
Quel projet est sorti en 2020 sur Don Dada Records ?|don dada mixtape vol 1|Une main lave l’autre|Alph Lauren 3|Paris Sud Minute
Qui formait le duo 2Fingz ?|Népal et Doums|Népal et Nekfeu|Doums et Deen Burbigo|Alpha Wann et Nekfeu
Sur quel album posthume de Népal figure Sundance ?|Adios Bahamas|KKSHISENSE8|444 Nuits|444 Jours
Sur quel album de Damso trouve-t-on le titre Macarena ?|Ipséité|Batterie faible|Lithopédion|QALF
Quel album de Damso précède directement Lithopédion ?|Ipséité|QALF|Batterie faible|QALF infinity
Sur quel morceau de Booba entend-on à la fois Damso et Gato ?|Pinocchio|92i Veyron|DKR|Validée
Quel est le premier album solo de Booba ?|Temps mort|Panthéon|Ouest Side|Mauvais Œil
Quel album de Lunatic contient Pas l’temps pour les regrets ?|Mauvais Œil|Temps mort|Le Combat continue|Si Dieu veut…
Quel groupe a sorti Si Dieu veut… en 1997 ?|Fonky Family|IAM|113|Arsenik
Sur quel album de NTM figure La Fièvre ?|Paris sous les bombes|Authentik|Suprême NTM|1993… J’appuie sur la gâchette
Quel groupe a publié Quelques gouttes suffisent… ?|Ärsenik|La Cliqua|Ministère A.M.E.R.|Sniper
Qui a produit le morceau Les Princes de la ville du 113 ?|DJ Mehdi|DJ Cut Killer|DJ Premier|DJ Pone
Quel album d’IAM se termine sur Demain, c’est loin dans son édition originale ?|L’École du micro d’argent|Ombre est lumière|Revoir un printemps|Saison 5
Qui est l’autre voix du morceau Gravé dans la roche avec Aketo et Tunisiano au sein de Sniper ?|Blacko|Rim’K|Lino|Sat
Sur quelle mixtape de SCH trouve-t-on Champs-Élysées ?|A7|Rooftop|Autobahn|JVLIVS
Quel projet de SCH vient juste après la mixtape A7 ?|Anarchie|JVLIVS|Deo Favente|Rooftop
Qui ouvre Bande organisée avec le premier couplet ?|SCH|Jul|Naps|Kofs
Qui rappe sur Air Max avec Rim’K ?|Ninho|Niska|Kaaris|SCH
Sur quel album de Ninho se trouve La vie qu’on mène ?|Destin|Comme prévu|Jefe|NI
Lequel de ces projets de Ninho est sorti le premier ?|Comme prévu|M.I.L.S 2.0|Destin|Jefe
Quel rappeur partage le titre Médicament avec Niska ?|Booba|Ninho|Tiakola|Gradur
Sur quel album de Niska figure Réseaux ?|Commando|Zifukoro|Mr Sal|Le monde est méchant
Avec quel rappeur Kaaris a-t-il sorti le projet commun SVR ?|Kalash Criminel|Lacrim|Booba|Sofiane
Quel producteur est particulièrement associé au son d’Or noir de Kaaris ?|Therapy|Skread|Pedro Winter|DJ Mehdi
Qui a composé une grande partie de la musique des albums d’Orelsan et apparaît dans sa série documentaire ?|Skread|DJ Kore|DJ Mehdi|Pone
Sur quel album d’Orelsan figure RaelSan ?|Le Chant des sirènes|Perdu d’avance|La fête est finie|Civilisation
Quel duo joue son propre rôle dans la série Bloqués ?|Casseurs Flowters|Bigflo et Oli|PNL|Djadja et Dinaz
Quel rappeur invite Damso sur Vitrine ?|Vald|Lomepal|Niska|Orelsan
Sur quel album de Vald figure Désaccordé ?|XEU|Agartha|Ce monde est cruel|V
Quel duo a signé le projet commun Horizon vertical ?|Vald et Heuss L’Enfoiré|Gazo et Tiakola|Kaaris et Kalash Criminel|Ninho et Niska
Quelle rappeuse a sorti l’album Dans ma bulle en 2006 ?|Diam’s|Keny Arkana|Casey|Lady Laistee
`)
export const missions=[
 'Fais dire « j’avoue » à quelqu’un sans prononcer ces mots.',
 'Fais fredonner un générique à un autre joueur.',
 'Amène quelqu’un à te demander l’heure.',
 'Fais applaudir deux personnes en même temps.',
 'Fais dire le prénom du premier prof dont un pote se souvient.',
 'Fais raconter à quelqu’un son pire trajet en train.',
 'Fais imiter un animal à un pote sans donner le nom de l’animal.',
 'Fais corriger volontairement une fausse référence de rap par un pote.',
 'Fais proposer un nouveau nom au groupe WhatsApp de la soirée.',
 'Fais dire « c’est pas moi » à quelqu’un.',
 'Obtiens un check de deux personnes différentes.',
 'Fais épeler son prénom à un autre joueur.'
]

underground.push(...additions[0].map(x=>x.slice(0,5)))
classic.push(...additions[1].map(x=>x.slice(0,5)))
