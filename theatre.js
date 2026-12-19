// Théâtre des mondes • décors en volumes et chemins de médaillons
const acts=['La ronde des astres','Les forges du soleil','Paris suspendu','La mer des lanternes'];
const inks=[
 ['#100e36','#9055ae','#2b1f53','#6240ad','#4fe6dc','#ffd68d'],
 ['#6c1536','#ffb04e','#421e36','#ac3243','#ff7037','#ffe487'],
 ['#161d59','#ff9396','#242648','#535396','#ff789a','#ffe8b1'],
 ['#00668b','#a1ffc7','#08465e','#107b85','#ff7163','#ffedad']
];
function theatre(e,w,home){
 const sc=e.scene3,R=diceSeed(506+w),[night,haze,ink,mid,bright,gold]=inks[w],nodes=worlds[w].nodes;
 const places=nodes.map((n,i)=>{
 const x=(n.x-13)*4,z=(n.y-9)*4;
 return new V.Vector3(x,3+[1.6*Math.cos(Math.hypot(x,z)*.14),2.3*Math.sin(x*.13)*Math.cos(.12*z),1.25*Math.cos(z*.2),1.7*Math.sin(.11*x+.16*z)][w],z)
 });
 const start=places[0],dir=places[8].clone().sub(start).setY(0).normalize(),right=new V.Vector3(-dir.z,0,dir.x);
 const at=(d,u)=>start.clone().addScaledVector(dir,d).addScaledVector(right,u);
 const sun=sc.children.find(q=>q.isDirectionalLight),ambient=sc.children.find(q=>q.isHemisphereLight);
 sun.position.set(-38,62,24);sun.intensity=2.35;ambient.intensity=1.87;ambient.color.set('#fff2ed');ambient.groundColor.set(mid);
 sc.fog=new V.FogExp2(haze,.011);sc.background=new V.Color(night);
 const dome=new V.Mesh(new V.SphereGeometry(195,40,28),new V.ShaderMaterial({side:V.BackSide,depthWrite:false,uniforms:{top:{value:new V.Color(night)},base:{value:new V.Color(haze)}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;uniform vec3 top,base;void main(){vec3 n=normalize(v);float a=smoothstep(-.16,.52,n.y);vec3 c=mix(base,top,pow(a,.67));float rays=pow(abs(cos(atan(n.z,n.x)*23.+n.y*1.7)),16.);c+=.035*rays*base;gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));
 sc.add(dome);
 const geo={b:new V.BoxGeometry(),s:new V.SphereGeometry(1,16,10),j:new V.SphereGeometry(1,20,8,0,TA,0,Pi/2),c:new V.CylinderGeometry(1,1,1,24),p:new V.CylinderGeometry(.08,1,1,8),u:new V.CylinderGeometry(1,.09,1,7),r:new V.TorusGeometry(1,.032,5,48),d:new V.OctahedronGeometry(),f:new V.CircleGeometry(1,36)};
 const batches=new Map(),tmp=new V.Object3D(),lit=new V.MeshLambertMaterial({flatShading:true}),flat=new V.MeshBasicMaterial({side:V.DoubleSide}),motion=[];
 function shape(k,col,x,y,z,a,b=a,c=a,rx=0,ry=0,rz=0){
 const id=typeof col==="object"?col:k+col;let g=batches.get(id);
 if(!g)batches.set(id,g={k,col,list:[]});
 tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz);tmp.scale.set(a,b,c);tmp.updateMatrix();g.list.push(tmp.matrix.clone())
 }
 function bake(parent){
 for(const {k,col,list} of batches.values()){
 const m=new V.InstancedMesh(geo[k],typeof col==='object'?col:col[0]==='!'?flat:lit,list.length);
 list.forEach((v,i)=>{m.setMatrixAt(i,v);if(typeof col==='string')m.setColorAt(i,new V.Color(col.replace('!','')))});
 parent.add(m)
 }batches.clear()
 }
 function beam(a,b,size,col){
 const delta=b.clone().sub(a),center=a.clone().lerp(b,.5);
 tmp.quaternion.setFromUnitVectors(new V.Vector3(0,1,0),delta.clone().normalize());
 const {x,y,z}=tmp.rotation;shape('b',col,center.x,center.y,center.z,size,delta.length(),size,x,y,z)
 }
 function float(x,y,z,rate,amp,spin=0){
 const g=holder(sc,x,y,z);bake(g);motion.push(t=>{g.position.y=y+amp*Math.sin(t*rate+x);g.rotation.y=t*spin})
 }
 const stamps={};
 nodes.forEach((n,i)=>{
 const a=places[i],{x,y,z}=a,r=i===0?2.16:i<8?1.87:1.55;
 shape('c',ink,x,y-.45,z,r,.82,r);
 if(w===2){shape('c',gold,x,y-1.6,z,.43,2.1,.43);shape('c',mid,x,y-3.5,z,.28,4,.28)}
 if(w===1)for(let q=0;q<5;q++)shape('d',q%2?ink:mid,x+Math.cos(q*TA/5)*r*.58,y-3.52,z+Math.sin(q*TA/5)*r*.58,.56,1+R()*2,.56);
 if(w===3)for(let q=0;q<6;q++)shape('s',q%2?mid:bright,x+Math.cos(q*TA/6)*r*.7,y-.86,z+Math.sin(q*TA/6)*r*.7,.58,.35,.58);shape('c',gold,x,y-.14,z,r+.045,.17,r+.045);
 shape('c','!'+bright,x,y-.63,z,r+.02,.08,r+.02);
 if(w===0)shape('u',mid,x,y-1.6,z,r,1.65,r);
 shape('f',stamps[n.v]??=tile11(w,n.v),x,y+.01,z,r-.075,r-.075,1,-Pi/2,0,Math.atan2(dir.x,-dir.z));
 if(i<8){shape('u',ink,x,y-5,z,1.65,8,1.65);shape('d','!'+gold,x,y-9,z,.32,1,.32)}
 for(const j of n.ways){
 const b=places[j],v=b.clone().sub(a),side=new V.Vector3(-v.z,0,v.x).normalize();
 for(const h of [-.54,.54]){const shift=side.clone().multiplyScalar(h).setY(-.44);beam(a.clone().add(shift),b.clone().add(shift),.22,gold)}
 const p=a.clone().lerp(b,.5);shape('d','!'+gold,p.x,p.y-.18,p.z,.23,.17,.23)
 }
 });
 bake(sc);
 const skylineStart=sc.children.length;
 // Plusieurs rangées de silhouettes découpées sur l'horizon.
 for(let i=0;i<80;i++){
 const a=i*TA/80,r=76+17*R(),x=r*Math.sin(a),z=r*Math.cos(a),h=9+R()*28;
 shape(w===2?'b':'p',i%2?mid:ink,x,h*.5-10,z,9,h,9);
 if(w===2)shape('p',ink,x,h-7,z,7,7,7)
 }
 for(let i=0;i<320;i++){
 const a=R()*TA,r=24+R()*84,q=.025+R()*.115;
 shape('d','!'+gold,Math.sin(a)*r,R()*56-12,Math.cos(a)*r,q,q*2,q)
 }
 for(let i=0;i<80;i++){
 const x=R()*121-60,z=R()*100-50,r=1.5+3*R(),y=R()*5-7;
 if(places.some(p=>Math.hypot(p.x-x,p.z-z)<r+2.6))continue;
 shape('u',ink,x,y-4,z,r,9,r);shape('c',mid,x,y+.5,z,r,.6,r);
 if(w===0){shape('d',bright,x,y+1,z,r*.38,r*1.35,r*.38);shape('r',gold,x,y+1,z,r*.84,r*.84,r*.84,1.3)}
 if(w===1){for(let j=-1;j<2;j++){let h=2+R()*6;shape('b',ink,x+j*.9,y+h/2,z,1,h,1);shape('b','!'+bright,x+j*.9,y+h,z,1,.3,1)}}
 if(w===2){shape('b',gold,x,y+2,z,r,4,r);shape('p',ink,x,y+5,z,r*.93,2.4,r*.93);shape('c',ink,x,y+7,z,.08,4,.08)}
 if(w===3)for(let j=-2;j<3;j++){shape('s',j%2?bright:gold,x+.58*j,y+2,z,.36,1.2+R()*2,.45,0,0,-.32*j)}
 }
 bake(sc);
 function landmark(x,y,z,r){
 if(w===0){
 shape('s',mid,0,0,0,r);shape('s',bright,-r*.19,r*.12,r*.12,r*.87);
 for(let i=0;i<3;i++){let b=r*(1.4+i*.29);shape('r',i===1?'!'+gold:gold,0,0,0,b,b,b,1.26,.12,i*.4);shape('d','!'+gold,b,0,0,r*.13,r*.2,r*.13)}
 shape('r',gold,0,0,0,2.25*r,2.25*r,2.25*r,.24,.34,.64);
 for(let j=0;j<24;j++)shape('b',gold,Math.sin(TA*j/24)*r*2.25,Math.cos(TA*j/24)*r*2.25,0,.07*r,.2*r,.07*r,0,0,-TA*j/24);
 float(x,y,z,.42,.8,.075)
 }else if(w===1){
 shape('s','!'+gold,0,0,0,r);
 for(let j=0;j<16;j++){let a=TA*j/16;shape('d','!'+bright,Math.sin(a)*r*1.36,Math.cos(a)*r*1.36,0,r*.12,r*.32,r*.12,0,0,-a)}
 for(let j=0;j<3;j++){let k=r*(1.7+j*.16);shape('r',j===0?gold:ink,0,0,0,k,k,k,0,j*.66,0)}
 float(x,y,z,.6,.7,.08)
 }else if(w===2){
 shape('s',gold,0,0,0,r*1.9,r,r);
 for(let i=-3;i<=3;i++){let k=r*Math.sqrt(1-(i/4)**2);shape('c',i%2?bright:ink,i*r*.46,0,0,k*1.026,r*.24,k*1.026,0,0,Pi/2)}
 shape('b',ink,0,-r*1.07,0,r*1.6,.38*r,.6*r);shape('b','!'+gold,0,-r*1.09,0,1.36*r,.12*r,.63*r);
 shape('d',bright,-1.7*r,0,0,.6*r,1.3*r,.24*r);
 float(x,y,z,.45,1.1,.09)
 }else{
 shape('j',bright,0,0,0,r,r*.79,r);shape('r','!'+gold,0,0,0,r,r,r,Pi/2);
 for(let i=0;i<12;i++){
 let a=TA*i/12;shape('s',gold,r*.84*Math.cos(a),0,r*.84*Math.sin(a),r*.18,r*.16,r*.18);
 let p=new V.Vector3(.6*r*Math.cos(a),0,.6*r*Math.sin(a));
 for(let j=1;j<=6;j++){let q=new V.Vector3(p.x+.14*r*Math.sin(j+a),-j*r*(.23+.055*(i%3)),p.z+.12*r*Math.cos(j+a));beam(p,q,r*.045,i%2?bright:gold);p=q}
 }float(x,y,z,.75,1.6,.17)
 }}
 for(let j=0;j<6;j++){let a=j*TA/6;landmark(64*Math.sin(a),16+R()*8,55*Math.cos(a),3+R()*3)}
 const hero=at(33,9);landmark(hero.x,10,hero.z,4.4);
 if(w===2){
 const q=at(44,-8);
 for(let j=0;j<4;j++){let a=j*Pi/2+.785;let pt=(h,r)=>new V.Vector3(q.x+r*Math.sin(a),h,q.z+r*Math.cos(a));
 beam(pt(-5,10),pt(10,3),1.3,ink);beam(pt(10,3),pt(29,.2),.82,ink);
 for(let k=0;k<8;k++)beam(pt(10+k*2,3-k*.3),pt(12+k*2,3-k*.3),.15,gold)}
 for(const h of [6,10,26])shape('b',ink,q.x,h,q.z,h===26?3:12,.8,h===26?3:12)
 }
 if(w===1)for(let j=0;j<9;j++){const p=at(37,j*5-24),h=6+R()*12;if(places.some(v=>Math.hypot(v.x-p.x,v.z-p.z)<5.4))continue;shape('p',ink,p.x,0,p.z,5,h,5);shape('d','!'+bright,p.x,h*.5,p.z,.7,2,.7)}
 if(w!==0){shape('c',w===1?'!#ee492d':mid,0,-9,0,114,1,114);
 for(let i=0;i<210;i++)shape('b','!'+gold,140*R()-70,-8.46,120*R()-60,1+4*R(),.04,.12)}
 bake(sc);
 const backdrop=sc.children.slice(skylineStart);
 return {places,time:{value:0},cut:{value:0},orient:(angle,wide,radius)=>{
 const plan=wide||radius>64;
 for(const o of backdrop)o.visible=!plan;
 sc.fog.density=plan?.0008:Math.min(.011,.38/radius);
 dome.visible=!plan
 },dome,orbit:t=>motion.forEach(fn=>fn(t))};
}
function atlasMark(){
 const letters={C:'M32 13L23 4H11L4 12V48L11 56H24L32 47',U:'M4 3V48L12 56H24L32 48V3',L:'M5 3V55H33',T:'M1 5H35M18 5V58',R:'M5 58V5H24L31 12V25L24 32H5M18 32L33 58',E:'M33 5H5V55H33M5 30H27',A:'M2 57L17 4H19L34 57M8 40H28',S:'M31 13L24 5H11L5 12V21L30 39V48L23 55H12L4 48',H:'M4 3V58M32 3V58M4 30H32'};
 const word=(s,x,y,scale,c)=>'<g transform="translate('+x+' '+y+') scale('+scale+')" stroke="'+c+'" stroke-width="7" stroke-linejoin="bevel">'+[...s].map((l,i)=>'<path transform="translate('+i*44+' 0)" d="'+letters[l]+'"/>').join('')+'</g>';
 return '<svg viewBox="0 0 310 158" fill="none" aria-label="Culture Clash" role="img">'+word('CULTURE',5,1,1,'#fff2cd')+word('CLASH',30,74,1.18,'#ffb85b')+'<path fill="#ffe5a0" d="M13 79L16 104 24 110 16 116 13 142 10 116 2 110 10 104ZM297 79L300 104 308 110 300 116 297 142 294 116 286 110 294 104Z"/></svg>'
}
// Portiques sculptés sur les bas-côtés. Aucun changement de collision.
function raceAtlas(sc,path,k){
 const tmp=new V.Object3D(),gold=new V.Color('#ffdb85'),accent=new V.Color(['#ff6990','#ff6329','#7bffff'][k]);
 const jewels=new V.InstancedMesh(new V.OctahedronGeometry(),new V.MeshBasicMaterial(),96);
 let count=0;
 for(let i=8;i<250;i+=31){
 const a=new V.Vector3(...path(i,0)),b=new V.Vector3(...path(i+1,0)),theta=Math.atan2(b.x-a.x,b.z-a.z);
 for(let j=0;j<12;j++){
 const t=(j+.5)*Pi/12;
 tmp.position.set(...path(i,6.65*Math.cos(t),.1+Math.sin(t)*(k===1?8:6.7)));
 tmp.rotation.set(0,theta,t,'YXZ');tmp.scale.set(k===2?1.06:.83,(j%3===0?.81:.37),.29);tmp.updateMatrix();
 jewels.setMatrixAt(count,tmp.matrix);jewels.setColorAt(count++,j%3?accent:gold)
 }
 }
 jewels.count=count;sc.add(jewels)
}
function atlasStage(sc,g){
 const o=holder(sc,0,-1.7,0),pal=inks[(g+1)%4],q=new V.Object3D();
 const band=new V.InstancedMesh(new V.BoxGeometry(),new V.MeshBasicMaterial(),96);
 for(let i=0;i<96;i++){
 const a=i/96*TA,r=14.9;
 q.position.set(r*Math.sin(a),0,r*Math.cos(a));q.rotation.set(0,a,0);q.scale.set(i%4?.07:.23,.12,i%4?.72:1.55);q.updateMatrix();band.setMatrixAt(i,q.matrix);band.setColorAt(i,new V.Color(i%4?pal[5]:pal[4]))
 }
 o.add(band);
 for(let r of [14,15.8]){const m=new V.Mesh(new V.TorusGeometry(r,.052,5,96),new V.MeshBasicMaterial({color:pal[5]}));m.rotation.x=Pi/2;o.add(m)}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 return t=>{if(!reduced)o.rotation.y=t*.035}
}
