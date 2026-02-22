const eventsContainer = document.getElementById("events");
const keyDisplay = document.getElementById("keyDisplay");

function addEvent(title, date, category, description) {
  title = title || document.getElementById("title").value;
  date = date || document.getElementById("date").value;
  category = category || document.getElementById("category").value;
  description = description || document.getElementById("description").value;

  if (!title || !date) return alert("Please fill required fields");

  const card = document.createElement("div");
  card.className = "event-card";

  card.innerHTML = `
    <button class="remove" onclick="this.parentElement.remove()">×</button>
    <h4>${title}</h4>
    <p>📅 ${date}</p>
    <span>${category}</span>
    <p>${description}</p>
  `;

  eventsContainer.appendChild(card);
}

function clearEvents() {
  eventsContainer.innerHTML = "";
}

function addSampleEvents() {
  clearEvents();
  addEvent(
    "Web Development Conference",
    "2026-02-15",
    "Conference",
    "Annual conference on modern web technologies."
  );
  addEvent(
    "JavaScript Workshop",
    "2026-02-20",
    "Workshop",
    "Hands-on JavaScript learning session."
  );
}


document.addEventListener("keydown", (e) => {
  keyDisplay.textContent = `You Pressed: ${e.key}`;
});