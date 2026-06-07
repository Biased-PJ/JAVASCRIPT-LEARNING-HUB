/* =====================================================
   JAVASCRIPT LEARNING HUB
   SCRIPT.JS - PART 1

   CONTENTS

   1. Theme Toggle
   2. Navigation Helpers
   3. Progress Tracker
   4. Scroll Reveal Animations

   APPEND PART 2 BELOW THIS FILE

===================================================== */

/* =====================================================
   1. THEME TOGGLE
===================================================== */

/*
Purpose:
Toggle between light mode and dark mode.

Inputs:
Theme toggle button click.

Outputs:
Adds or removes the dark-mode class
from the body element.
*/

const themeToggle = document.getElementById("themeToggle");

// Theme system:
// - Default: dark (applies to all pages)
// - Persisted in localStorage so the choice stays across refresh/pages
const THEME_STORAGE_KEY = "jslh-theme";
const DEFAULT_THEME = "dark";

function getStoredTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function setStoredTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore
  }
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);

  // Keep legacy class for any old selectors (safe, no-op if unused)
  document.body.classList.toggle("dark-mode", theme === "dark");

  if (themeToggle) {
    const isDark = theme === "dark";
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeToggle.setAttribute("title", themeToggle.getAttribute("aria-label"));
  }
}

// Apply early on load (before user interaction)
applyTheme(getStoredTheme() || DEFAULT_THEME);

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme") || DEFAULT_THEME;
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    setStoredTheme(next);
  });
}

/* =====================================================
   2. NAVIGATION HELPERS
===================================================== */

/*
Purpose:
Highlight current page in navbar.

Inputs:
Current browser URL.

Outputs:
Adds active class to matching nav link.
*/

function highlightActivePage() {
  const currentPage = window.location.pathname.split("/").pop();

  const links = document.querySelectorAll(".nav-links a");

  for (let i = 0; i < links.length; i++) {
    const href = links[i].getAttribute("href");

    if (href === currentPage) {
      links[i].classList.add("active");
    }
  }
}

highlightActivePage();

/*
Purpose:
Smooth scroll for internal links.

Inputs:
Anchor link click.

Outputs:
Smooth scroll animation.
*/

const internalLinks = document.querySelectorAll('a[href^="#"]');

for (let i = 0; i < internalLinks.length; i++) {
  internalLinks[i].addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");

    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      e.preventDefault();

      targetElement.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
}

/* =====================================================
   3. PROGRESS TRACKER
===================================================== */

/*
Purpose:
Calculate course completion progress.

Inputs:
Lesson checkboxes.

Outputs:
Updates:

- Progress percentage
- Progress bar width
- Completed lesson count
- Navbar progress
*/

const lessonChecks = document.querySelectorAll(".lesson-check");

const progressFill = document.getElementById("progressFill");

const progressPercentage = document.getElementById("progressPercentage");

const completedCount = document.getElementById("completedCount");

const navProgress = document.getElementById("navProgress");

/*
Purpose:
Update progress display.

Inputs:
Checkbox states.

Outputs:
Progress values.
*/

function updateProgress() {
  if (lessonChecks.length === 0) {
    return;
  }

  let completed = 0;

  for (let i = 0; i < lessonChecks.length; i++) {
    if (lessonChecks[i].checked) {
      completed++;

      const lessonItem = lessonChecks[i].closest(".lesson-item");

      if (lessonItem) {
        lessonItem.classList.add("completed");
      }
    } else {
      const lessonItem = lessonChecks[i].closest(".lesson-item");

      if (lessonItem) {
        lessonItem.classList.remove("completed");
      }
    }
  }

  const percentage = Math.round((completed / lessonChecks.length) * 100);

  if (progressFill) {
    progressFill.style.width = percentage + "%";
  }

  if (progressPercentage) {
    progressPercentage.textContent = percentage + "%";
  }

  if (completedCount) {
    completedCount.textContent = completed;
  }

  if (navProgress) {
    navProgress.textContent = percentage + "%";
  }
}

/*
Purpose:
Attach event listeners
to all progress checkboxes.
*/

for (let i = 0; i < lessonChecks.length; i++) {
  lessonChecks[i].addEventListener("change", updateProgress);
}

updateProgress();

/*
Purpose:
Auto-complete current lesson page.

Inputs:
Current page name.

Outputs:
Marks matching lesson checkbox
if present.
*/

function detectCurrentLesson() {
  const page = window.location.pathname.split("/").pop();

  const lessonNames = [
    "variables.html",
    "datatypes.html",
    "operators.html",
    "conditionals.html",
    "loops.html",
    "functions.html",
  ];

  for (let i = 0; i < lessonNames.length; i++) {
    if (page === lessonNames[i]) {
      console.log("Current lesson:", lessonNames[i]);
    }
  }
}

