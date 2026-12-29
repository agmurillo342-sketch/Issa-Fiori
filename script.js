(() => {
"use strict";
// Personaliza aquí los textos, preguntas y razones. No se inventan recuerdos reales.
const chapters = [
["El comienzo","Toda historia tiene un primer instante. Este espacio es para escribir cómo empezó la de ustedes y qué hizo que ese momento fuera especial."],
["La primera sonrisa","Hay sonrisas que aparecen sin avisar y se quedan en la memoria mucho después de que termina el día."],
["Lo que me llamó la atención","A veces es un detalle pequeño, una forma de hablar o simplemente esa manera tan tuya de ser."],
["Pequeños momentos","No todo lo importante tiene que ser extraordinario. También se encuentra en las cosas sencillas que compartimos."],
["Las conversaciones","Esas pláticas que empiezan con cualquier tema y, sin darnos cuenta, terminan siendo parte de nuestros recuerdos."],
["Una razón para sonreír","Entre tantas cosas del día, siempre es bonito encontrar un motivo que te cambie el ánimo."],
["Lo que admiro de ti","Tu manera de mirar el mundo, tus detalles y todas esas cualidades que te hacen ser tú."],
["Nuestros recuerdos","Hay momentos que merecen quedarse guardados, como fotografías que uno vuelve a mirar con cariño."],
["Lo que aprendí contigo","Cada persona deja algo bonito en nosotros. Esta parte es para recordar lo que tu presencia me ha enseñado."],
["Si pudiera repetir un día","Hay días que uno quisiera volver a vivir, aunque fuera solamente por unos minutos más."],
["Lo que no siempre digo","A veces cuesta encontrar las palabras, pero eso no hace menos importante todo lo que quisiera expresarte."],
["Mis cinco razones","Cinco pequeñas razones para sonreír, aunque seguramente podría encontrar muchísimas más."],
["Una promesa sencilla","Seguir cuidando los detalles, hablar con sinceridad y valorar lo bonito que compartimos."],
["Lo que deseo para nosotros","Más risas, más recuerdos, más momentos tranquilos y muchas razones para sentirnos felices."],
["Para siempre en mi recuerdo","No sé qué traerá cada día, pero sí sé que hay personas y momentos que se vuelven inolvidables."]
];
const reasons = [
["Tu sonrisa","Porque tiene esa forma tan especial de hacer que un día común se sienta distinto."],
["Tu manera de ser","Por esos detalles que te hacen única y que no necesitan explicación."],
["Tu compañía","Porque hasta los momentos sencillos pueden sentirse especiales cuando los compartimos."],
["Tu corazón","Por la ternura, la sensibilidad y lo bonito que hay en tu forma de tratar a los demás."],
["Simplemente tú","Porque no necesito una lista perfecta para saber que eres alguien muy especial."]
];
const quiz = [
{q:"¿Qué hace especial un momento juntos?",a:["Que sea perfecto","Que lo compartamos","Que dure muchas horas"],correct:1},
{q:"¿Qué detalle merece guardarse?",a:["Una sonrisa sincera","Un día cualquiera sin hablar","Una lista de pendientes"],correct:0},
{q:"¿Qué capítulo escribiríamos después?",a:["Uno que todavía no vivimos","El final de todo","Ninguno más"],correct:0}
];
const chapterList=document.getElementById("chapterList");
const asideNumber=document.getElementById("asideNumber");
const asideHint=document.getElementById("asideHint");
chapters.forEach(([title,body],i)=>{
 const item=document.createElement("article");item.className="chapter"+(i===0?" open":"");
 const trigger=document.createElement("button");trigger.className="chapter-trigger";trigger.setAttribute("aria-expanded",i===0?"true":"false");
 trigger.innerHTML='<span class="chapter-no">'+String(i+1).padStart(2,"0")+'</span><span class="chapter-title"></span><span class="chapter-plus">+</span>';
 trigger.querySelector(".chapter-title").textContent=title;
 const detail=document.createElement("div");detail.className="chapter-detail";const inner=document.createElement("div");const p=document.createElement("p");p.textContent=body;inner.appendChild(p);detail.appendChild(inner);item.append(trigger,detail);chapterList.appendChild(item);
 trigger.addEventListener("click",()=>{const open=!item.classList.contains("open");chapterList.querySelectorAll(".chapter").forEach(c=>{c.classList.remove("open");c.querySelector("button").setAttribute("aria-expanded","false")});if(open){item.classList.add("open");trigger.setAttribute("aria-expanded","true");asideNumber.textContent=String(i+1).padStart(2,"0");asideHint.textContent=title+"\nUn pequeño capítulo para recordar."; }});
});
const reasonGrid=document.getElementById("reasonGrid");
reasons.forEach(([title,body],i)=>{const card=document.createElement("button");card.className="reason-card";card.setAttribute("aria-label","Revelar razón "+(i+1));card.innerHTML='<span class="reason-inner"><span class="reason-face reason-front"><span class="reason-symbol">'+["♡","✿","✧","❀","♥"][i]+'</span><span class="reason-label">RAZÓN 0'+(i+1)+'</span><span class="reason-hint">Toca para descubrir</span></span><span class="reason-face reason-back"></span></span>';card.querySelector(".reason-back").textContent=body;card.addEventListener("click",()=>{card.classList.toggle("flipped");card.setAttribute("aria-pressed",card.classList.contains("flipped")?"true":"false")});reasonGrid.appendChild(card)});
let qi=0,score=0,answered=false;
const qCount=document.getElementById("quizCount"),qScore=document.getElementById("quizScore"),qProgress=document.getElementById("quizProgress"),qText=document.getElementById("quizQuestion"),qOptions=document.getElementById("quizOptions"),qFeedback=document.getElementById("quizFeedback"),next=document.getElementById("nextQuestion");
function renderQuiz(){answered=false;const item=quiz[qi];qCount.textContent="PREGUNTA "+String(qi+1).padStart(2,"0")+" / "+String(quiz.length).padStart(2,"0");qScore.textContent=score+" PUNTOS";qProgress.style.width=((qi+1)/quiz.length*100)+"%";qText.textContent=item.q;qOptions.innerHTML="";qFeedback.textContent="";next.disabled=true;next.textContent=qi===quiz.length-1?"Ver resultado ↗":"Siguiente pregunta ↗";item.a.forEach((answer,index)=>{const b=document.createElement("button");b.className="quiz-option";b.textContent=answer;b.addEventListener("click",()=>{if(answered)return;answered=true;const correct=index===item.correct;if(correct){score++;b.classList.add("correct");qFeedback.textContent="¡Muy bien! Esa es la respuesta. ♡"}else{b.classList.add("wrong");qOptions.children[item.correct].classList.add("correct");qFeedback.textContent="La respuesta era: "+item.a[item.correct]+"."}Array.from(qOptions.children).forEach(x=>x.disabled=true);qScore.textContent=score+" PUNTOS";next.disabled=false});qOptions.appendChild(b)})}
next.addEventListener("click",()=>{if(qi<quiz.length-1){qi++;renderQuiz()}else{qCount.textContent="¡JUEGO TERMINADO!";qText.textContent="Obtuviste "+score+" de "+quiz.length+" puntos.";qOptions.innerHTML="";qFeedback.textContent="Lo importante es seguir creando recuerdos bonitos. ♡";next.textContent="Volver a jugar ↻";next.disabled=false;next.onclick=()=>{qi=0;score=0;next.onclick=null;renderQuiz()}}});renderQuiz();
const openLetter=document.getElementById("openLetter"),paper=document.getElementById("letterPaper");
openLetter.addEventListener("click",()=>{paper.classList.add("visible");paper.setAttribute("aria-hidden","false");openLetter.textContent="Carta abierta ♡";paper.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"})});
document.getElementById("closeLetter").addEventListener("click",()=>{paper.classList.remove("visible");paper.setAttribute("aria-hidden","true");openLetter.textContent="Abrir mi carta ♡"});
})();