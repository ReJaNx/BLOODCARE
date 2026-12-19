const donorForm = document.getElementById("donorForm");
const donorTable = document.getElementById("donorTable");
const searchDonors = document.getElementById("searchDonors");
const filterBlood = document.getElementById("filterBlood");
const formMessage = document.getElementById("formMessage");
const donorId = document.getElementById("donorId");

let donors = JSON.parse(localStorage.getItem("bloodcareDonors")) || [];

const actions = [
  { title: "Aksion informues ne shkolle", date: "Data per t'u konfirmuar", place: "Prishtine", description: "Shembull i nje aktiviteti edukues per rendesine e dhurimit te gjakut." },
  { title: "Dita e dhurimit vullnetar", date: "Data per t'u konfirmuar", place: "Qendra e qytetit", description: "Aktivitet demonstrues. Kontaktoni organizatoret per informata zyrtare." },
  { title: "Fushata BLOODCARE", date: "Data per t'u konfirmuar", place: "Lokacioni per t'u konfirmuar", description: "Fushate shkollore per vetedijesimin rreth dhurimit te gjakut." }
];

function saveDonors() {
  localStorage.setItem("bloodcareDonors", JSON.stringify(donors));
}

function showDonors() {
  const search = searchDonors.value.toLowerCase().trim();
  const blood = filterBlood.value;
  const filtered = donors.filter(donor => {
    const matchesSearch = donor.name.toLowerCase().includes(search) || donor.city.toLowerCase().includes(search);
    const matchesBlood = blood === "" || donor.blood === blood;
    return matchesSearch && matchesBlood;
  });

  donorTable.textContent = "";
  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 5;
    cell.className = "empty";
    cell.textContent = "Nuk u gjet asnje dhurues.";
    row.appendChild(cell);
    donorTable.appendChild(row);
  } else {
    filtered.forEach(donor => {
      const row = document.createElement("tr");
      [donor.name, donor.blood, donor.city, donor.date].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });

      const actionsCell = document.createElement("td");
      const editButton = document.createElement("button");
      editButton.textContent = "Ndrysho";
      editButton.className = "edit-btn";
      editButton.addEventListener("click", () => editDonor(donor.id));

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Fshij";
      deleteButton.className = "delete-btn";
      deleteButton.addEventListener("click", () => deleteDonor(donor.id));

      actionsCell.append(editButton, deleteButton);
      row.appendChild(actionsCell);
      donorTable.appendChild(row);
    });
  }
  document.getElementById("totalDonors").textContent = donors.length;
}

donorForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("donorName").value.trim();
  const blood = document.getElementById("donorBlood").value;
  const city = document.getElementById("donorCity").value.trim();
  const date = document.getElementById("donorDate").value;

  if (name.length < 2 || city.length < 2 || !blood || !date) {
    formMessage.textContent = "Ploteso te gjitha fushat sakte.";
    return;
  }

  if (donorId.value) {
    const index = donors.findIndex(donor => donor.id === Number(donorId.value));
    if (index !== -1) donors[index] = { id: Number(donorId.value), name, blood, city, date };
    formMessage.textContent = "Te dhenat u ndryshuan.";
  } else {
    donors.push({ id: Date.now(), name, blood, city, date });
    formMessage.textContent = "Dhuruesi u shtua me sukses.";
  }

  saveDonors();
  donorForm.reset();
  donorId.value = "";
  document.getElementById("saveDonor").textContent = "Shto dhuruesin";
  document.getElementById("cancelEdit").hidden = true;
  showDonors();
});

function editDonor(id) {
  const donor = donors.find(item => item.id === id);
  if (!donor) return;
  donorId.value = donor.id;
  document.getElementById("donorName").value = donor.name;
  document.getElementById("donorBlood").value = donor.blood;
  document.getElementById("donorCity").value = donor.city;
  document.getElementById("donorDate").value = donor.date;
  document.getElementById("saveDonor").textContent = "Ruaj ndryshimet";
  document.getElementById("cancelEdit").hidden = false;
  formMessage.textContent = "Tani mund t'i ndryshosh te dhenat.";
  donorForm.scrollIntoView({ behavior: "smooth" });
}

function deleteDonor(id) {
  if (!confirm("A deshiron ta fshish kete dhurues?")) return;
  donors = donors.filter(donor => donor.id !== id);
  saveDonors();
  showDonors();
  formMessage.textContent = "Dhuruesi u fshi.";
}

document.getElementById("cancelEdit").addEventListener("click", () => {
  donorForm.reset();
  donorId.value = "";
  document.getElementById("saveDonor").textContent = "Shto dhuruesin";
  document.getElementById("cancelEdit").hidden = true;
  formMessage.textContent = "";
});

searchDonors.addEventListener("input", showDonors);
filterBlood.addEventListener("change", showDonors);

function showActions() {
  const actionList = document.getElementById("actionList");
  actions.forEach(action => {
    const card = document.createElement("article");
    card.className = "action-card";
    const date = document.createElement("span");
    date.className = "action-date";
    date.textContent = action.date;
    const title = document.createElement("h3");
    title.textContent = action.title;
    const place = document.createElement("p");
    place.textContent = "Lokacioni: " + action.place;
    const description = document.createElement("p");
    description.textContent = action.description;
    card.append(date, title, place, description);
    actionList.appendChild(card);
  });
  document.getElementById("totalActions").textContent = actions.length;
}

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navMenu").classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("navMenu").classList.remove("open"));
});

showDonors();
showActions();
