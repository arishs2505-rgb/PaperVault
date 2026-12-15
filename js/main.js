// PaperVault - main.js
// This file reads the lists in content.js and puts them on the pages.
// Each part only runs if its box is on the page.
//
//   ARISHA: Part 1 Courses + quiz + home list, Part 2 Past Papers, Part 3 Home numbers
//   HAMNA:  Part 4 Flashcards, Part 5 Notes


// ###########  ARISHA'S PART  ###########


// ===== PART 1: COURSES (Arisha) =====

const courseArea = document.querySelector("#course-area"); //find the thing with id="course-area". The # means id
const courseNav = document.querySelector("#course-nav");

if (courseArea) {
  for (let i = 0; i < COURSES.length; i++) { //keep going while i is less than 4. .length = how many courses = 4
    const course = COURSES[i]; //Take the course at position i and call it course

    // button at the top
    courseNav.innerHTML += `<a href="#${course.id}">${course.short}</a>`;

    // topics
    let topics = "";
    for (let t = 0; t < course.topics.length; t++) {
      topics += `<li><strong>${course.topics[t].title}</strong><span>${course.topics[t].text}</span></li>`;
    }

    // quiz
    let quiz = "";
    for (let q = 0; q < course.quiz.length; q++) {
      const question = course.quiz[q];
      quiz += `<div class="question"><p>${q + 1}. ${question.q}</p>`;
      for (let a = 0; a < question.options.length; a++) {
        const isRight = (a === question.answer);   // true or false
        quiz += `<button onclick="checkAnswer(this, ${isRight})">${question.options[a]}</button>`;
      }
      quiz += `</div>`;
    }

    // add the whole course to the page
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

// when a quiz answer is clicked
function checkAnswer(button, isRight) {
  if (isRight) {
    button.classList.add("right");   // turns cream
  } else {
    button.classList.add("wrong");   // gets crossed out
  }
}

// Home page: one row for each course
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


// ===== PART 2: PAST PAPERS (Arisha) =====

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


// ===== PART 3: HOME PAGE NUMBERS (Arisha) =====

const counts = document.querySelectorAll(".count[data-target]");

for (let i = 0; i < counts.length; i++) {
  counts[i].textContent = counts[i].dataset.target;   // show 4, 32, 12, 100
  if (counts[i].dataset.suffix) {
    counts[i].textContent += counts[i].dataset.suffix;   // add the % sign
  }
}

// ###########  END OF ARISHA'S PART  ###########


// ###########  HAMNA'S PART  ###########


// ===== PART 4: FLASHCARDS (Hamna) =====

const flashcard = document.querySelector("#flashcard");
let cards = [];   // the cards of the chosen course
let number = 0;   // which card we are on

// show the card we are on
function showCard() {
  flashcard.classList.remove("flipped");
  document.querySelector("#card-front").textContent = cards[number].front;
  document.querySelector("#card-back").textContent = cards[number].back;
  document.querySelector("#card-count").textContent = (number + 1) + " / " + cards.length;
}

// a course button was clicked
function chooseCourse(i) {
  cards = COURSES[i].flashcards;
  number = 0;
  showCard();
}

function flipCard() {
  flashcard.classList.toggle("flipped");
}

function nextCard() {
  number = number + 1;
  if (number === cards.length) {
    number = 0;               // back to the first card
  }
  showCard();
}

function prevCard() {
  number = number - 1;
  if (number < 0) {
    number = cards.length - 1;   // go to the last card
  }
  showCard();
}

function shuffleCards() {
  cards.sort(function () { return Math.random() - 0.5; });   // mix randomly
  number = 0;
  showCard();
}

if (flashcard) {
  // one button for each course
  for (let i = 0; i < COURSES.length; i++) {
    document.querySelector("#deck-buttons").innerHTML += `<button onclick="chooseCourse(${i})">${COURSES[i].short}</button>`;
  }

  flashcard.onclick = flipCard;
  document.querySelector("#next-card").onclick = nextCard;
  document.querySelector("#prev-card").onclick = prevCard;
  document.querySelector("#shuffle-cards").onclick = shuffleCards;

  chooseCourse(0);   // start with the first course
}


// ===== PART 5: NOTES (Hamna) =====

const noteForm = document.querySelector("#note-form");
const notesList = document.querySelector("#notes-list");
let notes = [];

// show all the notes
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

// save the notes in the browser
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Delete was clicked
function deleteNote(i) {
  notes.splice(i, 1);   // remove 1 note at position i
  saveNotes();
  showNotes();
}

if (noteForm) {
  // load the saved notes
  if (localStorage.getItem("notes")) {
    notes = JSON.parse(localStorage.getItem("notes"));
  }
  showNotes();

  // Save Note was clicked
  noteForm.onsubmit = function (event) {
    event.preventDefault();   // stop the page from reloading
    notes.push({
      title: document.querySelector("#note-title").value,
      course: document.querySelector("#note-course").value,
      text: document.querySelector("#note-text").value
    });
    saveNotes();
    showNotes();
    noteForm.reset();         // empty the boxes
  };
}

// ###########  END OF HAMNA'S PART  ###########