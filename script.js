//Somme des nombres dans un tableau

let nombres = [10, 20, 30, 40];
let somme = 0;
for (let i = 0; i < nombres.length; i++) {
somme = somme + nombres[i];
}
console.log("La somme est : " + somme);
//Trouver le nombre maximum dans un
tableau
let nombres = [3, 7, 2, 9, 5];
let max = nombres[0];
for (let i = 1; i < nombres.length; i++) {
if (nombres[i] > max) {
max = nombres[i];
}
}
console.log("Le nombre maximum est : " + max);
//Compter les éléments supérieurs à une
certaine valeur
let nombres = [2, 8, 3, 7, 1, 10];
let compteur = 0;
for (let i = 0; i < nombres.length; i++) {
if (nombres[i] > 5) {
compteur++;
}
}
console.log("Nombre d'éléments supérieurs à 5 : " + compteu
r);
//Compter les éléments supérieurs à une
certaine valeur
let nombres = [2, 8, 3, 7, 1, 10];
let compteur = 0;
for (let i = 0; i < nombres.length; i++) {
if (nombres[i] > 5) {
compteur++;
}
}
console.log("Nombre d'éléments supérieurs à 5 : " + compteu
r);
//Créer un tableau de carrés des nombres
Objectif
let nombres = [1, 2, 3, 4, 5];
let carres = [];

Exercises JS 5

for (let i = 0; i < nombres.length; i++) {
carres.push(nombres[i] * nombres[i]);
}
console.log("Tableau des carrés : ", carres);
//let nombres = [1, 2, 3, 4, 5];
let carres = [];

Exercises JS 5

for (let i = 0; i < nombres.length; i++) {
carres.push(nombres[i] * nombres[i]);
}
console.log("Tableau des carrés : ", carres);
//Inverser un tableau
Objectif
let nombres = [1, 2, 3, 4, 5];
let inverse = [];
for (let i = nombres.length - 1; i >= 0; i--) {
inverse.push(nombres[i]);
}
console.log("Tableau inversé : ", inverse);
//Filtrer les nombres pairs
Objectif
let nombres = [1, 2, 3, 4, 5, 6];
let pairs = [];
for (let i = 0; i < nombres.length; i++) {
if (nombres[i] % 2 === 0) {
pairs.push(nombres[i]);
}
}
console.log("Nombres pairs : ", pairs);
//Compter le nombre de caractères
Objectif
let texte = "Bonjour tout le monde !";
console.log("Nombre de caractères : " + texte.length);
//Convertir en majuscules et minuscules
let message = "JavaScript est génial !";
console.log("Majuscules : " + message.toUpperCase());
console.log("Minuscules : " + message.toLowerCase());
//Extraire une partie d'une chaîne
Objectif
let phrase = "Bienvenue sur JavaScript";
let extrait = phrase.substring(14);
console.log("Extrait : " + extrait);
//Vérifier si un mot est présent
Objectif
let texte = "Le soleil brille";
if (texte.includes("soleil")) {
console.log("Le mot 'soleil' est présent !");
} else {
console.log("Le mot 'soleil' n'est pas présent.");
}
//Remplacer un mot
let phrase = "J'aime le café";
let nouvellePhrase = phrase.replace("café", "thé");
console.log("Nouvelle phrase : " + nouvellePhrase);
//Inverser une chaîne
let mot = "Bonjour";
let motInverse = mot.split("").reverse().join("");
console.log("Mot inversé : " + motInverse);
//Compter le nombre de mots
let phrase = "Apprendre JavaScript est amusant";
let mots = phrase.split(" ");
console.log("Nombre de mots : " + mots.length);
//Vérifier si une chaîne commence par un
mot spécifique
let phrase = "Salut tout le monde";
if (phrase.startsWith("Salut")) {
console.log("La phrase commence par 'Salut'.");
} else {
console.log("La phrase ne commence pas par 'Salut'.");
}
//Supprimer les espaces au début et à la
fin
let texte = " JavaScript ";
let texteNettoye = texte.trim();
console.log("Texte nettoyé : '" + texteNettoye + "'");
//Remplacer toutes les occurrences d’un
mot
let texte = "Le chat est un animal domestique. Un chat aime
dormir";
let nouveauTexte = texte.replaceAll("chat", "chien");
console.log("Texte modifié : " + nouveauTexte);
