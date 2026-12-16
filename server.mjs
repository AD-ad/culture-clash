import http from 'node:http'
import {randomInt,randomUUID} from 'node:crypto'
import {networkInterfaces} from 'node:os'
import {readFileSync} from 'node:fs'
import {game} from './toast.mjs'
import {mix} from './mix.mjs'
const classic=readFileSync(new URL('verre.html',import.meta.url))
const toast=readFileSync(new URL('index.html',import.meta.url))
const html=readFileSync(new URL('alibi.html',import.meta.url))
const effects=readFileSync(new URL('effects.js',import.meta.url))
const fonts=Object.fromEntries(['title.woff2','sans.woff2','FONTS.txt'].map(f=>['/'+f,readFileSync(new URL(f,import.meta.url))]))
const rooms=new Map()
const questions=[
"Qui dirait « j’arrive » en étant encore sous la douche ?",
"Qui pourrait devenir pote avec le videur et repartir sans entrer ?",
"Qui survivrait le moins longtemps sans son téléphone ?",
"Qui serait capable de rater son propre anniversaire ?",
"Qui pourrait lancer une rumeur et y croire deux jours après ?",
"Qui finirait DJ à un mariage où personne ne l’a invité ?",
"Qui enverrait la capture à la personne concernée ?",
"Qui pourrait passer à la télé pour une raison ridicule ?",
"Qui se ferait éliminer en premier dans une émission de survie ?",
"Qui pourrait disparaître en soirée et revenir avec une pizza ?",
"Qui raconterait toute sa vie à son chauffeur ?",
"Qui serait le pire complice pour garder un secret ?",
"Qui pourrait partir en vacances avec le mauvais passeport ?",
"Qui serait capable de vendre du sable à la plage ?",
"Qui pourrait dire « une dernière » en parlant d’une partie de ce jeu ?"]
const missions=['Obtiens un check de @.','Fais dire « franchement » à @.','Fais lever son verre à @ pour un toast.','Fais regarder le plafond à @.','Amène @ à citer une ville.','Fais chanter deux mots à @.','Fais dire ton prénom à @.','Fais rire @ en imitant quelqu’un.','Demande subtilement l’heure à @ et obtiens une réponse.','Fais citer une marque à @.']
const quiz=[
 ['Quel groupe a sorti « Le monde ou rien » ?','PNL','1995','Suprême NTM','IAM'],
 ['Dans Mario Kart, quel objet rend invincible pendant quelques secondes ?','Étoile','Champignon','Banane','Carapace rouge'],
 ['Combien de faces possède un dé à vingt faces lancé deux fois ?','20','40','10','12'],
 ['Quel pays a remporté la Coupe du monde de football en 2010 ?','Espagne','Allemagne','Pays-Bas','Italie'],
 ['Qui a réalisé Parasite ?','Bong Joon-ho','Park Chan-wook','Akira Kurosawa','Wong Kar-wai'],
 ['Combien de cœurs possède une pieuvre ?','3','2','1','8'],
 ['Quelle est la capitale du Canada ?','Ottawa','Toronto','Vancouver','Montréal'],
 ['Quel artiste a sorti l’album « Racine carrée » ?','Stromae','Orelsan','Damso','Lomepal'],
 ['Quel métal porte le symbole Ag ?','Argent','Or','Aluminium','Argon'],
 ['Dans quel jeu trouve-t-on la Faille de l’invocateur ?','League of Legends','Valorant','Dota 2','Fortnite'],
 ['Quel est le seul mammifère capable de vol actif ?','Chauve-souris','Écureuil volant','Pangolin','Koala'],
 ['Qui chante « Toxic » ?','Britney Spears','Beyoncé','Rihanna','Madonna'],
 ['Quel est le prénom du rappeur Orelsan ?','Aurélien','Alexandre','Antoine','Adrien'],
 ['Quel océan borde la côte ouest du Portugal ?','Atlantique','Pacifique','Indien','Arctique'],
 ['Combien de joueurs composent une équipe sur le terrain en basket classique ?','5','6','7','4'],
 ['Quel duo a signé « One More Time » ?','Daft Punk','Justice','Air','Cassius']
]
const pairs=[
 ['Plage','Piscine','sable','chlore'],['Avion','Train','turbulences','quai'],['Café','Thé','espresso','sachet'],
 ['Cinéma','Théâtre','pop-corn','rideau'],['Karaoké','Concert','paroles','billet'],['Ski','Snowboard','bâtons','planche'],
 ['Pizza','Hamburger','mozzarella','steak'],['Tennis','Badminton','terre battue','volant'],['Mariage','Anniversaire','alliance','bougies'],
 ['Hôtel','Camping','réception','tente'],['Métro','Bus','souterrain','embouteillage'],['Guitare','Piano','médiator','touches']
]
questions.push(...[
 'Qui serait encore en train de négocier le prix en caisse chez Lidl ?',
 'Qui finirait en fond de story de son ex par accident ?','Qui ferait un vocal de six minutes pour dire non ?',
 'Qui tenterait de rentrer en boîte avec une carte de bibliothèque ?','Qui inventerait une allergie pour éviter un plat raté ?',
 'Qui pourrait acheter du matériel de podcast après un seul débat ?','Qui a le plus de chances de créer un groupe WhatsApp pour rien ?',
 'Qui prendrait un aller simple sur un coup de tête ?','Qui confondrait un mariage avec une soirée déguisée ?',
 'Qui deviendrait le manager autoproclamé du groupe si on montait un groupe de rap ?','Qui pourrait faire durer un départ deux heures ?',
 'Qui laisserait un avis Google à sa propre soirée ?','Qui serait capable de se perdre en suivant le point bleu du GPS ?',
 'Qui réussirait à s’embrouiller avec une caisse automatique ?','Qui aurait déjà préparé son discours pour les César ?',
 'Qui donnerait un faux prénom et l’oublierait dix minutes après ?','Qui se ferait reconnaître malgré une perruque et des lunettes ?',
 'Qui choisirait le resto puis commanderait dans ton assiette ?','Qui pourrait tout plaquer pour devenir DJ à Ibiza ?',
 'Qui ferait semblant de connaître les paroles pendant tout un concert ?','Qui arriverait avec une enceinte à une soirée silencieuse ?'
])
missions.push('Obtiens un compliment de @.','Fais dire « jamais » à @.','Fais imiter un animal à @.','Fais citer un film à @.','Fais raconter un souvenir de vacances à @.','Fais lever le pouce à @.','Obtiens de @ un surnom pour toi.','Fais dire un mot anglais à @.','Fais compter @ à voix haute.','Fais citer un ancien prof à @.','Fais deviner une chanson à @.','Fais parler @ de son prochain repas.')
function challenge(r){
 r.p.forEach(p=>{p.answer=null;p.risk=false;p.delta=0})
 r.phase=r.n%4===1?'quiz':'word'
 r.result=null
 if(r.phase==='quiz'){
  const [prompt,...options]=r.quiz.pop()
  r.prompt=prompt;r.options=deck(options);r.correct=r.options.indexOf(options[0])
 }else{
  r.words=r.pairs.pop();r.odd=r.demo?1+randomInt(2):randomInt(r.p.length)
 }
 if(r.demo)for(let i=1;i<3;i++)r.p[i].answer=r.phase==='quiz'?randomInt(4):(i+1)%3
}
function settle(r){
 const word=r.phase==='word',votes=word?winners(r,'answer'):[]
 const exposed=word&&votes.length===1&&votes[0]===r.odd
 r.p.forEach((p,i)=>{
  if(word)p.delta=i===r.odd?(exposed?0:4):p.answer===r.odd?3:0
  else p.delta=p.answer==null||p.answer===-1?0:p.answer===r.correct?(p.risk?5:2):p.risk?-2:0
  p.score+=p.delta
 })
 r.result=word?{word:true,odd:r.odd,words:r.words.slice(0,2),exposed}:{correct:r.options[r.correct]}
 r.phase='recap'
}