detectCurrentLesson();

/* =====================================================
   4. SCROLL REVEAL ANIMATIONS
===================================================== */

/*
Purpose:
Reveal elements when they enter viewport.

Inputs:
Scroll position.

Outputs:
Adds active class.
*/

const revealElements = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right",
);

function revealOnScroll() {
  const viewportHeight = window.innerHeight;

  for (let i = 0; i < revealElements.length; i++) {
    const element = revealElements[i];

    const position = element.getBoundingClientRect().top;

    const revealPoint = 120;

    if (position < viewportHeight - revealPoint) {
      element.classList.add("active");
    }
  }
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* =====================================================
   FLOATING CARD EFFECT
===================================================== */

/*
Purpose:
Add subtle hover movement
to cards.

Inputs:
Mouse movement.

Outputs:
3D hover illusion.
*/

const cards = document.querySelectorAll(".card, .feature-card, .roadmap-card");

for (let i = 0; i < cards.length; i++) {
  cards[i].addEventListener("mousemove", function (event) {
    const rect = this.getBoundingClientRect();

    const x = event.clientX - rect.left;

    const y = event.clientY - rect.top;

    const rotateX = (y / rect.height - 0.5) * 8;

    const rotateY = (x / rect.width - 0.5) * -8;

    this.style.transform =
      "perspective(1000px) rotateX(" +
      rotateX +
      "deg) rotateY(" +
      rotateY +
      "deg) translateY(-8px)";
  });

  cards[i].addEventListener("mouseleave", function () {
    this.style.transform = "";
  });
}

/* =====================================================
   HERO BUTTON PRESS EFFECT
===================================================== */

/*
Purpose:
Animate button press.

Inputs:
Button click.

Outputs:
Temporary scale effect.
*/

const buttons = document.querySelectorAll(".btn, .tool-button");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    this.style.transform = "scale(0.95)";

    setTimeout(() => {
      this.style.transform = "";
    }, 150);
  });
}

/* =====================================================
   PAGE LOAD ANIMATION
===================================================== */

/*
Purpose:
Fade body in when page loads.

Inputs:
Window load.

Outputs:
Smooth entrance animation.
*/

window.addEventListener("load", function () {
  document.body.style.opacity = "0";

  setTimeout(function () {
    document.body.style.transition = "opacity 0.6s ease";

    document.body.style.opacity = "1";
  }, 100);
});

/* =====================================================
   END OF PART 1
===================================================== */

/* =====================================================
   JAVASCRIPT LEARNING HUB
   SCRIPT.JS - PART 2

   CONTENTS

   5. Variable Creator
   6. Data Type Detector
   7. Mini Calculator
   8. Age Eligibility Checker
   9. Multiplication Table Generator
   10. Greeting Generator

   APPEND BELOW PART 1
===================================================== */


/* =====================================================
   5. VARIABLE CREATOR
===================================================== */

/*
Purpose:
Demonstrate how variables store values.

Required HTML:

<input id="variableInput">
<button id="variableBtn">Store Variable</button>
<div id="variableOutput"></div>

*/

const variableInput =
    document.getElementById("variableInput");

const variableBtn =
    document.getElementById("variableBtn");

const variableOutput =
    document.getElementById("variableOutput");


/*
Purpose:
Store user input in a variable and display it.

Inputs:
User entered text.

Outputs:
Displays stored variable value.
*/

function createVariable() {

    if (!variableInput || !variableOutput) {
        return;
    }

    let userValue =
        variableInput.value.trim();

    if (userValue === "") {

        variableOutput.innerHTML =
            "<div class='danger-output tool-output'>Please enter a variable value.</div>";

        return;
    }

    let storedVariable = userValue;

    variableOutput.innerHTML =
        `
        <div class="success-output tool-output">
            <div class="output-title">Stored Variable</div>
            <div class="output-value">
                ${storedVariable}
            </div>
        </div>
        `;
}

if (variableBtn) {

    variableBtn.addEventListener(
        "click",
        createVariable
    );
}


/* =====================================================
   6. DATA TYPE DETECTOR
===================================================== */

/*
Required HTML:

<input id="datatypeInput">
<button id="datatypeBtn">Detect Type</button>
<div id="datatypeOutput"></div>

*/

const datatypeInput =
    document.getElementById("datatypeInput");

const datatypeBtn =
    document.getElementById("datatypeBtn");

const datatypeOutput =
    document.getElementById("datatypeOutput");


