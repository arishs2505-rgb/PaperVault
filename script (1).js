// ===== CONTENT: topics, quiz questions and flashcards =====
const COURSES = [
  {
    id: "ict",
    name: "Information & Communication Technology",
    short: "ICT",
    desc: "How computers work from the inside out: hardware and software, the history of computing, input and output devices, number systems, processors, storage, operating systems and databases.",
    topics: [
      { title: "What a Computer Is and the IPOS Cycle", text: "A computer is an electronic machine that follows instructions to accept data (Input), turn it into information (Processing), show the result (Output) and keep it for later (Storage)." },
      { title: "Parts of a Computer System", text: "Every computer system has four parts: hardware (the physical parts you can touch), software (the instructions), data (raw facts to be processed) and the user (the person working with it)." },
      { title: "System Software vs Application Software", text: "System software (the operating system, device drivers, firmware like BIOS/UEFI and utilities) runs the machine, while application software (Word, Photoshop, banking apps) does specific jobs for the user." },
      { title: "Types of Personal Computers", text: "Desktops are powerful and easy to upgrade but stay in one place, all-in-ones fit everything behind the screen, laptops and tablets trade some power for portability, and servers share data and services with many users." },
      { title: "Evolution and Classification of Computers", text: "Computers moved through five generations (vacuum tubes, transistors, integrated circuits, microprocessors, AI) and can be classed as analog, digital or hybrid, and by size as super, mainframe, mini or micro computers." },
      { title: "Input Devices", text: "Input devices such as the keyboard, mouse, stylus, touch screen, microphone, scanner and optical readers (OCR, OMR, barcode, QR) send data and commands into the computer." },
      { title: "Output Devices", text: "Output devices turn processed data into a form people can use: monitors (CRT, LCD, LED, OLED), projectors, interactive whiteboards, impact and non-impact printers, and speakers." },
      { title: "Data Representation and Number Systems", text: "Computers store everything as bits (0 or 1), with 8 bits making a byte, and we convert values between decimal (base 10), binary (base 2), octal (base 8) and hexadecimal (base 16)." },
      { title: "The Processor and Performance", text: "The CPU uses its control unit, ALU and registers to fetch, decode and execute instructions, and its speed depends on clock speed, cores, cache, RAM and the system bus." },
      { title: "Storage Devices", text: "Storage keeps data without power: magnetic (HDD, tape), optical (CD, DVD, Blu-ray), solid-state (SSD, USB, SD card) and cloud, each balancing speed, capacity and cost." },
      { title: "Operating Systems", text: "The operating system manages programs, memory, input/output, files and security, gives you a GUI or command line, and comes in desktop, server, mobile and embedded types." },
      { title: "Introduction to Databases", text: "A database stores related data in tables of records (rows) and fields (columns), uses keys to link tables, is managed by a DBMS, and is queried and changed with SQL." }
    ],
    quiz: [
      { q: "What does the IPOS cycle stand for?", options: ["Input, Processing, Output, Storage", "Internet, Program, Output, System", "Input, Program, Operate, Save", "Install, Process, Open, Store"], answer: 0 },
      { q: "Which generation of computers replaced vacuum tubes with transistors?", options: ["First generation", "Second generation", "Third generation", "Fourth generation"], answer: 1 },
      { q: "What is the binary number 1101 in decimal?", options: ["11", "12", "13", "15"], answer: 2 },
      { q: "Which of these is system software?", options: ["MS Word", "Adobe Photoshop", "A web browser", "A printer driver"], answer: 3 },
      { q: "Which optical reader is used to check filled-in bubbles on an MCQ answer sheet?", options: ["OCR", "OMR", "MICR", "QR code scanner"], answer: 1 },
      { q: "Which flat-panel display needs no backlight because each pixel makes its own light?", options: ["OLED", "LCD", "LED-backlit LCD", "Projector screen"], answer: 0 },
      { q: "What is the hexadecimal number 3C in decimal?", options: ["36", "48", "63", "60"], answer: 3 },
      { q: "Which of these loses its contents when the power goes off?", options: ["SSD", "Hard disk drive", "RAM", "Blu-ray disc"], answer: 2 },
      { q: "In a database table, one complete row (for example, one student) is called a:", options: ["Field", "Record", "Primary key", "Query"], answer: 1 },
      { q: "Which operating system is open source?", options: ["Linux", "Windows", "macOS", "iOS"], answer: 0 }
    ],
    flashcards: [
      { front: "IPOS cycle", back: "Input → Processing → Output → Storage.\nThe four basic operations every computer performs." },
      { front: "Hardware vs Software", back: "Hardware = the physical parts you can touch (CPU, keyboard).\nSoftware = the instructions that tell the hardware what to do." },
      { front: "Device driver", back: "System software that acts as a translator between the operating system and one specific piece of hardware (e.g. a printer driver)." },
      { front: "Firmware (example?)", back: "Low-level software stored permanently in ROM or flash on a device.\nExample: BIOS / UEFI, the first software to run when you switch on a PC." },
      { front: "Five generations of computers", back: "1st: vacuum tubes\n2nd: transistors\n3rd: integrated circuits (ICs)\n4th: microprocessors (VLSI)\n5th: artificial intelligence" },
      { front: "OCR vs OMR", back: "OCR reads printed or handwritten characters and turns them into editable text.\nOMR only detects marks (filled bubbles, ticks) in fixed places, e.g. MCQ answer sheets." },
      { front: "LCD vs OLED", back: "LCD: liquid crystals block or pass light from a backlight.\nOLED: each pixel is organic material that makes its own light, so no backlight is needed." },
      { front: "Bit, byte and kilobyte", back: "Bit = one 0 or 1\nByte = 8 bits\n1 KB = 1,024 bytes (drive makers often round to 1,000)" },
      { front: "Convert 45 (decimal) to binary", back: "Divide by 2 and read remainders bottom to top:\n45 → 22 r1, 11 r0, 5 r1, 2 r1, 1 r0, 0 r1\n= 101101₂" },
      { front: "Convert 10110110₂ to hexadecimal", back: "Group in 4s from the right: 1011 | 0110\n1011 = B, 0110 = 6\n= B6₁₆" },
      { front: "Convert 157₈ to decimal", back: "1×64 + 5×8 + 7×1\n= 64 + 40 + 7\n= 111₁₀" },
      { front: "Memory hierarchy (fastest to slowest)", back: "Registers → Cache (L1, L2, L3) → RAM → SSD → HDD → Tape / optical / cloud.\nFaster means smaller and more costly per GB." },
      { front: "HDD access time formula", back: "Access time = average seek time + average rotational latency\nRotational latency = (60 ÷ RPM) ÷ 2 seconds" },
      { front: "Virtual memory, paging and thrashing", back: "Virtual memory: part of storage used as extra RAM.\nPaging: swapping pages between RAM and storage.\nThrashing: so much paging that the system slows down. Fix: add more RAM." },
      { front: "Primary key vs Foreign key", back: "Primary key: a field that uniquely identifies each record (e.g. StudentID).\nForeign key: a field in one table that points to the primary key of another table (e.g. DeptID in Students)." }
    ]
  },

  {
    id: "calculus",
    name: "Calculus",
    short: "Calculus",
    desc: "First-semester calculus: functions, limits, continuity, derivatives and their uses, and an introduction to integration.",
    topics: [
      { title: "Functions, Domain and Range", text: "A function gives exactly one output for each input; the domain is every x you are allowed to put in (no dividing by zero, no square roots of negatives) and the range is every output you can get." },
      { title: "New Functions from Old", text: "You can build new functions by adding, multiplying or composing them, where (f∘g)(x) = f(g(x)) means apply g first and then f, and by shifting or stretching graphs, e.g. y = (x − 2)^2 + 1 is y = x^2 moved 2 right and 1 up." },
      { title: "Limits (The Idea)", text: "lim x→a f(x) = L means f(x) gets as close as we like to L as x gets close to a, and the limit only exists when the left-hand and right-hand limits agree." },
      { title: "Computing Limits", text: "First try direct substitution; if you get 0/0, simplify by factoring and cancelling or by rationalizing (multiplying by the conjugate), then substitute again." },
      { title: "Limits at Infinity and Asymptotes", text: "For a rational function as x → ∞, compare the highest powers of x on top and bottom to find the horizontal asymptote, and look for vertical asymptotes where the denominator is zero." },
      { title: "Continuity", text: "f is continuous at x = a when f(a) is defined, lim x→a f(x) exists, and the two are equal; in simple words, you can draw the graph there without lifting your pen." },
      { title: "Tangent Lines and Rates of Change", text: "The derivative f'(x) = lim h→0 [f(x + h) − f(x)] / h gives the slope of the tangent line and the instantaneous rate of change, such as velocity from position." },
      { title: "Differentiation Rules", text: "Use the power rule d/dx(x^n) = n x^(n−1), plus the sum, constant multiple, product (uv)' = u'v + uv' and quotient (u/v)' = (u'v − uv')/v^2 rules instead of the limit definition." },
      { title: "Chain Rule and Special Derivatives", text: "For a function inside a function, multiply the derivative of the outside by the derivative of the inside, and memorise d/dx sin x = cos x, d/dx cos x = −sin x, d/dx e^x = e^x and d/dx ln x = 1/x." },
      { title: "Applications of Derivatives", text: "Where f'(x) &gt; 0 the function increases and where f'(x) &lt; 0 it decreases; critical points (f'(x) = 0) can be local maxima or minima, which you can classify with the second derivative." },
      { title: "Antiderivatives and Indefinite Integrals", text: "Integration reverses differentiation, so ∫ x^n dx = x^(n+1)/(n+1) + C for n ≠ −1, and you must always add the constant C." },
      { title: "Definite Integrals and Area", text: "∫ from a to b of f(x) dx = F(b) − F(a), where F is an antiderivative of f, and when f(x) ≥ 0 this equals the area between the curve and the x-axis." }
    ],
    quiz: [
      { q: "What is the domain of f(x) = sqrt(x − 3)?", options: ["x &gt; 3", "x ≥ 3", "x ≤ 3", "All real numbers"], answer: 1 },
      { q: "If f(x) = x^2 and g(x) = x + 1, what is (f∘g)(x)?", options: ["x^2 + 1", "x^3 + x^2", "(x + 1)^2", "2x + 2"], answer: 2 },
      { q: "Evaluate lim x→2 (x^2 − 4)/(x − 2).", options: ["0", "2", "Does not exist", "4"], answer: 3 },
      { q: "Evaluate lim x→∞ (3x^2 + 1)/(x^2 − 5).", options: ["3", "0", "∞", "−1/5"], answer: 0 },
      { q: "What is d/dx (x^5)?", options: ["x^4", "5x^4", "4x^5", "x^6/6"], answer: 1 },
      { q: "What is the derivative of sin(3x)?", options: ["cos(3x)", "3 sin(3x)", "−3 cos(3x)", "3 cos(3x)"], answer: 3 },
      { q: "What is the slope of the tangent line to y = x^2 at x = 3?", options: ["3", "9", "6", "2"], answer: 2 },
      { q: "If f'(c) = 0 and f''(c) &lt; 0, then at x = c the function has a...", options: ["local minimum", "local maximum", "vertical asymptote", "discontinuity"], answer: 1 },
      { q: "What is ∫ 2x dx?", options: ["x^2 + C", "2 + C", "2x^2 + C", "x + C"], answer: 0 },
      { q: "Evaluate ∫ from 0 to 2 of 3x^2 dx.", options: ["6", "12", "8", "4"], answer: 2 }
    ],
    flashcards: [
      { front: "What is the domain of a function?", back: "The set of all x-values for which the function is defined.\nWatch out for division by zero and square roots of negative numbers." },
      { front: "What does (f∘g)(x) mean?", back: "f(g(x)): apply g first, then apply f to the result.\nUsually (f∘g)(x) ≠ (g∘f)(x)." },
      { front: "When does lim x→a f(x) exist?", back: "Only when the left-hand limit and the right-hand limit both exist and are equal." },
      { front: "Substitution gives 0/0. Is the limit 0?", back: "No! 0/0 is indeterminate, so it tells you nothing yet.\nFactor and cancel, or rationalize, then substitute again." },
      { front: "lim x→0 (sin x)/x = ?", back: "1 (with x measured in radians)." },
      { front: "Limit at infinity of a rational function", back: "Compare the highest powers:\nTop power smaller → limit is 0\nPowers equal → ratio of leading coefficients\nTop power bigger → ±∞ (no horizontal asymptote)" },
      { front: "Three conditions for f to be continuous at x = a", back: "1) f(a) is defined\n2) lim x→a f(x) exists\n3) lim x→a f(x) = f(a)" },
      { front: "Limit definition of the derivative", back: "f'(x) = lim h→0 [f(x + h) − f(x)] / h\nIt gives the slope of the tangent line, i.e. the instantaneous rate of change." },
      { front: "Power rule", back: "d/dx (x^n) = n x^(n−1)\nExample: d/dx (x^4) = 4x^3" },
      { front: "Product rule", back: "(uv)' = u'v + uv'\nCommon mistake: (uv)' is NOT u'v'." },
      { front: "Quotient rule", back: "(u/v)' = (u'v − uv') / v^2\nMemory aid: low d-high minus high d-low, over low squared." },
      { front: "Chain rule", back: "d/dx f(g(x)) = f'(g(x)) · g'(x)\nDerivative of the outside × derivative of the inside.\nExample: d/dx (x^2 + 1)^3 = 3(x^2 + 1)^2 · 2x" },
      { front: "Derivatives to memorise", back: "d/dx sin x = cos x\nd/dx cos x = −sin x\nd/dx e^x = e^x\nd/dx ln x = 1/x" },
      { front: "How do you classify a critical point with the second derivative?", back: "Find c where f'(c) = 0, then:\nf''(c) < 0 → local maximum\nf''(c) > 0 → local minimum\nf''(c) = 0 → test fails, use the first derivative test" },
      { front: "Basic integration rules (and the classic mistake)", back: "∫ x^n dx = x^(n+1)/(n+1) + C  (n ≠ −1)\n∫ (1/x) dx = ln|x| + C\nNever forget the + C on an indefinite integral!" }
    ]
  },

  {
    id: "physics",
    name: "Applied Physics",
    short: "Applied Physics",
    desc: "An introduction to measurement, electrostatics, special relativity, DC circuits and capacitors, built around the PHY-112 lectures.",
    topics: [
      { title: "Units, Conversions and Measurement", text: "Physics is built on measurement, so every quantity needs a number and an SI unit, and you must be able to convert between units such as km/h and m/s." },
      { title: "Significant Figures", text: "Significant figures show how precise a measurement is: non-zero and captive zeros always count, leading zeros never count, and trailing zeros count only when there is a decimal point." },
      { title: "Electric Charge and Quantization", text: "Charge comes in two kinds (positive and negative), like charges repel and unlike charges attract, and every charge is a whole-number multiple of e = 1.6 × 10⁻¹⁹ C (q = ne)." },
      { title: "Coulomb's Law", text: "The force between two point charges is F = kq₁q₂/r², so it grows with the product of the charges and falls with the square of the distance between them." },
      { title: "Electric Field", text: "The electric field is the force per unit positive test charge, E = F/q₀ (unit N/C), and for a point charge E = kq/r², pointing away from positive and towards negative charges." },
      { title: "Electric Flux", text: "Electric flux, Φ = EA cos θ, measures how much electric field passes through a surface: it is largest when the surface faces the field and zero when the field runs parallel to it." },
      { title: "Gauss's Law", text: "The net electric flux through any closed surface equals the charge enclosed divided by ε₀ (Φ = q_in/ε₀), so charges outside the surface add no net flux." },
      { title: "Electric Potential Energy and Potential", text: "Electric potential energy is energy stored because of where charges sit (U = kq₁q₂/r), and electric potential is that energy per unit charge, V = U/q, measured in volts (1 V = 1 J/C)." },
      { title: "Special Relativity", text: "Because the speed of light is the same for every inertial observer, moving clocks run slow (Δt = γΔt₀) and moving lengths shrink along the motion (L = L₀/γ)." },
      { title: "Ohm's Law and Series Circuits", text: "Ohm's law V = IR links voltage, current and resistance, and in a series circuit the current is the same everywhere, resistances add, and the voltage is shared (KVL, voltage divider)." },
      { title: "Parallel and Series-Parallel Circuits", text: "In parallel every branch has the same voltage, the current splits (KCL, current divider) and 1/R_T = 1/R₁ + 1/R₂ + ..., and mixed circuits are solved by simplifying from the far end." },
      { title: "Capacitors and Capacitance", text: "A capacitor stores charge and energy in the electric field between two conductors separated by a dielectric, with Q = CV, capacitances adding directly in parallel and reciprocally in series." }
    ],
    quiz: [
      { q: "How many significant figures are in 0.003020?", options: ["2", "3", "4", "6"], answer: 2 },
      { q: "If the distance between two point charges is halved, the electric force between them:", options: ["halves", "doubles", "becomes 4 times bigger", "becomes one quarter"], answer: 2 },
      { q: "Which of these charges can an object NOT carry? (e = 1.6 × 10⁻¹⁹ C)", options: ["3.2 × 10⁻¹⁹ C", "4.8 × 10⁻¹⁹ C", "2.4 × 10⁻¹⁹ C", "1.6 × 10⁻¹⁸ C"], answer: 2 },
      { q: "What is the SI unit of electric field?", options: ["N/C", "C/N", "N·m", "J/s"], answer: 0 },
      { q: "A flat surface is placed so that a uniform electric field runs parallel to it. The flux through the surface is:", options: ["maximum", "zero", "negative and maximum", "equal to EA"], answer: 1 },
      { q: "According to Gauss's law, the net flux through a closed surface that encloses a charge q is:", options: ["qε₀", "ε₀/q", "kq/r²", "q/ε₀"], answer: 3 },
      { q: "One volt is equal to:", options: ["1 C/J", "1 N/C", "1 J·C", "1 J/C"], answer: 3 },
      { q: "Resistors of 2 Ω, 4 Ω and 6 Ω are connected in series across a 24 V battery. What current flows?", options: ["0.5 A", "2 A", "4 A", "12 A"], answer: 1 },
      { q: "Two 6 Ω resistors are connected in parallel. Their total resistance is:", options: ["12 Ω", "6 Ω", "3 Ω", "1.5 Ω"], answer: 2 },
      { q: "A 10 μF capacitor is charged to 12 V. How much charge does it store?", options: ["120 μC", "1.2 μC", "0.83 μC", "22 μC"], answer: 0 }
    ],
    flashcards: [
      { front: "Rules for counting significant figures", back: "Non-zero digits: always count.\nCaptive zeros (between digits): count.\nLeading zeros (0.00...): never count.\nTrailing zeros: count only if there is a decimal point.\nExample: 0.003020 has 4, 3020 has 3." },
      { front: "Quantization of charge", back: "q = ne, where n is a whole number and e = 1.6 × 10⁻¹⁹ C.\nCharge comes only in whole multiples of e, never in between." },
      { front: "Coulomb's law", back: "F = k q₁q₂ / r²\nF = force (N), q₁ and q₂ = charges (C), r = distance (m)\nk = 1/(4πε₀) = 9 × 10⁹ N·m²/C²\nLike charges repel, unlike charges attract." },
      { front: "Electric field (definition and point charge)", back: "E = F / q₀ (force per unit positive test charge), unit N/C.\nPoint charge: E = kq / r²\nPoints away from + charges and towards − charges." },
      { front: "Three rules of electric field lines", back: "1. They start on + charges and end on − charges.\n2. Closer lines mean a stronger field.\n3. They never cross, because the field has only one direction at each point." },
      { front: "Electric flux", back: "Φ = EA cos θ\nE = field, A = area, θ = angle between E and the normal to the surface.\nMaximum at θ = 0°, zero at θ = 90°.\nUnit: N·m²/C" },
      { front: "Gauss's law", back: "Φ_net = q_in / ε₀\nThe net flux through a closed (Gaussian) surface depends only on the charge inside it.\nε₀ = 8.85 × 10⁻¹² C²/(N·m²)" },
      { front: "Electric potential vs potential energy", back: "Potential energy U (joules) depends on the charge placed there: U = kq₁q₂/r.\nPotential V = U/q (volts) depends only on the point.\n1 V = 1 J/C" },
      { front: "Ohm's law and electrical power", back: "V = IR\nV = voltage (V), I = current (A), R = resistance (Ω)\nPower: P = VI = I²R = V²/R (watts)" },
      { front: "Series circuit rules", back: "Same current through every resistor.\nR_T = R₁ + R₂ + R₃\nVoltage is shared: E = V₁ + V₂ + V₃\nVoltage divider: Vx = E × Rx / R_T" },
      { front: "Parallel circuit rules", back: "Same voltage across every branch.\n1/R_T = 1/R₁ + 1/R₂ + 1/R₃ (R_T is less than the smallest R)\nTwo resistors: R_T = R₁R₂/(R₁ + R₂)\nCurrent divider: I₁ = I_T × R₂/(R₁ + R₂)" },
      { front: "KVL and KCL", back: "KVL: around any closed loop, the voltage rises equal the voltage drops (conservation of energy).\nKCL: current entering a node = current leaving it (conservation of charge)." },
      { front: "Capacitance", back: "Q = CV\nQ = charge (C), C = capacitance (F), V = voltage (V)\nEnergy stored: U = ½CV² = Q²/(2C)\n1 μF = 10⁻⁶ F, 1 nF = 10⁻⁹ F, 1 pF = 10⁻¹² F" },
      { front: "Capacitors in series and in parallel", back: "Parallel: C_T = C₁ + C₂ (add directly, like resistors in series).\nSeries: 1/C_T = 1/C₁ + 1/C₂ (add reciprocally, like resistors in parallel)." },
      { front: "Time dilation and length contraction", back: "γ = 1 / √(1 − v²/c²), always ≥ 1\nTime dilation: Δt = γΔt₀ (Δt₀ = proper time, the traveller's clock)\nLength contraction: L = L₀/γ (L₀ = proper length)\nExample: at v = 0.6c, γ = 1.25" }
    ]
  },

  {
    id: "pf",
    name: "Programming Fundamentals",
    short: "PF",
    desc: "Learn to solve problems step by step and turn your solutions into working programs in the C language.",
    topics: [
      { title: "Problem Solving &amp; Algorithms", text: "Before coding, define the problem (inputs, outputs, formulas) and write an algorithm as step-by-step pseudocode or a flowchart, where an oval means start/end, a parallelogram means input/output, a rectangle means a process and a diamond means a decision." },
      { title: "Structure of a C Program", text: "Every C program starts with #include &lt;stdio.h&gt; for input/output, runs from int main(), puts statements inside { } ending with ;, and finishes with return 0;." },
      { title: "Variables &amp; Data Types", text: "A variable is a named memory box with a type: int for whole numbers, float or double for decimals and char for one character, and it must be declared (and ideally initialised) before use." },
      { title: "Input &amp; Output (printf / scanf)", text: "printf prints text and values using format specifiers (%d int, %f float, %lf double in scanf, %c char), while scanf reads input and needs &amp; before the variable name, as in scanf(\"%d\", &amp;x);." },
      { title: "Operators &amp; Expressions", text: "C has arithmetic (+ - * / %), relational (== != &lt; &gt; &lt;= &gt;=), logical (&amp;&amp; || !) and assignment (=, +=) operators; int / int gives a whole number (7/2 is 3), and x++ uses the old value before adding 1 while ++x adds 1 first." },
      { title: "Decisions: if, else if, switch", text: "if / else if / else chooses which block runs based on a true (non-zero) or false (0) condition, nested ifs handle conditions inside conditions, and switch matches one value against cases where break stops the fall-through." },
      { title: "Loops: for, while, do-while", text: "for is best when you know the number of repetitions, while checks the condition first and may run zero times, do-while runs at least once, break exits a loop and continue skips to the next round." },
      { title: "1D Arrays", text: "An array stores many values of one type under one name, as in int a[5]; indexes run from 0 to size-1, and a loop is used to input, sum, search or reverse the elements." },
      { title: "2D Arrays (Matrices)", text: "A 2D array such as int m[2][3] is a table of rows and columns accessed as m[row][col], usually processed with a nested loop (outer loop for rows, inner loop for columns)." },
      { title: "Functions", text: "A function is a named, reusable block of code with a return type, a name and parameters; you declare (prototype) it, define it and call it, and void means it returns nothing." },
      { title: "Recursion", text: "A recursive function calls itself on a smaller version of the problem and must have a base case that stops the calls, as in factorial(n) = n * factorial(n-1) with factorial(1) = 1." },
      { title: "Pointers &amp; Pass by Reference", text: "A pointer stores the address of a variable (int *p = &amp;x;), *p reads or changes the value at that address, p + 1 moves to the next element of an array, and passing addresses lets a function change the caller's variables." }
    ],
    quiz: [
      { q: "What is the output?<br>int x = 7;<br>int y = x++ + 2;<br>printf(\"%d %d\", x, y);", options: ["7 9", "8 9", "8 10", "7 10"], answer: 1 },
      { q: "What is the output of printf(\"%d\", 17 % 5); ?", options: ["2", "3", "3.4", "1"], answer: 0 },
      { q: "Which format specifier is used to print a float value with printf?", options: ["%d", "%c", "%s", "%f"], answer: 3 },
      { q: "What is the output?<br>int i;<br>for (i = 0; i &lt; 10; i += 3)<br>    printf(\"%d \", i);", options: ["0 3 6", "3 6 9", "0 3 6 9", "0 3 6 9 12"], answer: 2 },
      { q: "Which loop always runs its body at least once, even if the condition is false at the start?", options: ["for", "while", "do-while", "None of them"], answer: 2 },
      { q: "What is the output?<br>int a[5] = {2, 4, 6};<br>printf(\"%d\", a[3]);", options: ["6", "A garbage value", "Compile error", "0"], answer: 3 },
      { q: "What is the output?<br>int x = 10;<br>int *p = &amp;x;<br>*p = 20;<br>printf(\"%d\", x);", options: ["20", "10", "The address of x", "Compile error"], answer: 0 },
      { q: "What is the output?<br>float f = 7 / 2;<br>printf(\"%.1f\", f);", options: ["3.5", "4.0", "3.0", "3"], answer: 2 },
      { q: "What is the output?<br>int n = 2;<br>switch (n) {<br>  case 1: printf(\"A\");<br>  case 2: printf(\"B\");<br>  case 3: printf(\"C\"); break;<br>  default: printf(\"D\");<br>}", options: ["BCD", "B", "ABC", "BC"], answer: 3 },
      { q: "Given int f(int n) { if (n == 0) return 0; return n + f(n - 1); }, what does f(4) return?", options: ["24", "10", "4", "0"], answer: 1 }
    ],
    flashcards: [
      { front: "What does #include <stdio.h> do?", back: "It includes the standard input/output header so you can use printf and scanf." },
      { front: "Why does scanf need & before a variable?", back: "& gives the variable's address, so scanf knows where in memory to store the input. Forgetting it is a very common bug." },
      { front: "Format specifiers: int, float, double, char", back: "%d for int, %f for float, %lf for double (in scanf), %c for char." },
      { front: "x++ vs ++x", back: "x++ (postfix) uses the old value, then adds 1. ++x (prefix) adds 1 first, then uses the new value." },
      { front: "What is 7 / 2 in C? And 7 % 2?", back: "7 / 2 = 3 (integer division drops the decimal). 7 % 2 = 1 (the remainder). Use 7 / 2.0 to get 3.5." },
      { front: "= vs ==", back: "= assigns a value (x = 5). == compares two values (x == 5). Writing if (x = 5) is a classic bug." },
      { front: "while vs do-while", back: "while checks the condition before each round, so it may run 0 times. do-while checks after, so it always runs at least once." },
      { front: "When should you use a for loop?", back: "When you know how many times to repeat, e.g. for (i = 0; i < n; i++)." },
      { front: "break vs continue", back: "break leaves the loop (or switch) completely. continue skips the rest of the current round and moves to the next one." },
      { front: "Valid indexes of int a[10]", back: "0 to 9. Using a[10] goes past the end of the array (out of bounds) and is a bug." },
      { front: "What is a function prototype?", back: "A declaration before main that tells the compiler the function's return type, name and parameters, e.g. int add(int a, int b);" },
      { front: "Call by value vs call by reference", back: "By value passes a copy, so the original does not change. By reference passes an address (pointer), so the function can change the original." },
      { front: "What two parts must every recursive function have?", back: "A base case that stops the recursion, and a recursive call on a smaller problem that moves towards the base case." },
      { front: "int x = 5; int *p = &x; What are p, *p and &x?", back: "p holds the address of x, *p is the value at that address (5), and &x is the address of x (the same as p)." },
      { front: "If int *p points to a[0], what is *(p + 2)?", back: "The value of a[2]. Adding 2 to a pointer moves it forward 2 elements (not 2 bytes)." }
    ]
  }

];

