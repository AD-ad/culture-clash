import {randomInt,randomUUID} from 'node:crypto'
const rooms=new Map()
export const cards=[
 [
  "Qui retournerait avec son ex après un simple « tu dors ? » ?",
  "Quel message te ferait craquer ?"
 ],
 [
  "Qui ment le mieux quand on lui demande où il est ?",
  "Donne ta meilleure excuse bidon."
 ],
 [
  "Qui aurait déjà passé une heure à fouiller le profil d’un homonyme de son crush ?",
  "C’était qui, ta dernière recherche gênante ?"
 ],
 [
  "Qui ferait un date juste pour le dessert ?",
  "Raconte ton pire date en dix secondes."
 ],
 [
  "Qui pourrait embrasser quelqu’un puis disparaître six mois ?",
  "C’est quoi ton record de message laissé en vu ?"
 ],
 [
  "Qui raconte tout à son meilleur pote même quand on lui dit de garder le secret ?",
  "À qui tu raconterais la soirée en premier ?"
 ],
 [
  "Qui a déjà écrit « tu dors ? » puis supprimé le message ?",
  "À qui t’as failli écrire dernièrement ?"
 ],
 [
  "Qui pourrait inventer une vie entière pour séduire ?",
  "Quel détail tu as déjà embelli sur toi ?"
 ],
 [
  "Qui aurait une double vie sans que personne ne le sache ?",
  "Quel loisir surprendrait le plus la table ?"
 ],
 [
  "Qui est le plus susceptible de tomber amoureux en festival ?",
  "Décris ton dernier crush en trois mots."
 ],
 [
  "Qui mettrait son téléphone en mode avion si on ouvrait sa galerie ?",
  "Décris ta dernière capture d’écran sans la montrer."
 ],
 [
  "Qui se prend pour un DJ dès que le Bluetooth se libère ?",
  "Chante trois secondes de ton plaisir coupable."
 ],
 [
  "Qui dit « je passe cinq minutes » puis aide à ranger à 6 h ?",
  "Raconte ta fin de soirée la plus improbable."
 ],
 [
  "Qui pourrait se faire virer de son propre anniversaire ?",
  "Pour quel motif on te mettrait dehors ?"
 ],
 [
  "Qui pourrait pécho uniquement avec son humour ?",
  "Fais ta meilleure phrase de drague à un objet."
 ],
 [
  "Qui pourrait annuler un date pour une game ?",
  "Qu’est-ce qui te ferait annuler au dernier moment ?"
 ],
 [
  "Qui répond à ses messages dans sa tête ?",
  "Quelle est ta pire excuse pour ne pas avoir répondu ?"
 ],
 [
  "Qui ferait le pire coloc ?",
  "Avoue une habitude que tu caches aux invités."
 ],
 [
  "Qui aurait le plus de mal à tenir deux jours sans mentir ?",
  "Quel est ton dernier petit mensonge ?"
 ],
 [
  "Qui ferait une story juste pour une seule personne ?",
  "C’est quoi ton plus gros calcul pour attirer l’attention ?"
 ],
 [
  "Qui se voit déjà riche après une idée à 3 h du matin ?",
  "Vends-nous ta pire idée de business."
 ],
 [
  "Qui donnerait les pires conseils amoureux ?",
  "Quel conseil tu donnes sans jamais le suivre ?"
 ],
 [
  "Qui pourrait devenir pote avec les parents de son ex ?",
  "Quelle est ta rencontre de famille la plus gênante ?"
 ],
 [
  "Qui confond gentillesse et flirt ?",
  "Raconte un moment où tu as mal lu les signes."
 ],
 [
  "Qui aurait une chanson de mariage prête avant le premier date ?",
  "Donne le titre et chante le refrain."
 ],
 [
  "Qui a sûrement déjà eu un crush sur un pote ?",
  "C’est quoi ton premier signe quand quelqu’un te plaît ?"
 ],
 [
  "Qui mettrait un like en remontant jusqu’en 2017 ?",
  "Quelle a été ta dernière boulette sur les réseaux ?"
 ],
 [
  "Qui partirait à l’étranger sur un coup de tête ?",
  "Qui de la table tu embarquerais et pourquoi ?"
 ],
 [
  "Qui s’inventerait un accent en vacances ?",
  "Fais-nous ta meilleure présentation de touriste."
 ],
 [
  "Qui pourrait recevoir un Oscar pour avoir fait semblant de comprendre ?",
  "Sur quel sujet tu bluffes le plus ?"
 ],
 [
  "Qui repartirait avec le plus de potins sans avoir dit un mot ?",
  "Quel détail as-tu remarqué avant les autres ce soir ?"
 ],
 [
  "Qui irait à une soirée juste parce que son crush y est ?",
  "Quel détour ridicule as-tu déjà fait pour croiser quelqu’un ?"
 ],
 [
  "Qui pourrait se disputer avec une voix de GPS ?",
  "C’est quoi le truc le plus bête qui te met en colère ?"
 ],
 [
  "Qui deviendrait le méchant d’une télé-réalité ?",
  "Fais ta confession face caméra sur cette table."
 ],
 [
  "Qui change de personnalité en envoyant un vocal ?",
  "Imite ta voix quand tu veux obtenir une faveur."
 ],
 [
  "Qui pourrait finir témoin à un mariage d’inconnus ?",
  "Raconte ta rencontre la plus improbable."
 ]
]
function shuffle(a){let b=a.slice();return a.map(()=>b.splice(randomInt(b.length),1)[0])}
function need(ok,msg='La manche a changé'){if(!ok)throw Error(msg)}
function step(r,phase,t,ms=0){r.phase=phase;r.until=ms?t+ms:0;r.rev++}
function active(r){return r.p.flatMap((p,i)=>p.left?[]:[i])}
function startRound(r,t){
 const ids=active(r)
 if(ids.length<3||r.turn===r.total){step(r,'end',t);return}
 r.turn++
 r.starter=ids[(r.turn-1)%ids.length]
 r.card=r.deck.pop();r.path=null;r.target=null;r.outcome=null;r.block=false
 for(const [i,p] of r.p.entries()){
  p.pick=null;p.armed=false
  if(p.bot)p.pick=shuffle(ids.filter(j=>i!==j))[0]
 }
 step(r,'choose',t,30000)
}
function resolve(r,t){
 const ids=active(r)
 if(ids.length<3){step(r,'end',t);return}
 let at=ids.includes(r.starter)?r.starter:ids[0]
 const path=[at]
 while(true){
  const to=r.p[at].pick
  if(to===null||!ids.includes(to)){
   // Une personne qui n’a pas choisi laisse filer le verre.
   const next=ids.find(i=>r.p[i].pick!==null&&!path.includes(i))
   if(next===undefined){r.path=path;r.target=null;step(r,'reveal',t,3000);return}
   path.push(next);at=next;continue
  }
  path.push(to)
  if(path.slice(0,-1).includes(to)){
   if(r.p[to].pick===null){at=to;continue}
   r.block=r.p[to].armed
   if(r.block){r.p[to].spent=true;path.push(at)}
   r.target=r.block?at:to
   r.p[r.target].hits++
   r.p[r.block?to:at].traps++
   break
  }
  at=to
 }
 r.path=path
 step(r,'reveal',t,1500+path.length*1050)
}
function tick(r,t){
 if(r.phase==='choose'&&(t>=r.until||r.p.every(p=>p.left||p.pick!==null)))resolve(r,t)
 if(r.phase==='reveal'&&t>=r.until){
  if(r.target===null){startRound(r,t);return}
  step(r,'verdict',t,45000)
 }
 if(r.phase==='verdict'&&(r.p[r.target].left||t>=r.until||r.p[r.target].bot&&t>r.until-39500)){
  r.outcome=r.p[r.target].bot?'bot':'pass'
  step(r,'cheers',t,r.outcome==='truth'?15000:4000)
 }
 if(r.phase==='cheers'&&t>=r.until)startRound(r,t)
}
export function game({op,code,token,name,demo,rev,value,mirror},t=Date.now()){
 let r=rooms.get(code)
 if(op==='create'||op==='join'){
  need(typeof name==='string'&&/^[\p{L}\p{M}0-9 ._-]{1,14}$/u.test(name)&&name.trim(),'Choisis un pseudo de 1 à 14 caractères')
  name=name.trim()
  if(op==='create'){
   need(rooms.size<500,'Serveur complet')
   do{code=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt(32)]).join('')}while(rooms.has(code))
   r={demo:demo===true,p:[],host:0,rev:0,phase:'lobby',last:t};rooms.set(code,r)
  }else need(r&&!r.demo&&r.phase==='lobby'&&r.p.length<12,'Code inconnu, table complète ou partie lancée')
  need(!r.p.some(p=>p.name.toLowerCase()===name.toLowerCase()),'Ce pseudo est déjà pris')
  token=randomUUID();r.p.push({token,name,last:t})
  if(r.demo)for(const n of ['Lou','Sam'])r.p.push({token:randomUUID(),bot:true,name:n,last:t})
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
  need(rev===r.rev)
  if(op==='start'&&host&&['lobby','end'].includes(r.phase)){
   r.p=r.p.filter(x=>!x.left);r.host=r.p.indexOf(p)
   need(r.p.length>=3,'Il faut 3 joueurs minimum')
   r.deck=shuffle(cards);r.total=r.demo?3:Math.max(6,r.p.length);r.turn=0
   for(const x of r.p){x.spent=false;x.hits=0;x.traps=0}
   startRound(r,t)
  }else if(op==='reset'&&host&&r.phase==='end'){
   r.p=r.p.filter(x=>!x.left);r.host=r.p.indexOf(p);step(r,'lobby',t)
  }else if(op==='pick'&&r.phase==='choose'&&p.pick===null){
   need(Number.isInteger(value)&&value!==me&&r.p[value]&&!r.p[value].left,'Choisis quelqu’un d’autre')
   need(!mirror||!p.spent)
   p.pick=value;p.armed=mirror===true
   if(r.demo&&r.turn===1)r.p[value].pick=0
  }else if(op==='answer'&&me===r.target&&r.phase==='verdict'&&['truth','sip','pass'].includes(value)){
   r.outcome=value;step(r,'cheers',t,r.outcome==='truth'?15000:4000)
  }else need(false)
  tick(r,t)
 }
 const show=['reveal','verdict','cheers'].includes(r.phase)
 return {rev:r.rev,phase:r.phase,me,host,demo:r.demo,turn:r.turn,total:r.total,starter:r.starter,
 leftMs:Math.max(0,(r.until||0)-t),people:r.p.map(x=>({name:x.name,left:!!x.left,ready:x.pick!=null,online:x.bot||t-x.last<20000,hits:show||r.phase==='end'?x.hits:null,traps:r.phase==='end'?x.traps:null})),
 pick:p.pick,spent:p.spent,armed:p.armed,question:r.card?.[0],
 ...(show?{path:r.path,target:r.target,block:r.block,truth:r.card[1],outcome:r.outcome}:{})}
}
setInterval(()=>{for(const [k,r] of rooms)if(Date.now()-r.last>7200000)rooms.delete(k)},60000).unref()