/*
Purpose:
Detect common JavaScript data types.

Inputs:
User entered value.

Outputs:
Detected type.
*/

function detectDataType() {

    if (!datatypeInput || !datatypeOutput) {
        return;
    }

    let value =
        datatypeInput.value.trim();

    let detectedType = "";

    if (value === "") {

        detectedType = "undefined";

    } else if (
        value.toLowerCase() === "true" ||
        value.toLowerCase() === "false"
    ) {

        detectedType = "boolean";

    } else if (
        value.toLowerCase() === "null"
    ) {

        detectedType = "null";

    } else if (
        !isNaN(value)
    ) {

        detectedType = "number";

    } else {

        detectedType = "string";
    }

    datatypeOutput.innerHTML =
        `
        <div class="success-output tool-output">
            <div class="output-title">
                Detected Data Type
            </div>

            <div class="output-value">
                ${detectedType}
            </div>
        </div>
        `;
}

if (datatypeBtn) {

    datatypeBtn.addEventListener(
        "click",
        detectDataType
    );
}


/* =====================================================
   7. MINI CALCULATOR
===================================================== */

/*
Required HTML:

<input id="num1">
<input id="num2">

<button onclick="calculate('add')">
<button onclick="calculate('subtract')">
<button onclick="calculate('multiply')">
<button onclick="calculate('divide')">

<div id="calculatorOutput"></div>

*/

const calculatorOutput =
    document.getElementById(
        "calculatorOutput"
    );


/*
Purpose:
Perform arithmetic operations.

Inputs:
Two numbers and operation.

Outputs:
Calculated result.
*/

function calculate(operation) {

    const num1 =
        parseFloat(
            document.getElementById("num1").value
        );

    const num2 =
        parseFloat(
            document.getElementById("num2").value
        );

    if (
        isNaN(num1) ||
        isNaN(num2)
    ) {

        calculatorOutput.innerHTML =
            `
            <div class="danger-output tool-output">
                Please enter valid numbers.
            </div>
            `;

        return;
    }

    let result = 0;

    if (operation === "add") {

        result = num1 + num2;

    } else if (operation === "subtract") {

        result = num1 - num2;

    } else if (operation === "multiply") {

        result = num1 * num2;

    } else if (operation === "divide") {

        if (num2 === 0) {

            calculatorOutput.innerHTML =
                `
                <div class="danger-output tool-output">
                    Cannot divide by zero.
                </div>
                `;

            return;
        }

        result = num1 / num2;
    }

    calculatorOutput.innerHTML =
        `
        <div class="success-output tool-output">
            <div class="output-title">
                Result
            </div>

            <div class="output-value">
                ${result}
            </div>
        </div>
        `;
}


/* =====================================================
   8. AGE ELIGIBILITY CHECKER
===================================================== */

/*
Required HTML:

<input id="ageInput">
<button id="ageBtn">
Check Eligibility
</button>

<div id="ageOutput"></div>

*/

const ageBtn =
    document.getElementById("ageBtn");

const ageOutput =
    document.getElementById("ageOutput");


/*
Purpose:
Demonstrate conditionals.

Inputs:
Age.

Outputs:
Eligible / Not Eligible.
*/

function checkEligibility() {

    const age =
        parseInt(
            document.getElementById("ageInput").value
        );

    if (isNaN(age)) {

        ageOutput.innerHTML =
            `
            <div class="danger-output tool-output">
                Enter a valid age.
            </div>
            `;

        return;
    }

    if (age >= 18) {

        ageOutput.innerHTML =
            `
            <div class="success-output tool-output">
                Eligible ✅
            </div>
            `;

    } else {

        ageOutput.innerHTML =
            `
            <div class="danger-output tool-output">
                Not Eligible ❌
            </div>
            `;
    }
}

if (ageBtn) {

    ageBtn.addEventListener(
        "click",
        checkEligibility
    );
}


/* =====================================================
   9. MULTIPLICATION TABLE GENERATOR
===================================================== */

/*
Required HTML:

<input id="tableInput">
<button id="tableBtn">
Generate Table
</button>

<div id="tableOutput"></div>

*/

const tableBtn =
    document.getElementById("tableBtn");

const tableOutput =
    document.getElementById("tableOutput");


/*
Purpose:
Demonstrate loops.

Inputs:
Number.

Outputs:
Multiplication table.
*/

