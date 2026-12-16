
// PART 1: COURSES

const courseArea = document.querySelector("#course-area");
const courseNav = document.querySelector("#course-nav");

if (courseArea) {
  for (let i = 0; i < COURSES.length; i++) {
    const course = COURSES[i];

    courseNav.innerHTML += `<a href="#${course.id}">${course.short}</a>`;

    let topics = "";
    for (let t = 0; t < course.topics.length; t++) {
      topics += `<li><strong>${course.topics[t].title}</strong><span>${course.topics[t].text}</span></li>`;
    }

    let quiz = "";
    for (let q = 0; q < course.quiz.length; q++) {
      const question = course.quiz[q];
      quiz += `<div class="question"><p>${q + 1}. ${question.q}</p>`;

      for (let a = 0; a < question.options.length; a++) {
        quiz += `<button onclick="checkAnswer(this, ${a === question.answer})">${question.options[a]}</button>`;
      }

      quiz += `</div>`;
    }

    courseArea.innerHTML += `
      <section class="course" id="${course.id}">
        <div class="container">
          <div class="course-head">
            <h2>${course.name}</h2>
            <p>${course.desc}</p>
          </div>
          <ol class="topics">${topics}</ol>
          <div class="quiz"><h3>Practice Quiz</h3>${quiz}</div>
        </div>
      </section>`;
  }
}

function checkAnswer(button, isRight) {
  button.classList.add(isRight ? "right" : "wrong");
}

// PART 2: HOME PAGE COURSE LIST

const courseList = document.querySelector("#course-list");

if (courseList) {
  for (let i = 0; i < COURSES.length; i++) {
    courseList.innerHTML += `
      <a href="courses.html#${COURSES[i].id}" class="course-row">
        <span class="numeral">${i + 1}.</span>
        <h3>${COURSES[i].name}</h3>
        <span class="count">${COURSES[i].topics.length} topics</span>
        <span class="arrow">→</span>
      </a>`;
  }
}

// PART 3: PAST PAPERS

const paperGrid = document.querySelector("#paper-grid");

if (paperGrid) {
  for (let i = 0; i < PAPERS.length; i++) {
    paperGrid.innerHTML += `
      <div class="paper">
        <span class="meta">Past Papers</span>
        <h4>${PAPERS[i].title}</h4>
        <span class="btn btn-line disabled">Coming Soon</span>
      </div>`;
  }
}

// PART 4: HOME PAGE NUMBERS

const counts = document.querySelectorAll(".count[data-target]");

for (let i = 0; i < counts.length; i++) {
  counts[i].textContent = counts[i].dataset.target;

  if (counts[i].dataset.suffix) {
    counts[i].textContent += counts[i].dataset.suffix;
  }
}


// PART 5: FLASHCARDS

const flashcard = document.querySelector("#flashcard");
let cards = [];
let number = 0;

function showCard() {
  flashcard.classList.remove("flipped");
  document.querySelector("#card-front").textContent = cards[number].front;
  document.querySelector("#card-back").textContent = cards[number].back;
  document.querySelector("#card-count").textContent = `${number + 1} / ${cards.length}`;
}

function chooseCourse(i) {
  cards = COURSES[i].flashcards;
  number = 0;
  showCard();
}

function flipCard() {
  flashcard.classList.toggle("flipped");
}

function nextCard() {
  number = (number + 1) % cards.length;
  showCard();
}

function prevCard() {
  number = (number - 1 + cards.length) % cards.length;
  showCard();
}

function shuffleCards() {
  cards.sort(() => Math.random() - 0.5);
  number = 0;
  showCard();
}

if (flashcard) {
  for (let i = 0; i < COURSES.length; i++) {
    document.querySelector("#deck-buttons").innerHTML += `<button onclick="chooseCourse(${i})">${COURSES[i].short}</button>`;
  }

  flashcard.onclick = flipCard;
  document.querySelector("#next-card").onclick = nextCard;
  document.querySelector("#prev-card").onclick = prevCard;
  document.querySelector("#shuffle-cards").onclick = shuffleCards;

  chooseCourse(0);
}

// PART 6: NOTES

const noteForm = document.querySelector("#note-form");
const notesList = document.querySelector("#notes-list");
let notes = [];

function showNotes() {
  notesList.innerHTML = "";

  for (let i = 0; i < notes.length; i++) {
    notesList.innerHTML += `
      <div class="note">
        <p class="meta">${notes[i].course}</p>
        <h4>${notes[i].title}</h4>
        <p>${notes[i].text}</p>
        <button onclick="deleteNote(${i})">Delete</button>
      </div>`;
  }
}

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function deleteNote(i) {
  notes.splice(i, 1);
  saveNotes();
  showNotes();
}

if (noteForm) {
  if (localStorage.getItem("notes")) {
    notes = JSON.parse(localStorage.getItem("notes"));
  }

  showNotes();

  noteForm.onsubmit = function(event) {
    event.preventDefault();

    notes.push({
      title: document.querySelector("#note-title").value,
      course: document.querySelector("#note-course").value,
      text: document.querySelector("#note-text").value
    });

    saveNotes();
    showNotes();
    noteForm.reset();
  };
}