const PAPERS = [
  { course: "ict", title: "Information & Communication Technology", file: "papers/ict-practice.pdf" },
  { course: "calculus", title: "Calculus", file: "papers/calculus-practice.pdf" },
  { course: "physics", title: "Applied Physics", file: "papers/physics-practice.pdf" },
  { course: "pf", title: "Programming Fundamentals", file: "papers/pf-practice.pdf" }
];

// ===== PAGES: shows the page named after # in the address =====
const PAGES = ["home", "about", "courses", "papers", "flashcards", "notes", "contact"];

// "#ict", "#calculus" etc. are spots on the Courses page
function pageFromAddress() {
  const name = location.hash.slice(1);
  if (PAGES.includes(name)) return name;
  if (COURSES.some(course => course.id === name)) return "courses";
  return "home";
}

const currentPage = pageFromAddress();
const template = document.querySelector("#page-" + currentPage);
document.title = template.dataset.title;
document.body.appendChild(template.content.cloneNode(true));

document.querySelectorAll("[data-logo]").forEach(img => img.src = LOGO);

// turn each stored PDF back into a file the browser can open
for (const paper of PAPERS) {
  if (PDFS[paper.file]) {
    const bytes = Uint8Array.from(atob(PDFS[paper.file]), c => c.charCodeAt(0));
    paper.file = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  }
}