function generateTable() {

    const number =
        parseInt(
            document.getElementById("tableInput").value
        );

    if (isNaN(number)) {

        tableOutput.innerHTML =
            `
            <div class="danger-output tool-output">
                Enter a valid number.
            </div>
            `;

        return;
    }

    let outputHTML =
        `
        <div class="table-output">
        `;

    for (let i = 1; i <= 10; i++) {

        outputHTML +=
            `
            <p>
                ${number} × ${i}
                =
                ${number * i}
            </p>
            `;
    }

    outputHTML +=
        `
        </div>
        `;

    tableOutput.innerHTML =
        outputHTML;
}

if (tableBtn) {

    tableBtn.addEventListener(
        "click",
        generateTable
    );
}


/* =====================================================
   10. GREETING GENERATOR
===================================================== */

/*
Required HTML:

<input id="nameInput">

<button id="greetBtn">
Generate Greeting
</button>

<div id="greetingOutput"></div>

*/

const greetBtn =
    document.getElementById("greetBtn");

const greetingOutput =
    document.getElementById(
        "greetingOutput"
    );


/*
Purpose:
Demonstrate functions with parameters.

Inputs:
User name.

Outputs:
Greeting message.
*/

function createGreeting(name) {

    return "Hello, " + name +
        "! Welcome to JavaScript Learning Hub 🚀";
}


/*
Purpose:
Generate greeting.

Inputs:
User name.

Outputs:
Displays greeting.
*/

function showGreeting() {

    const userName =
        document.getElementById("nameInput")
        .value
        .trim();

    if (userName === "") {

        greetingOutput.innerHTML =
            `
            <div class="danger-output tool-output">
                Please enter your name.
            </div>
            `;

        return;
    }

    const message =
        createGreeting(userName);

    greetingOutput.innerHTML =
        `
        <div class="success-output tool-output">
            <div class="output-title">
                Greeting
            </div>

            <div class="output-value">
                ${message}
            </div>
        </div>
        `;
}

if (greetBtn) {

    greetBtn.addEventListener(
        "click",
        showGreeting
    );
}


/* =====================================================
   BONUS: ENTER KEY SUPPORT
===================================================== */

/*
Purpose:
Allow Enter key to trigger tools.

Inputs:
Keyboard Enter.

Outputs:
Runs corresponding tool.
*/

const toolInputs =
    document.querySelectorAll(
        ".tool-input"
    );

for (let i = 0; i < toolInputs.length; i++) {

    toolInputs[i].addEventListener(
        "keypress",
        function (event) {

            if (event.key !== "Enter") {
                return;
            }

            if (variableBtn) {
                createVariable();
            }

            if (datatypeBtn) {
                detectDataType();
            }

            if (ageBtn) {
                checkEligibility();
            }

            if (tableBtn) {
                generateTable();
            }

            if (greetBtn) {
                showGreeting();
            }
        }
    );
}


/* =====================================================
   END OF PART 2
===================================================== */

/* =====================================================
   JAVASCRIPT LEARNING HUB
   SCRIPT.JS - PART 3

   CONTENTS

   11. Mini Quiz Data
   12. Universal Mini Quiz Engine

   APPEND BELOW PART 2
===================================================== */


/* =====================================================
   11. MINI QUIZ DATA
===================================================== */

/*
Each topic page should contain:

<div id="quizContainer"></div>

AND

<body data-quiz="variables">

Possible values:

variables
datatypes
operators
conditionals
loops
functions
*/

