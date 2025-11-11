function load_data() {
  fetch("data2.json") // Charge le fichier JSON
    .then(response => response.json()) // Convertit la réponse en format JSON
    .then(data => {
      const students = data.students; // Récupère le tableau des étudiants
      const studentList = document.getElementById("studentList"); //ul
      studentList.innerHTML = ""; // Vide la liste avant de l'afficher

      // Parcours du tableau des étudiants
      students.forEach((s) => {
        const listItem = document.createElement("li");
        listItem.textContent = s.name + ' ('+ s.age + " ans)"; // Affiche le nom de l'étudiant
        studentList.appendChild(listItem); // Ajoute l'élément à la liste
      });
    })
    .catch((error) => console.error("Erreur:", error)); // Gestion des erreurs
}

function load_data_covid() {
  fetch("https://disease.sh/v3/covid-19/countries/Morocco") // Charge le fichier JSON
    .then((response) => response.json()) // Convertit la réponse en format JSON
    .then((data) => {

      const covidList = document.getElementById("covidList"); //ul
      covidList.innerHTML = ""; // Vide la liste avant de l'afficher
      // Parcours du tableau des étudiants
        const listItem = document.createElement("li");
        listItem.textContent = data.cases; // Affiche le nom de l'étudiant
        covidList.appendChild(listItem); // Ajoute l'élément à la liste
  
    })
    .catch((error) => console.error("Erreur:", error)); // Gestion des erreurs
}
