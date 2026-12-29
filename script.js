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
{q:"¿Dónde empezó esta historia tan bonita?",a:["En la primaria","En la playa","En una película"],correct:0},
{q:"¿Qué me encanta hacer contigo?",a:["Hacer tarea","Hablar contigo","Dormir"],correct:1},
{q:"¿Qué deseo para nosotros?",a:["Dejar de hablar","No volver a vernos","Vivir momentos juntos y amarnos"],correct:2}
];
const list=document.getElementById("chapterList"),num=document.getElementById("asideNumber"),hint=document.getElementById("asideHint");
chapters.forEach(([title,body],i)=>{const item=document.createElement("article");item.className="chapter"+(i===0?" open":"");const btn=document.createElement("button");btn.className="chapter-trigger";btn.setAttribute("aria-expanded",i===0?"true":"false");btn.innerHTML='<span class="chapter-no">'+String(i+1).padStart(2,"0")+'</span><span class="chapter-title"></span><span class="chapter-plus">+</span>';btn.querySelector(".chapter-title").textContent=title;const detail=document.createElement("div");detail.className="chapter-detail";const inner=document.createElement("div");const p=document.createElement("p");p.textContent=body;inner.appendChild(p);detail.appendChild(inner);item.append(btn,detail);list.appendChild(item);btn.addEventListener("click",()=>{const opening=!item.classList.contains("open");list.querySelectorAll(".chapter").forEach(c=>{c.classList.remove("open");c.querySelector("button").setAttribute("aria-expanded","false")});if(opening){item.classList.add("open");btn.setAttribute("aria-expanded","true");num.textContent=String(i+1).padStart(2,"0");hint.textContent=title}})});
const grid=document.getElementById("reasonGrid");reasons.forEach((body,i)=>{const card=document.createElement("button");card.className="reason-card";card.setAttribute("aria-pressed","false");card.innerHTML='<span class="reason-inner"><span class="reason-face reason-front"><span class="reason-symbol">'+["💗","🌹","💜","🎀","💕"][i]+'</span><span class="reason-label">RAZÓN 0'+(i+1)+'</span><span class="reason-hint">Toca para descubrir</span></span><span class="reason-face reason-back"></span></span>';card.querySelector(".reason-back").textContent=body;card.addEventListener("click",()=>{card.classList.toggle("flipped");card.setAttribute("aria-pressed",card.classList.contains("flipped")?"true":"false")});grid.appendChild(card)});
let qi=0,score=0,answered=false;const count=document.getElementById("quizCount"),scoreEl=document.getElementById("quizScore"),progress=document.getElementById("quizProgress"),question=document.getElementById("quizQuestion"),options=document.getElementById("quizOptions"),feedback=document.getElementById("quizFeedback"),next=document.getElementById("nextQuestion");
function render(){answered=false;const item=quiz[qi];count.textContent="PREGUNTA "+String(qi+1).padStart(2,"0")+" / 03";scoreEl.textContent=score+" PUNTOS";progress.style.width=((qi+1)/quiz.length*100)+"%";question.textContent=item.q;options.innerHTML="";feedback.textContent="";next.disabled=true;next.textContent=qi===quiz.length-1?"Ver resultado 💗":"Siguiente ↗";item.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="quiz-option";b.textContent=answer;b.addEventListener("click",()=>{if(answered)return;answered=true;if(i===item.correct){score++;b.classList.add("correct");feedback.textContent="¡Esa es! 💗"}else{b.classList.add("wrong");options.children[item.correct].classList.add("correct");feedback.textContent="La respuesta era: "+item.a[item.correct]+"."}Array.from(options.children).forEach(x=>x.disabled=true);scoreEl.textContent=score+" PUNTOS";next.disabled=false});options.appendChild(b)})}
next.addEventListener("click",()=>{if(qi<quiz.length-1){qi++;render()}else{count.textContent="¡TERMINASTE!";question.textContent="¡Sacaste "+score+" de 3! 💕";options.innerHTML="";feedback.textContent="Te mando muchos besitos. 😚";next.textContent="Jugar otra vez ↻";next.disabled=false;next.onclick=()=>{qi=0;score=0;next.onclick=null;render()}}});render();
const open=document.getElementById("openLetter"),paper=document.getElementById("letterPaper");open.addEventListener("click",()=>{paper.classList.add("visible");paper.setAttribute("aria-hidden","false");open.textContent="Carta abierta 💗";paper.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"})});document.getElementById("closeLetter").addEventListener("click",()=>{paper.classList.remove("visible");paper.setAttribute("aria-hidden","true");open.textContent="Abrir mi carta 💌"});
})();