<<<<<<< HEAD

// Roman numbers for courses
const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
=======
// PaperVault - main.js
// This file reads the lists in content.js and puts them on the pages.
// Each part only runs if its box is on the page.
//
//   ARISHA: Part 1 Courses + quiz + home list, Part 2 Past Papers, Part 3 Home numbers
//   HAMNA:  Part 4 Flashcards, Part 5 Notes


// ###########  ARISHA'S PART  ###########
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb

// ==================================================
// PART 1: COURSES PAGE AND HOME COURSE LIST
// ==================================================

<<<<<<< HEAD
const courseArea = document.querySelector("#course-area");
const courseNav = document.querySelector("#course-nav");

if (courseArea) {
  COURSES.forEach((course, i) => {
    courseNav.innerHTML += `<a href="#${course.id}">${course.short}</a>`;

    const topics = course.topics.map(topic =>
      `<li><strong>${topic.title}</strong><span>${topic.text}</span></li>`
    ).join("");

    const quiz = course.quiz.map((q, n) => `
      <div class="question">
        <p>${n + 1}. ${q.q}</p>
        ${q.options.map((option, k) =>
          `<button ${k === q.answer ? "data-correct" : ""}>${option}</button>`
        ).join("")}
      </div>
    `).join("");

=======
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
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
    courseArea.innerHTML += `
      <section class="course" id="${course.id}">
        <div class="container">
          <div class="course-head">
<<<<<<< HEAD
            <p>Course ${numerals[i]}</p>
=======
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
            <h2>${course.name}</h2>
            <p>${course.desc}</p>
          </div>

          <ol class="topics">${topics}</ol>
<<<<<<< HEAD

          <div class="quiz">
            <h3>Practice Quiz</h3>
            ${quiz}
          </div>

          <div class="buttons">
            <a class="btn btn-line" href="flashcards.html">Flashcards</a>
            <a class="btn btn-line" href="papers.html">Past Papers</a>
          </div>
        </div>
      </section>`;
  });

  if (location.hash) {
    document.querySelector(location.hash)?.scrollIntoView();
  }
}

// Show courses on home page
const courseList = document.querySelector("#course-list");

if (courseList) {
  courseList.innerHTML = COURSES.map((course, i) => `
    <a href="courses.html#${course.id}" class="course-row">
      <span class="numeral">${numerals[i]}</span>
      <h3>${course.name}</h3>
      <span class="count">${course.topics.length} topics</span>
      <span class="arrow">→</span>
    </a>
  `).join("");
}


// ==================================================
// PART 2: PAST PAPERS PAGE
// ==================================================
=======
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
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb

const paperGrid = document.querySelector("#paper-grid");

if (paperGrid) {
<<<<<<< HEAD
  paperGrid.innerHTML = PAPERS.map(paper => `
    <article class="paper">
      <span class="meta">Past Papers</span>
      <h4>${paper.title}</h4>
      ${paper.file
        ? `<a class="btn btn-solid" href="${paper.file}" target="_blank">Open PDF</a>`
        : `<span class="btn btn-line disabled">Coming Soon</span>`
      }
    </article>
  `).join("");
}


// ==================================================
// PART 3: FLASHCARDS PAGE
// ==================================================
=======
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
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb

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
<<<<<<< HEAD
  const front = document.querySelector("#card-front");
  const back = document.querySelector("#card-back");
  const counter = document.querySelector("#card-count");
  const deckButtons = document.querySelector("#deck-buttons");

  let deck = [];
  let position = 0;

  function showCard() {
    if (!deck.length) return;

    flashcard.classList.remove("flipped");
    front.textContent = deck[position].front;
    back.textContent = deck[position].back;
    counter.textContent = `${position + 1} / ${deck.length}`;
  }

  function chooseCourse(course, button) {
    deck = course.flashcards;
    position = 0;

    deckButtons.querySelectorAll(".chip").forEach(b =>
      b.classList.remove("active")
    );

    button.classList.add("active");
    showCard();
  }

  COURSES.forEach(course => {
    const button = document.createElement("button");

    button.className = "chip";
    button.textContent = course.short;

    button.addEventListener("click", () =>
      chooseCourse(course, button)
    );

    deckButtons.appendChild(button);
  });

  flashcard.addEventListener("click", () =>
    flashcard.classList.toggle("flipped")
  );

  document.querySelector("#next-card").addEventListener("click", () => {
    position = (position + 1) % deck.length;
    showCard();
  });

  document.querySelector("#prev-card").addEventListener("click", () => {
    position = (position - 1 + deck.length) % deck.length;
    showCard();
  });

  document.querySelector("#shuffle-cards").addEventListener("click", () => {
    deck.sort(() => Math.random() - 0.5);
    position = 0;
    showCard();
  });

  chooseCourse(COURSES[0], deckButtons.querySelector(".chip"));
}


// ==================================================
// PART 4: NOTES PAGE
// ==================================================
=======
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
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb

