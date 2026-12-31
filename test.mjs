import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const server=readFileSync(new URL('server.mjs',import.meta.url),'utf8')
const play=vm.runInNewContext(server.slice(server.indexOf('const rooms'),server.indexOf('setInterval'))+';play',{...await import('node:crypto')})
const ui=readFileSync(new URL('alibi.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0]
const el={}
const ctx=vm.createContext({document:{getElementById:id=>el[id]??={}},location:{hash:''},localStorage:{},setInterval(){}})
vm.runInContext(ui,ctx)
for(let count=3;count<=12;count++){
 const a=[play({op:'create',name:'A'})]
 for(let i=1;i<count;i++)a.push(play({op:'join',name:'B'+i,code:a[0].code}))
 const state=i=>play({...a[i],op:'state'})
 const act=(i,op,value)=>{const {n,phase}=state(i);return play({...a[i],op,n,phase,value})}
 function screen(i){
  ctx.data=state(i)
  vm.runInContext('s=data;auth={code:"ABCDE"};render()',ctx)
  for(const [,js] of el.app.innerHTML.matchAll(/onclick="([^"]+)"/g))new vm.Script(js)
 }
 screen(0);act(0,'mode','classic');act(0,'start')
 for(let n=1;n<=Math.max(6,count);n++){
  const group=a.map((_,i)=>state(i))
  assert.equal(group.filter(p=>p.secret).length,1)
  assert.equal(group[0].bar,(n-1)%count)
  const spy=group.findIndex(p=>p.secret)
  screen(spy);act(spy,'done')
  for(let i=0;i<count;i++)act(i,'pick',(i+1)%count)
  assert.throws(()=>act(1,'next'))
  act(0,'next')
  if(n===1){assert.equal(act(0,'peek',1).peek,2);assert.throws(()=>act(0,'peek',2))}
  screen(0)
  for(let i=0;i<count;i++)act(i,'pick',i===spy||n%2===0?-1:spy)
  const result=act(0,'next')
  assert.equal(result.result.caught,n%2===1)
  assert.equal(result.players[spy].delta,n%2?0:7)
  screen(0)
  if(act(0,'next').phase==='matt'){
   screen(0);act(state(0).bar,'split',0);screen(0);act(0,'next')
  }
 }
 assert.equal(state(0).phase,'end');screen(0)
 for(let i=1;i<count;i++)assert.deepEqual(state(i).players,state(0).players)
 act(0,'next');act(0,'start')
 console.log(count,'OK')
}
for(const mode of ['mix','quick']){
 const a=[play({op:'create',name:'A'})]
 for(const name of ['B','C','D'])a.push(play({op:'join',name,code:a[0].code}))
 const state=i=>play({...a[i],op:'state'})
 const act=(i,op,value,risk)=>{const {n,phase}=state(i);return play({...a[i],op,n,phase,value,risk})}
 act(0,'mode',mode);act(0,'start')
 let seen=new Set()
 for(let step=0;step<50;step++){
  const s=state(0);seen.add(s.phase)
  if(s.phase==='end')break
  if(s.phase==='quiz'){
   assert(!('correct' in s))
   const scores=s.players.map(x=>x.score)
   a.forEach((_,i)=>act(i,'answer',i,true))
   assert.throws(()=>act(0,'answer',0))
   const out=act(0,'next')
   out.players.forEach((p,i)=>assert.equal(p.score-scores[i],s.options[i]===out.result.correct?5:-2))
  }else if(s.phase==='word'){
   const words=a.map((_,i)=>state(i).word)
   assert.equal(new Set(words).size,2)
   assert(!('odd' in s))
   const intruder=words.findIndex(w=>words.filter(v=>v===w).length===1)
   a.forEach((_,i)=>act(i,'answer',i===intruder?-1:intruder))
   assert.equal(act(0,'next').result.exposed,true)
  }else if(s.phase==='matt')act(s.bar,'split',0)
  else act(0,'next')
 }
 assert.equal(state(0).phase,'end')
 for(const k of ['word','quiz','matt','recap'])assert(seen.has(k))
 assert.equal(state(0).n,mode==='quick'?4:6)
 console.log(mode,'OK')
}

import {game} from './toast.mjs'
for(let size=3;size<=12;size++){
 let time=100000
 const players=[game({op:'create',name:'A'},time)]
 for(let i=1;i<size;i++)players.push(game({op:'join',code:players[0].code,name:'P'+i},time))
 const state=i=>game({...players[i],op:'state'},time)
 const action=(i,op,value,mirror=false)=>game({...players[i],op,rev:state(i).rev,value,mirror},time)
 action(0,'start')
 for(let j=0;j<Math.max(6,size);j++){
  const starter=j%size
  assert.equal(state(0).phase,'choose')
  for(let i=0;i<size;i++){
   action(i,'pick',(i+1)%size,i===starter&&j<size)
   if(i===0){assert.equal(state(1).pick,null);assert.equal(state(1).path,undefined)}
  }
  const revealed=state(0)
  assert.equal(revealed.target,j<size?(starter+size-1)%size:starter)
  assert.equal(revealed.path.length,size+(j<size?2:1))
  time+=revealed.leftMs+1
  assert.equal(state(0).phase,'verdict')
  assert.throws(()=>action((revealed.target+1)%size,'answer','sip'))
  if(j===0)time+=46000
  else action(revealed.target,'answer',['pass','truth','sip'][j%3])
  assert.equal(state(0).phase,'cheers')
  time+=state(0).leftMs+1
 }
 assert.equal(state(0).phase,'end')
 assert.equal(state(0).people.reduce((acc,p)=>acc+p.traps,0),Math.max(6,size))
 action(0,'reset');action(0,'start')
 time+=31000
 assert.equal(state(0).target,null)
 console.log('TRINQUE',size,'OK')
}

import {mix} from './mix.mjs'
function completeRound(players,t=Date.now()){
 const {result,rev}=mix({...players[0],op:'state'},t)
 for(const i of result.pending)mix({...players[i],op:'give',rev,value:-1},t)
 return mix({...players[0],op:'next',rev},t)
}
for(let size=3;size<=12;size++){
 let time=100000
 const a=[mix({drink:'alcool',op:'create',name:'A'},time)]
 for(let i=1;i<size;i++)a.push(mix({drink:'soft',op:'join',code:a[0].code,name:'P'+i},time))
 const s=i=>mix({...a[i],op:'state'},time)
 const act=(i,op,value)=>mix({...a[i],op,rev:s(i).rev,value},time)
 for(const style of ['mix','friends','arcade']){
  act(0,'style',style);act(0,'start')
  const seen=new Set()
  const dareSet=new Set()
  while(s(0).phase!=='end'){
   const {card:c,rev}=s(0)
   if(c.kind==='rap'){assert.ok(s(0).n<=3);assert.equal(c.opts.length,4)}
   seen.add(c.kind)
   const start=s(0).people.map(p=>p.score)
   for(let i=0;i<size;i++){
    if(c.pair?.includes(i))continue
    assert.equal(s(i).answer,null)
    assert.equal(s(i).result,null)
    const v=c.kind==='clock'?c.seconds*1000+i:c.kind==='memory'?Math.max(0,5-i):c.kind==='vote'?(i?0:1):c.kind==='steal'?Number(i===0):i%2
    act(i,'answer',v)
    assert.throws(()=>mix({...a[i],op:'answer',rev,value:v},time))
   }
   const z=s(0)
   assert.equal(z.phase,'result')
   if(c.kind==='steal')assert(z.people[0].score-start[0]>=3)
   if(['clock','memory'].includes(c.kind))assert.deepEqual(z.result.winners,[0])
   if(z.result.dare){assert(!dareSet.has(z.result.dare));dareSet.add(z.result.dare)}
   assert.throws(()=>act(1,'next'))
   completeRound(a,time)
  }
  assert.equal(seen.size,{mix:10,friends:6,arcade:6}[style])
  act(0,'reset')
 }
 act(0,'start')
 time+=95000
 assert.equal(s(1).phase,'result')
 assert.equal(s(1).host,true)
 console.log('Mix OK',size)
}

import {pools,packs,performances} from './banque.mjs'
for(const [list,total] of [[pools.flat(),3000],[packs.flat(),900],[performances,480]]){
 assert.equal(new Set(list.map(item=>JSON.stringify(typeof item==='string'?item:item.length===2?[...item].sort():item))).size,total)
}
for(let trial=0;trial<12;trial++){
 const p=[mix({drink:'alcool',op:'create',name:'Test'})]
 for(let i=1;i<4;i++)p.push(mix({drink:'soft',op:'join',code:p[0].code,name:'Test'+i}))
 const s=i=>mix({...p[i],op:'state'})
 const fire=(i,op,value)=>mix({...p[i],op,rev:s(i).rev,value})
 assert.throws(()=>fire(0,'custom','<script>'))
 fire(1,'custom','Imite ton voisin de droite')
 fire(2,'custom','Fais une publicité pour une chaise')
 assert(!JSON.stringify(s(3)).includes('chaise'))
 const used=new Set()
 for(let n=0;n<2;n++){
  fire(0,'start')
  let events=0,signalled=false
  assert.equal(s(0).total,11)
  while(s(0).phase==='play'){
   const {card:c,pact}=s(0)
   assert.equal(s(0).teams,undefined)
   assert.equal(s(pact.partner).pact.partner,0)
   if(c.event)events++
   if(c.kind==='rap')assert(s(0).n<=3)
   if(c.kind==='custom'){
    used.add(s(c.lead).card.q);assert.equal(s((c.lead+1)%4).card.q,null)
    assert.notEqual(c.lead,s(c.lead).card.q.includes('chaise')?2:1)
    fire(c.lead,'answer',1)
   }else{
    if(pact.opts){
     fire(0,'signal',1);signalled=true
     assert.throws(()=>fire(0,'signal',0))
     assert.equal(s(pact.partner).pact.received,pact.opts[1])
     for(let i=1;i<4;i++)if(i!==pact.partner)assert.equal(s(i).pact.received,null)
    }
    for(let i=0;i<4;i++)if(!c.pair?.includes(i))fire(i,'answer',c.kind==='vote'?(i+1)%4:0)
   }
   assert.equal(s(0).phase,'result')
   const before=s(0).people.map(x=>x.score)
   const z=completeRound(p)
   if(z.phase==='end')z.people.forEach((v,i)=>assert.equal(v.score,before[i]+2))
  }
  assert.equal(s(0).teams.length,2);assert.equal(events,3);assert(signalled)
 }
 assert.equal(used.size,2)
}
console.log('Pactes, signaux, cartes privées, événements et 4380 combinaisons vérifiés.')
import {pop,secrets} from './apero.mjs'
assert.deepEqual(pop.map(g=>g.length),[1200,1200])
assert.equal(new Set(secrets).size,80)
const distinct=new Set()
for(const [,q,a,b] of pop.flat()){
 assert.notEqual(a,b)
 distinct.add(JSON.stringify([q,...[a,b].sort()]))
}
assert.equal(distinct.size,2400)
assert.throws(()=>mix({op:'create',name:'A'}))
const guest=mix({op:'create',name:'Julie',drink:'soft'})
assert.throws(()=>mix({op:'join',code:guest.code,name:'B',drink:'bad'}))
assert.equal(mix({...guest,op:'drink',rev:0,value:'alcool'}).people[0].drink,'alcool')
console.log('Choix du verre, 80 aveux et 2400 cartes Pop distinctes vérifiés.')
for(const mins of [5,10,15,20,30,45,60]){
 let t=Date.now()
 const a=mix({op:'create',name:'Test',drink:'soft',demo:true},t)
 const get=()=>mix({...a,op:'state'},t)
 const act=(op,value)=>mix({...a,op,value,rev:get().rev},t)
 assert.throws(()=>act('minutes',-1))
 act('minutes',mins)
 const end=t+mins*60000
 assert.equal(act('start').endsAt,end)
 for(let i=1;i<=26;i++){
  const s=get()
  assert.equal(s.n,i)
  if(s.card.kind==='duel')assert.equal(s.card.lines.length,2)
  t+=1000
  assert.equal(act('answer',-1).phase,'result')
  completeRound([a],t)
 }
 if(mins===5)act('answer',-1)
 t=end-1
 assert.equal(get().phase,'result')
 t=end
 assert.equal(get().phase,'end')
 assert.equal(act('reset').phase,'lobby')
 assert.equal(act('start').endsAt,t+mins*60000)
}
{
 let t=Date.now()
 const a=mix({op:'create',name:'Lou',drink:'soft'},t)
 const join=name=>mix({op:'join',code:a.code,name,drink:'soft'},t)
 const b=join('Sam'),c=join('Tom')
 assert.throws(()=>mix({...b,op:'minutes',value:5,rev:0},t))
 mix({...a,op:'minutes',value:5,rev:0},t)
 const view=who=>mix({...who,op:'state'},t)
 const end=mix({...a,op:'start',rev:0},t).endsAt
 assert.equal(view(b).endsAt,end)
 while(end-t>20000){
  t+=20000
  const s=view(a)
  if(s.phase==='result')completeRound([a,b,c],t)
 }
 t=end
 for(const x of [a,b,c])assert.equal(view(x).phase,'end')
}
console.log('Durées, renouvellement des manches et podium commun vérifiés.')
import {fr} from './france.mjs'
assert.deepEqual(fr.map(x=>x.length),[80,150])
assert.equal(new Set(fr.flat().map(x=>x[1])).size,230)
for(const [,q,a,b] of fr.flat()){
 assert.ok(q&&a&&b&&a!==b&&!/[<>]/.test(q+a+b))
}
{
 const a=[mix({op:'create',name:'A',drink:'soft'})]
 for(const name of ['B','C','D'])a.push(mix({op:'join',code:a[0].code,name,drink:'soft'}))
 const state=i=>mix({...a[i],op:'state'})
 const fire=(i,op,value)=>mix({...a[i],op,value,rev:state(i).rev})
 fire(0,'style','pop')
 fire(0,'start')
 let local=0
 const stakes=new Set()
 for(let n=0;n<8;n++){
  const c=state(0).card
  stakes.add(c.stake)
  if(c.topic.startsWith('Rap FR')||fr.flat().some(x=>x[1]===c.q))local++
  for(let i=0;i<4;i++)fire(i,'answer',i%c.opts.length)
  const {amount,pending,winners}=state(0).result
  assert.equal(amount,c.stake)
  assert.deepEqual(pending,winners)
  assert.equal(state(0).result.gifts.length,0)
  assert.throws(()=>fire(0,'next'))
  for(const i of pending){
   assert.throws(()=>fire(i,'give',i))
   fire(i,'give',(i+1)%4)
   assert.throws(()=>fire(i,'give',(i+1)%4))
  }
  assert.equal(state(0).result.gifts.length,winners.length)
  completeRound(a)
 }
 assert.equal(local,6)
 assert.equal(stakes.size,3)
 const ranked=state(0).people
 assert.equal(ranked.reduce((n,x)=>n+x.given-x.taken,0),0)
 const winner=ranked.findIndex(x=>x.bank===3)
 const to=(winner+1)%4
 fire(winner,'gift',to)
 assert.equal(state(to).people[to].taken,ranked[to].taken+3)
 assert.throws(()=>fire(winner,'gift',to))
 for(let i=1;i<4;i++)assert.deepEqual(state(i).people,state(0).people)
 fire(0,'reset')
 fire(0,'style','friends')
 fire(0,'start')
 assert.ok(state(0).people.every(x=>!x.bank&&!x.taken&&!x.given))
 while(state(0).phase!=='end'){
  const c=state(0).card
  for(let i=0;i<4;i++)if(!c.pair?.includes(i))fire(i,'answer',c.kind==='deal'?Number(i>0):c.kind==='vote'?(i+1)%4:0)
  if(c.kind==='deal')assert.deepEqual(state(0).result.winners,c.rule==='minority'?[0]:[1,2,3])
  completeRound(a)
 }
}
console.log('230 cartes, 6 sur 8 en Pop, votes et transferts du podium vérifiés.')
import {underground,classic} from './rap.mjs'
assert.equal(underground.length,300)
assert.equal(classic.length,700)
for(const [q,...choices] of [...classic,...underground])assert.equal(new Set(choices).size,4,q)
{
 const a=[mix({op:'create',name:'A',drink:'soft'})]
 const add=name=>a.push(mix({op:'join',code:a[0].code,name,drink:'soft'}))
 add('B'); add('C')
 const s=i=>mix({...a[i],op:'state'})
 const fire=(i,op,value)=>mix({...a[i],op,value,rev:s(i).rev})
 fire(0,'duo',true)
 assert.throws(()=>fire(0,'start'))
 add('D')
 fire(0,'style','rap')
 const seen=new Set()
 for(let n=0;n<100;n++){
  fire(0,'start')
  const spies=[0,1,2,3].filter(i=>s(i).spy.task)
  assert.equal(spies.length,1)
  const spy=spies[0]
  assert.equal(s((spy+1)%4).spy.task,undefined)
  fire((spy+1)%4,'mission',spy)
  assert.throws(()=>fire(spy,'mission','won'))
  let count=0
  for(let j=0;j<10;j++){
   const {card:c,server}=s(0)
   assert.equal(server,j%4)
   assert.equal(c.opts.length,4)
   seen.add(c.q)
   if(c.topic.includes('Underground'))count++
   fire(0,'signal',3)
   assert.throws(()=>fire(0,'answer',4))
   for(let i=0;i<4;i++)fire(i,'answer',i)
   assert.equal(s(1).result.winners.length,1)
   completeRound(a)
  }
  assert.equal(count,3)
  for(const g of s(0).teams)assert.equal(g.score,g.members.reduce((v,i)=>v+s(i).people[i].score,0))
  const win=s(0).people.findIndex(x=>x.bank===3)
  fire(win,'share',(win+1)%4)
  assert.equal(s(win).people[win].bank,0)
 }
 assert.equal(seen.size,1000)
 fire(0,'reset');fire(0,'style','friends');fire(0,'start')
 let checked=false
 while(s(0).phase==='play'){
  const c=s(0).card
  for(let i=0;i<4;i++)if(!c.pair?.includes(i))fire(i,'answer',c.kind==='vote'?(i===0?1:0):0)
  if(c.kind==='vote'&&!checked){
   checked=true
   assert.throws(()=>fire(1,'peek',0))
   fire(0,'peek',1)
   assert.equal(s(0).peek,'B a voté pour A.')
   assert.equal(s(2).peek,null)
   assert.throws(()=>fire(0,'peek',2))
  }
  completeRound(a)
 }
 assert(checked)
}
console.log('Rap 1000/1000, duos, serveur, mission et joker OK')
import {additions,context} from './rap.mjs'
assert.equal(new Set(additions.flat().map(x=>x[7])).size,940)
assert.equal(context.size,940)
for(const [q,...rest] of additions.flat()){
 assert.equal(rest.length,8)
 assert.ok(rest[4]&&rest[5]&&Number.isInteger(rest[6])&&!/[<>]/.test(q+rest.join('')))
}
{
 const a=mix({op:'create',name:'A',drink:'soft',demo:true})
 const state=()=>mix({...a,op:'state'})
 const fire=(op,value)=>mix({...a,op,value,rev:state().rev})
 const unique=new Set()
 for(let n=0;n<10;n++){
  for(const style of ['mix','rap']){
   fire('style',style)
   let p=fire('start'),count=0
   while(p.phase==='play'){
    const c=p.card
    if(c.topic?.startsWith('Rap FR')){
     if(style==='mix')assert(p.n<=3)
     count++
     assert(!unique.has(c.q))
     unique.add(c.q)
     assert.equal(c.opts.length,4)
     const resp=fire('answer',3)
     assert(c.opts.includes(resp.result.title))
    }else fire('answer',-1)
    p=completeRound([a])
   }
   assert.equal(count,style==='mix'?1:10)
   fire('reset')
  }
 }
 assert.equal(unique.size,110)
}
console.log('Mix et Rap FR en alternance : 110 cartes différentes pour une table.')

{
 let t=Date.now()
 const seats=[mix({op:'create',name:'A',drink:'soft',edition:'31'},t)]
 for(let i=1;i<4;i++)seats.push(mix({op:'join',code:seats[0].code,name:'P'+i,drink:'soft'},t))
 const state=i=>mix({...seats[i],op:'state'},t)
 const act=(i,op,value)=>mix({...seats[i],op,value,rev:state(i).rev},t)
 assert.equal(act(0,'start').total,10)
 for(let i=0;i<4;i++)act(i,'answer',0)
 assert.equal(state(1).result.pending.length,4)
 assert.throws(()=>act(1,'give',1))
 act(1,'give',2)
 assert.throws(()=>act(1,'give',2))
 act(2,'give',-1)
 assert.throws(()=>act(0,'next'))
 act(0,'leave')
 assert(state(1).host)
 assert.deepEqual(state(1).result.pending,[3])
 t+=20001
 assert.equal(state(1).result.pending.length,0)
 assert.equal(state(1).result.gifts.length,1)
 assert.equal(act(1,'next').phase,'play')
 t+=20001
 assert(state(2).host)
}
