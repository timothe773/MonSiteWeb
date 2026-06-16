function corrigerQuiz(){

var score = 0;

if(document.getElementById("q1b").checked){
score = score + 1;
}

if(document.getElementById("q2c").checked){
score = score + 1;
}

if(document.getElementById("q3a").checked){
score = score + 1;
}

if(document.getElementById("q4c").checked){
score = score + 1;
}

if(document.getElementById("q5b").checked){
score = score + 1;
}

document.getElementById("resultat").innerHTML =
"Ton score est : " + score + " / 5";

}

// Bonnes réponses pour chaque question
var bonnesReponses = {
q1: "b",
q2: "b",
q3: "c",
q4: "a",
q5: "c",
q6: "c",
q7: "c"
};

var totalQuestions = 7;

// Fonction appelée quand l'utilisateur clique sur "Valider"
function validerQuiz() {
var score = 0;

for (var i = 1; i <= totalQuestions; i++) {
var nomQuestion = "q" + i;
var reponseChoisie = document.querySelector("input[name='" + nomQuestion + "']:checked");
var listOptions = document.getElementById("opts" + i);
var items = listOptions.querySelectorAll("li");

// Si aucune réponse n'est cochée, on ignore la question
if (reponseChoisie === null) {
continue;
}

var bonneReponse = bonnesReponses[nomQuestion];

// On colorie chaque option selon si elle est bonne ou mauvaise
for (var j = 0; j < items.length; j++) {
var radio = items[j].querySelector("input");
radio.disabled = true;

if (radio.value === bonneReponse && radio.checked) {
// Bonne réponse cochée par l'utilisateur
items[j].classList.add("correcte");
score = score + 1;
} else if (radio.value !== bonneReponse && radio.checked) {
// Mauvaise réponse cochée par l'utilisateur
items[j].classList.add("mauvaise");
} else if (radio.value === bonneReponse && !radio.checked) {
// Bonne réponse non cochée (pour montrer la bonne réponse)
items[j].classList.add("manquee");
}
}

// Afficher l'explication de la question
document.getElementById("exp" + i).style.display = "block";
}

// Calcul du pourcentage pour la barre de score
var pourcentage = Math.round((score / totalQuestions) * 100);

// Affichage du score
document.getElementById("score-texte").textContent = "Vous avez obtenu " + score + " / " + totalQuestions + " (" + pourcentage + "%)";
document.getElementById("barre-score").style.width = pourcentage + "%";

// Choix de la mention selon le score
var mention = "";
if (score <= 2) {
mention = "Romain debutant – Retournez chez vos legions !";
} else if (score <= 4) {
mention = "Apprenti Gaulois – Vous progressez !";
} else if (score <= 6) {
mention = "Bon Gaulois – Vous meritez un sanglier !";
} else {
mention = "Irréductible Gaulois – Par Toutatis, vous etes imbattable !";
}

document.getElementById("mention").textContent = mention;

// Afficher la zone de résultats
document.getElementById("resultat").style.display = "block";
}

// Fonction appelée quand l'utilisateur clique sur "Recommencer"
function reinitialiserQuiz() {
// Décocher et réactiver tous les boutons radio
var tousLesRadios = document.querySelectorAll("input[type='radio']");
for (var i = 0; i < tousLesRadios.length; i++) {
tousLesRadios[i].checked = false;
tousLesRadios[i].disabled = false;
}

// Enlever les classes de couleur sur chaque option
var tousLesItems = document.querySelectorAll(".options li");
for (var i = 0; i < tousLesItems.length; i++) {
tousLesItems[i].classList.remove("correcte", "mauvaise", "manquee");
}

// Cacher les explications
for (var i = 1; i <= totalQuestions; i++) {
document.getElementById("exp" + i).style.display = "none";
}

// Cacher la zone de résultats
document.getElementById("resultat").style.display = "none";
}