const coups = ['pierre', 'feuille', 'ciseaux'];
// Chaque coup bat celui qui est indiqué à droite
const bat = { pierre: 'ciseaux', feuille: 'pierre', ciseaux: 'feuille' };

const boutons = document.querySelectorAll('[data-coup]');
const resultat = document.querySelector('#resultat');
const affichageJoueur = document.querySelector('#score-joueur');
const affichageOrdi = document.querySelector('#score-ordi');

let scoreJoueur = 0;
let scoreOrdi = 0;

function afficherScores() {
  affichageJoueur.textContent = scoreJoueur;
  affichageOrdi.textContent = scoreOrdi;
}

function jouer(joueur) {
  // Nombre au hasard : 0, 1 ou 2
  const ordi = coups[Math.floor(Math.random() * coups.length)];
  let message;

  if (joueur === ordi) {
    message = 'Égalité !';
  } else if (bat[joueur] === ordi) {
    scoreJoueur++;
    message = 'Gagné !';
  } else {
    scoreOrdi++;
    message = 'Perdu !';
  }

  resultat.textContent = `${message} Vous : ${joueur}, ordinateur : ${ordi}.`;
  afficherScores();
}

boutons.forEach((bouton) => {
  bouton.addEventListener('click', () => jouer(bouton.dataset.coup));
});

document.querySelector('#reinitialiser').addEventListener('click', () => {
  scoreJoueur = 0;
  scoreOrdi = 0;
  resultat.textContent = 'La partie commence.';
  afficherScores();
});
