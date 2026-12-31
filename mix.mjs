import * as eve from './fete.mjs'
import {underground,classic,missions,context} from './rap.mjs'
import {fr,rapSlots} from './france.mjs'
import {pop,secrets} from './apero.mjs'
import {randomInt,randomUUID} from 'node:crypto'
import {pools,packs,dilemmas,performances,extraVotes,riddles} from './banque.mjs'
import {cards} from './toast.mjs'
const rooms=new Map()
export const choices=[
 ['Un an sans musique','Un an sans séries'],['Montrer tes recherches','Lire tes brouillons'],['Revis ton premier date','Refais ton premier oral'],
 ['Dîner avec ton ex','Partir avec ton boss'],['Voir le futur','Rejouer une journée'],['Avoir toujours 1 h d’avance','Toujours 15 min de retard'],
 ['Riche mais célèbre','Anonyme et tranquille'],['Avoir un rire de klaxon','Éternuer des confettis'],['Vivre sur un bateau','Vivre dans un train'],
 ['Savoir qui te ment','Mentir sans être grillé'],['Concert au premier rang','After avec les artistes'],['Perdre toutes tes photos','Perdre toutes tes playlists'],
 ['Se marier à Vegas','Partir seul à Bali'],['Avoir ton propre resto','Avoir ta propre boîte de nuit'],['Gagner un débat','Gagner un karaoké'],
 ['Parler toutes les langues','Savoir jouer de tout'],['Jamais de dessert','Jamais de frites'],['Une villa à dix','Un studio solo'],
 ['Connaître ton futur salaire','Connaître ton prochain amour'],['Un tatouage choisi par tes potes','Une coupe choisie par ton ex']
]
const sketches=[
 ['Un verre quitte une paille. Quelle est sa phrase de rupture ?', 'Tu me pompes toute mon énergie.', 'J’ai besoin de voir d’autres verres.'],
 ['Ton réveil démissionne. Qu’est-ce qu’il te dit ?', 'Ça fait six ans que tu repousses notre rendez-vous.', 'Je pars. J’en ai marre de me faire taper dessus à 7 h.'],
 ['Ton frigo te surprend à 3 h du matin. Il te dit quoi ?', 'Toujours rien de neuf depuis ta visite de 2 h 52.', 'Ferme la porte, je chauffe le quartier.'],
 ['Invente une excuse pour avoir raté ton propre mariage.', 'J’ai mis « intéressé » sur l’événement, pas « je participe ».', 'Le GPS a reconnu l’adresse et a fait demi-tour.'],
 ['Ton téléphone affiche 1 %. Quel est son dernier message ?', 'Dis à mon chargeur que je l’ai attendu.', 'J’ai effacé ton dernier vocal. Tu me remercieras demain.'],
 ['Une chaussette seule dépose un avis sur la machine à laver.', 'Entrées à deux. Sortie seule. Une étoile.', 'Très bon essorage, mais je cherche encore ma moitié.'],
 ['Comment un GPS à bout de nerfs annonce un détour ?', 'Tu sais quoi ? Vas-y au feeling.', 'À la prochaine sortie, dépose-moi.'],
 ['Un pigeon laisse un avis sur ta terrasse.', 'Excellent pain, accueil hostile.', 'Belle vue. Le propriétaire n’a pas aimé ma fresque.']
]
const duels=[
 'Vends le téléphone de ton adversaire comme si c’était une relique historique.',
 'Imite la personne qui essaie de rentrer en boîte avec sa carte Vitale.',
 'Fais une déclaration d’amour à la dernière chose que tu as mangée.',
 'Improvise une excuse pour avoir oublié ton propre mariage.',
 'Présente ton adversaire comme la star d’une émission de télé-réalité.',
 'Fais une pub de parfum avec un objet sur la table.',
 'Invente le pire premier message à envoyer sur une appli de rencontre.',
 'Prends ta voix la plus grave. Annonce la soirée comme un film d’horreur.',
 'Imite le GPS qui a perdu patience après trois sorties ratées.',
 'Rapporte la météo de demain comme si c’était une finale de Coupe du monde.',
 'Défends les chaussettes en claquettes devant un tribunal.',
 'Convaincs tes potes de bosser dimanche. Invente un avantage absurde.',
 'Donne ton discours de remerciement pour le prix de la pire mauvaise foi.',
 'Invente une théorie du complot sur un objet dans la pièce.',
 'Fais la pire demande en mariage possible en dix mots.',
 'Choisis deux objets sur la table. Fais parler le premier pour expliquer pourquoi il quitte le second. Exemple : « Fourchette, je te quitte. Tu me piques mes frites. »'
]
const dares=[
 'fais l’annonce SNCF du dernier train pour ton canapé','mime un videur qui recale une mouche','invente le slogan du kebab de la table','vends la dernière chips aux enchères','fais le commentaire sportif de quelqu’un qui ouvre une bouteille d’eau','chante « le Wi-Fi ne marche plus » comme à l’opéra','donne une étoile au canapé et explique pourquoi','imite un GPS qui vient de se faire larguer','annonce le prix de la pire excuse de la soirée','fais la pub d’un parfum qui sent le métro','présente ton voisin comme un candidat de Koh-Lanta','propose un nom de groupe de rap pour la table','fais le bruit de ton démarrage le lundi matin','donne ton avis sur la déco comme dans D&CO','mime un candidat de Fort Boyard face à une araignée','invente un titre de chanson sur ce qu’il reste à manger','imite ton voisin de gauche','chante le nom de ta ville comme en finale de la Star Ac’','raconte ton dernier fou rire','fais une déclaration à une chaise','mime ton métier de rêve','imite le réveil de demain matin','invente une devise pour la table','vends ton verre comme un objet de luxe','invente un surnom pour chaque voisin','fais un toast en trois mots','avoue ton pire achat','présente la soirée comme un match de foot','fais ta meilleure imitation de GPS','invente un titre de film sur la soirée','mime ton emoji préféré','imite ta voix au téléphone avec ton boss','raconte ta pire coupe de cheveux','explique ton dernier retard en rappant','mime ton dernier message','décris ton voisin en trois compliments'
]
const facts=[
 ['Le 93, c’est le Val-de-Marne.',0,'Le 93, c’est la Seine-Saint-Denis. Le Val-de-Marne, c’est le 94.'],
 ['Le Stade de France se trouve à Paris intra-muros.',0,'Il est à Saint-Denis.'],
 ['Une douzaine d’huîtres et une demi-douzaine, ça fait 18 huîtres.',1,'12 + 6 = 18.'],
 ['Un TGV qui file à 300 km/h parcourt 5 km en une minute.',1,'300 km divisés par 60 minutes donnent 5 km par minute.'],
 ['Au Monopoly classique, on touche de l’argent en passant par la case Départ.',1,'Même sans s’arrêter dessus.'],
 ['À Paris, il existe un 21e arrondissement municipal.',0,'La numérotation s’arrête à 20.'],
 ['Une partie de pétanque classique se gagne en 21 points.',0,'C’est 13 points.'],
 ['Brest est plus à l’ouest que Rennes.',1,'Brest se trouve à la pointe de la Bretagne.'],
 ['Une quinte au poker, c’est cinq cartes de la même couleur, même dans le désordre.',0,'Il faut cinq valeurs qui se suivent.'],
 ['Si tu dépasses le deuxième d’une course, tu passes premier.',0,'Tu prends sa place. Tu es deuxième.'],
 ['Les pieuvres ont trois cœurs.',1,'Deux irriguent les branchies, le troisième le reste du corps.'],
 ['La capitale de l’Australie est Sydney.',0,'C’est Canberra.'],['Un carré a quatre axes de symétrie.',1,'Deux diagonales, une verticale et une horizontale.'],
 ['Un kilomètre carré fait 1 000 mètres carrés.',0,'1 000 × 1 000 = 1 million.'],['Les dauphins sont des poissons.',0,'Ce sont des mammifères.'],
 ['Un hexagone a huit côtés.',0,'Il en a six.'],['Le symbole chimique de l’or est Au.',1,'Au vient du latin aurum.'],
 ['Un jeu classique de 52 cartes contient 12 figures.',1,'Quatre rois, quatre dames et quatre valets.'],
 ['Le cœur d’un humain adulte a trois cavités.',0,'Il en a quatre.'],['Il y a 9 000 secondes dans 2 h 30.',1,'150 minutes multipliées par 60.'],
 ['Un milliard de secondes dure plus de 30 ans.',1,'Environ 31,7 ans.'],['Le son se propage dans le vide.',0,'Il lui faut un milieu matériel.'],
 ['L’Islande a une frontière terrestre avec la Norvège.',0,'L’Islande est une île.'],['Mercure est la planète la plus proche du Soleil.',1,'Vénus arrive en deuxième.'],
 ['Un dé classique a 12 arêtes.',1,'Quatre en haut, quatre en bas, quatre verticales.'],['Le double de 25 % de 80 vaut 20.',0,'25 % de 80 vaut 20. Le double vaut 40.']
]
const allVotes=[...cards,...extraVotes]
function shuffle(a){let b=a.slice();return a.map(()=>b.splice(randomInt(b.length),1)[0])}
function need(ok,msg='Action indisponible'){if(!ok)throw Error(msg)}
function draw(r,key,items){
 if(!r.bags[key]?.length)r.bags[key]=shuffle(items)
 return r.bags[key].pop()
}
const events={
 double:['Jackpot','Les points de cette manche comptent double.'],
 solo:['Dernier debout','Si tu gagnes seul, gagne 2 points de plus.'],
 comeback:['Remontada','En bas du classement ? Si tu gagnes, ajoute 2 points.'],
 reverse:['Rembobinage','Rejoue les symboles en sens inverse, du dernier au premier.'],
 minority:['À contre-courant','Le camp minoritaire gagne. Si tout le monde est d’accord, personne ne marque.'],
 speedy:['Coup de feu','Seulement 25 secondes pour toute la table.'],
 blind:['Dans le noir','Les scores de ce tour restent cachés jusqu’au prochain verdict.']
}
function setup(r){
 const ids=shuffle(r.p.map((p,i)=>i))
 if(r.demo){ids.splice(ids.indexOf(0),1);ids.unshift(0)}
 r.offset=randomInt(ids.length);r.teams=[]
 while(ids.length)r.teams.push({members:ids.splice(0,2),progress:0})
 r.duellists=[]
 r.spy=r.demo?null:{id:shuffle(r.p.map((_,i)=>i))[0],task:draw(r,'missions',missions),done:null}
 r.server=undefined
 surprises(r)
}
function surprises(r){
 const opts=shuffle(['double','solo','comeback','speedy','blind'])
 r.surprises={}
 const slots=shuffle(r.queue.map((_,i)=>i+1).slice(1).filter(n=>r.queue[n-1]!=='secret'))
 const special=slots.find(n=>['memory','deal'].includes(r.queue[n-1]))
 if(special){slots.splice(slots.indexOf(special),1);slots.unshift(special)}
 for(const n of slots.slice(0,3)){
  if(n===special){r.surprises[n]=r.queue[n-1]==='deal'?'minority':'reverse';continue}
  const i=opts.findIndex(x=>x!=='speedy'||!['duel','custom'].includes(r.queue[n-1]))
  if(i>=0)r.surprises[n]=opts.splice(i,1)[0]
  else r.surprises[n]='blind'
 }
}
function pact(r,me){
 if(!r.teams||r.phase==='lobby')return null
 const group=r.teams.find(g=>g.members.includes(me))
 if(!group)return null
 const partner=group.members.find(i=>i!==me)
 const other=r.p[partner]
 const opts={rap:r.card?.opts,film:r.card?.opts,song:r.card?.opts,deal:['Je refuse','J’accepte'],read:r.card?.opts,fact:['Faux','Vrai'],steal:['Je partage','Je vole']}[r.card?.kind]
 const can=r.phase==='play'&&other&&!other.left&&opts
 return {opts:can||null,received:can&&Number.isInteger(other.signal)?opts[other.signal]:null,sent:can&&Number.isInteger(r.p[me].signal)?opts[r.p[me].signal]:null,partner:partner??null,progress:group.progress,goal:partner==null?2:1,success:group.progress>=(partner==null?2:1)}
}
function transfer(r,from,to,count=from.bank){
 from.bank-=count
 if(to!==from)from.given+=count
 to.taken+=count
 r.transfers.push({from:from.name,to:to.name,count})
}
function finish(r){
 r.phase='end';r.until=0
 if(r.spy?.done==='won')r.p[r.spy.id].score+=2
 if(r.spy?.done==='caught'){r.p[r.spy.by].score+=2;r.p[r.spy.id].score--}
 for(const g of r.teams){
  g.bonus=g.progress>=(g.members.length===1?2:1)?2:0
  for(const i of g.members)r.p[i].score+=g.bonus
 }
 for(const g of r.teams)g.score=g.members.reduce((n,i)=>n+r.p[i].score,0)
 for(const p of r.p){
  const rank=1+r.p.filter(x=>!x.left&&x.score>p.score).length
  p.bank=p.left?0:Math.max(0,4-rank)
  if(p.bot&&p.bank){
   const other=shuffle(r.p.filter(x=>x!==p&&!x.left))[0]
   if(other)transfer(r,p,other)
  }
 }
}
function fresh(r,type,pools){
 const topic=draw(r,type+'Topic',pools.map((_,i)=>i))
 const items=pools[topic]
 const key=type+topic
 if(!r.bags[key]?.length)r.bags[key]=shuffle(items.map((_,i)=>i))
 const candidates=r.bags[key]
 const recent=r.recent[key]||[]
 let i=candidates.findLastIndex(j=>!items[j].slice(-2).some(x=>recent.includes(x)))
 if(i<0)i=candidates.length-1
 const choice=items[candidates.splice(i,1)[0]]
 r.recent[key]=[...recent,...choice.slice(-2)].slice(-8)
 return [topic,choice]
}