const miniQuizData = {

    /* ==========================================
       VARIABLES QUIZ
    ========================================== */

    variables: [

        {
            question: "Which keyword creates a block-scoped variable?",
            options: ["var", "let", "print", "value"],
            answer: 1
        },

        {
            question: "Which keyword cannot be reassigned?",
            options: ["let", "var", "const", "value"],
            answer: 2
        },

        {
            question: "Which variable name is valid?",
            options: ["1name", "@name", "userName", "my-name"],
            answer: 2
        },

        {
            question: "What is a variable used for?",
            options: [
                "Looping",
                "Storing values",
                "Styling pages",
                "Creating files"
            ],
            answer: 1
        },

        {
            question: "Which keyword existed before let and const?",
            options: ["value", "var", "store", "define"],
            answer: 1
        }

    ],

    /* ==========================================
       DATA TYPES QUIZ
    ========================================== */

    datatypes: [

        {
            question: "Which data type stores text?",
            options: [
                "Boolean",
                "String",
                "Number",
                "Null"
            ],
            answer: 1
        },

        {
            question: "What type is 100?",
            options: [
                "Boolean",
                "String",
                "Number",
                "Undefined"
            ],
            answer: 2
        },

        {
            question: "Which value represents true or false?",
            options: [
                "Boolean",
                "Number",
                "String",
                "Null"
            ],
            answer: 0
        },

        {
            question: "Which value means 'nothing intentionally assigned'?",
            options: [
                "String",
                "Boolean",
                "Null",
                "Number"
            ],
            answer: 2
        },

        {
            question: "What is the type of 'Hello'?",
            options: [
                "String",
                "Boolean",
                "Number",
                "Undefined"
            ],
            answer: 0
        }

    ],

    /* ==========================================
       OPERATORS QUIZ
    ========================================== */

    operators: [

        {
            question: "Which operator adds values?",
            options: ["+", "-", "*", "/"],
            answer: 0
        },

        {
            question: "What does == compare?",
            options: [
                "Values",
                "Styles",
                "Functions",
                "Loops"
            ],
            answer: 0
        },

        {
            question: "What is 10 * 2?",
            options: ["5", "10", "20", "30"],
            answer: 2
        },

        {
            question: "Which operator divides numbers?",
            options: ["/", "*", "+", "%"],
            answer: 0
        },

        {
            question: "What is 5 > 2?",
            options: [
                "false",
                "null",
                "true",
                "undefined"
            ],
            answer: 2
        }

    ],

    /* ==========================================
       CONDITIONALS QUIZ
    ========================================== */

    conditionals: [

        {
            question: "Which statement checks a condition?",
            options: [
                "for",
                "while",
                "if",
                "return"
            ],
            answer: 2
        },

        {
            question: "What runs when condition is false?",
            options: [
                "loop",
                "else",
                "const",
                "array"
            ],
            answer: 1
        },

        {
            question: "Which keyword checks another condition?",
            options: [
                "next",
                "elseif",
                "else if",
                "continue"
            ],
            answer: 2
        },

        {
            question: "Conditionals help make?",
            options: [
                "Decisions",
                "Styles",
                "Images",
                "Files"
            ],
            answer: 0
        },

        {
            question: "if(5 > 2) is?",
            options: [
                "false",
                "true",
                "null",
                "string"
            ],
            answer: 1
        }

    ],

    /* ==========================================
       LOOPS QUIZ
    ========================================== */

    loops: [

        {
            question: "Which loop repeats code?",
            options: [
                "if",
                "const",
                "for",
                "string"
            ],
            answer: 2
        },

        {
            question: "Which loop checks a condition repeatedly?",
            options: [
                "while",
                "var",
                "const",
                "array"
            ],
            answer: 0
        },

        {
            question: "Loops reduce?",
            options: [
                "Security",
                "Repetition",
                "Colors",
                "Functions"
            ],
            answer: 1
        },

        {
            question: "How many times does for(i=1;i<=3;i++) run?",
            options: [
                "1",
                "2",
                "3",
                "4"
            ],
            answer: 2
        },

        {
            question: "Which keyword is commonly used as a counter?",
            options: [
                "i",
                "html",
                "css",
                "body"
            ],
            answer: 0
        }

    ],

    /* ==========================================
       FUNCTIONS QUIZ
    ========================================== */

    functions: [

        {
            question: "What is a function?",
            options: [
                "Reusable code block",
                "Variable",
                "Loop",
                "Array"
            ],
            answer: 0
        },

        {
            question: "What goes inside parentheses?",
            options: [
                "Parameters",
                "Styles",
                "Images",
                "Tags"
            ],
            answer: 0
        },

        {
            question: "What keyword sends a value back?",
            options: [
                "send",
                "output",
                "return",
                "value"
            ],
            answer: 2
        },

        {
            question: "Functions help avoid?",
            options: [
                "Reuse",
                "Repetition",
                "Variables",
                "Arrays"
            ],
            answer: 1
        },

        {
            question: "What is passed into a function call?",
            options: [
                "Arguments",
                "Styles",
                "Loops",
                "Tags"
            ],
            answer: 0
        }

    ]
};


/* =====================================================
   12. UNIVERSAL MINI QUIZ ENGINE
===================================================== */

const quizContainer =
    document.getElementById("quizContainer");

let currentQuestionIndex = 0;
let miniQuizScore = 0;


/*
Purpose:
Initialize correct quiz based on page.

Inputs:
body data-quiz attribute.

Outputs:
Loads quiz.
*/

function initializeMiniQuiz() {

    if (!quizContainer) {
        return;
    }

    const topic =
        document.body.dataset.quiz;

    if (!topic) {
        return;
    }

    if (!miniQuizData[topic]) {
        return;
    }

    currentQuestionIndex = 0;
    miniQuizScore = 0;

    renderMiniQuestion(topic);
}


/*
Purpose:
Render quiz question.

Inputs:
Current topic.

Outputs:
Question UI.
*/

