const presets12=["Automatique","Faible","Moyen","Élevé","Ultra"];
let profile12=({"Éco":"Faible",Normal:"Moyen"})[localStorage.getItem("cc-quality")]||localStorage.getItem("cc-quality")||"Automatique";
function applyProfile12(){
 quality11=profile12==="Automatique"?(navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4||innerWidth<760?"Éco":"Élevé"):profile12==="Faible"?"Éco":profile12;
}
applyProfile12();
muted=localStorage.getItem("cc-muted")==="yes";
$("#sound").textContent=muted?"Son OFF":"Son ON";
let music12=localStorage.getItem("cc-music")==="on",beat12=0;
function volume12(){return Number(localStorage.getItem("cc-volume")??.65)}
function audioPanel12(){
 return '<label>Volume <input type="range" min="0" max="1" step=".05" value="'+volume12()+'" oninput="localStorage.setItem(\'cc-volume\',this.value)" onchange="window.ccTone()"></label>'+
 btn("Ambiance · "+(music12?"ON":"OFF"),"toggleMusic12()")+
 btn("Compteur FPS · "+(localStorage.getItem("cc-meter")==="on"?"ON":"OFF"),"toggleMeter12()");
}
window.ccTone=()=>beep();
window.toggleMusic12=()=>{music12=!music12;localStorage.setItem("cc-music",music12?"on":"off");settings()};
window.toggleMeter12=()=>{localStorage.setItem("cc-meter",localStorage.getItem("cc-meter")==="on"?"off":"on");settings()};
document.addEventListener("click",ev=>{if(ev.target.closest("button")&&!muted)beep(390)},true);
setInterval(()=>{
 if(!music12||muted||!ac||document.hidden||ac.state!=="running")return;
 let n=beat12++%32,base=[146.83,116.54,174.61,130.81][n>>3];
 if(n%8===7)return;
 const tone=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime;
 tone.frequency.value=base*[.5,2,1.5,3,1,1.5,2,2][n%8];
 tone.connect(gain);gain.connect(ac.destination);
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.034*volume12(),t+.05);
 gain.gain.exponentialRampToValueAtTime(.00001,t+1.5);tone.start();tone.stop(t+1.55)
},360);
