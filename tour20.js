function score20(ps,total){
 const sorted=[...ps].sort((a,b)=>b.points-a.points);
 return sorted.map(p=>{
 const rank=sorted.findIndex(q=>q.points===p.points);
 const award=[10,6,4,2,1,0][rank];total[p.id]+=award;
 return {id:p.id,award,time:racerLabel18(p),rank:rank+1,total:total[p.id]};
 });
}
function padMask20(p,kart){
 if(!p)return 0;
 const down=i=>p.buttons[i]?.pressed,x=p.axes[0],y=p.axes[1];
 return (x>.31||down(15)?8:x<-.31||down(14)?2:0)|
 (y>.31||down(13)||kart&&down(6)?4:y<-.31||down(12)||kart&&down(7)?1:0)|(down(0)?16:0);
}
let tour20=null,world20=0;
function records20(){
 try{return JSON.parse(localStorage.getItem('cc20-times'))||[]}catch{return []}
}
function start20(){
 const seats=+$('#drivers18').value;
 const state={seats,total:[0,0,0,0],round:0};
 window.demo14(0,0,seats);tour20=state;
}
function podium20(L){
 const state=tour20,k=state.round,rows=score20(L.ps,state.total),final=k===2;
 const times=records20(),human=L.ps.find(p=>p.id===0);
 const pb=human?.finish>0&&(!times[k]||human.finish<times[k]);
 if(pb){times[k]=human.finish;try{localStorage.setItem('cc20-times',JSON.stringify(times))}catch{}}
 const board=[...rows].sort((a,b)=>b.total-a.total);
 const leader=board.filter(p=>p.total===board[0].total).map(p=>esc(s.ps[p.id].n)).join(' & ');
 page(`<section class="cup20" style="--scene:url(assets/art19-${skyTracks19[k]}.webp)"><article>
 <small>GRAND PRIX　 /　 ${k+1} SUR 3　 •　 ${tracks18[k]}</small>
 <h1>${final?'Coupe terminée':'Classement général'}</h1>
 <p>${final?'Victoire de ':'En tête　'}<b>${leader}</b></p>
 <table><thead><tr><th>Pilote</th><th>Course</th><th>Gain</th><th>Total</th></tr></thead><tbody>
 ${board.map(p=>`<tr class="${p.id===0?'mine20':''}"><td>${esc(s.ps[p.id].n)}</td><td>${p.time}</td><td>+${p.award}</td><td>${p.total}</td></tr>`).join('')}</tbody></table>
 <p>${pb?'Nouveau record personnel • ':''}${times[k]?'Meilleur temps J1　'+times[k].toFixed(2)+' s':''}</p>
 <button class="primary" id="next20">${final?'Rejouer la coupe':'Départ　•　'+tracks18[k+1]}</button>
 <button id="back20">Retour à l’arcade</button></article></section>`);
 $('#next20').onclick=()=>{if(final){state.total.fill(0);state.round=0}else state.round++;window.demo14(0,state.round,state.seats);tour20=state};
 $('#back20').onclick=()=>{tour20=null;arcadeMenu()};$('#next20').focus();
}
function garage20(){
 const menu=$('.cup18');if(!menu)return;
 const t=records20();
 menu.querySelectorAll('button').forEach((b,i)=>{if(t[i])b.insertAdjacentHTML('beforeend','<small style="display:block">J1　'+t[i].toFixed(2)+' s</small>')});
 menu.insertAdjacentHTML('beforeend','<button class="primary" id="cupGo20">Coupe • Les trois circuits</button><small>10 / 6 / 4 / 2 points par course　·　Manette　RT accélère, LT freine, A utilise l’objet</small>');
 $('#cupGo20').onclick=start20;
}
function lobby20(){
 const root=$('.launch');if(!root)return;
 root.insertAdjacentHTML('beforeend','<nav class="world20" aria-label="Univers de départ">'+skyMaps19.map((key,i)=>'<button aria-pressed="'+(i===world20)+'" style="--image:url(assets/art19-'+key+'.webp)">'+maps[i][0]+'</button>').join('')+'</nav>');
 root.querySelectorAll('.world20 button').forEach((b,i)=>b.onclick=()=>{world20=i;home();$('.world20').children[i].focus({preventScroll:true})});
 if(matchMedia('(max-aspect-ratio:1/1)').matches)root.querySelector('.actions').prepend(root.querySelector('.world20'));
 const play=root.querySelector('.more15 button');play.textContent='Jouer • '+maps[world20][0];
}
function watch20(){
 let prev=0,last=0;
 function tick(now){
 requestAnimationFrame(tick);
 if(now-last<45)return;last=now;
 const pad=Array.from(navigator.getGamepads?.()||[]).find(Boolean);
 if(!pad||document.hidden){prev=0;return}
 const buttons=padMask20(pad,false),press=buttons&~prev;prev=buttons;
 if(!press||$('.realtime')||$('.machine'))return;
 const scope=dlg.open?dlg:main;
 const list=[...scope.querySelectorAll('button:not(:disabled),select,summary')].filter(el=>el.getClientRects().length);
 if(!list.length)return;
 let i=list.indexOf(document.activeElement);
 if(press&16){if(i>=0)list[i].click();else list[0].focus();return}
 if(i>=0&&list[i].tagName==='SELECT'&&(press&10)){
 const el=list[i];el.selectedIndex=(el.selectedIndex+(press&8?1:-1)+el.length)%el.length;el.dispatchEvent(new Event('change'));return}
 list[i<0?0:(i+(press&3?-1:1)+list.length)%list.length].focus();
 }
 requestAnimationFrame(tick);
}
watch20();
