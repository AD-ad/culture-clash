import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const catalogue=JSON.parse(gunzipSync(readFileSync(new URL('./pop.json.gz',import.meta.url))))
export const pop=catalogue.map((rows,k)=>rows.map(([t,a,y,b,u,z],i)=>{
 const tag=k?'Musique · Hot 100 US':'Cinéma · Titres US'
 const label=k?'En quelle année ce titre est-il entré au Hot 100 américain ?':'En quelle année ce film est-il sorti aux États-Unis ?'
 const answer=k?'« '+t+' » · '+a+' · Hot 100 en '+y:'« '+t+' » · '+a+' · '+y
 if(i%4===0||k===1&&i===661)return [tag,k?'Qui interprète le titre « '+t+' » ?':'Qui joue dans « '+t+' » ?',a,b,answer]
 if(i%4===1)return [tag,(k?'Lequel de ces titres est entré le premier au classement américain Hot 100 ?':'Quel film est sorti en premier aux États-Unis ?'),...(y<z?[t,u]:[u,t]),[t+' ('+y+')',u+' ('+z+')'].join(' · ')]
 if(i%4===2)return [tag,k?'Quel titre est interprété par '+a+' ?':'Dans quel film retrouve-t-on '+a+' ?',t,u,answer]
 return [tag,'« '+t+' » — '+label,String(y),String(z),answer]
}))
export const secrets=`Tu as déjà envoyé un message « par erreur » juste pour relancer quelqu’un ?
Tu as déjà coupé ta localisation en arrivant quelque part ?
Tu as déjà répété une dispute sous la douche et gagné cette fois ?
Tu as déjà promis « ça reste entre nous » avant de faire une capture d’écran ?
Tu as déjà eu un crush sur quelqu’un qui est là ce soir ?
Tu as déjà fait semblant de ne pas reconnaître un ancien date dans la rue ?
Tu as déjà supprimé une story parce qu’une personne précise l’avait enfin vue ?
Tu es déjà parti d’une soirée sans prévenir personne ?
Tu as déjà remis ton réveil juste pour finir un rêve ?
Tu as déjà menti sur le temps qu’il te restait avant d’arriver ?
Tu as déjà fouillé les abonnements de ton crush ?
Tu as déjà mis un rappel pour ne pas répondre trop vite ?
Tu as déjà donné un faux prénom en soirée ?
Tu as déjà attendu devant chez toi pour finir une chanson dans la voiture ?
Tu t’es déjà fait un faux appel pour quitter un date ?
Tu as déjà inventé un problème de réseau pour raccrocher ?
Tu as déjà dit « on se refait ça » en pensant exactement l’inverse ?
Tu as déjà regretté un message avant même qu’il soit marqué « distribué » ?
Tu as déjà fait lire un message à trois potes avant de l’envoyer ?
Tu as déjà envoyé une capture à la personne dont tu parlais ?
Tu as déjà laissé quelqu’un gagner pour pouvoir rentrer plus tôt ?
Tu as déjà prétexté un réveil à 6 h pour rester chez toi ?
Tu as déjà continué un date juste pour voir jusqu’où irait le malaise ?
Tu as déjà porté le même haut deux jours parce que personne ne t’avait vu ?
Tu as déjà fait un détour en espérant croiser quelqu’un ?
Tu as déjà eu le béguin pour le frère ou la sœur d’un pote ?
Tu as déjà confondu deux prénoms en plein date ?
Tu as déjà fait semblant d’avoir vu un film pour ne pas casser la discussion ?
Tu as déjà découvert un surnom gênant en voyant ton appel sur le téléphone d’un pote ?
Tu as déjà gardé le mot de passe Wi-Fi de ton ex plus longtemps que son numéro ?
Tu as déjà liké puis bloqué quelqu’un dans la panique ?
Tu as déjà pris ta douche en écoutant le même morceau en boucle ?
Tu as déjà annulé une sortie pour aller à une autre ?
Tu as déjà mangé le dessert de ton coloc puis racheté le même en douce ?
Tu as déjà demandé une photo de groupe uniquement pour te retrouver à côté de quelqu’un ?
Tu as déjà préparé une réponse cinglante trois jours après la dispute ?
Tu as déjà inventé une anecdote pour ne pas plomber l’ambiance ?
Tu as déjà vérifié qui avait vu ta story plus de cinq fois ?
Tu as déjà dit « j’ai plus de batterie » avec plus de 80 % ?
Tu as déjà changé de trottoir pour éviter une conversation ?
Tu as déjà rêvé d’un pote et eu du mal à le regarder le lendemain ?
Tu as déjà eu deux dates le même jour ?
Tu as déjà ri avant d’avoir compris la blague ?
Tu as déjà pris un taxi pour faire moins d’un kilomètre ?
Tu as déjà été jaloux d’un couple que tu faisais semblant de trouver ridicule ?
Tu as déjà utilisé un compte secondaire pour regarder une story ?
Tu as déjà fait passer un cadeau reçu pour un cadeau que tu avais acheté ?
Tu as déjà réécouté ton propre vocal juste pour rire à ta blague ?
Tu as déjà annoncé que tu étais en bas en étant encore en serviette ?
Tu as déjà fini la baguette sur le chemin du retour ?
Tu as déjà rêvé de quitter un groupe WhatsApp sans notification ?
Tu as déjà raconté une anecdote à la personne qui te l’avait racontée ?
Tu as déjà caché le nom d’un contact derrière un emoji ?
Tu as déjà écrit à un ex le jour de son anniversaire comme si c’était un hasard ?
Tu as déjà retrouvé quelqu’un sur les réseaux avec seulement un prénom et une ville ?
Tu as déjà gardé un vêtement de ton ex parce qu’il était vraiment trop bien ?
Tu as déjà commandé la même chose que ton date par peur de mal prononcer le plat ?
Tu as déjà dit qu’un plat était bon alors que tu le recrachais dans une serviette ?
Tu as déjà déclenché une alarme antivol sans avoir rien pris et quand même paniqué ?
Tu as déjà envoyé « t’es où ? » alors que tu voyais très bien la personne ?
Tu as déjà prétendu ne pas avoir entendu une question pour gagner du temps ?
Tu as déjà regardé la fin d’une série sans la personne avec qui tu l’avais commencée ?
Tu as déjà regretté de t’être proposé pour organiser une soirée ?
Tu as déjà piqué des frites après avoir dit « non, j’ai pas faim » ?
Tu as déjà changé ton ordre de passage au karaoké après avoir entendu le chanteur précédent ?
Tu as déjà dit « je te raconterai » en espérant qu’on oublie ?
Tu as déjà vécu un premier date qui a duré moins de quinze minutes ?
Tu as déjà acheté un truc juste pour pouvoir aller aux toilettes ?
Tu as déjà inventé un anniversaire pour avoir un dessert gratuit ?
Tu as déjà dit « bon week-end » à quelqu’un un mardi ?
Tu as déjà attrapé ton téléphone pour regarder l’heure puis oublié de regarder l’heure ?
Tu as déjà menti sur ton signe astro pour éviter un débat ?
Tu as déjà fait semblant de dormir pour ne pas laisser ta place côté fenêtre ?
Tu as déjà fait durer un câlin parce que tu ne savais pas quoi dire ?
Tu as déjà effacé un message puis espéré qu’on te demande ce qu’il disait ?
Tu as déjà regretté une coupe de cheveux avant même que le coiffeur ait fini ?
Tu as déjà utilisé le même surnom pour deux crushs ?
Tu as déjà fait une pause dans une soirée juste pour caresser le chat ?
Tu as déjà prétendu être fan d’un artiste pour impressionner quelqu’un ?
Tu as déjà reçu un « on peut parler ? » et repassé toute ta vie en accéléré ?`.split('\n')
