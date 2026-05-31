// Tableau principal
let etudiants = [];

// Charger le LS
chargerEtudiants();

// Ajouter un etudiant
$("#formulaire").submit(function (e) {

  e.preventDefault();

  let nom = $("#nom").val().trim();
  let note = $("#note").val().trim();

   // VALIDATION

  if (nom === "" || note === "") {

    $("#messageErreur").text(
      "Veuillez remplir tous les champs."
    );

    return;
  }

  // NOM MINIMUM 3 CARACTERES

  if (nom.length < 3) {

    $("#messageErreur").text(
      "Le prénom doit contenir au moins 3 caractères."
    );

    return;
  }

  // LETTRES UNIQUEMENT

  let regexNom = /^[A-Za-zÀ-ÿ\s]+$/;

  if (!regexNom.test(nom)) {

    $("#messageErreur").text(
      "Le prénom doit contenir uniquement des lettres."
    );

    return;
  }

  // VALIDATION NOTE

  if (note < 0 || note > 20) {

    $("#messageErreur").text(
      "La note doit être entre 0 et 20."
    );

    return;
  }

  // Effacer un message
  $("#messageErreur").text("");

  // CREER OB
  let etudiant = {
    id: Date.now(),
    nom: nom,
    note: Number(note),
    date: new Date().toLocaleDateString()
  };

  // Ajout d'un tableau
  etudiants.push(etudiant);

  // Sauvegarder
  sauvegarder();

  // Affichage
  afficherEtudiant(etudiant);

  // Reset
  $("#formulaire")[0].reset();

});


// Afficher l'etudiant
function afficherEtudiant(etudiant) {

  let couleur = "";

  if (etudiant.note < 10) {
    couleur = "rouge";
  }
  else if (etudiant.note < 15) {
    couleur = "orange";
  }
  else {
    couleur = "vert";
  }

  $("#listeEtudiants").append(`
  
    <li class="${couleur}" data-id="${etudiant.id}">
    
      <div>
        <strong>${etudiant.nom}</strong>
        - ${etudiant.note}/20
        <br>
        <small>
          Ajouté le : ${etudiant.date}
        </small>
      </div>

      <div class="actions">

        <button class="modifier">
          Modifier
        </button>

        <button class="supprimer">
          Supprimer
        </button>

      </div>

    </li>

  `);

}


// Supprimer
$(document).on("click", ".supprimer", function () {

  let id = $(this)
    .closest("li")
    .data("id");

  // Filtrer
  etudiants = etudiants.filter(
    e => e.id !== id
  );

  sauvegarder();

  $(this).closest("li").remove();

});


// Modifier une note
$(document).on("click", ".modifier", function () {

  let id = $(this)
    .closest("li")
    .data("id");

  let nouvelleNote = prompt(
    "Nouvelle note :"
  );

  if (
    nouvelleNote === null ||
    nouvelleNote === ""
  ) {
    return;
  }

  nouvelleNote = Number(nouvelleNote);

  if (
    nouvelleNote < 0 ||
    nouvelleNote > 20
  ) {
    alert("Note invalide");
    return;
  }

  // Mise a jour du tableau
  etudiants.forEach(e => {

    if (e.id === id) {
      e.note = nouvelleNote;
    }

  });

  sauvegarder();

  // Actualiser
  $("#listeEtudiants").empty();

  etudiants.forEach(e => {
    afficherEtudiant(e);
  });

});


// Tout effacer
$("#clearAll").click(function () {

  if (
    confirm("Supprimer tous les étudiants ?")
  ) {

    etudiants = [];

    sauvegarder();

    $("#listeEtudiants").empty();

  }

});


// Sauvegarde du LS
function sauvegarder() {

  localStorage.setItem(
    "etudiants",
    JSON.stringify(etudiants)
  );

}


// Chargement du LS
function chargerEtudiants() {

  let data = localStorage.getItem(
    "etudiants"
  );

  if (data) {

    etudiants = JSON.parse(data);

    etudiants.forEach(e => {
      afficherEtudiant(e);
    });

  }

}