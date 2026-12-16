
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


<<<<<<< HEAD
// PART 5: FLASHCARDS

const flashcard = document.querySelector("#flashcard");
let cards = [];
let number = 0;

=======

/


// ===FLASHCARDS //=

const flashcard = document.querySelector("#flashcard");
let cards = [];   // the cards of the chosen course
let number = 0;   // which card we are on

// show the card we are on
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
function showCard() {
  flashcard.classList.remove("flipped");
  document.querySelector("#card-front").textContent = cards[number].front;
  document.querySelector("#card-back").textContent = cards[number].back;
<<<<<<< HEAD
  document.querySelector("#card-count").textContent = `${number + 1} / ${cards.length}`;
}

=======
  document.querySelector("#card-count").textContent = (number + 1) + " / " + cards.length;
}

// a course button was clicked
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
function chooseCourse(i) {
  cards = COURSES[i].flashcards;
  number = 0;
  showCard();
}

function flipCard() {
  flashcard.classList.toggle("flipped");
}

function nextCard() {
<<<<<<< HEAD
  number = (number + 1) % cards.length;
=======
  number = number + 1;
  if (number === cards.length) {
    number = 0;               // back to the first card
  }
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
  showCard();
}

function prevCard() {
<<<<<<< HEAD
  number = (number - 1 + cards.length) % cards.length;
=======
  number = number - 1;
  if (number < 0) {
    number = cards.length - 1;   // go to the last card
  }
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
  showCard();
}

function shuffleCards() {
<<<<<<< HEAD
  cards.sort(() => Math.random() - 0.5);
=======
  cards.sort(function () { return Math.random() - 0.5; });   // mix randomly
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
  number = 0;
  showCard();
}

if (flashcard) {
<<<<<<< HEAD
=======
  // one button for each course
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
  for (let i = 0; i < COURSES.length; i++) {
    document.querySelector("#deck-buttons").innerHTML += `<button onclick="chooseCourse(${i})">${COURSES[i].short}</button>`;
  }

  flashcard.onclick = flipCard;
  document.querySelector("#next-card").onclick = nextCard;
  document.querySelector("#prev-card").onclick = prevCard;
  document.querySelector("#shuffle-cards").onclick = shuffleCards;

<<<<<<< HEAD
  chooseCourse(0);
}

// PART 6: NOTES
=======
  chooseCourse(0);   // start with the first course
}


//  NOTES //
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb

const noteForm = document.querySelector("#note-form");
const notesList = document.querySelector("#notes-list");
let notes = [];

<<<<<<< HEAD
function showNotes() {
  notesList.innerHTML = "";

=======
// show all the notes
function showNotes() {
  notesList.innerHTML = "";
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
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

<<<<<<< HEAD
=======
// save the notes in the browser
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

<<<<<<< HEAD
function deleteNote(i) {
  notes.splice(i, 1);
=======
// Delete was clicked
function deleteNote(i) {
  notes.splice(i, 1);   // remove 1 note at position i
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
  saveNotes();
  showNotes();
}

if (noteForm) {
<<<<<<< HEAD
  if (localStorage.getItem("notes")) {
    notes = JSON.parse(localStorage.getItem("notes"));
  }

  showNotes();

  noteForm.onsubmit = function(event) {
    event.preventDefault();

=======
  // load the saved notes
  if (localStorage.getItem("notes")) {
    notes = JSON.parse(localStorage.getItem("notes"));
  }
  showNotes();

  // Save Note was clicked
  noteForm.onsubmit = function (event) {
    event.preventDefault();   // stop the page from reloading
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
    notes.push({
      title: document.querySelector("#note-title").value,
      course: document.querySelector("#note-course").value,
      text: document.querySelector("#note-text").value
    });
<<<<<<< HEAD

    saveNotes();
    showNotes();
    noteForm.reset();
  };
}
=======
    saveNotes();
    showNotes();
    noteForm.reset();         // empty the boxes
  };
}


>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
