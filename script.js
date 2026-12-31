// Intro: rosa botánica dibujada en Canvas, con pétalos por capas y partículas ligeras.
(function roseParticleIntro(){
 const overlay=document.getElementById("roseIntro"),canvas=document.getElementById("roseCanvas"),skip=document.getElementById("skipRose");
 if(!overlay||!canvas)return;
 const ctx=canvas.getContext("2d",{alpha:false});if(!ctx){overlay.remove();return;}
 let w=0,h=0,dpr=1,raf=0,started=0,done=false,particles=[],scale=1,cx=0,cy=0;
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const rand=(a,b)=>a+Math.random()*(b-a);
 function resize(){
  w=window.innerWidth;h=window.innerHeight;dpr=Math.min(window.devicePixelRatio||1,1.5);
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  scale=Math.min(w/430,h/760,1.12);cx=w/2;cy=h*.39;makeParticles();
 }
 function makeParticles(){
  particles=[];const rings=[{n:10,r:56,l:94,w:42,delay:850},{n:9,r:39,l:78,w:36,delay:1250},{n:7,r:22,l:57,w:29,delay:1650},{n:5,r:9,l:38,w:23,delay:1950}];
  rings.forEach((ring,k)=>{for(let i=0;i<ring.n*18;i++){const a=(i%ring.n)*Math.PI*2/ring.n+rand(-.22,.22)+k*.19,rad=ring.r+rand(-ring.w*.45,ring.w*.55);const x=cx+Math.cos(a)*rad*scale,y=cy+Math.sin(a)*rad*scale*.76;particles.push({x,y,sx:rand(0,w),sy:rand(0,h),delay:ring.delay+rand(0,950),size:rand(.6,1.65),color:["#ff6db5","#f52b86","#b91d67","#ffb4d9"][k],phase:rand(0,7)});}});
  for(let i=0;i<100;i++){const t=Math.random();particles.push({x:cx+Math.sin(t*1.15)*5*scale,y:cy+105*scale+t*150*scale,sx:rand(0,w),sy:rand(0,h),delay:2450+rand(0,650),size:rand(.7,1.5),color:i%3?"#138957":"#51d69a",phase:rand(0,7)});}
 }
 function petal(angle,len,width,shade,alpha,inner){
  ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);ctx.globalAlpha=alpha;
  const g=ctx.createLinearGradient(-width*.5,-len*.15,width*.5,-len);
  g.addColorStop(0,shade[0]);g.addColorStop(.48,shade[1]);g.addColorStop(1,shade[2]);
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,inner?3:8);
  ctx.bezierCurveTo(-width*.58,-len*.25,-width*.66,-len*.76,-width*.12,-len);
  ctx.bezierCurveTo(-width*.02,-len*1.08,width*.18,-len*1.02,width*.24,-len*.91);
  ctx.bezierCurveTo(width*.78,-len*.54,width*.54,-len*.2,0,inner?3:8);ctx.closePath();
  ctx.shadowColor="#f82c91";ctx.shadowBlur=inner?13:8;ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle="rgba(255,210,232,.22)";ctx.lineWidth=.8;ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(width*.12,-len*.48,width*.1,-len*.86);ctx.strokeStyle="rgba(255,224,240,.2)";ctx.lineWidth=.7;ctx.stroke();
  ctx.restore();
 }
 function leaf(angle,len,width){
  ctx.save();ctx.translate(cx,cy+120*scale);ctx.rotate(angle);const g=ctx.createLinearGradient(-width,0,width,-len);g.addColorStop(0,"#064c35");g.addColorStop(.5,"#15945d");g.addColorStop(1,"#58d18a");
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-width*.75,-len*.12,-width,-len*.8,0,-len);ctx.bezierCurveTo(width*.9,-len*.76,width*.65,-len*.2,0,0);ctx.fill();ctx.strokeStyle="#9be9b7aa";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(width*.05,-len*.5,0,-len*.92);ctx.stroke();ctx.restore();
 }
 function drawFlower(t){
  const bloom=Math.max(0,Math.min(1,(t-450)/3300)),ease=bloom*bloom*(3-2*bloom);
  // Tallo curvo y sépalos.
  ctx.save();ctx.globalAlpha=Math.min(1,Math.max(0,(t-1900)/900));ctx.lineWidth=5*scale;ctx.lineCap="round";ctx.strokeStyle="#16794d";ctx.beginPath();ctx.moveTo(cx,cy+72*scale);ctx.bezierCurveTo(cx-13*scale,cy+145*scale,cx+16*scale,cy+205*scale,cx+3*scale,cy+270*scale);ctx.stroke();ctx.restore();
  leaf(-1.05,90*scale,37*scale);leaf(1.08,78*scale,33*scale);
  const palette=[["#8e164e","#d92778","#ff75b7"],["#a9165b","#ec3b8e","#ff91c5"],["#b51c66","#f64a9c","#ff9bc9"],["#c52670","#f65aa5","#ffc0dc"]];
  const layers=[{n:11,l:106,w:45,r:0,delay:650},{n:9,l:91,w:43,r:0,delay:1050},{n:7,l:72,w:37,r:0,delay:1450},{n:5,l:53,w:29,r:0,delay:1850}];
  layers.forEach((layer,k)=>{for(let i=0;i<layer.n;i++){const a=i*Math.PI*2/layer.n+k*.31;const local=Math.max(0,Math.min(1,(t-layer.delay-i*38)/850));if(local<=0)continue;const len=layer.l*scale*(.75+.25*local),wid=layer.w*scale;petal(a,len,wid,palette[(i+k)%palette.length],Math.min(1,local*1.5),k===3);}});
  // Centro enrollado de la rosa.
  if(t>2250){const a=Math.min(1,(t-2250)/700);ctx.save();ctx.translate(cx,cy);ctx.globalAlpha=a;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,(13-i*3)*scale,(9-i*2)*scale,i*.8,0,Math.PI*2);ctx.fillStyle=["#7d1648","#c52975","#f77bb5"][i];ctx.fill();}ctx.restore();}
  // Brillo sutil alrededor de la flor.
  const glow=ctx.createRadialGradient(cx,cy,8*scale,cx,cy,135*scale);glow.addColorStop(0,"rgba(226,37,125,.13)");glow.addColorStop(1,"rgba(226,37,125,0)");ctx.fillStyle=glow;ctx.fillRect(cx-140*scale,cy-140*scale,280*scale,280*scale);
 }
 function finish(){if(done)return;done=true;cancelAnimationFrame(raf);overlay.classList.add("is-leaving");setTimeout(()=>overlay.remove(),950);}
 function frame(now){
  if(done)return;const t=now-started;ctx.fillStyle="#030205";ctx.fillRect(0,0,w,h);
  drawFlower(t);
  // Convergencia de partículas: una sola pasada por frame, sin filtros costosos.
  for(const p of particles){const v=Math.max(0,Math.min(1,(t-p.delay)/1500));if(!v)continue;const e=v*v*(3-2*v),x=p.sx+(p.x-p.sx)*e,y=p.sy+(p.y-p.sy)*e;ctx.globalAlpha=(.35+.4*Math.sin(now*.003+p.phase))*Math.min(1,v*2);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(x,y,p.size,0,Math.PI*2);ctx.fill();}
  ctx.globalAlpha=1;if(t>6800)finish();else raf=requestAnimationFrame(frame);
 }
 function start(){if(reduced){setTimeout(finish,700);return;}resize();started=performance.now();raf=requestAnimationFrame(frame);}
 skip?.addEventListener("click",finish);window.addEventListener("resize",resize,{passive:true});start();
})();
(() => {
"use strict";
const chapters = [
["El comienzo","Desde el primer día que te vi en primaria quedé totalmente enamorado de ti."],
["Las conversaciones","Me encanta hablar contigo y haces cada momento especial."],
["Mi razón de sonreír","Siempre eres tú y cada vez que pienso en ti me vuelvo loco."],
["Mi promesa","Quiero ser alguien diferente, alguien con el que puedas estar y sentir que te ama de verdad."],
["Lo que deseo para nosotros","Que podamos vivir cada momento juntos y siempre amarnos."]
];
const reasons = [
"Cada día sabiendo que tú eres mi novia me hace muy feliz.",
"Tu sonrisa es tan bonita 😍.",
"Eres muy hermosa y cuando te sueltas el cabello, ay, me vuelves a enamorar 🥴.",
"Tienes una voz muy dulce.",
"Me encanta tu forma de ser 💕."
];
const quiz=[
{q:"¿Qué me gusta más de ti?",a:["Tu cabello 🫠","Tu sonrisa 🥴","Todo 😍"],correct:2,type:"choice"},
{q:"¿Qué crees que me gustaría saber de ti?",type:"text",placeholder:"Escribe aquí tu respuesta, Danielita..."},
{q:"¿Qué fue lo que pensaste de mí cuando nos conocimos?",type:"text",placeholder:"Cuéntame qué pensaste..."}
];
const list=document.getElementById("chapterList"),num=document.getElementById("asideNumber"),hint=document.getElementById("asideHint");
chapters.forEach(([title,body],i)=>{const item=document.createElement("article");item.className="chapter"+(i===0?" open":"");const btn=document.createElement("button");btn.className="chapter-trigger";btn.setAttribute("aria-expanded",i===0?"true":"false");btn.innerHTML='<span class="chapter-no">'+String(i+1).padStart(2,"0")+'</span><span class="chapter-title"></span><span class="chapter-plus">+</span>';btn.querySelector(".chapter-title").textContent=title;const detail=document.createElement("div");detail.className="chapter-detail";const inner=document.createElement("div");const p=document.createElement("p");p.textContent=body;inner.appendChild(p);detail.appendChild(inner);item.append(btn,detail);list.appendChild(item);btn.addEventListener("click",()=>{const opening=!item.classList.contains("open");list.querySelectorAll(".chapter").forEach(c=>{c.classList.remove("open");c.querySelector("button").setAttribute("aria-expanded","false")});if(opening){item.classList.add("open");btn.setAttribute("aria-expanded","true");num.textContent=String(i+1).padStart(2,"0");hint.textContent=title}})});
const grid=document.getElementById("reasonGrid");reasons.forEach((body,i)=>{const card=document.createElement("button");card.className="reason-card";card.setAttribute("aria-pressed","false");card.innerHTML='<span class="reason-inner"><span class="reason-face reason-front"><span class="reason-symbol">'+["💗","🌹","💜","🎀","💕"][i]+'</span><span class="reason-label">RAZÓN 0'+(i+1)+'</span><span class="reason-hint">Toca para descubrir</span></span><span class="reason-face reason-back"></span></span>';card.querySelector(".reason-back").textContent=body;card.addEventListener("click",()=>{card.classList.toggle("flipped");card.setAttribute("aria-pressed",card.classList.contains("flipped")?"true":"false")});grid.appendChild(card)});
let qi=0,score=0,answered=false;const answers=["","",""];let chosenPrize="";const count=document.getElementById("quizCount"),scoreEl=document.getElementById("quizScore"),progress=document.getElementById("quizProgress"),question=document.getElementById("quizQuestion"),options=document.getElementById("quizOptions"),feedback=document.getElementById("quizFeedback"),next=document.getElementById("nextQuestion");
function render(){answered=false;const item=quiz[qi];count.textContent="PREGUNTA "+String(qi+1).padStart(2,"0")+" / 03";scoreEl.textContent=score+" PUNTOS";progress.style.width=((qi+1)/quiz.length*100)+"%";question.textContent=item.q;options.innerHTML="";feedback.textContent="";next.hidden=false;next.disabled=true;next.textContent="Siguiente ↗";
if(item.type==="text"){const field=document.createElement("textarea");field.className="quiz-answer";field.placeholder=item.placeholder;field.maxLength=500;field.value=answers[qi];field.setAttribute("aria-label",item.q);field.addEventListener("input",()=>{answers[qi]=field.value;next.disabled=!field.value.trim()});options.appendChild(field);return}
next.textContent="Siguiente ↗";item.a.forEach((answer,i)=>{const button=document.createElement("button");button.className="quiz-option";button.textContent=answer;button.addEventListener("click",()=>{if(answered)return;answered=true;answers[qi]=answer;if(i===item.correct){score++;button.classList.add("correct");feedback.textContent="¡Esa es! 💗"}else{button.classList.add("wrong");options.children[item.correct].classList.add("correct");feedback.textContent="¡La respuesta era «Todo»! 😍"}Array.from(options.children).forEach(x=>x.disabled=true);scoreEl.textContent=score+" PUNTOS";next.disabled=false});options.appendChild(button)})}
function showPrize(){count.textContent="¡LO LOGRASTE, DANIELITA!";scoreEl.textContent=score+" / 3 PUNTOS";progress.style.width="100%";question.textContent="¡Felicidades, mi niña! 🎉💗";options.innerHTML="";feedback.textContent="Te ganaste un premio para cuando regreses a Morelos conmigo 🫠💕. Elige el que más ilusión te haga:";const prizeBox=document.createElement("div");prizeBox.className="prize-box";const choices=[["🍫","Chocolates Ferrero"],["💐","Ramo de rosas"],["😍","¡Las dos cosas!"]];choices.forEach(([emoji,label])=>{const button=document.createElement("button");button.type="button";button.className="prize-choice";button.innerHTML='<span class="prize-emoji">'+emoji+'</span><span>'+label+'</span><span class="prize-check">♡</span>';button.addEventListener("click",()=>{chosenPrize=label;prizeBox.querySelectorAll(".prize-choice").forEach(x=>x.classList.remove("selected"));button.classList.add("selected");custom.value="";custom.dispatchEvent(new Event("input"));prizeFeedback.textContent="¡Anotado, mi amor! Ya sé qué te voy a preparar. 💗";continueButton.disabled=false});prizeBox.appendChild(button)});const customLabel=document.createElement("label");customLabel.className="prize-custom-label";customLabel.textContent="¿O tienes otro regalito en mente?";const custom=document.createElement("textarea");custom.className="quiz-answer prize-custom";custom.placeholder="Puedes escribir aquí tu propio regalo...";custom.maxLength=250;const prizeFeedback=document.createElement("p");prizeFeedback.className="prize-feedback";custom.addEventListener("input",()=>{prizeBox.querySelectorAll(".prize-choice").forEach(x=>x.classList.remove("selected"));chosenPrize=custom.value.trim();continueButton.disabled=!chosenPrize;prizeFeedback.textContent=chosenPrize?"¡Ese regalo también cuenta! 💞":" "});const continueButton=document.createElement("button");continueButton.type="button";continueButton.className="primary-btn prize-continue";continueButton.textContent="Continuar 💗";continueButton.disabled=true;continueButton.addEventListener("click",showSendStep);options.append(prizeBox,customLabel,custom,prizeFeedback,continueButton);next.hidden=true;next.dataset.mode=""}
function showSendStep(){count.textContent="¡UN ÚLTIMO PASITO!";scoreEl.textContent="💌";progress.style.width="100%";question.textContent="¿Lista para mandarme tus respuestas? 💕";options.innerHTML="";feedback.textContent="Pulsa el botón y se abrirá WhatsApp con tus respuestas listas para enviármelas.";const send=document.createElement("button");send.type="button";send.className="primary-btn send-whatsapp";send.textContent="Enviar respuestas a Chayotito 💚";send.addEventListener("click",()=>{const message=["Holaaa Chayotito 💗, aquí van mis respuestas:","1. ¿Qué te gusta más de mí? "+answers[0],"2. ¿Qué crees que me gustaría saber de ti? "+answers[1],"3. ¿Qué pensé de ti cuando nos conocimos? "+answers[2],"Mi regalito para cuando regrese a Morelos: "+chosenPrize,"Te mando muchos besitos. 💕"].join("\n");const url="https://wa.me/523222001078?text="+encodeURIComponent(message);window.location.href=url});options.appendChild(send);next.hidden=false;next.disabled=false;next.textContent="Volver al premio ↻";next.dataset.mode="prize";next.onclick=null}
next.addEventListener("click",()=>{if(next.dataset.mode==="prize"){showPrize();return}if(qi<quiz.length-1){const field=options.querySelector("textarea");if(field)answers[qi]=field.value.trim();qi++;render()}else showPrize()});render();
const open=document.getElementById("openLetter"),paper=document.getElementById("letterPaper"),gate=document.getElementById("loveGate"),yes=document.getElementById("loveYes"),no=document.getElementById("loveNo"),loveHint=document.getElementById("loveHint");let noAttempts=0;
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
open.addEventListener("click",()=>{gate.classList.add("show");gate.setAttribute("aria-hidden","false");gate.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"center"});});
function dodgeNo(){noAttempts++;const area=gate.querySelector(".love-actions"),pad=8,maxX=Math.max(pad,area.clientWidth-no.offsetWidth-pad),maxY=Math.max(0,area.clientHeight-no.offsetHeight-8);no.style.position="absolute";no.style.left=(pad+Math.random()*(maxX-pad))+"px";no.style.top=(Math.random()*maxY)+"px";yes.style.transform="scale("+Math.min(1+noAttempts*.13,1.9)+")";yes.style.boxShadow="0 10px 35px #e94e9d88";loveHint.textContent=["¿Seguraaa? 🥹","Piénsalo otra vez, preciosa. 💗","Esa opción está jugando a las escondidas 🙈","Creo que el botón ya sabe la respuesta. 😌"][Math.min(noAttempts-1,3)];gate.classList.remove("wiggle");void gate.offsetWidth;gate.classList.add("wiggle");}
no.addEventListener("pointerenter",dodgeNo);no.addEventListener("click",dodgeNo);no.addEventListener("touchstart",e=>{e.preventDefault();dodgeNo();},{passive:false});
function celebrate(){if(reduceMotion)return;const symbols=["💗","💕","💖","✨","🌸","💞"];for(let i=0;i<26;i++){const bit=document.createElement("span");bit.className="love-confetti";bit.textContent=symbols[i%symbols.length];bit.style.left=(Math.random()*100)+"%";bit.style.setProperty("--drift",(Math.random()*150-75)+"px");bit.style.animationDelay=(Math.random()*.35)+"s";gate.appendChild(bit);setTimeout(()=>bit.remove(),1900);}}
yes.addEventListener("click",()=>{celebrate();gate.classList.add("accepted");loveHint.textContent="¡Sabía que dirías que sí! 💗";setTimeout(()=>{gate.classList.remove("show");gate.setAttribute("aria-hidden","true");paper.classList.add("visible");paper.setAttribute("aria-hidden","false");open.textContent="Carta abierta 💗";paper.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"center"});},reduceMotion?0:550);});
document.getElementById("closeLetter").addEventListener("click",()=>{paper.classList.remove("visible");paper.setAttribute("aria-hidden","true");open.textContent="Abrir mi carta 💌";});
/* Microinteracciones globales: progreso, revelado al desplazarse y corazones al tocar. */
const bar=document.getElementById("scrollProgress");let scrollTick=false;
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(max>0?scrollY/max:0)+")";scrollTick=false;}
addEventListener("scroll",()=>{if(!scrollTick){requestAnimationFrame(updateScroll);scrollTick=true;}},{passive:true});updateScroll();
const revealTargets=document.querySelectorAll(".hero-copy,.hero-art,.intro-section .eyebrow,.intro-section h2,.chapter,.reasons-section h2,.reason-card,.quiz-card,.letter-wrap");
if("IntersectionObserver" in window&&!reduceMotion){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});revealTargets.forEach(el=>{el.classList.add("will-reveal");observer.observe(el);});}else revealTargets.forEach(el=>el.classList.add("in-view"));
document.addEventListener("click",e=>{if(reduceMotion||e.target.closest("button,a,textarea"))return;const heart=document.createElement("span");heart.className="tap-heart";heart.textContent=["💗","💕","✨"][Math.floor(Math.random()*3)];heart.style.left=e.clientX+"px";heart.style.top=e.clientY+"px";document.body.appendChild(heart);setTimeout(()=>heart.remove(),850);});
})();
/* Candado final: requiere varias acciones de desplazamiento separadas */
const secretSection=document.getElementById("finalSecret"),secretLock=document.getElementById("secretLock"),secretHint=document.getElementById("secretScrollHint"),secretMeter=document.getElementById("secretMeter"),secretMessage=document.getElementById("secretMessage"),secretAnswer=document.getElementById("secretAnswer"),secretCount=document.getElementById("secretCount"),secretSend=document.getElementById("secretSend"),secretNote=document.getElementById("secretNote");
if(secretSection&&secretLock){
 let secretUnlocked=false,swipeCount=0,lastScrollY=window.scrollY,gestureOpen=false,gestureTimer=0;
 const requiredSwipes=6,gestureGap=420;
 function updateSecretScroll(){
  if(secretUnlocked)return;
  const rect=secretSection.getBoundingClientRect();
  const inside=rect.top<window.innerHeight&&rect.bottom>0;
  const delta=window.scrollY-lastScrollY;lastScrollY=window.scrollY;
  if(inside&&delta>2){
   if(!gestureOpen){
    gestureOpen=true;swipeCount=Math.min(requiredSwipes,swipeCount+1);
    secretMeter.style.width=(swipeCount/requiredSwipes*100)+"%";
    secretHint.textContent=swipeCount<requiredSwipes
      ? ["Un poquito más… 💗","Vas descubriendo el secreto. 💕","Sigue, mi vida… ✨","Ya casi, no te detengas. 🥺","Un último esfuerzo, preciosa. 💞"][Math.min(swipeCount-1,4)]
      :"El candado está a punto de abrirse… 💖";
    if(swipeCount>=requiredSwipes){
     secretUnlocked=true;secretLock.classList.add("unlocked");secretLock.querySelector(".lock-body").textContent="🔓";
     secretHint.textContent="Lo desbloqueaste… esto es para ti, mi vida. 💗";
     secretMessage.classList.add("open");secretMessage.setAttribute("aria-hidden","false");
     setTimeout(()=>secretMessage.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"center"}),500);
    }
   }
   clearTimeout(gestureTimer);
   gestureTimer=setTimeout(()=>{gestureOpen=false;},gestureGap);
  }
 }
 addEventListener("scroll",updateSecretScroll,{passive:true});addEventListener("resize",()=>{lastScrollY=window.scrollY;},{passive:true});
 secretAnswer.addEventListener("input",()=>{secretCount.textContent=secretAnswer.value.length+" / 1200";});
 secretSend.addEventListener("click",()=>{
  const answer=secretAnswer.value.trim();
  if(!answer){secretNote.textContent="Escríbeme aunque sea unas palabritas, mi vida. 💗";secretAnswer.focus();return;}
  const message="Antes de que termine el 2026 quería decirte esto: 💗\n\n"+answer+"\n\nCon cariño, Danielita. 💕";
  const url="https://wa.me/523222001078?text="+encodeURIComponent(message);
  window.open(url,"_blank","noopener,noreferrer");
  secretNote.textContent="WhatsApp se abrió con tu mensaje. Solo falta que pulses Enviar. 💞";
 });
}
