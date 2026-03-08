const task_input = document.querySelector(".task-input");
const tag = document.querySelector(".tag");
const priority = document.querySelector(".priority");
const dateInput = document.querySelector(".date");

// ✅ Initialisation depuis le localStorage au lieu d'un tableau vide
const taskList = JSON.parse(localStorage.getItem("taches")) || [];

function add() {
  // Récupérer les valeurs
  const titre = task_input.value;
  const projet = tag.value;
  const priorite = priority.value;
  const date = dateInput.value;

  // ✅ Créer un NOUVEL objet à chaque appel
  const task = {
    titre: titre,
    projet: projet,
    niveau: priorite,
    date: date,
    status: "en cours",
  };

  // Ajouter au tableau
  taskList.push(task);

  // Sauvegarder dans le localStorage
  localStorage.setItem("taches", JSON.stringify(taskList));

  // Afficher les tâches
  afficher();

  // Vider les champs après ajout
  task_input.value = "";
  dateInput.value = "";
}

function afficher() {
  const mesTaches = JSON.parse(localStorage.getItem("taches"));
  const taille = mesTaches.length;
  const taskcontainer = document.querySelector(".task-list");
  const emptystate = document.querySelector(".empty");

  // ✅ Gérer l'état vide
  if (taille === 0) {
    emptystate.style.display = "block";
    taskcontainer.innerHTML = "";
    return;
  }

  emptystate.style.display = "none";

  // ✅ Construire le HTML en dehors de la boucle
  let html = "";

  for (let i = 0; i < taille; i++) {
    const tache = mesTaches[i];
    html += `
      <div class="task-card">
        <input class="check" type="checkbox">
        <div class="task-info">
          <div class="task-title">${tache.titre}</div>
          <div class="task-meta">
            <div class="dot dot-${tache.niveau}"></div>
            <span>${tache.date}</span>
            <div class="sep"></div>
            <span class="tag tag-${tache.projet}">${tache.projet}</span>
          </div>
        </div>
        <div class="task-actions">
          <button class="icon-btn edit" title="Modifier">✎</button>
          <button class="icon-btn" title="Supprimer">✕</button>
        </div>
      </div>
    `;
  }

  // ✅ Un seul innerHTML à la fin, pas dans la boucle
  taskcontainer.innerHTML = html;
}

// ✅ Afficher les tâches existantes au chargement de la page
afficher();