// changing page reloads, so every page starts fresh like a separate file
history.scrollRestoration = "manual";

window.addEventListener("popstate", function () {
  if (pageFromAddress() !== currentPage) location.reload();
});

document.addEventListener("click", function (event) {
  const link = event.target.closest("a");
  if (!link) return;
  const name = (link.getAttribute("href") || "").slice(1);
  if (link.getAttribute("href").startsWith("#") && PAGES.includes(name)) {
    event.preventDefault();
    history.pushState(null, "", "#" + name);
    location.reload();
  }
});

// ===== FEATURES: courses, quiz, papers, flashcards, notes =====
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
        const isRight = (a === question.answer);
        quiz += `<button onclick="checkAnswer(this, ${isRight})">${question.options[a]}</button>`;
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
  if (isRight) {
    button.classList.add("right");
  } else {
    button.classList.add("wrong");
  }
}

const courseList = document.querySelector("#course-list");

if (courseList) {
  for (let i = 0; i < COURSES.length; i++) {
    courseList.innerHTML += `
      <a href="#${COURSES[i].id}" class="course-row">
        <span class="numeral">${i + 1}.</span>
        <h3>${COURSES[i].name}</h3>
        <span class="count">${COURSES[i].topics.length} topics</span>
        <span class="arrow">→</span>
      </a>`;
  }
}


