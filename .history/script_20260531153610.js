// TABLEAU PRINCIPAL
let etudiants = [];

// CHARGER LOCALSTORAGE
chargerEtudiants();

// AJOUT ETUDIANT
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

  if (note < 0 || note > 20) {

    $("#messageErreur").text(
      "La note doit être entre 0 et 20."
    );

    return;
  }

  // EFFACER MESSAGE
  $("#messageErreur").text("");

  // CREER OBJET
  let etudiant = {
    id: Date.now(),
    nom: nom,
    note: Number(note),
    date: new Date().toLocaleDateString()
  };

  // AJOUT TABLEAU
  etudiants.push(etudiant);

  // SAUVEGARDE
  sauvegarder();

  // AFFICHAGE
  afficherEtudiant(etudiant);

  // RESET
  $("#formulaire")[0].reset();

});


// AFFICHER ETUDIANT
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


// SUPPRIMER
$(document).on("click", ".supprimer", function () {

  let id = $(this)
    .closest("li")
    .data("id");

  // FILTRER
  etudiants = etudiants.filter(
    e => e.id !== id
  );

  sauvegarder();

  $(this).closest("li").remove();

});


// MODIFIER NOTE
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

  // UPDATE TABLEAU
  etudiants.forEach(e => {

    if (e.id === id) {
      e.note = nouvelleNote;
    }

  });

  sauvegarder();

  // REFRESH
  $("#listeEtudiants").empty();

  etudiants.forEach(e => {
    afficherEtudiant(e);
  });

});


// TOUT EFFACER
$("#clearAll").click(function () {

  if (
    confirm("Supprimer tous les étudiants ?")
  ) {

    etudiants = [];

    sauvegarder();

    $("#listeEtudiants").empty();

  }

});


// SAUVEGARDE LOCALSTORAGE
function sauvegarder() {

  localStorage.setItem(
    "etudiants",
    JSON.stringify(etudiants)
  );

}


// CHARGEMENT LOCALSTORAGE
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