const hamburger = document.querySelector('#hamburger');
const menu = document.querySelector('#menu');
const formulaire = document.querySelector('#formulaire');
const message = document.querySelector('#message');

// Ouvrir ou fermer le menu sur mobile
hamburger.addEventListener('click', () => {
  const ouvert = menu.classList.toggle('ouvert');
  hamburger.setAttribute('aria-expanded', ouvert);
});

// Fermer le menu après le choix d'un lien
menu.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    menu.classList.remove('ouvert');
    hamburger.setAttribute('aria-expanded', false);
  }
});

// Retourne un texte d'erreur, ou une chaîne vide si tout est correct
function verifier(nom, date, personnes) {
  // Date du jour au format AAAA-MM-JJ (heure locale)
  const aujourdhui = new Date().toLocaleDateString('en-CA');

  if (nom === '') return 'Veuillez saisir votre nom.';
  if (date === '') return 'Veuillez choisir une date.';
  if (date < aujourdhui) return 'La date est déjà passée.';
  if (!Number.isInteger(personnes) || personnes < 1 || personnes > 20) {
    return 'Le nombre de personnes doit être entre 1 et 20.';
  }
  return '';
}

formulaire.addEventListener('submit', (event) => {
  event.preventDefault(); // empêcher le rechargement de la page
  const nom = document.querySelector('#nom').value.trim();
  const date = document.querySelector('#date').value;
  const personnes = Number(document.querySelector('#personnes').value);
  const erreur = verifier(nom, date, personnes);

  message.classList.toggle('erreur', erreur !== '');
  if (erreur) {
    message.textContent = erreur;
    return;
  }
  message.textContent = `Merci ${nom}, votre demande de réservation est validée.`;
  formulaire.reset();
});
