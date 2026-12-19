"use strict";
const assert = require("node:assert/strict");
const R = require("./rules.cjs"), A = require("./live.cjs"), D = require("./duel.cjs");
const modern = R.gameList.length > 8;
function game(n, format=0, g=5, bots=false) {
  const s = R.fresh(); s.variant=2;
  for(let i=0;i<n;i++) R.join(s,{id:i,n:"P"+i});
  if(bots) for(let i=1;i<n;i++) Object.assign(s.ps[i],{bot:true,rate:100});
  A.prepare(s,s.ps.map((_,i)=>i),g,format,1000);
  const L=A.open(s,1000), start=s.round.start;
  return {s,L,start, frame:(ms)=>A.frame(s,L,start+ms),
    send:(seat, i, answer, ms, extra={})=>A.command(s,L,seat,{index:i,answer,...extra},start+ms)};
}
assert.equal(D.speedBonus(1999),30);
assert.equal(D.speedBonus(2000),20);
assert.equal(D.speedBonus(3999),20);
assert.equal(D.speedBonus(4000),10);

let scenarios=0;
for(const [n,format] of [[2,1],[4,2],[5,3],[6,0]]) {
  const {s,L,start,frame,send}=game(n,format);
  assert.equal(s.round.end-start,48000);
  assert.deepEqual(new Set(L.q.map(q=>q.type)),new Set(D.TYPES));
  const totals=Array(n).fill(0);
  assert.deepEqual(frame(-1).quiz.opts,[]);
  assert.equal(frame(-1).quiz.prompt,"");
  assert.notEqual(send(0,0,0,-1),true);
  for(let i=0;i<6;i++) {
    const at=i*8000, q=L.q[i], correct=q.opts.indexOf(q.right), wrong=(correct+1)%q.opts.length;
    assert.equal(new Set(q.opts).size,q.opts.length);
    assert(q.opts.length===2||q.opts.length===4);
    assert.equal(frame(at).quiz.correct,null);
    assert.equal(frame(at).quiz.solution,null);
    assert.notEqual(send(0,i,99,at+10),true);
    assert.notEqual(send(0,i,1.5,at+10),true);
    assert.notEqual(send(0,i+1,correct,at+10),true);
    assert.notEqual(send(n,i,correct,at+10),true);
    // Tous les joueurs répondent à la même question, dans trois bandes temporelles.
    // Deux réponses à l'instant exact ont le même score; aucune prime de "premier clic".
    const answers=Array.from({length:n},(_,j)=>({j,answer:j===n-1&&i===1?wrong:correct,
      age: i===2&&j===n-1 ? 6000 : [500,500,2500,4200,5000,5900][j]}));
    for(const {j,answer,age} of answers) {
      const accepted=send(j,i,answer,at+age,{at:-100000,points:999999});
      assert.equal(accepted===true,age<6000);
      if(age<6000) {
        if(answer===correct)totals[j]+=100+D.speedBonus(age);
        assert.notEqual(send(j,i,correct,at+age),true);
      }
    }
    const before=frame(at+5999);
    // Scores du tour invisibles jusqu'au cutoff, même pour les joueurs qui ont répondu.
    const expectedBefore=totals.map((v,j)=>v-(L.answers[j][i]?.points||0));
    assert.deepEqual(before.ps.map(p=>p.points),expectedBefore);
    assert.equal(before.quiz.correct,null);assert.equal(before.quiz.solution,null);
    assert.equal(before.quiz.won,false);assert(!("mine" in before.quiz));
    for(const p of before.ps) assert.deepEqual(Object.keys(p).sort(),["id","points","team"]);
    for(let j=0;j<n;j++){
      const own=A.forSeat(before,L,j);assert.equal(own.quiz.mine,L.answers[j][i]?.answer??null);
      assert.equal(own.quiz.bonus,null);assert.equal(own.quiz.earned,null);
    }
    assert.equal(A.forSeat(before,L,999).quiz.mine,null);
    const reveal=frame(at+6000);
    assert.equal(reveal.quiz.correct,correct);
    assert.equal(reveal.quiz.solution,q.solution);
    assert.deepEqual(reveal.ps.map(p=>p.points),totals);
    for(let j=0;j<n;j++){
      const own=A.forSeat(reveal,L,j);
      assert.equal(own.quiz.earned,L.answers[j][i]?.points??0);
      assert.equal(own.quiz.bonus,L.answers[j][i]?.bonus??0);
    }
    assert.notEqual(send(0,i,correct,at+6001),true);
    if(i<5) assert.equal(frame(at+8000).quiz.i,i+1);
    scenarios++;
  }
  A.finish(s,L,s.round.end);
  assert.equal(s.phase,"result");
  assert.deepEqual(L.ps.map(p=>p.points),totals);
  // Clavier/input ne sont pas un pouvoir de modifier les récompenses.
  assert(s.ps.every(p=>[0,100].includes(p.pts)));
}
{
  const {L,frame,send}=game(4,0,5,true);
  frame(3500);
  const correct=L.q[0].opts.indexOf(L.q[0].right);
  assert.equal(send(0,0,correct,5999),true);
  assert(L.ps.every(p=>p.points>=110&&p.points<=130));
  assert.deepEqual(frame(5999).ps.map(p=>p.points),[0,0,0,0]);
  assert(frame(6000).ps.every(p=>p.points>=110));
}
let generated=0;
for(let repeat=0;repeat<12;repeat++) {
  for(const g of modern ? [5,8,9,10,11,12,13,14,15,26] : [5]) {
    const {L}=game(2,1,g);
    assert.deepEqual(new Set(L.q.map(q=>q.type)),new Set(D.TYPES));
    if(g>=8) assert(L.q.every(q=>q.theme===D.THEMES[g===26?8:g-8]));
    else assert.equal(new Set(L.q.map(q=>q.theme)).size,6);
    L.q.forEach(q=>{assert(q.prompt&&q.right&&q.opts.includes(q.right));assert.equal(new Set(q.opts).size,q.opts.length);});
    generated+=6;
  }
}
console.log("Duels unitaires : "+scenarios+" manches, 2/4/5/6 joueurs, bots, délais, doublons, confidentialité, "+generated+" questions générées.");
