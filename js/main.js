
// Roman numbers for courses
const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

// ==================================================
// PART 1: COURSES PAGE AND HOME COURSE LIST
// ==================================================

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

    courseArea.innerHTML += `
      <section class="course" id="${course.id}">
        <div class="container">
          <div class="course-head">
            <p>Course ${numerals[i]}</p>
            <h2>${course.name}</h2>
            <p>${course.desc}</p>
          </div>

          <ol class="topics">${topics}</ol>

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

const paperGrid = document.querySelector("#paper-grid");

if (paperGrid) {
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

const flashcard = document.querySelector("#flashcard");

if (flashcard) {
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

const noteForm = document.querySelector("#note-form");

if (noteForm) {
  const notesList = document.querySelector("#notes-list");

  let notes = JSON.parse(localStorage.getItem("papervault-notes") || "[]");

  function saveNotes() {
    localStorage.setItem("papervault-notes", JSON.stringify(notes));
  }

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

  showNotes();
}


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
  }
}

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
