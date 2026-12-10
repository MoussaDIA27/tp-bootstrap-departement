// 1. Formulaire de contact : message de confirmation
const formulaire = document.getElementById("formContact");
const confirmation = document.getElementById("confirmation");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault(); // empêche le rechargement de la page

    const nom = document.getElementById("nom").value;
    const alerte = document.createElement("div");
    alerte.className = "alert alert-success mb-0";
    alerte.textContent = "Merci " + nom + ", votre message a bien été envoyé.";

    confirmation.replaceChildren(alerte);
    formulaire.reset();
});

// 2. Bouton « retour en haut »
const boutonHaut = document.getElementById("haut");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        boutonHaut.classList.remove("d-none");
    } else {
        boutonHaut.classList.add("d-none");
    }
});

boutonHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