function rapQuestion(r,c){
 if(!r.rapOrder.length)r.rapOrder=shuffle([true,true,true,false,false,false,false,false,false,false])
 const deep=r.rapOrder.pop()
 const key=deep?'deep':'mainRap'
 if(!r.bags[key]?.length)r.bags[key]=shuffle(deep?underground:classic)
 const deck=r.bags[key]
 const recent=r.recent.rap??[]
 let index=deck.findLastIndex(([q])=>!recent.includes(context.get(q)?.artist)&&q!==r.previousRap)
 if(index<0)index=deck.length-1
 const [[q,right,...wrong]]=deck.splice(index,1)
 const meta=context.get(q)
 r.recent.rap=[...recent,meta?.artist].slice(-3)
 r.previousRap=q
 c.q=q;c.topic=deep?'Rap FR · Underground':'Rap FR · Expert'
 c.opts=shuffle([right,...wrong])
 r.correct=c.opts.indexOf(right)
 r.reason=meta?.note||''
}
const nonRap=fr[1].filter(x=>!rapSlots.has(x))
function question(r,kind,c){
 if(r.style==='rap')return rapQuestion(r,c)
 const tag=kind==='film'?0:1
 const local=![3,6].includes(r.popTurn++%8)
 const g=local?(tag&&r.style==='mix'?nonRap:fr[tag]):pop[tag]
 const picked=draw(r,g===nonRap?'nonRap':kind+(local?'FR':'US'),g)
 if(rapSlots.has(picked))return rapQuestion(r,c)
 const [topic,q,correct,falseAnswer,reason]=picked
 c.q=q;c.topic=topic;c.opts=shuffle([correct,falseAnswer])
 r.reason=reason;r.correct=c.opts.indexOf(correct)
}
function batch(r){
   if(r.style==='eve'){
    const first=shuffle(['deal','read','buzz'])
    r.queue=[first.pop(),...shuffle(['rap','vote']),...shuffle([...first,'duel','secret','clock','steal','film'])]
    return
   }
   if(r.style==='rap'){r.queue=Array(10).fill('song');return}
   const popKind=()=>draw(r,'popKind',['song','film'])
   const mix=['deal','read','duel','vote','secret','steal',popKind(),...shuffle(['clock','memory','buzz','fact']).slice(0,2)]
   const arcade=shuffle(['clock','memory','buzz','fact','film','song'])
   const friends=['vote','read','steal','duel','deal','secret']
   r.queue=shuffle({mix,arcade,friends,pop:['song','film','song','film','song','film','song','film']}[r.style])
   if(r.style==='friends')r.queue.push(...r.queue.slice(0,2))
   if(r.style==='pop'){
    const first=r.previous==='song'?'film':'song'
    r.queue=Array.from({length:8},(_,i)=>i%2?(first==='film'?'song':'film'):first)
   }
   if(['duel','steal','secret',r.previous].includes(r.queue[0])){
    const i=r.queue.findIndex(k=>!['duel','steal','secret',r.previous].includes(k))
    if(i>0)r.queue=r.queue.slice(i).concat(r.queue.slice(0,i))
   }
   if(r.demo&&r.style==='mix'){r.queue=shuffle(['clock','vote','steal','memory','duel','read','fact','film','song','deal','secret','buzz']);const i=r.queue.findIndex(k=>['clock','buzz'].includes(k));r.queue.unshift(r.queue.splice(i,1)[0]);if(r.queue[0]===r.previous)r.queue.reverse()}
   if(r.style==='mix'){
    const first=r.demo||r.previous==='rap'?1:0
    r.queue.splice(first+randomInt(3-first),0,'rap')
   }
   r.previous=r.queue.at(-1)
}
function advance(r,t){
 if(r.endsAt&&r.n===r.queue.length){
  batch(r)
  surprises(r)
  r.n=0
 }
 r.round++

 r.rev++;r.result=null;r.n++;r.phase='play';r.until=t+45000
 if(r.p.filter(p=>!p.left).length<3||r.n>r.queue.length){finish(r);return}
 if(r.endsAt&&r.endsAt-t<45000&&['duel','custom'].includes(r.queue[r.n-1]))r.queue[r.n-1]='vote'
 const kind=r.queue[r.n-1],ids=r.p.flatMap((p,i)=>p.left?[]:[i])
 const people=ids.filter(i=>!r.p[i].bot)
 r.server=people.find(i=>i>r.server)??people[0]
 const lead=ids[(r.n-1+r.offset)%ids.length]
 r.event=r.surprises[r.n]
 const festive=r.style==='eve'
 const c={kind,lead,stake:['secret','vote'].includes(kind)?0:draw(r,'stakes',[1,1,2,2,3]),event:events[r.event]||null,rule:r.event}
 if(r.event==='comeback'){
  const low=Math.min(...ids.map(i=>r.p[i].score))
  c.event=['Remontada',ids.filter(i=>r.p[i].score===low).map(i=>r.p[i].name).join(', ')+' · +2 en cas de victoire.']
 }
 if(r.event==='speedy')r.until=t+25000
 if(kind==='rap')rapQuestion(r,c)
 if(kind==='film'||kind==='song')question(r,kind,c)
 if(kind==='secret')c.q=festive?draw(r,'eveSecret',eve.talks):draw(r,'secret',secrets)
 if(kind==='buzz')c.delay=1200+randomInt(2801)
 if(kind==='deal'&&festive){[c.q,c.catch]=draw(r,'eveDeal',eve.deals)}else if(kind==='deal'){
  const [,[who,pro,con]]=fresh(r,'deal',packs)
  c.q=who+' '+pro+'…';c.catch='Mais '+who.toLowerCase()+' '+con+'.'
 }
 if(kind==='custom'){
  c.q=r.custom.text
  c.lead=shuffle(ids.filter(i=>i!==r.custom.by&&!r.p[i].bot))[0]??ids[0]
  r.until=t+90000
 }
 if(kind==='duel'){
  const available=r.duellists.filter(i=>ids.includes(i))
  c.pair=[...available,...shuffle(ids.filter(i=>!available.includes(i)))].slice(0,2)
  r.duellists=ids.filter(i=>!c.pair.includes(i))
  if(r.demo)c.pair=[1,2]
  if(r.demo){
   const [q,...lines]=festive?draw(r,'eveSketch',eve.skits):draw(r,'sketches',sketches)
   c.q=q;c.lines=shuffle(lines)
  }else c.q=festive?draw(r,'eveDuel',eve.skits)[0]:draw(r,'duelMix',[true,false])?draw(r,'duels',duels):draw(r,'scenes',performances)
  r.until=t+90000
 }
 if(kind==='read'&&festive){const [topic,...opts]=draw(r,'eveRead',eve.choices);c.topic=topic;c.opts=shuffle(opts)}else if(kind==='read'){const [topic,opts]=fresh(r,'read',pools);c.opts=shuffle(opts);c.topic=dilemmas[topic][0]}
 if(kind==='vote')[c.q,r.follow]=festive?draw(r,'eveVote',eve.votes):draw(r,'vote',allVotes)
 if(kind==='clock')c.seconds=draw(r,'clock',[3,4,5,6,7])
 if(kind==='fact'){const math=draw(r,'factMix',[true,false,false,false]);[c.q,r.correct,r.reason]=math?draw(r,'calc',riddles):draw(r,'fact',facts)}
 if(kind==='memory'){
 const id=draw(r,'memo',Array.from({length:1024},(_,i)=>i))
 c.seq=Array.from({length:5},(_,i)=>(id>>(i*2))&3)
 }
 if(r.endsAt)r.until=Math.min(r.until,r.endsAt)
 c.duration=r.until-t;r.card=c
 for(const [i,p] of r.p.entries()){
 p.answer=null;p.signal=null;p.peek=null
 if(kind==='custom'&&i!==c.lead||kind==='duel'&&c.pair.includes(i)){p.answer=-1;continue}
 if(p.bot)p.answer=kind==='buzz'?245+randomInt(450):kind==='vote'?shuffle(ids.filter(j=>i!==j))[0]:kind==='clock'?c.seconds*1000+randomInt(1601)-800:kind==='memory'?randomInt(2,6):randomInt(c.opts?.length||2)
 }
}
function recipients(r,i){
 return r.p.flatMap((p,j)=>j!==i&&!p.left&&(p.answer>=0&&p.answer!=null||r.card.kind==='custom'||r.card.pair?.includes(j))?[j]:[])
}
function distribute(r,i,to){
 const z=r.result
 need(z.pending.includes(i),'Ce choix est déjà clos.')
 need(to===-1||recipients(r,i).includes(to),'Choisis un autre joueur.')
 z.pending=z.pending.filter(j=>j!==i)
 if(to===-1)return
 r.p[i].given+=z.amount
 r.p[to].taken+=z.amount
 z.gifts.push({from:i,to,count:z.amount})
}
function expire(r,t){
 const z=r.result
 z.pending=z.pending.filter(i=>t<z.limit&&!r.p[i].left&&recipients(r,i).length)
}
function settle(r,t){
 const {kind,lead,opts,seconds}=r.card
 const ids=r.p.flatMap((p,i)=>Number.isInteger(p.answer)&&p.answer>=0&&!p.left?[i]:[])
 const val=i=>r.p[i].answer,names=a=>a.map(i=>r.p[i].name).join(' · ')
 let title='',note='',winners=[],risk=[]
 if(kind==='secret'){
 title=ids.length>=3?ids.filter(i=>val(i)===1).length+' oui sur '+ids.length:'Réponses masquées'
 note=ids.length>=3?'Aucun nom révélé. Qui veut raconter ?':'Il faut trois réponses pour garder le vote discret.'
 }else if(kind==='film'||kind==='song'||kind==='rap'){
 title=opts[r.correct];note=r.reason
 winners=ids.filter(i=>val(i)===r.correct);risk=ids.filter(i=>val(i)!==r.correct)
 }else if(kind==='buzz'){
 const valid=ids.filter(i=>val(i)<30000)
 const best=Math.min(...valid.map(val))
 winners=valid.filter(i=>val(i)===best)
 title=winners.length?names(winners):'Aucun départ valide'
 note=winners.length?best+' ms · meilleur réflexe':'Il fallait attendre le signal.'
 risk=ids.filter(i=>!winners.includes(i)&&val(i)===Math.max(...ids.map(val)))
 }else if(kind==='custom'){
 title=r.p[lead].name+(val(lead)===1?' relève le défi !':' passe son tour.')
 note=val(lead)===1?r.card.q:"La carte reste secrète."
 if(val(lead)===1)winners=[lead]
 }else if(kind==='duel'){
 const votes=ids.filter(i=>val(i)===0).length
 const pair=r.card.pair
 if(pair.some(i=>r.p[i].left)){title='Duel annulé';note='Un joueur a quitté la table.'}
 else if(pair.length!==2||votes*2===ids.length){title='Égalité';note='Personne ne perd de point.'}
 else{const win=votes*2>ids.length?0:1;winners=[pair[win]];risk=[pair[1-win]];title=names(winners)+' remporte le duel';note=r.p[pair[0]].name+' · '+votes+' voix / '+r.p[pair[1]].name+' · '+(ids.length-votes)+' voix'}
 }else if(ids.length<2){title='Tour annulé';note='Il faut deux réponses pour départager la table.'}
 else if(kind==='clock'||kind==='memory'){
 const metric=i=>kind==='clock'?Math.abs(val(i)-seconds*1000):5-val(i)
 const all=ids.map(metric)
 winners=ids.filter(i=>metric(i)===Math.min(...all))
 risk=ids.filter(i=>metric(i)===Math.max(...all)&&!winners.includes(i))
 title=names(winners);note=kind==='clock'?'Au plus près de '+seconds+' s':'La meilleure mémoire'
 }else if(kind==='read'){
 if(!ids.includes(lead)){title='Mystère !';note='La personne à deviner a passé son tour.'}
 else{title=r.p[lead].name+' a choisi';note=opts[val(lead)]
 winners=ids.filter(i=>i!==lead&&val(i)===val(lead))
 risk=ids.filter(i=>val(i)!==val(lead))
 if(winners.length)winners.push(lead)}
 }else if(kind==='vote'){
 const targets=[...new Set(ids.map(val))].filter(i=>!r.p[i].left)
 const tally=i=>ids.filter(j=>val(j)===i).length
 const top=targets.filter(i=>tally(i)===Math.max(...targets.map(tally)))
 title=names(top)||'Aucun vote valide';note=top.length?r.follow:''
 winners=[];risk=top
 }else if(kind==='deal'){
 const yes=ids.filter(i=>val(i)===1).length,no=ids.length-yes
 const small=r.event==='minority'
 const tie=yes===no
 const win=Number(small?yes<no:yes>no)
 winners=tie?[]:ids.filter(i=>val(i)===win)
 risk=winners.length?ids.filter(i=>val(i)!==win):[]
 title=yes+' pour · '+no+' contre'
 note=tie?'Égalité, personne ne marque.':!winners.length?'Tout le monde est d’accord. Aucun point.':(win?'Ceux qui acceptent':'Ceux qui refusent')+' marquent.'
 }else if(kind==='fact'){
 title=r.correct?'C’est vrai !':'C’est faux !';note=r.reason
 winners=ids.filter(i=>val(i)===r.correct);risk=ids.filter(i=>val(i)!==r.correct)
 }else{
 const steal=ids.filter(i=>val(i)===1)
 title=steal.length===0?'Tout le monde partage !':steal.length===1?names(steal)+' rafle la mise':'Les voleurs se grillent !'
 note=steal.length===1?'Un seul vol réussi, +3 points.':steal.length?'Les joueurs loyaux gagnent 1 point.':'Toute la table gagne 1 point.'
 winners=steal.length===1?steal:ids.filter(i=>!val(i));risk=steal.length===1?[]:steal
 }
 const points=kind==='steal'&&ids.filter(i=>val(i)===1).length===1?3:1
 const gains=r.p.map(()=>0)
 const low=Math.min(...r.p.filter(p=>!p.left).map(p=>p.score))
 for(const i of winners){
  gains[i]=r.event==='double'?points*2:points+((r.event==='solo'&&winners.length===1||r.event==='comeback'&&r.p[i].score===low)?2:0)
  r.p[i].score+=gains[i]
 }
 for(const g of r.teams)if(g.members.every(i=>winners.includes(i)))g.progress++
 const targetId=kind==='vote'?(shuffle(risk)[0]??null):null
 const pending=winners.filter(i=>!r.p[i].left&&recipients(r,i).length)
 const amount=pending.length?r.card.stake:0
 const limit=Math.min(t+20000,r.endsAt||Infinity)
 r.result={amount,pending,gifts:[],limit,targetId,gains,title,note,dare:amount?draw(r,'dares',dares):null,points,winners,details:["duel","custom","deal","secret"].includes(kind)?[]:ids.map(i=>[i,kind==='buzz'?(val(i)===30000?'Faux départ':val(i)+' ms'):kind==='clock'?(val(i)/1000).toFixed(2)+' s':kind==='memory'?val(i)+'/5':kind==='vote'?ids.filter(j=>val(j)===i).length+' voix':kind==='steal'?['Partage','Vol'][val(i)]:kind==='fact'?['Faux','Vrai'][val(i)]:opts[val(i)]])}
 r.phase='result';r.rev++;r.until=0
 expire(r,t)
 for(const i of r.result.pending.slice())if(r.p[i].bot)distribute(r,i,shuffle(recipients(r,i))[0])
}
function tick(r,t){
 if(r.phase==='result')expire(r,t)
 if(r.endsAt&&t>=r.endsAt&&['play','result'].includes(r.phase)){
  if(r.phase==='play')settle(r,t)
  r.rev++
  finish(r)
  return
 }
 if(r.phase==='play'&&(t>=r.until||r.p.every(x=>x.left||x.answer!==null)))settle(r,t)
}
export function mix({op,code,token,name,demo,rev,value,drink,edition},t=Date.now()){
 let r=rooms.get(code)
 if(op==='create'||op==='join'){
  need(typeof name==='string'&&/^[\p{L}\p{M}0-9 ._-]{1,14}$/u.test(name)&&name.trim(),'Choisis un pseudo de 1 à 14 caractères')
  need(drink==='soft'||drink==='alcool','Choisis Alcool ou Soft pour jouer.')
  name=name.trim()
  if(op==='create'){
   need(rooms.size<500,'Serveur complet')
   do{code=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt(32)]).join('')}while(rooms.has(code))
   r={demo:demo===true,p:[],host:0,rev:0,phase:'lobby',last:t,bags:{},recent:{},style:edition==='31'?'eve':'mix'};rooms.set(code,r)
  }else need(r&&!r.demo&&r.phase==='lobby'&&r.p.length<12,'Code inconnu, table complète ou partie lancée')
  need(!r.p.some(p=>p.name.toLowerCase()===name.toLowerCase()),'Ce pseudo est déjà pris')
  token=randomUUID();r.p.push({token,name,drink,last:t,score:0})
  if(r.demo)for(const n of ['Lou','Sam','Max'].filter(x=>x.toLowerCase()!==name.toLowerCase()).slice(0,2))r.p.push({token:randomUUID(),bot:true,score:0,drink:'soft',name:n,last:t})
  return {token,code}
 }
 const me=r?.p.findIndex(p=>p.token===token&&!p.bot&&!p.left)??-1
 need(me>=0,'Table fermée')
 const p=r.p[me];p.last=r.last=t
 if(r.p[r.host].left||t-r.p[r.host].last>20000)r.host=me
 const host=me===r.host
 tick(r,t)
 if(op==='leave'){
  if(r.spy?.id===me&&!r.spy.done)r.spy.done='pass'
  if(r.demo||r.p.filter(x=>!x.left).length===1)rooms.delete(code)
  else if(r.phase==='lobby'){r.p.splice(me,1);if(r.host>=me)r.host=Math.max(0,r.host-1)}
  else {p.left=true;tick(r,t)}
  return {left:true}
 }
 if(op!=='state'){
  need(rev===r.rev,'La manche a changé')
  if(op==='give'&&r.phase==='result'&&Number.isInteger(value))distribute(r,me,value)
  else if(op==='duo'&&host&&!r.demo&&r.phase==='lobby'&&typeof value==='boolean')r.duo=value
  else if(op==='peek'&&r.phase==='result'&&r.card.kind==='vote'&&r.result.targetId===me&&!p.joker){
   need(Number.isInteger(value)&&value!==me&&Number.isInteger(r.p[value]?.answer)&&r.p[value].answer>=0,'Aucun bulletin à lire')
   p.joker=true;p.peek=r.p[value].name+' a voté pour '+r.p[r.p[value].answer].name+'.'
  }else if(op==='mission'&&['play','result'].includes(r.phase)&&r.spy&&!r.spy.done){
   const m=r.spy
   if(m.id===me){
    need(value==='won'||value==='pass')
    m.done=value
   }else{
    need(!p.accused&&Number.isInteger(value)&&value!==me&&r.p[value]&&!r.p[value].left)
    p.accused=true
    if(value===m.id){m.done='caught';m.by=me}
   }
  }else if(op==='share'&&r.phase==='end'&&p.bank>1&&Number.isInteger(value)&&value!==me&&r.p[value]&&!r.p[value].left){
   transfer(r,p,r.p[value],Math.ceil(p.bank/2))
   transfer(r,p,p)
  }else if(op==='gift'&&r.phase==='end'&&p.bank>0&&Number.isInteger(value)&&r.p[value]&&!r.p[value].left)transfer(r,p,r.p[value])
  else if(op==='minutes'&&host&&r.phase==='lobby'&&[0,5,10,15,20,30,45,60].includes(value))r.minutes=value
  else if(op==='drink'&&['soft','alcool'].includes(value))p.drink=value
  else if(op==='signal'&&r.phase==='play'){
   need(pact(r,me)?.opts&&p.signal===null&&Number.isInteger(value)&&value>=0&&value<pact(r,me).opts.length,'Signal indisponible')
   p.signal=value
   if(r.demo){const other=r.p[pact(r,me).partner];other.signal=value;other.answer=value}
  }else if(op==='custom'&&r.phase==='lobby'){
   need(typeof value==='string'&&value.length<=110&&/^[^<>&\\\x00-\x1f]*$/u.test(value),'110 caractères max. Évite les symboles < > et &.')
   need(!value.trim()||value.trim().length>=5,'Écris au moins cinq caractères.')
   p.challenge=value.trim()
  }else if(op==='close'&&host&&r.phase==='play'&&t>=r.until-(r.card.duration-(r.card.duration===90000?25000:15000)))settle(r,t)
  else if(op==='style'&&host&&r.phase==='lobby'&&['mix','friends','arcade','pop','rap','eve'].includes(value))r.style=value
  else if(op==='start'&&host&&['lobby','end'].includes(r.phase)){
   need(r.p.filter(x=>!x.left).length>=3,'Il faut 3 joueurs')
   r.p=r.p.filter(x=>!x.left);r.host=r.p.indexOf(p);r.n=0
   need(!r.duo||r.p.length%2===0,'Les duos demandent un nombre pair de joueurs.')
   if(r.style==='rap'||!r.rapOrder)r.rapOrder=[]
   for(const x of r.p)Object.assign(x,{joker:false,peek:null,accused:false,score:0,given:0,taken:0,bank:0})
   r.popTurn=0
   r.transfers=[]
   r.endsAt=r.minutes?t+r.minutes*60000:0
   r.round=0
   batch(r)
   const submitted=r.p.flatMap((x,i)=>x.challenge?[{text:x.challenge,by:i}]:[])
   const unused=submitted.filter(x=>!r.used?.includes(x.text))
   if(!unused.length)r.used=[]
   r.custom=shuffle(unused.length?unused:submitted)[0]
   if(r.custom){
    r.used=[...(r.used||[]),r.custom.text]
    const start=Math.max(1,r.queue.indexOf('rap')+1)
    r.queue.splice(start+randomInt(r.queue.length-start),0,'custom')
   }
   setup(r)
   advance(r,t)
  }else if(op==='reset'&&host&&r.phase==='end'){
   r.p=r.p.filter(x=>!x.left);r.host=r.p.indexOf(p);r.phase='lobby';r.endsAt=0;r.rev++;r.result=null
  }else if(op==='next'&&host&&r.phase==='result'){
   need(!r.result.pending.length,'La distribution est en cours.')
   if(!r.endsAt||r.endsAt-t>12000)advance(r,t)
  }
  else if(op==='answer'&&r.phase==='play'&&p.answer===null){
   const k=r.card.kind
   need(Number.isInteger(value)&&(value===-1||value>=0&&(k==='vote'?value!==me&&r.p[value]&&!r.p[value].left:k==='memory'?value<=5:k==='clock'||k==='buzz'?value<=30000:value<(r.card.opts?.length||2))))
   p.answer=value
  }else need(false)
  tick(r,t)
 }
 const seat=r.p.indexOf(p)
 const m=r.spy
 const spy=!m||r.phase==='lobby'?null:m.done||r.phase==='end'?{
  reveal:m.done==='pass'?'Mission passée.':r.p[m.id].name+' · '+m.task+' '+(m.done==='won'?'Réussie (+2 pts au podium).':m.done==='caught'?'Démasqué par '+r.p[m.by].name+' (+2 pts, −1 pour la cible).':'Non validée.')
 }:m.id===seat?{task:m.task}:{accused:!!p.accused}
 const peek=r.phase==='result'&&r.card.kind==='vote'&&r.result.targetId===seat?
  p.peek||(!p.joker?r.p.flatMap((x,i)=>i!==seat&&Number.isInteger(x.answer)&&x.answer>=0?[i]:[]):null):null
 const card=r.phase==='lobby'?null:r.card.kind==='custom'&&r.card.lead!==seat?{...r.card,q:null}:r.card
 return {targets:r.phase==='result'&&r.result.pending.includes(seat)?recipients(r,seat):[],spy,peek,duo:!!r.duo,server:r.server,transfers:r.phase==='end'?r.transfers:[],pact:pact(r,seat),teams:r.phase==='end'||r.duo&&r.phase!=='lobby'?r.teams:undefined,customCount:r.p.filter(x=>x.challenge).length,mine:p.challenge||'',code,rev:r.rev,me:r.p.indexOf(p),demo:r.demo,host,style:r.style,phase:r.phase,minutes:r.minutes||0,endsAt:r.endsAt||0,n:r.endsAt?r.round:r.n,total:r.endsAt?null:r.queue?.length,
 until:r.until,now:t,card,result:r.result,answer:p.answer,people:r.p.map(x=>({name:x.name,given:x.given||0,taken:x.taken||0,bank:x.bank||0,drink:x.drink,left:!!x.left,score:x.score,ready:x.answer!=null,online:x.bot||t-x.last<20000}))}
}
setInterval(()=>{for(const [k,r] of rooms)if(Date.now()-r.last>7200000)rooms.delete(k)},60000).unref()
