// 1. Afficher les projets de la catégorie choisie
const projets = [
    {
        titre: "DouDou Liste",
        categorie: "Android",
        technologie: "Développement web et Android",
        description: "Une application pour ajouter, modifier et supprimer des tâches afin de mieux organiser son quotidien."
    },
    {
        titre: "Gestion d’une bibliothèque",
        categorie: "Base de données",
        technologie: "SQL et SQL Server",
        description: "Une base de données pour gérer les livres et les auteurs d’une bibliothèque."
    },
    {
        titre: "Gestion des étudiants",
        categorie: "Android",
        technologie: "Kotlin et Android Studio",
        description: "Une application mobile pour ajouter, consulter et supprimer des étudiants."
    }
];

const cartes = document.getElementById("cartes");
const boutons = document.querySelectorAll(".filtres button");

function afficherProjets(categorie) {
    // Vider la liste avant de la reconstruire pour éviter les doublons.
    cartes.textContent = "";

    for (const projet of projets) {
        if (categorie === "Tous" || categorie === projet.categorie) {
            const carte = document.createElement("article");
            const technologie = document.createElement("span");
            const titre = document.createElement("h3");
            const description = document.createElement("p");

            technologie.textContent = projet.technologie;
            titre.textContent = projet.titre;
            description.textContent = projet.description;

            carte.appendChild(technologie);
            carte.appendChild(titre);
            carte.appendChild(description);
            cartes.appendChild(carte);
        }
    }
}

afficherProjets("Tous");

for (const bouton of boutons) {
    bouton.addEventListener("click", function () {
        document.querySelector(".filtres [aria-pressed='true']").setAttribute("aria-pressed", "false");
        bouton.setAttribute("aria-pressed", "true");
        afficherProjets(bouton.textContent);
    });
}

// 2. Vérifier le formulaire sans recharger la page
const formulaire = document.querySelector("form");
const nom = document.getElementById("nom");
const courriel = document.getElementById("courriel");
const message = document.getElementById("message");
const retour = document.getElementById("retour");

formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();
    retour.style.color = "#ff8989";

    if (nom.value.trim() === "" || courriel.value.trim() === "" || message.value.trim() === "") {
        retour.textContent = "Veuillez remplir tous les champs.";
    } else if (!courriel.checkValidity()) {
        retour.textContent = "Veuillez entrer une adresse courriel valide.";
    } else {
        retour.style.color = "#83e6a1";
        retour.textContent = "Votre formulaire a été validé avec succès. Aucun courriel n’a été envoyé.";
    }
}
);
