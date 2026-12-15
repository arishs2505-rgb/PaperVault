// ===========================================================
// PaperVault — main.js
// ALL THE SITE'S CODE IS IN THIS ONE FILE.
// Each part checks if its page is open before doing anything,
// so the same file works on every page.
//
//   PART 1: Courses page + Home course list   → Arisha
//   PART 2: Past Papers page                  → Hamna
//   PART 3: Flashcards page                   → Hamna
//   PART 4: Notes page                        → Hamna
//   PART 5: Quizzes                           → Arisha
//   PART 6: Effects (coin, scroll, count-up)  → Arisha
//
// The content (topics, quizzes, flashcards, papers) is in data/content.js
// ===========================================================


// ###########################################################
// ######   START OF ARISHA'S PART (top + Part 1)       ######
// ###########################################################

// Roman numbers used for "Course I", "Course II" ...
const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];


// ===========================================================
// PART 1: COURSES PAGE + HOME COURSE LIST  (Arisha)
// ===========================================================
const courseArea = document.querySelector("#course-area"); //Go to the page and find the box called course-area. Call it courseArea."
const courseNav = document.querySelector("#course-nav");

if (courseArea) {
  COURSES.forEach(function (course, i) {

    // a jump link at the top of the page
    courseNav.innerHTML += `<a href="#${course.id}">${course.short}</a>`;

    // the list of topics
    let topics = "";
    course.topics.forEach(function (topic) {
      topics += `<li><div><strong>${topic.title}</strong><span>${topic.text}</span></div></li>`;
    });

    // the quiz questions (the right answer gets data-correct)
    let quiz = "";
    course.quiz.forEach(function (question, n) {
      let buttons = "";
      question.options.forEach(function (option, k) {
        if (k === question.answer) {
          buttons += `<button data-correct>${option}</button>`;
        } else {
          buttons += `<button>${option}</button>`;
        }
      });
      quiz += `<div class="question"><p>${n + 1}. ${question.q}</p>${buttons}</div>`;
    });

    // put the whole course section together
    courseArea.innerHTML += `
      <section class="course" id="${course.id}">
        <div class="container">
          <div class="course-head">
            <p class="small-label">Course ${numerals[i]}</p>
            <h2>${course.name}</h2>
            <p>${course.desc}</p>
          </div>
          <ol class="topics">${topics}</ol>
          <div class="quiz"><h3>Practice Quiz</h3>${quiz}</div>
          <div class="buttons">
            <a class="btn btn-line" href="flashcards.html">Flashcards</a>
            <a class="btn btn-line" href="papers.html">Past Papers</a>
          </div>
        </div>
      </section>`;
  });

  // If the link was courses.html#pf, jump to that course now that it exists
  if (location.hash) {
    document.querySelector(location.hash).scrollIntoView();
  }
}

// Home page: the list of courses
const courseList = document.querySelector("#course-list");

if (courseList) {
  COURSES.forEach(function (course, i) {
    courseList.innerHTML += `
      <a href="courses.html#${course.id}" class="course-row">
        <span class="numeral">${numerals[i]}</span>
        <h3>${course.name}</h3>
        <span class="count">${course.topics.length} topics</span>
        <span class="arrow">→</span>
      </a>`;
  });
}

// ###########################################################
// ######   END OF ARISHA'S PART (top + Part 1)         ######
// ###########################################################



// ###########################################################
// ######   START OF HAMNA'S PART (Parts 2, 3, 4)       ######
// ###########################################################

// ===========================================================
// PART 2: PAST PAPERS PAGE (one card for each subject)  (Hamna)
// ===========================================================
const paperGrid = document.querySelector("#paper-grid");

if (paperGrid) {
  PAPERS.forEach(function (paper) {
    // If there is a PDF, show an "Open PDF" button. If not, show "Coming Soon".
    let button;
    if (paper.file) {
      button = `<a class="btn btn-solid" href="${paper.file}" target="_blank">Open PDF</a>`;
    } else {
      button = `<span class="btn btn-line disabled">Coming Soon</span>`;
    }

    paperGrid.innerHTML += `
      <article class="paper">
        <span class="meta">Past Papers</span>
        <h4>${paper.title}</h4>
        ${button}
      </article>`;
  });
}


// ===========================================================
// PART 3: FLASHCARDS PAGE  (Hamna)
// ===========================================================
const flashcard = document.querySelector("#flashcard");

if (flashcard) {
  const front = document.querySelector("#card-front");
  const back = document.querySelector("#card-back");
  const counter = document.querySelector("#card-count");
  const deckButtons = document.querySelector("#deck-buttons");

  let deck = [];      // the cards of the chosen course
  let position = 0;   // which card we are on (0 = first card)

  // Show the card we are on (question side first)
  function showCard() {
    flashcard.classList.remove("flipped");
    front.textContent = deck[position].front;
    back.textContent = deck[position].back;
    counter.textContent = (position + 1) + " / " + deck.length;
  }

  // When a course is picked, load its cards and highlight its button
  function chooseCourse(course, button) {
    deck = course.flashcards;
    position = 0;
    deckButtons.querySelectorAll(".chip").forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");
    showCard();
  }

  // One button for each course
  COURSES.forEach(function (course) {
    const button = document.createElement("button");
    button.className = "chip";
    button.textContent = course.short;
    button.addEventListener("click", function () {
      chooseCourse(course, button);
    });
    deckButtons.appendChild(button);
  });

  // Click the card to flip it
  flashcard.addEventListener("click", function () {
    flashcard.classList.toggle("flipped");
  });

  // Next and Previous (they loop around at the ends)
  document.querySelector("#next-card").addEventListener("click", function () {
    position = position + 1;
    if (position === deck.length) position = 0;
    showCard();
  });

  document.querySelector("#prev-card").addEventListener("click", function () {
    position = position - 1;
    if (position < 0) position = deck.length - 1;
    showCard();
  });

  // Shuffle: mix the cards into a random order
  document.querySelector("#shuffle-cards").addEventListener("click", function () {
    deck = deck.slice().sort(function () { return Math.random() - 0.5; });
    position = 0;
    showCard();
  });

  // Start with the first course
  chooseCourse(COURSES[0], deckButtons.querySelector(".chip"));
}