function renderMiniQuestion(topic) {

    const questionData =
        miniQuizData[topic][currentQuestionIndex];

    quizContainer.innerHTML =
        `
        <div class="quiz-card glass">

            <div class="quiz-header">

                <h3 class="quiz-title">
                    Mini Quiz
                </h3>

                <span class="quiz-progress">
                    Question ${currentQuestionIndex + 1}
                    of
                    ${miniQuizData[topic].length}
                </span>

            </div>

            <div class="quiz-question">
                ${questionData.question}
            </div>

            <div class="quiz-options">

                ${generateOptions(
                    questionData.options,
                    questionData.answer,
                    topic
                )}

            </div>

            <div id="quizFeedback"
                 class="feedback">
            </div>

            <button
                id="nextMiniQuestion"
                class="btn btn-primary quiz-next">

                Next Question

            </button>

        </div>
        `;
}


/*
Purpose:
Generate answer buttons.

Inputs:
Options array.

Outputs:
HTML buttons.
*/

function generateOptions(
    options,
    correctAnswer,
    topic
) {

    let html = "";

    for (let i = 0; i < options.length; i++) {

        html +=
            `
            <button
                class="quiz-option"
                onclick="checkMiniAnswer(
                    ${i},
                    ${correctAnswer},
                    '${topic}'
                )">

                ${options[i]}

            </button>
            `;
    }

    return html;
}


/*
Purpose:
Check answer.

Inputs:
Selected answer.

Outputs:
Feedback and score update.
*/

function checkMiniAnswer(
    selected,
    correct,
    topic
) {

    const feedback =
        document.getElementById(
            "quizFeedback"
        );

    const nextButton =
        document.getElementById(
            "nextMiniQuestion"
        );

    const optionButtons =
        document.querySelectorAll(
            ".quiz-option"
        );

    for (let i = 0; i < optionButtons.length; i++) {

        optionButtons[i].disabled = true;
    }

    if (selected === correct) {

        miniQuizScore++;

        feedback.className =
            "feedback correct";

        feedback.textContent =
            "Correct! Great job.";

    } else {

        feedback.className =
            "feedback incorrect";

        feedback.textContent =
            "Incorrect. Try reviewing the lesson.";
    }

    nextButton.classList.add("show");

    nextButton.onclick = function () {

        nextMiniQuestion(topic);
    };
}


/*
Purpose:
Move to next question.

Inputs:
Current topic.

Outputs:
Next question.
*/

function nextMiniQuestion(topic) {

    currentQuestionIndex++;

    if (
        currentQuestionIndex <
        miniQuizData[topic].length
    ) {

        renderMiniQuestion(topic);

    } else {

        showMiniResults(topic);
    }
}


/*
Purpose:
Display final quiz result.

Inputs:
Quiz score.

Outputs:
Results screen.
*/

function showMiniResults(topic) {

    const totalQuestions =
        miniQuizData[topic].length;

    const percentage =
        Math.round(
            (miniQuizScore / totalQuestions) * 100
        );

    let message = "";

    if (percentage >= 80) {

        message =
            "Excellent work! 🎉";

    } else if (percentage >= 50) {

        message =
            "Good effort! Keep practicing.";

    } else {

        message =
            "Review the lesson and try again.";
    }

    quizContainer.innerHTML =
        `
        <div class="quiz-card glass">

            <h2 class="quiz-score">
                Quiz Complete
            </h2>

            <p class="quiz-score">
                Score:
                ${miniQuizScore}
                /
                ${totalQuestions}
            </p>

            <p class="quiz-score">
                ${percentage}%
            </p>

            <p class="quiz-score">
                ${message}
            </p>

            <button
                class="btn btn-primary mt-2"
                onclick="initializeMiniQuiz()">

                Retake Quiz

            </button>

        </div>
        `;
}


/*
Purpose:
Start mini quiz when page loads.
*/

initializeMiniQuiz();


/* =====================================================
   END OF PART 3
===================================================== */

/* =====================================================
   JAVASCRIPT LEARNING HUB
   SCRIPT.JS - PART 4

   CONTENTS

   13. Final Quiz Data
   14. Final Quiz Engine
   15. Results Screen
   16. Certificate Generator

   APPEND BELOW PART 3
===================================================== */


/* =====================================================
   13. FINAL QUIZ DATA (20 QUESTIONS)
===================================================== */

