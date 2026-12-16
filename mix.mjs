import {randomInt,randomUUID} from 'node:crypto'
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
const duels=[
 'Vends le téléphone de ton adversaire comme si c’était une relique historique.',
 'Imite la personne qui essaie de rentrer en boîte avec sa carte Vitale.',
 'Fais une déclaration d’amour à la dernière chose que tu as mangée.',
 'Improvise une excuse pour avoir oublié ton propre mariage.',
 'Présente ton adversaire comme la star d’une émission de télé-réalité.',
 'Fais une pub de parfum avec un objet sur la table.',
 'Invente le pire premier message à envoyer sur une appli de rencontre.',
 'Double la bande-annonce de la soirée avec ta plus grosse voix.',
 'Imite le GPS qui a perdu patience après trois sorties ratées.',
 'Rapporte la météo de demain comme si c’était une finale de Coupe du monde.',
 'Défends les chaussettes en claquettes devant un tribunal.',
 'Vends une journée de travail le dimanche à tes potes.',
 'Donne ton discours de remerciement pour le prix de la pire mauvaise foi.',
 'Invente une théorie du complot sur un objet dans la pièce.',
 'Fais la pire demande en mariage possible en dix mots.',
 'Annonce la rupture de deux objets qui sont sur la table.'
]
const dares=[
 'imite ton voisin de gauche','chante ta dernière recherche Internet','raconte ton dernier fou rire','fais une déclaration à une chaise','mime ton métier de rêve','imite le réveil de demain matin','invente une devise pour la table','vends ton verre comme un objet de luxe','invente un surnom pour chaque voisin','fais un toast en trois mots','avoue ton pire achat','présente la soirée comme un match de foot','fais ta meilleure imitation de GPS','invente un titre de film sur la soirée','mime ton emoji préféré','imite ta voix au téléphone avec ton boss','raconte ta pire coupe de cheveux','explique ton dernier retard en rappant','mime ton dernier message','décris ton voisin en trois compliments'
]
const facts=[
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
function shuffle(a){let b=a.slice();return a.map(()=>b.splice(randomInt(b.length),1)[0])}
function need(ok,msg='Action indisponible'){if(!ok)throw Error(msg)}
function draw(r,key,items){
 if(!r.bags[key]?.length)r.bags[key]=shuffle(items)
 return r.bags[key].pop()
}
function advance(r,t){
 r.rev++;r.result=null;r.n++;r.phase='play';r.until=t+45000
 if(r.p.filter(p=>!p.left).length<3||r.n>r.queue.length){r.phase='end';r.until=0;return}
 const kind=r.queue[r.n-1],ids=r.p.flatMap((p,i)=>p.left?[]:[i])
 const lead=ids[(r.n-1)%ids.length]
 const c={kind,lead}
 if(kind==='duel'){
  c.pair=shuffle(ids).slice(0,2)
  if(r.demo)c.pair=[1,2]
  c.q=draw(r,'duels',duels)
  r.until=t+90000
 }
 if(kind==='read')c.opts=draw(r,'opts',choices)
 if(kind==='vote')[c.q,r.follow]=draw(r,'vote',cards)
 if(kind==='clock')c.seconds=draw(r,'clock',[3,4,5,6,7])
 if(kind==='fact')[c.q,r.correct,r.reason]=draw(r,'fact',facts)
 if(kind==='memory')c.seq=Array.from({length:5},()=>randomInt(4))
 r.card=c
 for(const [i,p] of r.p.entries()){
 p.answer=null
 if(kind==='duel'&&c.pair.includes(i)){p.answer=-1;continue}
 if(p.bot)p.answer=kind==='vote'?shuffle(ids.filter(j=>i!==j))[0]:kind==='clock'?c.seconds*1000+randomInt(1601)-800:kind==='memory'?randomInt(2,6):randomInt(2)
 }
}
function settle(r){
 const {kind,lead,opts,seconds}=r.card
 const ids=r.p.flatMap((p,i)=>Number.isInteger(p.answer)&&p.answer>=0&&!p.left?[i]:[])
 const val=i=>r.p[i].answer,names=a=>a.map(i=>r.p[i].name).join(' · ')
 let title='',note='',winners=[],risk=[]
 if(kind==='duel'){
 const votes=ids.filter(i=>val(i)===0).length
 const pair=r.card.pair
 if(pair.length!==2||votes*2===ids.length){title='Égalité';note='Personne ne perd de point.'}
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
 winners=ids.filter(i=>top.includes(val(i)));risk=top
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
 for(const i of winners)r.p[i].score+=points
 const target=r.p[shuffle(risk)[0]]?.name
 r.result={title,note,target,dare:target&&kind!=='vote'?draw(r,'dares',dares):null,points,winners,details:kind==="duel"?[]:ids.map(i=>[i,kind==='clock'?(val(i)/1000).toFixed(2)+' s':kind==='memory'?val(i)+'/5':kind==='vote'?ids.filter(j=>val(j)===i).length+' voix':kind==='steal'?['Partage','Vol'][val(i)]:kind==='fact'?['Faux','Vrai'][val(i)]:opts[val(i)]])}
 r.phase='result';r.rev++;r.until=0
}
function tick(r,t){
 if(r.phase==='play'&&(t>=r.until||r.p.every(x=>x.left||x.answer!==null)))settle(r)
}
export function mix({op,code,token,name,demo,rev,value,mirror},t=Date.now()){
 let r=rooms.get(code)
 if(op==='create'||op==='join'){
  need(typeof name==='string'&&/^[\p{L}\p{M}0-9 ._-]{1,14}$/u.test(name)&&name.trim(),'Choisis un pseudo de 1 à 14 caractères')
  name=name.trim()
  if(op==='create'){
   need(rooms.size<500,'Serveur complet')
   do{code=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt(32)]).join('')}while(rooms.has(code))
   r={demo:demo===true,p:[],host:0,rev:0,phase:'lobby',last:t,bags:{},style:'mix'};rooms.set(code,r)
  }else need(r&&!r.demo&&r.phase==='lobby'&&r.p.length<12,'Code inconnu, table complète ou partie lancée')
  need(!r.p.some(p=>p.name.toLowerCase()===name.toLowerCase()),'Ce pseudo est déjà pris')
  token=randomUUID();r.p.push({token,name,last:t,score:0})
  if(r.demo)for(const n of ['Lou','Sam'])r.p.push({token:randomUUID(),bot:true,score:0,name:n,last:t})
  return {token,code}
 }
 const me=r?.p.findIndex(p=>p.token===token&&!p.bot&&!p.left)??-1
 need(me>=0,'Table fermée')
 const p=r.p[me];p.last=r.last=t
 if(r.p[r.host].left||t-r.p[r.host].last>20000)r.host=me
 const host=me===r.host
 tick(r,t)
 if(op==='leave'){
  if(r.demo||r.p.filter(x=>!x.left).length===1)rooms.delete(code)
  else if(r.phase==='lobby'){r.p.splice(me,1);if(r.host>=me)r.host=Math.max(0,r.host-1)}
  else p.left=true
  return {left:true}
 }
 if(op!=='state'){
  need(rev===r.rev,'La manche a changé')
  if(op==='close'&&host&&r.phase==='play'&&t>=r.until-(r.card.kind==='duel'?65000:30000))settle(r)
  else if(op==='style'&&host&&r.phase==='lobby'&&['mix','friends','arcade'].includes(value))r.style=value
  else if(op==='start'&&host&&['lobby','end'].includes(r.phase)){
   need(r.p.filter(x=>!x.left).length>=3,'Il faut 3 joueurs')
   r.p=r.p.filter(x=>!x.left);r.host=r.p.indexOf(p);r.n=0
   for(const x of r.p)x.score=0
   const set={mix:['read','clock','steal','memory','vote','fact','duel'],friends:['vote','read','steal','duel'],arcade:['clock','fact','memory']}[r.style]
   r.queue=shuffle(set)
   if(r.style!=='mix')r.queue.push(...r.queue)
   if(['duel','steal',r.previous].includes(r.queue[0])){
    const i=r.queue.findIndex(k=>!['duel','steal',r.previous].includes(k))
    if(i>0)r.queue=r.queue.slice(i).concat(r.queue.slice(0,i))
   }
   r.previous=r.queue.at(-1)
   if(r.demo)r.queue=['clock','vote','steal','memory','duel','read','fact']
   advance(r,t)
  }else if(op==='reset'&&host&&r.phase==='end'){
   r.p=r.p.filter(x=>!x.left);r.host=r.p.indexOf(p);r.phase='lobby';r.rev++;r.result=null
  }else if(op==='next'&&host&&r.phase==='result')advance(r,t)
  else if(op==='answer'&&r.phase==='play'&&p.answer===null){
   const k=r.card.kind
   need(Number.isInteger(value)&&(value===-1||value>=0&&(k==='vote'?value!==me&&r.p[value]&&!r.p[value].left:k==='memory'?value<=5:k==='clock'?value<=30000:value<=1)))
   p.answer=value
  }else need(false)
  tick(r,t)
 }
 return {code,rev:r.rev,me:r.p.indexOf(p),demo:r.demo,host,style:r.style,phase:r.phase,n:r.n,total:r.queue?.length,
 until:r.until,now:t,card:r.card,result:r.result,answer:p.answer,people:r.p.map(x=>({name:x.name,left:!!x.left,score:x.score,ready:x.answer!=null,online:x.bot||t-x.last<20000}))}
}
setInterval(()=>{for(const [k,r] of rooms)if(Date.now()-r.last>7200000)rooms.delete(k)},60000).unref()
