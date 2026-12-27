// Valeur de chaque unité par rapport à l'unité de base (mètre, kilogramme)
const unites = {
  longueur: { 'mètre': 1, 'kilomètre': 1000, 'centimètre': 0.01, 'mile': 1609.344 },
  masse: { 'kilogramme': 1, 'gramme': 0.001, 'tonne': 1000, 'livre': 0.45359237 },
  temperature: { 'Celsius': null, 'Fahrenheit': null, 'Kelvin': null }
};

const categorie = document.querySelector('#categorie');
const valeur = document.querySelector('#valeur');
const depart = document.querySelector('#depart');
const arrivee = document.querySelector('#arrivee');
const resultat = document.querySelector('#resultat');

// Remplir les deux listes selon la catégorie choisie
function remplirUnites() {
  const noms = Object.keys(unites[categorie.value]);
  depart.replaceChildren(...noms.map((nom) => new Option(nom, nom)));
  arrivee.replaceChildren(...noms.map((nom) => new Option(nom, nom)));
  arrivee.selectedIndex = 1;
}

// La température passe d'abord par les degrés Celsius
function convertirTemperature(nombre, de, vers) {
  let celsius = nombre;
  if (de === 'Fahrenheit') celsius = (nombre - 32) * 5 / 9;
  if (de === 'Kelvin') celsius = nombre - 273.15;

  if (vers === 'Fahrenheit') return celsius * 9 / 5 + 32;
  if (vers === 'Kelvin') return celsius + 273.15;
  return celsius;
}

function afficherMessage(texte, estErreur) {
  resultat.textContent = texte;
  resultat.classList.toggle('erreur', estErreur);
}

function convertir() {
  // Accepter la virgule comme séparateur décimal
  const texte = valeur.value.trim().replace(',', '.');

  if (texte === '') {
    afficherMessage('Veuillez saisir une valeur.', true);
    return;
  }

  const nombre = Number(texte);
  if (!Number.isFinite(nombre)) {
    afficherMessage('La valeur doit être un nombre.', true);
    return;
  }

  let conversion;
  if (categorie.value === 'temperature') {
    conversion = convertirTemperature(nombre, depart.value, arrivee.value);
  } else {
    const facteurs = unites[categorie.value];
    conversion = nombre * facteurs[depart.value] / facteurs[arrivee.value];
  }

  // Arrondir à 6 chiffres après la virgule au maximum
  const arrondi = conversion.toLocaleString('fr-FR', { maximumFractionDigits: 6 });
  afficherMessage(`${arrondi} ${arrivee.value}`, false);
}

categorie.addEventListener('change', () => {
  remplirUnites();
  convertir();
});
valeur.addEventListener('input', convertir);
depart.addEventListener('change', convertir);
arrivee.addEventListener('change', convertir);

document.querySelector('#inverser').addEventListener('click', () => {
  const ancienDepart = depart.value;
  depart.value = arrivee.value;
  arrivee.value = ancienDepart;
  convertir();
});

remplirUnites();