const finalQuizQuestions = [

    /* VARIABLES (4) */
    {
        question: "Which keyword creates a block-scoped variable?",
        options: ["var", "let", "value", "store"],
        answer: 1
    },
    {
        question: "Which keyword cannot be reassigned?",
        options: ["var", "let", "const", "name"],
        answer: 2
    },
    {
        question: "Which variable name is valid?",
        options: ["1user", "@user", "userName", "my-name"],
        answer: 2
    },
    {
        question: "Variables are used to?",
        options: ["Store values", "Style pages", "Create files", "Add images"],
        answer: 0
    },

    /* DATA TYPES (4) */
    {
        question: "Which type stores text?",
        options: ["Number", "Boolean", "String", "Null"],
        answer: 2
    },
    {
        question: "What is the type of 50?",
        options: ["String", "Number", "Boolean", "Undefined"],
        answer: 1
    },
    {
        question: "true and false belong to which type?",
        options: ["String", "Boolean", "Null", "Number"],
        answer: 1
    },
    {
        question: "Which value represents intentional absence of value?",
        options: ["undefined", "null", "0", "false"],
        answer: 1
    },

    /* OPERATORS (3) */
    {
        question: "Which operator adds numbers?",
        options: ["+", "-", "*", "/"],
        answer: 0
    },
    {
        question: "What is 10 * 3?",
        options: ["13", "30", "20", "40"],
        answer: 1
    },
    {
        question: "Which operator compares values?",
        options: ["==", "+", "/", "*"],
        answer: 0
    },

    /* CONDITIONALS (3) */
    {
        question: "Which statement checks a condition?",
        options: ["for", "while", "if", "return"],
        answer: 2
    },
    {
        question: "What executes when the condition is false?",
        options: ["else", "for", "var", "loop"],
        answer: 0
    },
    {
        question: "Which keyword checks another condition?",
        options: ["next", "elseif", "else if", "repeat"],
        answer: 2
    },

    /* LOOPS (3) */
    {
        question: "Which loop repeats code?",
        options: ["if", "for", "const", "null"],
        answer: 1
    },
    {
        question: "Which loop continues while a condition is true?",
        options: ["if", "while", "return", "let"],
        answer: 1
    },
    {
        question: "Loops help reduce?",
        options: ["Images", "Colors", "Repetition", "Variables"],
        answer: 2
    },

    /* FUNCTIONS (3) */
    {
        question: "A function is a?",
        options: ["Reusable code block", "Variable", "Array", "Loop"],
        answer: 0
    },
    {
        question: "Values passed to a function are called?",
        options: ["Styles", "Arguments", "Tags", "Selectors"],
        answer: 1
    },
    {
        question: "Which keyword sends a value back?",
        options: ["send", "output", "return", "back"],
        answer: 2
    }
];


/* =====================================================
   14. FINAL QUIZ ENGINE
===================================================== */

const finalQuizContainer =
    document.getElementById("finalQuizContainer");

const finalResults =
    document.getElementById("finalResults");

let finalQuestionIndex = 0;
let finalScore = 0;


/*
Purpose:
Start final quiz.

Inputs:
None.

Outputs:
Displays first question.
*/

function initializeFinalQuiz() {

    if (!finalQuizContainer) {
        return;
    }

    finalQuestionIndex = 0;
    finalScore = 0;

    renderFinalQuestion();
}


/*
Purpose:
Display current question.

Outputs:
Question card.
*/

function renderFinalQuestion() {

    const current =
        finalQuizQuestions[
            finalQuestionIndex
        ];

    const progress =
        Math.round(
            (finalQuestionIndex /
                finalQuizQuestions.length) * 100
        );

    finalQuizContainer.innerHTML =
        `
        <div class="final-quiz-container glass">

            <div class="quiz-meta">

                <div class="quiz-counter">
                    Question
                    ${finalQuestionIndex + 1}
                    /
                    ${finalQuizQuestions.length}
                </div>

                <div class="quiz-score-live">
                    Score:
                    ${finalScore}
                </div>

            </div>

            <div class="quiz-progress-wrapper">

                <div class="quiz-progress-bar">

                    <div
                        class="quiz-progress-fill"
                        style="width:${progress}%">
                    </div>

                </div>

            </div>

            <div class="final-question">

                <h3>
                    ${current.question}
                </h3>

            </div>

            <div class="final-options">

                ${generateFinalOptions(
                    current.options,
                    current.answer
                )}

            </div>

        </div>
        `;
}


/*
Purpose:
Generate answer buttons.

Inputs:
Options array.

Outputs:
HTML buttons.
*/

function generateFinalOptions(
    options,
    answer
) {

    let html = "";

    for (let i = 0; i < options.length; i++) {

        html +=
            `
            <button
                class="final-option"
                onclick="checkFinalAnswer(
                    ${i},
                    ${answer}
                )">

                ${options[i]}

            </button>
            `;
    }

    return html;
}


