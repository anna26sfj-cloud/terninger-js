// Array med terningansikter
var ansikter = ["1", "2", "3", "4", "5", "6"];

// Teller hvor mange ganger brukeren har kastet
var antallKast = 0;

// Funksjon som kaster terningen og viser resultatet
function kastTerning() {
  var tilfeldig = Math.floor(Math.random() * 6);
  var resultat = ansikter[tilfeldig];

  antallKast++;

  document.getElementById("resultat").innerHTML = resultat;
  document.getElementById("teller").innerHTML = "Antall kast: " + antallKast;
}
