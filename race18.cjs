// Courbes fermées rééchantillonnées tous les 50 cm. Le serveur et le rendu utilisent les mêmes virages.
const tracks18=["Sakura Express","Canyon Cuivré","Station Zéro"];
const powers18=["","Turbo","Bulle","Onde","Mine"];
const tracksData18=tracks18.map((_,k)=>{
 const P=[],T=Math.PI*2;
 for(let j=0;j<=1000;j++){
  const a=T*j/1000,X=Math.cos(a),Z=Math.sin(a);
  const x=k===0?43*X+6*Math.cos(2*a):k===1?45*X+3*Math.sin(3*a):38*X+5*Math.cos(3*a);
  const z=k===0?35*Z+6*Math.sin(3*a):k===1?34*Z-7*Math.sin(2*a):43*Z+3*Math.sin(4*a);
  const y=k===0?1.8*Math.sin(2*a):k===1?3*Math.sin(3*a)+1.4*Z:3.5*Math.sin(2*a)+1.3*Math.sin(4*a);
  const u=P[j-1];P.push({x,y,z,l:j?u.l+Math.hypot(x-u.x,y-u.y,z-u.z):0})
 }
 const scale=250/P[1000].l,A=[];
 for(let i=0,j=1;i<500;i++){
  const l=i*.5/scale;while(P[j].l<l)j++;
  const u=P[j-1],v=P[j],f=(l-u.l)/(v.l-u.l);
  A.push(["x","y","z"].map(n=>scale*(u[n]+f*(v[n]-u[n]))))
 }
 return A.map(([x,y,z],i)=>{
  const a=A[(i+498)%500],b=A[(i+2)%500],dx=b[0]-a[0],dz=b[2]-a[2],d=Math.hypot(dx,dz);
  return {x,y,z,rx:-dz/d,rz:dx/d}
 })
});
function lane18(k,p,side=0,h=0){
 const n=((p*2)%500+500)%500,i=n|0,f=n-i,A=tracksData18[k],a=A[i],b=A[(i+1)%500];
 return [a.x+(b.x-a.x)*f+side*(a.rx+(b.rx-a.rx)*f),a.y+(b.y-a.y)*f+h,a.z+(b.z-a.z)*f+side*(a.rz+(b.rz-a.rz)*f)]
}
const gate18=(c,j)=>[-2.25,2.25,0,2.25,-2.25][(j+c)%5];
function boxes18(c,n){return n%5===0?[-3,0,3]:[gate18(c,n)]}
function feature18(c,n){return c===2?0:n%5%2?2.45:-2.45}
const racerLabel18=p=>p.finish?p.finish.toFixed(2)+" s":Math.floor(p.prog)+" m";
function race18(s,L,dt,t){
 const P=L.ps,c=s.round.track,fx=L.fx,A=tracksData18[c];
 const cap=(x,a,b)=>Math.max(a,Math.min(x,b));
 function strike(p){
  if(p.shield>t){p.shield=0;p.flash=t+.35;return}
  if(p.immune>t||p.finish)return;
  p.spin=t+.64;p.immune=t+1.6;p.vel*=.41;p.boost=0
 }
 for(let j=fx.mines.length-1;j>=0;j--){
  const m=fx.mines[j],p=P.find(v=>!v.finish&&v.id!==m.id&&v.team!==m.team&&v.air<.5&&Math.abs(v.side-m.x)<1.17&&Math.abs((v.prog-m.p+1125)%250-125)<1.3);
  if(p)strike(p);if(p||m.end<t)fx.mines.splice(j,1)
 }
 for(let j=fx.waves.length-1;j>=0;j--){
  const m=fx.waves[j],p=P[m.to];if(t>=m.end){strike(p);fx.waves.splice(j,1)}
 }
 for(const [j,p] of P.entries()){
  if(p.finish)continue;
  const u=s.ps[p.id],bot=u.bot,rate=(u.rate||65)/100;
  let keys=L.keys[j],n=Math.floor(p.prog/50),d=p.prog%50;
  if(bot){
    const goal=d>30&&d<44&&rate>.49?(c===1?-feature18(c,n):feature18(c,n)):d<15?gate18(c,n):d<30?[2.4,-2.4,0,2.4,-2.4][n%5]:gate18(c,n+1);
    keys=1|(p.side<goal-.33?8:p.side>goal+.33?2:0);
    if(p.power&&t-p.take>.43+(1-rate)*1.5)keys|=16;
    if((t+j*.31)%3<(1-rate)*.64)keys=0
  }
  if((keys&16)&&!p.press&&p.power&&!(p.spin>t)){
    const item=p.power;p.power=0;
    if(item===1){p.boost=t+1.75;p.vel+=9}
    if(item===2)p.shield=t+5;
    if(item===3){
     const q=P.filter(v=>v!==p&&!v.finish&&v.team!==p.team&&v.prog>p.prog).sort((a,b)=>a.prog-b.prog)[0];
     if(q)fx.waves.push({from:j,to:P.indexOf(q),end:t+.7});else p.shield=t+3
    }
    if(item===4)fx.mines.push({id:p.id,team:p.team,p:p.prog-2,x:p.side,end:t+9})
  }
  p.press=!!(keys&16);
  const spin=p.spin>t,dx=spin?0:+!!(keys&8)-!!(keys&2);
  const i=Math.floor(p.prog*2)%500,a=A[(i+495)%500],b=A[(i+5)%500],curve=a.rx*b.rz-a.rz*b.rx;
  const drift=!bot&&dx&&(keys&4)&&p.vel>11&&!spin;
  if(drift)p.drift=Math.min(.91,(p.drift||0)+dt);
  else if(p.drift){
    if(!spin&&p.drift>.42&&t>(p.nextDrift||0)){
     p.boost=Math.max(p.boost||0,t+.75);p.nextDrift=t+2.35
    }
    p.drift=0
  }
  p.vx+=(dx*(drift?12:10.4)-curve*p.vel*.56*Math.min(1,p.prog/25)-p.vx-(dx===0?p.side*.42:0))*dt*8;
  p.side=cap(p.side+dt*p.vx,-4.85,4.85);
  if(Math.abs(p.side)>4.78){p.vx*=-.45;p.side*=.975}
  if(d>=11&&d<14&&p.box!==n&&!p.power&&boxes18(c,n).some(x=>Math.abs(p.side-x)<1.61)){
    p.box=n;p.take=t;
    const rank=P.filter(q=>q.prog>p.prog).length;
    p.power=rank>=P.length-1&&n%2===0?1:[1,3,2,4,3,1,4,2][(n+j*3+c)%8]
  }
  if(d>=25&&d<29&&p.flag!==n&&Math.abs(p.side-[2.4,-2.4,0,2.4,-2.4][n%5])<=1.15){
   p.chain=p.flag===n-1?Math.min(3,(p.chain||0)+1):1;p.flag=n;
   p.boost=Math.max(p.boost||0,t+.75+.27*(p.chain-1));p.vel+=6
  }
  if(d>=39&&d<42&&p.feature!==n&&Math.abs(p.side-feature18(c,n))<(c===2?1.9:1.55)){
    p.feature=n;
    if(c===1)strike(p);
    else {
     if(c===0)p.fly=t;
     p.boost=Math.max(p.boost||0,t+(c===0?.81:1.25));p.vel+=7
    }
  }
  p.air=p.fly&&t-p.fly<.77?Math.sin((t-p.fly)*Math.PI/.77)*1.78:0;
  const brake=keys&4,top=(bot?15+rate*15:30)+(p.boost>t?9:0);
  p.vel=cap(p.vel+dt*((spin?-8:drift?-5:brake?-28:keys&1?15:-6)-(Math.abs(p.side)>4.15?.95:0)*p.vel),0,top);
  p.vy=p.vel;p.prog+=dt*p.vel;
  if(p.prog>=750){
   p.finish=t-(p.prog-750)/Math.max(.01,p.vel);p.prog=750;p.vel=p.air=0;
   p.points=750+Math.round((45-p.finish)*1000)/100;
   fx.deadline??=Math.min(45,t+8)
  }else p.points=Math.floor(p.prog)
 }
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
  const a=P[i],b=P[j];
  if(a.finish||b.finish||a.air>.5||b.air>.5||Math.abs(a.prog-b.prog)>2.25||Math.abs(a.side-b.side)>2.02)continue;
  const dir=a.side>b.side?1:-1;
  const push=Math.min(.25,(2.02-Math.abs(a.side-b.side))*.52);
  a.side=cap(a.side+dir*push,-4.85,4.85);b.side=cap(b.side-dir*push,-4.85,4.85);
  if(a.vx*dir<0)a.vx*=.38;if(b.vx*dir>0)b.vx*=.38
 }
 if(P.every(p=>p.finish)||t>=fx.deadline)L.done18=true
}
module.exports={feature18,boxes18,tracks18,tracksData18,lane18,gate18,race18,racerLabel18}