/*
Purpose:
Validate answer.

Inputs:
Selected answer.

Outputs:
Updates score.
*/

function checkFinalAnswer(
    selected,
    correct
) {

    const buttons =
        document.querySelectorAll(
            ".final-option"
        );

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].disabled = true;

        if (i === correct) {

            buttons[i].classList.add(
                "correct"
            );
        }
    }

    if (selected === correct) {

        finalScore++;

    } else {

        buttons[selected].classList.add(
            "incorrect"
        );
    }

    setTimeout(function () {

        finalQuestionIndex++;

        if (
            finalQuestionIndex <
            finalQuizQuestions.length
        ) {

            renderFinalQuestion();

        } else {

            showFinalResults();
        }

    }, 1000);
}


/* =====================================================
   15. RESULTS SCREEN
===================================================== */

/*
Purpose:
Display quiz results.

Outputs:
Results UI.
*/

function showFinalResults() {

    const total =
        finalQuizQuestions.length;

    const percentage =
        Math.round(
            (finalScore / total) * 100
        );

    let performanceClass =
        "performance-improve";

    let performanceText =
        "Needs Improvement";

    if (percentage >= 90) {

        performanceClass =
            "performance-excellent";

        performanceText =
            "Excellent 🎉";

    } else if (percentage >= 70) {

        performanceClass =
            "performance-good";

        performanceText =
            "Good Job 👍";
    }

    finalQuizContainer.style.display =
        "none";

    if (finalResults) {

        finalResults.innerHTML =
            `
            <div class="results-screen active">

                <div class="results-icon">
                    🏆
                </div>

                <h2 class="results-title">
                    Assessment Complete
                </h2>

                <div class="results-score">
                    ${percentage}%
                </div>

                <div class="results-details">

                    <div class="result-stat">

                        <h3>
                            ${finalScore}
                        </h3>

                        <p>
                            Correct Answers
                        </p>

                    </div>

                    <div class="result-stat">

                        <h3>
                            ${total}
                        </h3>

                        <p>
                            Total Questions
                        </p>

                    </div>

                    <div class="result-stat">

                        <h3>
                            ${percentage}%
                        </h3>

                        <p>
                            Score
                        </p>

                    </div>

                </div>

                <div class="
                    performance-message
                    ${performanceClass}
                ">

                    ${performanceText}

                </div>

            </div>
            `;

        showCertificateSection(
            percentage
        );
    }
}


/* =====================================================
   16. CERTIFICATE GENERATOR
===================================================== */

const certificateSection =
    document.getElementById(
        "certificateSection"
    );

let certificateScore = 0;


/*
Purpose:
Show certificate area.

Inputs:
Quiz percentage.

Outputs:
Certificate form.
*/

function showCertificateSection(
    percentage
) {

    certificateScore =
        percentage;

    if (!certificateSection) {
        return;
    }

    certificateSection.classList.add(
        "show"
    );
}


/*
Purpose:
Generate certificate.

Required HTML IDs:

studentName
certificatePreview

Outputs:
Certificate.
*/

function generateCertificate() {

    const studentName =
        document.getElementById(
            "studentName"
        ).value.trim();

    const certificatePreview =
        document.getElementById(
            "certificatePreview"
        );

    if (studentName === "") {

        alert(
            "Please enter your name."
        );

        return;
    }

    certificatePreview.innerHTML =
        `
        <div class="certificate-preview">

            <h2>
                JavaScript Learning Hub
            </h2>

            <h3>
                Certificate of Completion
            </h3>

            <div class="completion-badge">
                ✓
            </div>

            <p>
                This certifies that
            </p>

            <h2 class="certificate-name">
                ${studentName}
            </h2>

            <p>
                has successfully completed
                the JavaScript Fundamentals
                Learning Program.
            </p>

            <p class="certificate-percentage">

                Final Score:
                ${certificateScore}%

            </p>

            <p class="mt-2">

                Congratulations on your
                achievement! 🚀

            </p>

        </div>
        `;
}


/*
Purpose:
Attach event to certificate button.

Required HTML:

<button id="certificateBtn">
Generate Certificate
</button>

*/

const certificateBtn =
    document.getElementById(
        "certificateBtn"
    );

if (certificateBtn) {

    certificateBtn.addEventListener(
        "click",
        generateCertificate
    );
}


/* =====================================================
   AUTO START FINAL QUIZ
===================================================== */

if (document.getElementById("finalQuizContainer")) {
  initializeFinalQuiz();
}


/* =====================================================
   END OF SCRIPT.JS
===================================================== */