const noteForm = document.querySelector("#note-form");
const notesList = document.querySelector("#notes-list");
let notes = [];

<<<<<<< HEAD
if (noteForm) {
  const notesList = document.querySelector("#notes-list");

  let notes = JSON.parse(localStorage.getItem("papervault-notes") || "[]");

  function saveNotes() {
    localStorage.setItem("papervault-notes", JSON.stringify(notes));
=======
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
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
  }
}

<<<<<<< HEAD
  function showNotes() {
    notesList.innerHTML = "";

    if (!notes.length) {
      notesList.innerHTML = '<div class="empty">Your vault is empty. Write your first note.</div>';
      return;
    }

    notes.slice().reverse().forEach((note, i) => {
      const box = document.createElement("div");
      box.className = "note";

      box.innerHTML = `
        <p class="meta">${note.course} · ${note.date}</p>
        <h4></h4>
        <p></p>
        <button>Delete</button>
      `;

      box.querySelector("h4").textContent = note.title;
      box.querySelectorAll("p")[1].textContent = note.text;

      box.querySelector("button").addEventListener("click", () => {
        if (confirm("Delete this note?")) {
          notes.splice(notes.length - 1 - i, 1);
          saveNotes();
          showNotes();
        }
      });

      notesList.appendChild(box);
    });
  }

  noteForm.addEventListener("submit", event => {
    event.preventDefault();

    notes.push({
      title: document.querySelector("#note-title").value,
      course: document.querySelector("#note-course").value,
      text: document.querySelector("#note-text").value,
      date: new Date().toLocaleDateString()
    });

    saveNotes();
    showNotes();
    noteForm.reset();
  });
=======
// save the notes in the browser
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb

// Delete was clicked
function deleteNote(i) {
  notes.splice(i, 1);   // remove 1 note at position i
  saveNotes();
  showNotes();
}

<<<<<<< HEAD

// ==================================================
// PART 5: QUIZZES
// ==================================================

document.querySelectorAll(".question").forEach(question => {
  const answers = question.querySelectorAll("button");

  answers.forEach(answer => {
    answer.addEventListener("click", () => {
      if (answer.hasAttribute("data-correct")) {
        answer.classList.add("right");
      } else {
        answer.classList.add("wrong");
        question.querySelector("[data-correct")?.classList.add("right");
      }

      answers.forEach(button => button.disabled = true);
    });
  });
});


// ==================================================
// PART 6: EFFECTS
// ==================================================

// Coin effect
const coin = document.querySelector(".coin");

if (coin) {
  for (let i = -8; i <= 8; i++) {
    const layer = document.createElement("div");
    layer.className = "edge";
    layer.style.transform = `translateZ(${i}px)`;
    coin.prepend(layer);
=======
if (noteForm) {
  // load the saved notes
  if (localStorage.getItem("notes")) {
    notes = JSON.parse(localStorage.getItem("notes"));
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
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

<<<<<<< HEAD
// Scroll animations
const animated = document.querySelectorAll(
  ".section h2, .section .italic, .feature, .stat, .course-row, " +
  ".faq details, .band, .course-head, .topics li, .quiz, " +
  ".contact-card, .note-form, .notes-list, .quick-links, " +
  ".about-intro, .member, .course-buttons"
);

animated.forEach((el, i) => {
  el.classList.add("reveal");
  el.style.transitionDelay =
    (Array.from(el.parentElement.children).indexOf(el) % 4) * 0.12 + "s";
});

const watcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      if (entry.target.classList.contains("stat")) {
        countUp(entry.target);
      }

      watcher.unobserve(entry.target);
      setTimeout(() => entry.target.style.transitionDelay = "0s", 1500);
    }
  });
}, { threshold: 0.15 });

animated.forEach(el => watcher.observe(el));

// Count-up effect
function countUp(stat) {
  const number = stat.querySelector(".count");
  const target = Number(number.dataset.target);
  let current = 0;

  const timer = setInterval(() => {
    current++;
    number.textContent = current + (number.dataset.suffix || "");

    if (current >= target) clearInterval(timer);
  }, 1200 / target);
}

// Scroll progress and header effect
const progress = document.createElement("div");
progress.className = "progress";
document.body.appendChild(progress);

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  const height = document.body.scrollHeight - window.innerHeight;
  progress.style.width = (height > 0 ? window.scrollY / height * 100 : 0) + "%";

  header?.classList.toggle("scrolled", window.scrollY > 40);
});

// Mouse glow effect
const glow = document.createElement("div");
glow.className = "cursor-glow";
document.body.appendChild(glow);

window.addEventListener("mousemove", event => {
  glow.style.left = event.clientX + "px";
  glow.style.top = event.clientY + "px";
});
=======
// ###########  END OF HAMNA'S PART  ###########
>>>>>>> 1f8ca24ebd4571f031963149b98f24e4e64678eb
