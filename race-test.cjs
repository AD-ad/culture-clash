const assert=require("node:assert/strict"),A=require("./live.cjs"),R=require("./rules.cjs"),K=require("./race18.cjs");
function start(track=0,n=2){
 const s=R.fresh();for(let i=0;i<n;i++)R.join(s,{id:i});
 assert.throws(()=>R.step(s,0,"config",{k:"circuit",v:3}));
 R.step(s,0,"config",{k:"circuit",v:track});R.step(s,0,"start",10);
 A.prepare(s,s.ps.map((_,i)=>i),0,0,100);s.round.festival=true;
 const L=A.open(s,0),now=s.round.start;assert.equal(s.round.track,track);
 return {s,L,p:L.ps[0],q:L.ps[1],tick:ms=>A.frame(s,L,now+ms)}
}
for(let c=0;c<3;c++){
 assert.deepEqual(K.lane18(c,0),K.lane18(c,250));
 for(let j=0;j<500;j++){
  const a=K.lane18(c,j/2),b=K.lane18(c,(j+1)/2);
  assert(Math.abs(Math.hypot(...a.map((v,i)=>v-b[i]))-.5)<.004)
 }
 for(let n=2;n<=6;n++){
  let {s,L,tick}=start(c,n);L.keys.fill(1);
  for(let i=0;i<n;i++)if(i)s.ps[i].bot=true,s.ps[i].rate=55+i*5;
  tick(45000);
  assert(L.ps.some(p=>p.finish));assert(L.ps.every(p=>Number.isFinite(p.points)&&p.prog<=750&&Math.abs(p.side)<=4.85));
  A.finish(s,L,s.round.end);assert.equal(s.phase,"result");assert(s.log.includes(" s"));
 }
 const {p,tick}=start(c);p.prog=40;p.side=K.feature18(c,0);tick(100);
 if(c===1)assert(p.spin>0);else assert(p.boost>0);
 if(!c)assert(p.air>0)
}
for(let power=1;power<=4;power++){
 const {p,q,L,tick}=start();p.power=power;L.keys[0]=16;
 q.prog=power===4?8:40;p.prog=10;if(power===4)q.side=p.side;
 tick(20);assert(!p.power);
 if(power===1)assert(p.boost>1);
 if(power===2)assert(p.shield>4);
 if(power===3){assert.equal(L.fx.waves.length,1);tick(760);assert(q.spin>.76)}
 if(power===4){assert.equal(L.fx.mines.length,1);tick(60);assert(q.spin>.06)}
}
{let {p,q,L,tick}=start();p.power=3;q.shield=4;q.prog=24;L.keys[0]=16;tick(770);assert.equal(q.shield,0);assert(!q.spin)}
{let {p,L,tick}=start();p.vel=20;L.keys[0]=12;tick(480);L.keys[0]=1;tick(500);assert(p.boost>.5)}
{let {p,L,tick}=start();p.prog=11;p.side=0;tick(20);assert(p.power);L.keys[0]=16;tick(40);assert(!p.power);tick(60);assert(!p.power)}
console.log("Grand Prix • 3 tracés fermés, 15 courses à 2–6, arrivée, objets, bouclier, obstacles et dérapage validés")
