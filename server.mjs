import http from 'node:http'
import {randomInt,randomUUID} from 'node:crypto'
import {networkInterfaces} from 'node:os'
import {readFileSync} from 'node:fs'
const html=readFileSync(new URL('index.html',import.meta.url))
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
 if(r.demo){r.spy=0;r.target=1;r.secret="Fais rire Lou en imitant un DJ. Pour ce test, valide toi-même la mission." ;r.p[1].vote=2;r.p[2].vote=1;r.p[1].sus=0;r.p[2].sus=1}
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
function play({op,code,token,name,value,n,phase,demo}){
 let r=rooms.get(code)
 if(op==='create'||op==='join'){
  check(typeof name==='string'&&/^[\p{L}\p{M}\d _.-]{1,14}$/u.test(name)&&name.trim(),'Choisis un pseudo de 1 à 14 caractères.')
  name=name.trim()
  if(op==='create'){
   check(rooms.size<500,'Serveur complet')
   do{code=Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt(32)]).join('')}while(rooms.has(code))
   r={demo:demo===true,p:[],phase:'lobby',n:0,host:0}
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
 if(op==='leave'&&phase==='lobby'){if(r.demo){rooms.delete(code);return {left:true}}r.p.splice(me,1);if(!r.p.length)rooms.delete(code);else if(r.host>=me)r.host=Math.max(0,r.host-1);return {left:true}}
 if(op==='peek'&&phase==='sus'&&!p.used){check(Number.isInteger(value)&&r.p[value]&&value!==me);p.peek=value;p.used=true}
 else if(op==='start'&&host&&phase==='lobby'){
  check(r.p.length>=3,'Il faut au moins 3 joueurs')
  r.total=Math.max(6,r.p.length)
  r.agents=Array.from({length:2},()=>deck(r.p.map((_,i)=>i))).flat()
  r.tasks=deck(missions.concat(['Fais dire « demain » à @.','Fais applaudir @.']))
  r.questions=deck(questions)
  round(r)
 }else if(op==='pick'&&['vote','sus'].includes(phase)){
  check(p[phase]===null&&Number.isInteger(value)&&(value===-1||r.p[value]&&value!==me))
  p[phase]=value
 }else if(op==='done'&&phase==='vote'&&me===r.spy)p.done=true
 else if(op==='next'&&host){
  if(phase==='bonus')round(r)
  else if(phase==='vote')r.phase='sus'
  else if(phase==='sus')reveal(r)
  else if(phase==='result'){
   if(r.n===r.total)r.phase='end'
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
 return {demo:r.demo,me,host,phase:key,n:r.n,total:r.total,bar:r.bar,q:r.q,result:r.result,split:r.split,
 players:r.p.map(x=>({name:x.name,score:x.score,online:x.bot||now-x.last<30000,ready:active&&x[key]!==null,delta:key==='result'?x.delta:0})),
 choice:active?p[key]:null,secret:key==='vote'&&me===r.spy?r.secret:null,done:p.done,
 peek:p.peek===undefined?null:r.p[p.peek].vote,used:!!p.used}
}
setInterval(()=>{for(const [k,r] of rooms)if(Date.now()-r.last>14400000)rooms.delete(k)},60000).unref()
const port=Number(process.env.PORT||3000)
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('X-Frame-Options','DENY')
 if(req.url==='/health')return res.end('alibi-ok')
 if(req.method==='GET'||req.method==='HEAD'){res.setHeader('Content-Type','text/html;charset=utf-8');return res.end(html)}
 res.setHeader('Content-Type','application/json')
 try{
  check(req.url==='/play'&&req.headers['content-type']==='application/json')
  let body=''
  req.setEncoding('utf8')
  for await(const part of req){body+=part;check(body.length<2048)}
  res.end(JSON.stringify(play(JSON.parse(body))))
 }catch(e){res.end(JSON.stringify({error:e.message}))}
}).listen(port,'0.0.0.0',()=>{
 try{for(const a of Object.values(networkInterfaces()).flat())if(a.family==='IPv4')console.log('http://'+a.address+':'+port)}catch{console.log("Port",port)}
})
