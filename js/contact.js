/* ================================= */
/*       FORM VALIDATION             */
/* ================================= */


/* NAME AND FIRST NAME */

function verifierNom() {

    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();

    const erreurNom = document.getElementById("erreurNom");
    const erreurPrenom = document.getElementById("erreurPrenom");

    let ok = true;

    if (!/^[A-Za-zÀ-ÿ\s'-]{3,}$/.test(nom)) {
        erreurNom.textContent = "Nom invalide : au moins 3 lettres.";
        document.getElementById("nom").className = "invalid";
        ok = false;
    } else {
        erreurNom.textContent = "";
        document.getElementById("nom").className = "valid";
    }

    if (!/^[A-Za-zÀ-ÿ\s'-]{3,}$/.test(prenom)) {
        erreurPrenom.textContent = "Prénom invalide : au moins 3 lettres.";
        document.getElementById("prenom").className = "invalid";
        ok = false;
    } else {
        erreurPrenom.textContent = "";
        document.getElementById("prenom").className = "valid";
    }

    return ok;
}


/* EMAIL */

function verifierEmail() {

    const email = document.getElementById("email").value.trim();
    const erreur = document.getElementById("erreurEmail");

    if (
        email.indexOf("@") === -1 ||
        email.lastIndexOf(".") < email.indexOf("@")
    ) {
        erreur.textContent = "Adresse e-mail invalide.";
        document.getElementById("email").className = "invalid";
        return false;
    }

    erreur.textContent = "";
    document.getElementById("email").className = "valid";

    return true;
}


/* TELEPHONE */

function verifierTelephone() {

    const telephone = document.getElementById("telephone").value.trim();
    const erreur = document.getElementById("erreurTelephone");

    if (!/^[0-9]{8}$/.test(telephone)) {
        erreur.textContent = "Le téléphone doit contenir 8 chiffres.";
        document.getElementById("telephone").className = "invalid";
        return false;
    }

    erreur.textContent = "";
    document.getElementById("telephone").className = "valid";

    return true;
}


/* DATE */

function verifierDate() {

    const date = document.getElementById("date").value;
    const erreur = document.getElementById("erreurDate");

    const aujourdHui = new Date();
    const annee = aujourdHui.getFullYear();
    const mois = String(aujourdHui.getMonth() + 1).padStart(2, "0");
    const jour = String(aujourdHui.getDate()).padStart(2, "0");

    const dateActuelle = annee + "-" + mois + "-" + jour;

    if (date === "" || date > dateActuelle) {
        erreur.textContent = "Date invalide.";
        document.getElementById("date").className = "invalid";
        return false;
    }

    erreur.textContent = "";
    document.getElementById("date").className = "valid";

    return true;
}


/* GENDER */

function verifierGenre() {

    const choix = document.getElementsByName("genre");
    const erreur = document.getElementById("erreurGenre");

    for (let i = 0; i < choix.length; i++) {

        if (choix[i].checked) {
            erreur.textContent = "";
            return true;
        }
    }

    erreur.textContent = "Choisissez un genre.";
    return false;
}


/* INTERESTS */

function verifierInterets() {

    const choix = document.getElementsByName("interets");
    const erreur = document.getElementById("erreurInterets");

    for (let i = 0; i < choix.length; i++) {

        if (choix[i].checked) {
            erreur.textContent = "";
            return true;
        }
    }

    erreur.textContent = "Choisissez au moins un centre d'intérêt.";
    return false;
}


/* MESSAGE */

function verifierMessage() {

    const message = document.getElementById("message").value.trim();
    const erreur = document.getElementById("erreurMessage");

    if (message.length < 10 || message.length > 300) {
        erreur.textContent = "Le message doit contenir entre 10 et 300 caractères.";
        document.getElementById("message").className = "invalid";
        return false;
    }

    erreur.textContent = "";
    document.getElementById("message").className = "valid";

    return true;
}


/* ================================= */
/*       FORM MANAGEMENT             */
/* ================================= */


/* VALIDATE FORM */

function validerFormulaire(event) {

    event.preventDefault();

    const ok =
        verifierNom() &
        verifierEmail() &
        verifierTelephone() &
        verifierDate() &
        verifierGenre() &
        verifierInterets() &
        verifierMessage();

    if (ok) {
        afficherDansTableau();
        viderFormulaire();
    }
}


/* DISPLAY DATA IN TABLE */

function afficherDansTableau() {

    const tableau = document.getElementById("tableResultats");
    const ligne = tableau.insertRow(-1);

    ligne.insertCell(0).textContent =
        document.getElementById("nom").value;

    ligne.insertCell(1).textContent =
        document.getElementById("prenom").value;

    ligne.insertCell(2).textContent =
        document.getElementById("email").value;

    ligne.insertCell(3).textContent =
        document.getElementById("telephone").value;

    ligne.insertCell(4).textContent =
        document.getElementById("date").value;

    ligne.insertCell(5).textContent =
        document.getElementById("nombre").value;

    const genre = document.getElementsByName("genre");

    for (let i = 0; i < genre.length; i++) {
        if (genre[i].checked) {
            ligne.insertCell(6).textContent = genre[i].value;
        }
    }

    const interets = document.getElementsByName("interets");
    let texteInterets = "";

    for (let i = 0; i < interets.length; i++) {
        if (interets[i].checked) {
            if (texteInterets !== "") {
                texteInterets += ", ";
            }
            texteInterets += interets[i].value;
        }
    }

    ligne.insertCell(7).textContent = texteInterets;

    ligne.insertCell(8).textContent =
        document.getElementById("message").value;

    const cellule = ligne.insertCell(9);

    cellule.innerHTML = '<button type="button">Supprimer</button>';

    cellule.firstChild.addEventListener("click", supprimerLigne);
}


/* RESET FORM */

function viderFormulaire() {

    document.getElementById("formContact").reset();

    document.getElementById("erreurNom").textContent = "";
    document.getElementById("erreurPrenom").textContent = "";
    document.getElementById("erreurEmail").textContent = "";
    document.getElementById("erreurTelephone").textContent = "";
    document.getElementById("erreurDate").textContent = "";
    document.getElementById("erreurGenre").textContent = "";
    document.getElementById("erreurInterets").textContent = "";
    document.getElementById("erreurMessage").textContent = "";

    document.getElementById("nom").className = "";
    document.getElementById("prenom").className = "";
    document.getElementById("email").className = "";
    document.getElementById("telephone").className = "";
    document.getElementById("date").className = "";
    document.getElementById("message").className = "";
}


/* DELETE TABLE ROW */

function supprimerLigne(event) {

    event.currentTarget.parentNode.parentNode.remove();
}


/* ================================= */
/*          EVENT LISTENER           */
/* ================================= */

const formulaire = document.getElementById("formContact");

formulaire.addEventListener("submit", validerFormulaire);