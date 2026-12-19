"use strict";
// Exécute la vraie branche UI d'extras.js dans un DOM minimal. Aucune dépendance.
// Vérifie comportements, pas le rendu pixel réel (à vérifier dans un navigateur).
const assert=require("node:assert/strict"), fs=require("node:fs");
const code=fs.readFileSync("extras.js","utf8");
const first=code.indexOf("    if (g === 5 && d.quiz) {"), last=code.indexOf("    if (g === 6) {",first);
assert(first>=0&&last>first);
function client(id, submitCultural) {
  function element(){const classes=new Set(); return {
    disabled:false,textContent:"",value:0,onclick:null,classList:{
      add:x=>classes.add(x), toggle:(x,b)=>b?classes.add(x):classes.delete(x),contains:x=>classes.has(x)
    }
  };}
  const els={}, buzzer={buttons:[],set innerHTML(html){
    this.buttons=Array.from(html.matchAll(/<button>/g),()=>element());
    for(const n of ["#duelTime","#duelRemain","#duelStatus"])els[n]=element();
  },querySelectorAll(){return this.buttons;}};
  els["#buzzer"]=buzzer;
  const $=n=>els[n], card=s=>s, cap=s=>s, esc=s=>s;
  const run=new Function("$","card","cap","esc","id","submitCultural",`
    let pending13=null, idx=-1, data, g=5, signal={aborted:false};
    return d=>{data=d;${code.slice(first,last)}};
  `)($,card,cap,esc,id,submitCultural);
  return {run,buzzer,els};
}
const base={i:0,type:"QCM",theme:"Cinéma",prompt:"Question ?",opts:["A","B","C","D"],correct:null,solution:null,left:6,duration:6,mine:null,bonus:null,earned:null};
(async()=>{
  let postsA=0, postsB=0;
  let a=client(0,async()=>{postsA++;return {accepted:true};}),b=client(1,async()=>{postsB++;return {accepted:true};});
  const update=(c,over={})=>c.run({quiz:{...base,...over}});
  update(a);update(b);
  await a.buzzer.buttons[2].onclick();assert(a.buzzer.buttons.every(v=>v.disabled));
  await a.buzzer.buttons[3].onclick();assert.equal(postsA,1);
  assert(b.buzzer.buttons.every(v=>!v.disabled&&!v.classList.contains("solution")));
  update(a,{mine:2,left:3});update(b,{left:3});
  assert(a.buzzer.buttons[2].classList.contains("duelMarked"));
  await b.buzzer.buttons[2].onclick();assert.equal(postsB,1);
  update(b,{mine:2,left:1});assert(!b.buzzer.buttons[2].classList.contains("solution"));
  update(a,{mine:2,correct:2,solution:"C",left:0,bonus:30,earned:130});
  update(b,{mine:2,correct:2,solution:"C",left:0,bonus:20,earned:120});
  assert(a.els["#duelStatus"].textContent.includes("+130 pts"));
  assert(b.els["#duelStatus"].textContent.includes("+120 pts"));
  assert(a.buzzer.buttons[2].classList.contains("solution"));
  update(a,{i:1});assert(a.buzzer.buttons.every(v=>!v.disabled));
  let attempts=0,c=client(2,async()=>{attempts++;if(attempts===1)throw Error("offline");return {accepted:true};});
  update(c);await c.buzzer.buttons[1].onclick();update(c);assert(c.buzzer.buttons.every(v=>!v.disabled));
  await c.buzzer.buttons[1].onclick();assert.equal(attempts,2);
  const spectator=client(-1,async()=>{throw Error("spectateur ne doit pas envoyer");});
  update(spectator);assert(spectator.buzzer.buttons.every(v=>v.disabled));await spectator.buzzer.buttons[0].onclick();
  console.log("UI logique : 2 clients isolés, boutons privés, verrouillage instantané, retry, nouvelle question, spectateur, bonus et correction.");
})().catch(err=>{console.error(err);process.exitCode=1;});
