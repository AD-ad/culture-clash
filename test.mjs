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
