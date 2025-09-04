// --- Configuration des réservations ---
const reservedDates = [
  "2025-09-10",
  "2025-09-11",
  "2025-09-15",
  "2025-09-20"
];

// --- Génération du calendrier ---
function generateCalendar(year, month) {
  const calendar = document.getElementById("calendar");
  calendar.innerHTML = "";

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const today = new Date();

  // Ajouter des cases vides avant le premier jour
  for (let i = 0; i < firstDay.getDay(); i++) {
    const emptyCell = document.createElement("div");
    calendar.appendChild(emptyCell);
  }

  // Ajouter les jours du mois
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d);
    const dateStr = date.toISOString().split("T")[0];

    const dayDiv = document.createElement("div");
    dayDiv.classList.add("day");

    // Vérifier disponibilité
    if (reservedDates.includes(dateStr)) {
      dayDiv.classList.add("reserved");
    } else {
      dayDiv.classList.add("available");
    }

    // Marquer aujourd'hui
    if (date.toDateString() === today.toDateString()) {
      dayDiv.classList.add("today");
    }

    dayDiv.textContent = d;
    calendar.appendChild(dayDiv);
  }
}

// --- Initialisation ---
const now = new Date();
generateCalendar(now.getFullYear(), now.getMonth());
