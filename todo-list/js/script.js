const formulaire = document.querySelector('#formulaire');
const saisie = document.querySelector('#saisie');
const liste = document.querySelector('#liste');
const compteur = document.querySelector('#compteur');

// Charger les tâches sauvegardées (ou un tableau vide)
let taches = JSON.parse(localStorage.getItem('taches')) || [];

function sauvegarder() {
  localStorage.setItem('taches', JSON.stringify(taches));
}

function afficher() {
  liste.textContent = '';

  taches.forEach((tache, index) => {
    const li = document.createElement('li');
    if (tache.terminee) li.classList.add('terminee');

    const label = document.createElement('label');
    const caseACocher = document.createElement('input');
    caseACocher.type = 'checkbox';
    caseACocher.checked = tache.terminee;
    const texte = document.createElement('span');
    texte.textContent = tache.texte;
    label.append(caseACocher, texte);

    const bouton = document.createElement('button');
    bouton.textContent = 'Supprimer';

    caseACocher.addEventListener('change', () => {
      tache.terminee = caseACocher.checked;
      sauvegarder();
      afficher();
    });

    bouton.addEventListener('click', () => {
      taches.splice(index, 1);
      sauvegarder();
      afficher();
    });

    li.append(label, bouton);
    liste.append(li);
  });

  compteur.textContent = taches.filter(t => !t.terminee).length;
}

formulaire.addEventListener('submit', (event) => {
  event.preventDefault(); // empêcher le rechargement de la page
  const texte = saisie.value.trim();
  if (texte === '') return; // refuser une tâche vide

  taches.push({ texte: texte, terminee: false });
  saisie.value = '';
  sauvegarder();
  afficher();
});

afficher();