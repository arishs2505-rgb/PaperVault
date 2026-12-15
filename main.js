// ===== PART 1: COURSE =====

const courseArea = document.querySelector("#course-area");
const courseNav = document.querySelector("#course-nav");

if (courseArea) {
  for (let i = 0; i < COURSES.length; i++) {
    const course = COURSES[i];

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


// ===== PART 2: PAST PAPERS =====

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


// ===== PART 3: HOME PAGE NUMBERS  =====

const counts = document.querySelectorAll(".count[data-target]");

for (let i = 0; i < counts.length; i++) {
  counts[i].textContent = counts[i].dataset.target;   // show 4, 32, 12, 100
  if (counts[i].dataset.suffix) {
    counts[i].textContent += counts[i].dataset.suffix;   // add the % sign
  }
}