function deck(a){a=a.slice();return Array.from({length:a.length},()=>a.splice(randomInt(a.length),1)[0])}
function check(ok,msg='Action indisponible'){if(!ok)throw Error(msg)}
function round(r){
 r.n++;r.split=null;r.p.forEach(x=>{delete x.peek;if(r.n===1)x.used=false})
 r.phase='vote'
 r.bar=(r.n-1)%r.p.length
 r.spy=r.agents.pop()
 r.target=deck(r.p.map((_,i)=>i).filter(i=>i!==r.spy))[0]
 r.secret=r.tasks.pop().replace('@',()=>r.p[r.target].name)
 r.q=r.questions.pop()
 r.p.forEach(p=>{p.vote=p.sus=null;p.delta=0;p.done=false})
 r.result=null
 if(r.demo){r.spy=0;r.target=1;r.secret=r.n>1?['','', 'Trouve trois rimes avec le prénom de Sam.', 'Mime ton dernier voyage sans parler.', 'Invente une excuse pour justifier trois heures de retard.', 'Présente ta boisson comme un parfum de luxe.', 'Fais un discours de victoire de dix secondes.'][r.n]:"Fais rire Lou en imitant un DJ. Pour ce test, valide toi-même la mission." ;r.p[1].vote=2;r.p[2].vote=1;r.p[1].sus=0;r.p[2].sus=1}
}
function winners(r,key){
 const counts=r.p.map((_,i)=>r.p.filter(p=>p[key]===i).length)
 return counts.flatMap((v,i)=>v&&v===Math.max(...counts)?[i]:[])
}
function reveal(r){
 const top=winners(r,'vote'), suspects=winners(r,'sus')
 const caught=suspects.length===1&&suspects[0]===r.spy
 const spy=r.p[r.spy]
 for(const p of r.p){
  if(top.includes(p.vote))p.delta+=2
  if(p.sus===r.spy)p.delta+=3
 }
 spy.delta+=caught?-2:spy.done?5:0
 for(const p of r.p)p.score+=p.delta
 r.result={top,caught,agent:r.spy,secret:r.secret,done:spy.done}
 r.phase='result'
}
function play({op,code,token,name,value,n,phase,demo,risk}){
 let r=rooms.get(code)
 if(op==='create'||op==='join'){
  check(typeof name==='string'&&/^[\p{L}\p{M}\d _.-]{1,14}$/u.test(name)&&name.trim(),'Choisis un pseudo de 1 à 14 caractères.')
  name=name.trim()
  if(op==='create'){
   check(rooms.size<500,'Serveur complet')
   do{code=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt(32)]).join('')}while(rooms.has(code))
   r={demo:demo===true,p:[],mode:'mix',phase:'lobby',n:0,host:0}
   rooms.set(code,r)
  }
  check(r,'Code inconnu')
  check((!r.demo||op==='create')&&r.phase==='lobby'&&r.p.length<12,'Partie lancée ou complète')
  check(!r.p.some(p=>p.name.toLowerCase()===name.toLowerCase()),'Pseudo déjà pris')
  token=randomUUID()
  r.last=Date.now();r.p.push({name,token,score:0,last:Date.now()})
  if(r.demo)for(const bot of ['Lou • IA','Sam • IA'])r.p.push({name:bot,bot:true,token:randomUUID(),score:0,last:Date.now()})
  return {code,token}
 }
 check(r,'Session expirée')
 const me=r.p.findIndex(p=>p.token===token)
 check(me>=0,'Session expirée')
 const p=r.p[me],now=Date.now()
 p.last=r.last=now
 if(now-(r.p[r.host].last||now)>30000)r.host=me
 const host=me===r.host
 if(op!=='state')check(n===r.n&&phase===r.phase,'La manche a changé')
 if(op==='leave'&&(phase==='lobby'||r.demo)){if(r.demo){rooms.delete(code);return {left:true}}r.p.splice(me,1);if(!r.p.length)rooms.delete(code);else if(r.host>=me)r.host=Math.max(0,r.host-1);return {left:true}}
 if(op==='mode'&&host&&phase==='lobby'&&['mix','classic','quick'].includes(value))r.mode=value
 else if(op==='answer'&&['quiz','word'].includes(phase)){
  check(p.answer===null&&Number.isInteger(value)&&value>=-1&&(phase==='quiz'?value<4:value<r.p.length&&value!==me))
  p.answer=value;p.risk=phase==='quiz'&&risk===true
 }
 else if(op==='peek'&&phase==='sus'&&!p.used){check(Number.isInteger(value)&&r.p[value]&&value!==me);p.peek=value;p.used=true}
 else if(op==='start'&&host&&phase==='lobby'){
  check(r.p.length>=3,'Il faut au moins 3 joueurs')
  r.quiz=deck(quiz);r.pairs=deck(pairs);r.total=r.mode==="quick"?4:Math.max(6,r.p.length)
  r.agents=Array.from({length:2},()=>deck(r.p.map((_,i)=>i))).flat()
  r.tasks=deck(missions.concat(['Fais dire « demain » à @.','Fais applaudir @.']))
  r.questions=deck(questions)
  round(r)
 }else if(op==='pick'&&['vote','sus'].includes(phase)){
  check(p[phase]===null&&Number.isInteger(value)&&(value===-1||r.p[value]&&value!==me))
  p[phase]=value
 }else if(op==='done'&&phase==='vote'&&me===r.spy)p.done=true
 else if(op==='next'&&host){
  if(phase==='quiz'||phase==='word')settle(r)
  else if(phase==='recap'){if(r.n%3===0)r.phase='matt';else round(r)}
  else if(phase==='bonus')round(r)
  else if(phase==='vote')r.phase='sus'
  else if(phase==='sus')reveal(r)
  else if(phase==='result'){
   if(r.n===r.total)r.phase='end'
   else if(r.mode!=='classic'&&r.n%2===1)challenge(r)
   else if(r.n%3===0)r.phase='matt'
   else round(r)
  }else if(phase==='end'){
   r.phase='lobby';r.n=0;r.result=null;r.p.forEach(x=>{x.score=0;delete x.peek})
  }else check(false)
 }else if(op==='split'&&phase==='matt'&&(r.demo||me===r.bar||host&&now-r.p[r.bar].last>30000)){
  check(Number.isInteger(value)&&r.p[value])
  r.p[value].score+=5;r.p[r.bar].score+=5
  r.split=value;r.phase='bonus'
 }else check(op==='state')
 const key=r.phase,active=['vote','sus'].includes(key)
 const side=key==='quiz'||key==='word'
 return {mode:r.mode,answer:side?p.answer:null,risk:side&&p.risk,
 ...(key==='quiz'?{prompt:r.prompt,options:r.options}:{}),
 ...(key==='word'?{word:r.words[me===r.odd?1:0],hints:r.demo?[1,2].map(i=>r.words[i===r.odd?3:2]):null}:{}),
 demo:r.demo,me,host,phase:key,n:r.n,total:r.total,bar:r.bar,q:r.q,result:r.result,split:r.split,
 players:r.p.map(x=>({name:x.name,score:x.score,online:x.bot||now-x.last<30000,ready:side?x.answer!==null:active&&x[key]!==null,delta:key==='result'||key==='recap'?x.delta:0})),
 choice:active?p[key]:null,secret:key==='vote'&&me===r.spy?r.secret:null,done:p.done,
 peek:key!=='sus'||p.peek===undefined?null:r.p[p.peek]?.vote??-1,used:!!p.used}
}
setInterval(()=>{for(const [k,r] of rooms)if(Date.now()-r.last>14400000)rooms.delete(k)},60000).unref()
const port=Number(process.env.PORT||3000)
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('X-Frame-Options','DENY')
 if(Object.hasOwn(fonts,req.url)){res.setHeader('Content-Type',req.url.endsWith('woff2')?'font/woff2':'text/plain');res.setHeader('Cache-Control','public,max-age=86400');return res.end(fonts[req.url])}
 if(req.url==='/effects.js'){res.setHeader('Content-Type','application/javascript');return res.end(effects)}
 if(req.url==='/health')return res.end('alibi-ok')
 if(req.method==='GET'||req.method==='HEAD'){res.setHeader('Content-Type','text/html;charset=utf-8');return res.end(req.url.startsWith("/alibi")?html:req.url.startsWith('/verre')?classic:toast)}
 res.setHeader('Content-Type','application/json')
 try{
  check(['/play','/toast','/mix'].includes(req.url)&&req.headers['content-type']==='application/json')
  let body=''
  req.setEncoding('utf8')
  for await(const part of req){body+=part;check(body.length<2048)}
  res.end(JSON.stringify((req.url==='/toast'?game:req.url==='/mix'?mix:play)(JSON.parse(body))))
 }catch(e){res.end(JSON.stringify({error:e.message}))}
}).listen(port,'0.0.0.0',()=>{
 try{for(const a of Object.values(networkInterfaces()).flat())if(a.family==='IPv4')console.log('http://'+a.address+':'+port)}catch{console.log("Port",port)}
})
