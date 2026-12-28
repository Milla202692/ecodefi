let retours= document.querySelectorAll(".retour");
retours.forEach(function (retour) {retour.addEventListener("click", function () {let ficheOuverte= document.querySelector(".fiche.ouverte");
ficheOuverte.classList.remove("ouverte"); 
});
 });
let bulle= document.querySelector(".bulle");

let debut= new Date("2026-11-15");
let aujourdhui= new Date();
let jours= (aujourdhui - debut) / 86400000;
let semaine= Math.floor(jours / 7) +1;
  
let cartes= document.querySelectorAll (".carte");
cartes.forEach(function(carte) {
   if (carte.dataset.semaine>semaine) {carte.classList.add("verrou");
}
   carte.addEventListener("click",
function(){
   if (carte.classList.contains("verrou")) {
      bulle.classList.add("visible");
      setTimeout(function() {bulle.classList.remove("visible");
},2500);
} else {
   carte.classList.add("retournee");
   let laFiche= document.getElementById("fiche-" + carte.dataset.semaine);
   setTimeout(function () {laFiche.classList.add("ouverte"); 
},600);
   
   
}
}); 
}); 



// === 1. FLOCONS EN CONTINU ===
function creerFlocon() {
  const flocon = document.createElement('div');
  flocon.classList.add('flocon');
  const symboles = ['❄️', '❅', '✨'];
  flocon.innerText = symboles[Math.floor(Math.random() * symboles.length)];
  
  flocon.style.left = Math.random() * 100 + 'vw';
  flocon.style.fontSize = (Math.random() * 15 + 10) + 'px';
  flocon.style.animationDuration = (Math.random() * 4 + 4) + 's';
  
  document.body.appendChild(flocon);
  setTimeout(() => flocon.remove(), 8000);
}
setInterval(creerFlocon, 400);

// === 2. CANONS À CONFETTIS ===
function tirerCanonsConfettis() {
  const couleurs = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#ff924c', '#ffffff'];
  
  // Tire 40 confettis depuis la gauche et 40 depuis la droite
  ['gauche', 'droite'].forEach(cote => {
    for (let i = 0; i < 40; i++) {
      const confetti = document.createElement('div');
      confetti.classList.add('confetti');
      
      // Couleur au hasard
      confetti.style.backgroundColor = couleurs[Math.floor(Math.random() * couleurs.length)];
      
      // Position de départ (coin bas gauche ou bas droit)
      if (cote === 'gauche') {
        confetti.style.left = '20px';
        confetti.style.setProperty('--dx', (Math.random() * 45 + 10) + 'vw'); // Part vers la droite
      } else {
        confetti.style.right = '20px';
        confetti.style.setProperty('--dx', -(Math.random() * 45 + 10) + 'vw'); // Part vers la gauche
      }
      
      // Hauteur de l'explosion et rotation aléatoires
      confetti.style.setProperty('--dy', -(Math.random() * 60 + 30) + 'vh');
      confetti.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      
      document.body.appendChild(confetti);
      
      // Nettoie l'écran après l'animation
      setTimeout(() => confetti.remove(), 2500);
    }
  });
}

// Déclenche les canons à l'ouverture du site
window.addEventListener('load', tirerCanonsConfettis);

// Déclenche aussi les canons quand on clique sur la carte n° 5 (Noël)
const carteNoel = document.querySelector('.carte[data-semaine="5"]');
if (carteNoel) {
  carteNoel.addEventListener('click', tirerCanonsConfettis);
}


