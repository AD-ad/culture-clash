// Coordonnées de l'arène dans le plan XZ. Tous les états sont calculés au pas serveur de 20 ms.
const colors15=["#ffb835","#38ddff","#ff5e91","#7bec65","#b48aff","#ffeccd"];
const games15=[
 ["Double hélice","Saute au-dessus des deux bras rouges avec Espace. Ils accélèrent. Une collision coûte 25 points. Reste sur l’anneau."],
 ["Guerre des couleurs","Recouvre le sol en marchant. Charge avec Espace pour voler les dalles adverses. Chaque dalle à ta couleur vaut un point au coup de sifflet."],
 ["Livraison express","Récupère un colis doré à gauche puis traverse jusqu’au quai vert à droite. Évite les chariots rouges, ils font tomber le colis. Espace pour accélérer."],
 ["Bombe minute","Le porteur doit toucher un rival. La bombe explose toutes les six secondes. Échappe à chaque explosion pour marquer 30 points. Espace pour charger."],
 ["Slalom polaire","Gauche et droite pour passer entre les drapeaux. Relâche pour freiner. Chaque porte réussie vaut 15 points. Les portes défilent de plus en plus vite."],
 ["Défense stellaire","Déplace-toi à gauche et à droite. Maintiens Espace pour tirer. Détruis les météorites violettes avant les autres. Les dorées valent le triple."],
 ["Feu de piste","Cours vers la droite en maintenant D ou → au vert. Relâche à l’orange. Bouger au rouge te fait reculer. Franchis la ligne autant de fois que possible."],
 ["Mémoire flash","Repère le symbole annoncé en haut de l’écran. Les quatre dalles se retournent après 1,3 s. Rejoins la bonne avant le gong. Espace pour accélérer. Six manches de quatre secondes."]
];
const cycle15=[18,0,19,23,20,25,21,22,24,16,1,17,3,7];
function rotor15(t){return 1.53*t+.038*t*t+.36}
function trolley15(t,i){return Math.sin(t*(1.55+i*.16)+i*2.7)*5}
function gate15(i){return [-4,2,6,0,-5,-1,5,3,-4,-6,1,6,0,-3,3,6,-1,-5,1,5,-2][i%21]}
function slope15(t){return t*.62+t*t*.008}
function light15(t){
 let f=t;
 for(const d of [1.73,2.38,1.22,2.06,1.45,1.8,1.35,2.14,1.6]){
  if(f<d)return 0;if(f<d+.46)return 1;if(f<d+1.4)return 2;f-=d+1.4;
 }
 return 0
}
function memo15(t,seed){
 const n=Math.floor(t/4),ans=(seed+n*7+Math.floor(n/2)*3)%4;
 const slots=[0,1,2,3];let a=(seed+187*n+33)>>>0;
 for(let i=3;i;i--){a=(Math.imul(a,1664525)+1013904223)>>>0;let j=(a>>>13)%(i+1);[slots[i],slots[j]]=[slots[j],slots[i]]}
 const k=slots.indexOf(ans);
 return {slots,ans,x:k%2?5:-5,y:k>=2?3:-3};
}
function init15(P,g){
 const f={seed:Math.floor(Math.random()*65535)};
 if(g===19)f.tiles=Array(160).fill(-1);
 if(g===21){f.owner=f.seed%P.length;f.lock=.8}
 if(g===23){f.shots=[];f.rocks=[];f.count=0}
 P.forEach((p,j)=>{
   const a=(j+.5)*Math.PI*2/P.length;
   if(g===18){p.x=4.4*Math.cos(a);p.y=4.4*Math.sin(a)}
   if(g===20||g===24){p.x=-8.5;p.y=(j-(P.length-1)/2)*10/P.length}
   if(g===22||g===23){p.x=(j-(P.length-1)/2)*12/P.length;p.y=g===22?2.5:4.7}
 });
 return f
}
function simulate15(L,s,t,dt){
 const P=L.ps,g=s.round.game,F=L.fx,now=L.tick;
 const zone=g===25?memo15(t,F.seed):null,sec=t%4;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const limit=(v,d)=>Math.min(d,Math.max(-d,v));
 if(g===23){
   if(now%21===1){
    const i=F.count++;
    F.rocks.push({x:((F.seed+73*i)%170)/10-8.5,y:-6,h:i%5===3?3:1})
   }
   for(const a of F.rocks)a.y+=dt*(2.25+t*.065);
   for(const a of F.shots)a.y-=dt*16;
   for(const b of F.shots)for(const a of F.rocks)if(a.h&&dist(a,b)<.83){
     P[b.j].points+=a.h*10;a.h=0;b.y=-12;break
   }
   F.rocks=F.rocks.filter(a=>a.y<5&&a.h);F.shots=F.shots.filter(a=>a.y>-7);
 }
 for(let j=0;j<P.length;j++){
  const p=P[j],u=s.ps[p.id],rate=(u.rate||65)/100;
  let k=L.keys[j],dx=+(!!(k&8))-!!(k&2),dy=+(!!(k&4))-!!(k&1),act=!!(k&16);
  if(u.bot){
    let x=0,y=0;
    if(g===18){
      x=p.x;y=p.y;
      const a=rotor15(t+.3)-Math.atan2(y,x);
      act=Math.abs(Math.sin(a))<.25 && (Math.floor(t*1.1)*37+j*29)%100<rate*107;
    }
    if(g===19){const n=Math.floor(t/(.74+rate));x=8*Math.sin(n*2.2+j*4);y=5*Math.cos(n*1.21+j);act=rate>.58}
    if(g===20){x=p.cargo?9:-9;y=p.y;act=rate>.55;for(let i=0;i<3;i++)if(Math.abs(p.x+4-4*i)<2.2&&Math.abs(trolley15(t+.2,i)-p.y)<1.9)y=p.y>0?-4:4}
    if(g===21){
      const o=P[F.owner],chase=j===F.owner;
      const other=chase?P.filter(a=>a!==p).sort((a,b)=>dist(p,a)-dist(p,b))[0]:o;
      x=chase?other.x:limit((p.x-other.x)*3,8.8);y=chase?other.y:limit((p.y-other.y)*3,5);
      if(!chase&&dist(p,other)>6){x=Math.sin(t+j)*6;y=Math.cos(t+j)*4}act=dist(p,other)<4;
    }
    if(g===22){x=gate15(Math.max(0,Math.floor(slope15(t))));y=p.y}
    if(g===23){x=F.rocks[0]?.x??0;y=p.y;act=true}
    if(g===24){x=light15(Math.max(0,t-(1-rate)*.81))===0?10:p.x;y=p.y}
    if(g===25){x=zone.x;y=zone.y;if(((j*31+Math.floor(t/4)*47)%100)>rate*110)x=-x;act=sec>1}
    dx=Math.abs(x-p.x)>.25?Math.sign(x-p.x):0;dy=Math.abs(y-p.y)>.25?Math.sign(y-p.y):0;
    if(g!==18&&g!==24&&(t+j*.2)%1.3<(1-rate)*.5){dx=dy=0;act=false}
  }
  if(g===18){
   if(act&&t-p.last>.87)p.last=t;
   const v=t-p.last;p.air=Math.max(0,1.86-14*(v-.365)**2);
   const a=Math.atan2(p.y,p.x)-rotor15(t);
   if(t>.85&&p.air<.66&&Math.abs(Math.sin(a))*Math.hypot(p.x,p.y)<.53&&t>(p.inv||0)){
    p.inv=t+.62;p.hit=t;p.falls=(p.falls||0)+1;
   }
   p.points=Math.max(0,Math.floor(10*t)-25*(p.falls||0))
  }else if(g===22||g===23){
   dy=0;
   if(g===23&&act&&t-p.last>.31){F.shots.push({x:p.x,y:4,j});p.last=t}
   const step=slope15(t);
   if(g===22&&step%1>.78&&p.flag!==Math.floor(step)){
    p.flag=Math.floor(step);
    if(Math.abs(p.x-gate15(p.flag))<2.08)p.points+=15;else p.hit=t
   }
  }else if(g===24){
   const f=light15(t);
   if(dx>0&&f===2&&t>(p.inv||0)){p.hit=t;p.inv=t+1.1;p.prog=Math.max(0,p.prog-4)}
   p.vx=dx>0&&f===0&&t>(p.inv||0)?6:0;p.prog+=dt*p.vx;
   p.x=-9+(p.prog%18);p.points=Math.floor(p.prog*10);continue;
  }else if(act&&t-p.last>1.17){p.last=t}
  const speed=(g===22||g===23?10:5.75)*(u.bot?.7+rate*.32:1)*(g!==18&&g!==22&&g!==23&&t-p.last<.21?2.1:1)/Math.max(1,Math.hypot(dx,dy));
  p.vx+=(dx*speed-p.vx)*.31;p.vy+=(dy*speed-p.vy)*.31;
  p.x=limit(p.x+p.vx*dt,9.45);p.y=limit(p.y+p.vy*dt,5.55);
  if(g===18){let r=Math.hypot(p.x,p.y)||1,rad=Math.max(2.35,Math.min(5.55,r));p.x*=rad/r;p.y*=rad/r}
  if(g===19){const n=Math.floor((p.y+6)/1.2)*16+Math.floor((p.x+10)/1.25);F.tiles[n]=j}
  if(g===20){
   if(p.x<-7.5)p.cargo=true;
   if(p.cargo&&p.x>7.5){p.points+=30;p.cargo=false}
   if(p.cargo)for(let i=0;i<3;i++)if(Math.abs(p.x+4-i*4)<.99&&Math.abs(p.y-trolley15(t,i))<1.17){p.cargo=false;p.hit=t}
  }
  if(g===25&&sec>3.74&&p.flag!==Math.floor(t/4)){
   p.flag=Math.floor(t/4);
   if(p.x*zone.x>0&&p.y*zone.y>0)p.points+=25;else p.hit=t;
  }
 }
 if(g===19){for(const p of P)p.points=0;for(const j of F.tiles)if(j>=0)P[j].points++}
 if(g===21){
   if(now%300===0){P.forEach((p,i)=>{if(i!==F.owner)p.points+=30;else p.hit=t});F.owner=(F.owner+1)%P.length;F.lock=t+1}
   if(t>F.lock)for(let i=0;i<P.length;i++)if(i!==F.owner&&dist(P[F.owner],P[i])<1.37){F.owner=i;F.lock=t+.8;break}
 }
}
module.exports={cycle15,games15,rotor15,trolley15,gate15,slope15,light15,memo15,init15,simulate15}
