(() => {
"use strict";
// Medianoche del 22 de enero de 2027 en la zona horaria de Ciudad de México (UTC-6).
const target = new Date("2027-01-22T00:00:00-06:00").getTime();
const nodes = {
 days: document.getElementById("days"),
 hours: document.getElementById("hours"),
 minutes: document.getElementById("minutes"),
 seconds: document.getElementById("seconds")
};
const pad = value => String(value).padStart(2,"0");
function updateCountdown(){
 const remaining = Math.max(0,target-Date.now());
 const totalSeconds = Math.floor(remaining/1000);
 const days = Math.floor(totalSeconds/86400);
 const hours = Math.floor((totalSeconds%86400)/3600);
 const minutes = Math.floor((totalSeconds%3600)/60);
 const seconds = totalSeconds%60;
 nodes.days.textContent = String(days).padStart(2,"0");
 nodes.hours.textContent = pad(hours);
 nodes.minutes.textContent = pad(minutes);
 nodes.seconds.textContent = pad(seconds);
 if(remaining===0){
  document.querySelector(".countdown-label").textContent="¡HOY ES EL DÍA! 💗";
  document.querySelector(".intro").textContent="Llegó el día de ese abrazo y de entregarte tus flores. 🌷";
 }
}
updateCountdown();
setInterval(updateCountdown,1000);
})();