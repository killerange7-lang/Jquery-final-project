// Tableau principal

let etudiants = [];

let currentId = null;


// Charger localstorage

chargerEtudiants();


// Ajout etudiant

$("#formulaire").submit(function (e) {

  e.preventDefault();

  let nom = $("#nom").val().trim();

  let note = $("#note").val().trim();

  // Validation

  if (nom === "" || note === "") {

    $("#messageErreur").text(
      "Veuillez remplir tous les champs."
    );

    return;
  }

  // Nom minimum 3 caracteres

  if (nom.length < 3) {

    $("#messageErreur").text(
      "Le prénom doit contenir au moins 3 caractères."
    );

    return;
  }

  // Lettres uniquement

  let regexNom = /^[A-Za-zÀ-ÿ\s]+$/;

  if (!regexNom.test(nom)) {

    $("#messageErreur").text(
      "Le prénom doit contenir uniquement des lettres."
    );

    return;
  }

  // Validation note

  if (note < 0 || note > 20) {

    $("#messageErreur").text(
      "La note doit être entre 0 et 20."
    );

    return;
  }

  // Reset message

  $("#messageErreur").text("");

  // Objet etudiant

  let etudiant = {

    id: Date.now(),

    nom: nom,

    note: Number(note),

    date: new Date().toLocaleDateString()

  };

  // Ajout tableau

  etudiants.push(etudiant);

  // Save

  sauvegarder();

  // Affichage

  afficherEtudiant(etudiant);

  // Reset form

  $("#formulaire")[0].reset();

});


// Affichage

function afficherEtudiant(etudiant) {

  let couleur = "";

  if (etudiant.note < 10) {

    couleur = "rouge";

  }
  else if (etudiant.note < 14) {

    couleur = "orange";

  }
  else if (etudiant.note <= 17) {

    couleur = "vert";

  }
  else {

    couleur = "excellent";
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

  // Stamp

  let dernierLi = $("#listeEtudiants li").last();

  let texte = "";
  let classe = "";

  if (etudiant.note < 10) {

    texte = "Insuffisant";
    classe = "stamp-insuffisant";

  }
  else if (etudiant.note < 14) {

    texte = "Assez Bien";
    classe = "stamp-assezbien";

  }
  else if (etudiant.note <= 17) {

    texte = "Bien";
    classe = "stamp-bien";

  }
  else {

    texte = "Excellent";
    classe = "stamp-excellent";

  }

  dernierLi.append(`

    <div class="note-stamp ${classe}">
      ${texte}
    </div>

  `);

}


// Supprimer

$(document).on(
  "click",
  ".supprimer",
  function () {

    let id = $(this)
      .closest("li")
      .data("id");

    etudiants = etudiants.filter(
      e => e.id !== id
    );

    sauvegarder();

    $(this)
      .closest("li")
      .remove();

  }
);


// Modifier

$(document).on(
  "click",
  ".modifier",
  function () {

    currentId = $(this)
      .closest("li")
      .data("id");

    $("#modalTitre").text(
      "Modifier la note"
    );

    $("#modalInput").show();

    $("#modalInput").val("");

    $("#modalOverlay").css(
      "display",
      "flex"
    );

    $("#modalConfirm")
      .off("click")
      .on("click", function () {

        let nouvelleNote = Number(
          $("#modalInput").val()
        );

        if (
          nouvelleNote < 0 ||
          nouvelleNote > 20
        ) {

          alert("Note invalide");

          return;
        }

        etudiants.forEach(e => {

          if (e.id === currentId) {

            e.note = nouvelleNote;

          }

        });

        sauvegarder();

        $("#listeEtudiants").empty();

        etudiants.forEach(e => {

          afficherEtudiant(e);

        });

        $("#modalOverlay").hide();

      });

  }
);


// Tout effacer

$("#clearAll").click(function () {

  $("#modalTitre").text(
    "Supprimer tous les étudiants ?"
  );

  $("#modalInput").hide();

  $("#modalOverlay").css(
    "display",
    "flex"
  );

  $("#modalConfirm")
    .off("click")
    .on("click", function () {

      etudiants = [];

      sauvegarder();

      $("#listeEtudiants").empty();

      $("#modalOverlay").hide();

    });

});


// Annuler

$("#modalCancel").click(function () {

  $("#modalOverlay").hide();

});


// Save localstorage

function sauvegarder() {

  localStorage.setItem(
    "etudiants",
    JSON.stringify(etudiants)
  );

}


// Load localstorage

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