const paperGrid = document.querySelector("#paper-grid");

if (paperGrid) {
  for (let i = 0; i < PAPERS.length; i++) {
    let button = `<span class="btn btn-line disabled">Coming Soon</span>`;
    if (PAPERS[i].file !== "") {
      button = `<a class="btn btn-solid" href="${PAPERS[i].file}" target="_blank">Open PDF</a>`;
    }
    paperGrid.innerHTML += `
      <div class="paper">
        <span class="meta">Practice Paper</span>
        <h4>${PAPERS[i].title}</h4>
        ${button}
      </div>`;
  }
}


const flashcard = document.querySelector("#flashcard");
let cards = [];
let number = 0;

function showCard() {
  flashcard.classList.remove("flipped");
  document.querySelector("#card-front").textContent = cards[number].front;
  document.querySelector("#card-back").textContent = cards[number].back;
  document.querySelector("#card-count").textContent = (number + 1) + " / " + cards.length;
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
  number = number + 1;
  if (number === cards.length) {
    number = 0;
  }
  showCard();
}

function prevCard() {
  number = number - 1;
  if (number < 0) {
    number = cards.length - 1;
  }
  showCard();
}

if (flashcard) {
  for (let i = 0; i < COURSES.length; i++) {
    document.querySelector("#deck-buttons").innerHTML += `<button onclick="chooseCourse(${i})">${COURSES[i].short}</button>`;
  }

  flashcard.onclick = flipCard;
  document.querySelector("#next-card").onclick = nextCard;
  document.querySelector("#prev-card").onclick = prevCard;

  chooseCourse(0);
}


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

  noteForm.onsubmit = function (event) {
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

// jump to the right place once the page has been built
const target = location.hash && document.getElementById(location.hash.slice(1));
if (target) {
  target.scrollIntoView();
  document.fonts.ready.then(() => target.scrollIntoView());
} else {
  window.scrollTo(0, 0);
}
