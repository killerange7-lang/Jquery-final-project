// ===============================
// TABLEAU PRINCIPAL
// ===============================

let etudiants = [];


// ===============================
// CHARGEMENT LOCALSTORAGE
// ===============================

chargerEtudiants();


// ===============================
// AJOUT ETUDIANT
// ===============================

$("#form-etudiant").submit(function (e) {

    e.preventDefault();

    let nom = $("#nom").val().trim();

    let note = parseFloat($("#note").val());

    // VALIDATION

    if (nom === "" || isNaN(note)) {

        afficherErreur(
            "Veuillez remplir tous les champs."
        );

        return;
    }

    if (note < 0 || note > 20) {

        afficherErreur(
            "La note doit être entre 0 et 20."
        );

        return;
    }

    cacherErreur();

    // CREATION OBJET

    let etudiant = {

        id: Date.now(),

        nom: nom,

        note: note,

        date: new Date().toLocaleDateString()

    };

    // AJOUT TABLEAU

    etudiants.push(etudiant);

    // SAUVEGARDE

    sauvegarderLocalStorage();

    // AFFICHAGE

    afficherEtudiant(etudiant);

    // MAJ STATS

    mettreAJourStats();

    // RESET FORM

    $("#form-etudiant")[0].reset();

});


// ===============================
// AFFICHER ETUDIANT
// ===============================

function afficherEtudiant(etudiant) {

    let couleur = "";

    // COULEUR SELON NOTE

    if (etudiant.note < 10) {

        couleur = "rouge";

    } else if (etudiant.note < 15) {

        couleur = "orange";

    } else {

        couleur = "vert";
    }

    $("#liste-etudiants").append(`

        <li class="${couleur}" data-id="${etudiant.id}">

            <div class="etudiant-info">

                <strong>
                    ${etudiant.nom}
                </strong>

                <div class="date">
                    Ajouté le : ${etudiant.date}
                </div>

            </div>

            <div>

                <span class="etudiant-note">
                    ${etudiant.note}/20
                </span>

                <button class="btn-action btn-modifier">
                    Modifier
                </button>

                <button class="btn-action btn-supprimer">
                    Supprimer
                </button>

            </div>

        </li>

    `);

}


// ===============================
// SUPPRESSION
// ===============================

$(document).on(
    "click",
    ".btn-supprimer",
    function () {

        let id = $(this)
            .closest("li")
            .data("id");

        // FILTRER TABLEAU

        etudiants = etudiants.filter(
            e => e.id !== id
        );

        // SAVE

        sauvegarderLocalStorage();

        // REMOVE HTML

        $(this)
            .closest("li")
            .remove();

        // UPDATE STATS

        mettreAJourStats();

    }
);


// ===============================
// MODIFICATION NOTE
// ===============================

$(document).on(
    "click",
    ".btn-modifier",
    function () {

        let id = $(this)
            .closest("li")
            .data("id");

        let nouvelleNote = prompt(
            "Entrer la nouvelle note :"
        );

        if (
            nouvelleNote === null ||
            nouvelleNote === ""
        ) {
            return;
        }

        nouvelleNote = parseFloat(
            nouvelleNote
        );

        if (
            isNaN(nouvelleNote) ||
            nouvelleNote < 0 ||
            nouvelleNote > 20
        ) {

            alert(
                "Note invalide."
            );

            return;
        }

        // UPDATE TABLEAU

        etudiants.forEach(e => {

            if (e.id === id) {

                e.note = nouvelleNote;

            }

        });

        // SAVE

        sauvegarderLocalStorage();

        // REFRESH LISTE

        afficherListeComplete();

    }
);


// ===============================
// TOUT EFFACER
// ===============================

$("#btn-tout-effacer").click(function () {

    let confirmation = confirm(
        "Supprimer tous les étudiants ?"
    );

    if (confirmation) {

        etudiants = [];

        sauvegarderLocalStorage();

        $("#liste-etudiants").empty();

        mettreAJourStats();

    }

});


// ===============================
// AFFICHER TOUTE LA LISTE
// ===============================

function afficherListeComplete() {

    $("#liste-etudiants").empty();

    etudiants.forEach(e => {

        afficherEtudiant(e);

    });

    mettreAJourStats();

}


// ===============================
// LOCALSTORAGE SAVE
// ===============================

function sauvegarderLocalStorage() {

    localStorage.setItem(
        "etudiants",
        JSON.stringify(etudiants)
    );

}


// ===============================
// LOCALSTORAGE LOAD
// ===============================

function chargerEtudiants() {

    let data = localStorage.getItem(
        "etudiants"
    );

    if (data) {

        etudiants = JSON.parse(data);

        afficherListeComplete();

    }

}


// ===============================
// ERREURS
// ===============================

function afficherErreur(message) {

    $("#erreur")
        .text(message)
        .fadeIn();

}

function cacherErreur() {

    $("#erreur")
        .hide();

}


// ===============================
// STATISTIQUES
// ===============================

function mettreAJourStats() {

    let total = etudiants.length;

    let moyenne = 0;

    if (total > 0) {

        let somme = etudiants.reduce(

            (acc, e) => acc + e.note,

            0

        );

        moyenne = (
            somme / total
        ).toFixed(2);

    }

    $("#stats").html(`

        <div class="stat-item">
            Étudiants :
            <span>${total}</span>
        </div>

        <div class="stat-item">
            Moyenne :
            <span>${moyenne}/20</span>
        </div>

    `);

}