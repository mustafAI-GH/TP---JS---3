
let pizzeria = "La Pizzera Raffinata";
let numeroCommande = 5635878;
let prenomClient = 'François';
let nomClient = "Cabral";
let typePizza = "Saumon";
let taillePizza = "L";
let humour = "magnifique le choix"
let numeroAdresse = 5;
let codePostale = 31100;
let adresse = `${numeroAdresse} Rue Albert Calmettes, ${codePostale} Toulouse`;
let temps = 25;
let avis = "N'hésitez pas à laisser un avis après avoir dégustez notre pizza, pour tenter de gagner notre offre de pizza gratuite pendant 1 ans!";
let blague = `-------------------------------------Blaguizza--------------------------------------

Quelle est la danse préférée des pizzas? La pizzacarena!`;

let sumUpOrderPhrase = `Bienvenue ${prenomClient} ${nomClient}, votre numero de commande: ${numeroCommande} a était bien enregistré. Voici un récapitulatif de votre commande: ${typePizza}, taille: ${taillePizza} (${humour}). Votre pizza sera livrer dans ${temps} minutes à cette adresse: ${adresse}. ${avis} Merci et à bientot.
Cordialement le staff "${pizzeria}".

${blague}"`;

console.log(sumUpOrderPhrase);