// ===========================================================
// PART 4: NOTES PAGE  (Hamna)
// Notes are saved in the browser with localStorage,
// so they stay on this device even after closing the page.
// ===========================================================
const noteForm = document.querySelector("#note-form");

if (noteForm) {
  const notesList = document.querySelector("#notes-list");

  // Load saved notes (or start with an empty list)
  let notes = JSON.parse(localStorage.getItem("papervault-notes") || "[]");

  // Save the notes list into the browser
  function saveNotes() {
    localStorage.setItem("papervault-notes", JSON.stringify(notes));
  }

  // Show all notes on the page, newest first
  function showNotes() {
    notesList.innerHTML = "";

    if (notes.length === 0) {
      notesList.innerHTML = '<div class="empty">Your vault is empty. Write your first note.</div>';
      return;
    }

    for (let i = notes.length - 1; i >= 0; i--) {
      const note = notes[i];

      const box = document.createElement("div");
      box.className = "note";

      const meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = note.course + " · " + note.date;

      const title = document.createElement("h4");
      title.textContent = note.title;

      const text = document.createElement("p");
      text.textContent = note.text;

      const del = document.createElement("button");
      del.textContent = "Delete";
      del.addEventListener("click", function () {
        if (confirm("Delete this note?")) {
          notes.splice(i, 1);   // remove this note from the list
          saveNotes();
          showNotes();
        }
      });

      box.append(meta, title, text, del);
      notesList.appendChild(box);
    }
  }

  // When the form is submitted, add a new note
  noteForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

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

  showNotes();
}

// ###########################################################
// ######   END OF HAMNA'S PART (Parts 2, 3, 4)         ######
// ###########################################################



// ###########################################################
// ######   START OF ARISHA'S PART (Parts 5, 6)         ######
// ###########################################################

// ===========================================================
// PART 5: QUIZZES — click an answer to see if it's right  (Arisha)
// ===========================================================
const questions = document.querySelectorAll(".question");

questions.forEach(function (question) {
  const answers = question.querySelectorAll("button");

  answers.forEach(function (answer) {
    answer.addEventListener("click", function () {
      // mark the clicked answer
      if (answer.hasAttribute("data-correct")) {
        answer.classList.add("right");
      } else {
        answer.classList.add("wrong");
        // also show which one was correct
        question.querySelector("[data-correct]").classList.add("right");
      }
      // stop more clicks on this question
      answers.forEach(function (b) { b.disabled = true; });
    });
  });
});


// ===========================================================
// PART 6: EFFECTS (used on every page)  (Arisha)
// ===========================================================

// Coin edge: stack thin silver layers so the coin looks thick when it spins
const coin = document.querySelector(".coin");

if (coin) {
  for (let i = -8; i <= 8; i++) {
    const layer = document.createElement("div");
    layer.className = "edge";
    layer.style.transform = "translateZ(" + i + "px)";
    coin.prepend(layer);
  }
}

// Scroll animations: things fade and slide in when you scroll to them
const animated = document.querySelectorAll(
  ".section h2, .section .italic, .feature, .stat, .course-row, .faq details, .band, " +
  ".course-head, .topics li, .quiz, .contact-card, .note-form, .notes-list, " +
  ".quick-links, .about-intro, .member, .course-buttons"
);

animated.forEach(function (el, i) {
  el.classList.add("reveal");
  // items in the same row appear one after another (a small delay each)
  const position = Array.from(el.parentElement.children).indexOf(el);
  el.style.transitionDelay = (position % 4) * 0.12 + "s";
});

const watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      if (entry.target.classList.contains("stat")) countUp(entry.target);
      watcher.unobserve(entry.target); // only animate once
      // remove the delay afterwards so hover effects still feel quick
      const el = entry.target;
      setTimeout(function () { el.style.transitionDelay = "0s"; }, 1500);
    }
  });
}, { threshold: 0.15 });

animated.forEach(function (el) { watcher.observe(el); });

// Count-up numbers in the stats row (e.g. 0 → 32)
function countUp(stat) {
  const number = stat.querySelector(".count");
  const target = Number(number.dataset.target);
  let current = 0;
  const timer = setInterval(function () {
    current++;
    number.textContent = current + (number.dataset.suffix || "");
    if (current >= target) clearInterval(timer);
  }, 1200 / target);
}

// Progress line at the top + darker header after scrolling
const progress = document.createElement("div");
progress.className = "progress";
document.body.appendChild(progress);
const header = document.querySelector(".header");

window.addEventListener("scroll", function () {
  const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  progress.style.width = scrolled * 100 + "%";
  header.classList.toggle("scrolled", window.scrollY > 40);
});

// Soft glow that follows the mouse
const glow = document.createElement("div");
glow.className = "cursor-glow";
document.body.appendChild(glow);

window.addEventListener("mousemove", function (event) {
  glow.style.left = event.clientX + "px";
  glow.style.top = event.clientY + "px";
});

// ###########################################################
// ######   END OF ARISHA'S PART (Parts 5, 6)           ######
// ###########################################################