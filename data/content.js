// ===========================================================
// PaperVault — content.js
// ALL THE SITE'S CONTENT IS IN THIS ONE FILE:
//   Part 1: COURSES      (topics, quizzes, flashcards)
//   Part 2: PAST PAPERS  (one line per subject)
// Edit this file to update the site. You don't need to touch the HTML.
// ===========================================================

// ===========================================================
// PART 1: COURSES
// -----------------------------------------------------------
// HOW TO ADD THINGS
//  • New topic:     add { title: "...", text: "..." } to "topics"
//  • New question:  add { q: "...", options: ["a","b","c","d"], answer: 1 }
//                   (answer = position of the right option, starting at 0)
//  • New flashcard: add { front: "question", back: "answer" }
//  • New course:    copy a whole { ... } block and give it a new id
// Keep the commas between items, and the quotes around text.
// ===========================================================

const COURSES = [

  // ---------------------------------------------------------
  // COURSE I — ICT
  // ---------------------------------------------------------
  {
    id: "ict",
    name: "Information & Communication Technology",
    short: "ICT",
    desc: "How computers work, how data is stored and shared, and how to use technology safely.",

    topics: [
      { title: "Introduction to Computers", text: "Types of computers and the parts of a computer system." },
      { title: "Hardware & Software", text: "Input, output and storage devices; system and application software." },
      { title: "Number Systems", text: "Binary, octal, decimal and hexadecimal, and converting between them." },
      { title: "Data Representation", text: "Bits, bytes, ASCII and how images and sound are stored." },
      { title: "Networks & the Internet", text: "LAN, WAN, IP addresses, the web and email." },
      { title: "Productivity Tools", text: "Word processing, spreadsheets and presentations." },
      { title: "Databases", text: "Tables, records, fields, keys and simple queries." },
      { title: "Cyber Security & Ethics", text: "Malware, phishing, strong passwords and privacy." }
    ],

    quiz: [
      { q: "How many bits are in one byte?", options: ["4", "8", "16", "32"], answer: 1 },
      { q: "What is decimal 10 in binary?", options: ["1001", "1100", "1010", "0110"], answer: 2 },
      { q: "Which of these is an output device?", options: ["Keyboard", "Scanner", "Monitor", "Mouse"], answer: 2 }
    ],

    flashcards: [
      { front: "What does CPU stand for?", back: "Central Processing Unit — the 'brain' that runs instructions." },
      { front: "RAM vs ROM?", back: "RAM: temporary, loses data when off.\nROM: permanent, keeps data when off." },
      { front: "Convert binary 1101 to decimal", back: "8 + 4 + 0 + 1 = 13" },
      { front: "What is a LAN?", back: "Local Area Network — computers linked in a small area like a lab or office." },
      { front: "What is phishing?", back: "A fake message that tricks you into giving passwords or personal details." },
      { front: "What is a primary key?", back: "A field that uniquely identifies each record in a database table." }
    ]
  },

  // ---------------------------------------------------------
  // COURSE II — CALCULUS
  // ---------------------------------------------------------
  {
    id: "calculus",
    name: "Calculus",
    short: "Calculus",
    desc: "The maths of change: limits, derivatives and integrals, and how to use them.",

    topics: [
      { title: "Functions & Graphs", text: "Domain, range and types of functions." },
      { title: "Limits", text: "What a limit means and the limit laws." },
      { title: "Continuity", text: "Continuous functions and types of breaks in a graph." },
      { title: "Derivatives", text: "The derivative as a slope and a rate of change." },
      { title: "Differentiation Rules", text: "Power, product, quotient and chain rules." },
      { title: "Uses of Derivatives", text: "Maximum and minimum values, and optimisation." },
      { title: "Integration", text: "Antiderivatives and definite integrals." },
      { title: "Uses of Integration", text: "Area under a curve and area between curves." }
    ],

    quiz: [
      { q: "What is the derivative of x³?", options: ["x²", "3x²", "3x", "x³/3"], answer: 1 },
      { q: "What is the integral of 2x?", options: ["x² + C", "2x² + C", "x + C", "2 + C"], answer: 0 },
      { q: "What is the derivative of eˣ?", options: ["x·eˣ⁻¹", "ln x", "eˣ", "1/x"], answer: 2 }
    ],

    flashcards: [
      { front: "Power rule", back: "d/dx (xⁿ) = n·xⁿ⁻¹" },
      { front: "Product rule", back: "(uv)' = u'v + uv'" },
      { front: "Chain rule", back: "d/dx f(g(x)) = f'(g(x)) · g'(x)" },
      { front: "Derivative of sin x", back: "cos x" },
      { front: "∫ xⁿ dx", back: "xⁿ⁺¹ / (n+1) + C   (n ≠ −1)" },
      { front: "What does a limit describe?", back: "The value f(x) gets closer to as x approaches a point." }
    ]
  },

  // ---------------------------------------------------------
  // COURSE III — APPLIED PHYSICS
  // ---------------------------------------------------------
  {
    id: "physics",
    name: "Applied Physics",
    short: "Applied Physics",
    desc: "The physics behind motion, energy, electricity and the electronics inside every device.",

    topics: [
      { title: "Units & Vectors", text: "SI units and adding and resolving vectors." },
      { title: "Motion", text: "Displacement, velocity, acceleration and the equations of motion." },
      { title: "Newton's Laws", text: "Force, mass, friction and free-body diagrams." },
      { title: "Work, Energy & Power", text: "Kinetic and potential energy, and conservation of energy." },
      { title: "Electrostatics", text: "Charge, Coulomb's law and electric fields." },
      { title: "Current Electricity", text: "Ohm's law and series and parallel circuits." },
      { title: "Magnetism", text: "Magnetic fields and electromagnetic induction." },
      { title: "Basic Electronics", text: "Diodes, transistors and logic gates." }
    ],

    quiz: [
      { q: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Pascal"], answer: 2 },
      { q: "Which formula is Ohm's law?", options: ["V = IR", "P = IV", "F = ma", "V = I/R"], answer: 0 },
      { q: "Gravity near Earth's surface is about:", options: ["9.8 m/s²", "1.6 m/s²", "98 m/s²", "0.98 m/s²"], answer: 0 }
    ],

    flashcards: [
      { front: "Newton's second law", back: "F = m·a  (force = mass × acceleration)" },
      { front: "Kinetic energy formula", back: "KE = ½·m·v²" },
      { front: "Ohm's law", back: "V = I·R" },
      { front: "Series resistors", back: "R total = R₁ + R₂ + R₃ ..." },
      { front: "Parallel resistors", back: "1/R total = 1/R₁ + 1/R₂ + ..." },
      { front: "Coulomb's law", back: "F = k·q₁·q₂ / r²" }
    ]
  },

  // ---------------------------------------------------------
  // COURSE IV — PROGRAMMING FUNDAMENTALS
  // ---------------------------------------------------------
  {
    id: "pf",
    name: "Programming Fundamentals",
    short: "PF",
    desc: "Problem solving and programming in C++, from your first program to arrays and functions.",

    topics: [
      { title: "Problem Solving", text: "Algorithms, pseudocode and flowcharts." },
      { title: "First C++ Program", text: "Program structure, cout, cin and comments." },
      { title: "Variables & Operators", text: "int, float, char, bool, and arithmetic and logical operators." },
      { title: "Conditions", text: "if, if-else and switch." },
      { title: "Loops", text: "for, while and do-while loops." },
      { title: "Functions", text: "Parameters, return values and scope." },
      { title: "Arrays & Strings", text: "Storing lists of values and working with text." },
      { title: "Pointers & Structures", text: "Memory addresses and grouping data with struct." }
    ],

    quiz: [
      { q: "Which loop always runs at least once?", options: ["for", "while", "do-while", "None of them"], answer: 2 },
      { q: "In C++, array positions start at:", options: ["0", "1", "-1", "Any number"], answer: 0 },
      { q: "Which operator checks if two values are equal?", options: ["=", "==", "!=", "=>"], answer: 1 }
    ],

    flashcards: [
      { front: "What is an algorithm?", back: "A step-by-step set of instructions to solve a problem." },
      { front: "= vs ==", back: "=  gives a value (assignment)\n== compares two values" },
      { front: "while vs do-while", back: "while checks first.\ndo-while runs once, then checks." },
      { front: "What does 'return' do?", back: "Ends a function and sends a value back to the caller." },
      { front: "Index of the last item in int a[10]?", back: "9  (positions go 0 to 9)" },
      { front: "What is a pointer?", back: "A variable that stores the memory address of another variable." }
    ]
  }

];

// ===========================================================
// PART 2: PAST PAPERS
// -----------------------------------------------------------
// One line per subject on the Past Papers page.
//
// HOW TO ADD THE PAPERS
//  1. Put the PDF in the "papers" folder, e.g. papers/ict.pdf (make the "papers" folder if it is not there)
//  2. Write its name here:   file: "papers/ict.pdf"
//  3. If file is "" (empty), the card shows "Coming Soon" instead.
//
// course must match an id in Part 1: ict, calculus, physics, pf
// ===========================================================

const PAPERS = [
  { course: "ict",      title: "Information & Communication Technology", file: "" },
  { course: "calculus", title: "Calculus",                               file: "" },
  { course: "physics",  title: "Applied Physics",                        file: "" },
  { course: "pf",       title: "Programming Fundamentals",               file: "" }
];
