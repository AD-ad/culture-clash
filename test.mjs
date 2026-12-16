import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const server=readFileSync(new URL('server.mjs',import.meta.url),'utf8')
const play=vm.runInNewContext(server.slice(server.indexOf('const rooms'),server.indexOf('setInterval'))+';play',{...await import('node:crypto')})
const ui=readFileSync(new URL('index.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0]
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
 screen(0);act(0,'start')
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
