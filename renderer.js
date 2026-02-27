const moodContainer = document.getElementById("moodContainer");
const saveBtn = document.getElementById("saveBtn");
const calendar = document.getElementById("calendar");
const noteInput = document.getElementById("noteInput");
const editModal = document.getElementById("editModal");
const modalMoodContainer = document.getElementById("modalMoodContainer");
const modalNoteInput = document.getElementById("modalNoteInput");
const updateBtn = document.getElementById("updateBtn");
const deleteBtn = document.getElementById("deleteBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

const STORAGE_KEY = "moodData";

let selectedMood = null;
let editingDate = null;
let editingMood = null;

const MOODS = [
  { id: "happy", label: "Happy", img: "./assets/faces/happy.png" },
  { id: "calm", label: "Calm", img: "./assets/faces/calm.png" },
  { id: "neutral", label: "Neutral", img: "./assets/faces/neutral.png" },
  { id: "tired", label: "Tired", img: "./assets/faces/tired.png" },
  { id: "anxious", label: "Anxious", img: "./assets/faces/anxious.png" },
  { id: "sad", label: "Sad", img: "./assets/faces/sad.png" },
  { id: "angry", label: "Angry", img: "./assets/faces/angry.png" },
  { id: "overwhelmed", label: "Overwhelmed", img: "./assets/faces/overwhelmed.png" },
  { id: "excited", label: "Excited", img: "./assets/faces/excited.png" },
  { id: "low-energy", label: "Low Energy", img: "./assets/faces/low-energy.png" }
];

init();

function init() {
  renderMoodButtons();
  renderCalendar();
}

function renderMoodButtons() {
  moodContainer.innerHTML = "";

  MOODS.forEach(mood => {
    const div = document.createElement("div");
    div.className = "mood";

    div.innerHTML = `
      <img class="faceImg" src="${mood.img}">
      <div>${mood.label}</div>
    `;

    div.addEventListener("click", () => {
      document.querySelectorAll(".mood").forEach(m => m.classList.remove("selected"));
      div.classList.add("selected");
      selectedMood = mood.id;
      saveBtn.disabled = false;
    });

    moodContainer.appendChild(div);
  });
}

saveBtn.addEventListener("click", () => {
  if (!selectedMood) return;

  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  const today = new Date().toISOString().split("T")[0];

  data[today] = {
    mood: selectedMood,
    note: noteInput.value
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  selectedMood = null;
  noteInput.value = "";
  saveBtn.disabled = true;

  renderCalendar();
});

function renderCalendar() {
  calendar.innerHTML = "";

  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 1; i <= daysInMonth; i++) {
    const dayDiv = document.createElement("div");
    dayDiv.className = "day";

    const dateStr = `${year}-${String(month + 1).padStart(2,"0")}-${String(i).padStart(2,"0")}`;

    const dayNum = document.createElement("div");
    dayNum.className = "dayNum";
    dayNum.innerText = i;
    dayDiv.appendChild(dayNum);

    const entry = data[dateStr];

    if (entry) {
      const moodObj = MOODS.find(m => m.id === entry.mood);
      if (moodObj) {
        const img = document.createElement("img");
        img.src = moodObj.img;
        img.className = "dayFaceImg";
        dayDiv.appendChild(img);
      }
    }

    
    dayDiv.addEventListener("click", () => {
      const freshData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const freshEntry = freshData[dateStr];

      if (!freshEntry) return;

      editingDate = dateStr;
      editingMood = freshEntry.mood;

      modalNoteInput.value = freshEntry.note || "";
      renderModalMoods(editingMood);

      editModal.classList.remove("hidden");
    });

    calendar.appendChild(dayDiv);
  }
}

function renderModalMoods(selected) {
  modalMoodContainer.innerHTML = "";

  MOODS.forEach(mood => {
    const img = document.createElement("img");
    img.src = mood.img;

    if (mood.id === selected) {
      img.style.border = "2px solid #7c5cff";
    }

    img.addEventListener("click", () => {
      editingMood = mood.id;
      renderModalMoods(editingMood);
    });

    modalMoodContainer.appendChild(img);
  });
}

updateBtn.addEventListener("click", () => {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

  data[editingDate] = {
    mood: editingMood,
    note: modalNoteInput.value
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  editModal.classList.add("hidden");
  renderCalendar();
});

deleteBtn.addEventListener("click", () => {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

  delete data[editingDate];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  editModal.classList.add("hidden");
  renderCalendar();
});

closeModalBtn.addEventListener("click", () => {
  editModal.classList.add("hidden");
});