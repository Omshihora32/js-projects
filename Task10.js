// ====== DOM ELEMENTS ======
const quizCard    = document.querySelector(".quiz-card");
const resultCard  = document.querySelector(".result-card");
const progressFill = document.querySelector(".progress-fill");
const prevBtn     = document.querySelector(".btn.secondary");
const nextBtn     = document.querySelector(".btn.primary");
const scoreText   = document.querySelector(".score");
const restartBtn  = document.querySelector("#Restart");
const quizBody    = document.querySelector(".quiz-body");

// ====== STATE ======
let currentIndex = 0;
let progress     = 0; // 0–100
let Ans          = {}; // { index: selectedAnswer }
const TOTAL_QUESTIONS = 5;

// localStorage key for answers
const LS_KEY = "quiz_answers_state"; 
// structure: { [index]: { selected_option, right_option, wrong_options: [..] } }

// ====== DATA ======
const quizData = [
  {
    Q: "What does HTML stand for?",
    OP1: "Hyper Text Markup Language",
    OP2: "High Text Machine Language",
    OP3: "Hyperlinks and Text Markup Language",
    OP4: "Home Tool Markup Language",
    ANS: "Hyper Text Markup Language"
  },
  {
    Q: "Which language is used for styling web pages?",
    OP1: "HTML",
    OP2: "JQuery",
    OP3: "CSS",
    OP4: "XML",
    ANS: "CSS"
  },
  {
    Q: "Which JavaScript method is used to select an element by ID?",
    OP1: "querySelector()",
    OP2: "getElementById()",
    OP3: "getElementsByClassName()",
    OP4: "getElementsByTagName()",
    ANS: "getElementById()"
  },
  {
    Q: "Which symbol is used for single-line comments in JavaScript?",
    OP1: "",
    OP2: "/* */",
    OP3: "//",
    OP4: "#",
    ANS: "//"
  },
  {
    Q: "Which data structure stores values in key-value pairs?",
    OP1: "Array",
    OP2: "Object",
    OP3: "Set",
    OP4: "Map",
    ANS: "Object"
  }
];

// ====== LOCAL STORAGE HELPERS ======
function loadState() {
  const raw = localStorage.getItem(LS_KEY);
  return raw ? JSON.parse(raw) : {};
}

function saveState(state) {
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}

function saveQuestionState(index, payload) {
  const state = loadState();
  state[index] = payload;
  saveState(state);
}

function getQuestionState(index) {
  const state = loadState();
  return state[index] || null;
}

// ====== RENDERING ======
function renderQuestion(index) {
  quizBody.innerHTML = "";

  const obj = quizData[index];

  // Question
  const questionEl = document.createElement("h2");
  questionEl.className = "question-text";
  questionEl.textContent = obj.Q;

  // Options
  const optionsList = document.createElement("ul");
  optionsList.className = "options";

  const options = [obj.OP1, obj.OP2, obj.OP3, obj.OP4];

  options.forEach(optionText => {
    const li = document.createElement("li");
    li.className = "option";
    li.textContent = optionText;
    optionsList.appendChild(li);
  });

  quizBody.appendChild(questionEl);
  quizBody.appendChild(optionsList);

  // Restore state if available
  const saved = getQuestionState(index);
  if (saved && saved.selected_option) {
    applyOptionStateFromStorage(index, saved);
  }
}

// Apply classes based on stored state
function applyOptionStateFromStorage(index, saved) {
  const allOptions = quizBody.querySelectorAll("ul.options > li.option");
  allOptions.forEach(li => {
    li.classList.remove("selected", "correct", "wrong");
    const text = li.textContent;

    if (text === saved.selected_option) {
      li.classList.add("selected");
    }
    if (text === saved.right_option) {
      li.classList.add("correct");
    } else if (saved.wrong_options.includes(text)) {
      li.classList.add("wrong");
    }
  });
}

// ====== NAVIGATION & PROGRESS ======
function updateProgress() {
  progress = ((currentIndex) / TOTAL_QUESTIONS) * 100;
  progressFill.style.width = `${progress}%`;
}

function showQuestionScreen() {
  resultCard.style.display = "none";
  quizCard.style.display = "block";
}

function showResultScreen() {
  quizCard.style.display = "none";
  resultCard.style.display = "flex";
  scoreText.textContent = `${Object.keys(Ans).length} / ${TOTAL_QUESTIONS}`;
}

function updateButtons() {
  // Prev visibility
  if (currentIndex === 0) {
    prevBtn.style.display = "none";
  } else {
    prevBtn.style.display = "initial";
  }

  // Next/Result label
  if (currentIndex === TOTAL_QUESTIONS - 1) {
    nextBtn.textContent = "Result";
  } else {
    nextBtn.textContent = "Next";
  }
}

function goToQuestion(index) {
  currentIndex = index;
  showQuestionScreen();
  renderQuestion(currentIndex);
  updateProgress();
  updateButtons();
}

// ====== OPTION CLICK HANDLING ======
quizBody.addEventListener("click", function (e) {
  if (e.target.nodeName !== "LI") return;

  const allOptions = quizBody.querySelectorAll("ul.options > li.option");
  const current = quizData[currentIndex];

  // Clear previous visual state
  allOptions.forEach(li => {
    li.classList.remove("selected", "correct", "wrong");
  });

  // Mark selected
  const clicked = e.target;
  clicked.classList.add("selected");

  const selectedText = clicked.textContent;
  const right = current.ANS;
  const wrongOptions = [];

  if (selectedText === right) {
    clicked.classList.add("correct");
    Ans[currentIndex] = selectedText;
  } else {
    clicked.classList.add("wrong");
    delete Ans[currentIndex];
  }

  // Reveal correct and wrong
  allOptions.forEach(li => {
    const text = li.textContent;
    if (text === right) {
      li.classList.add("correct");
    } else if (text !== selectedText) {
      li.classList.add("wrong");
      wrongOptions.push(text);
    }
  });

  // Save state in localStorage
  saveQuestionState(currentIndex, {
    selected_option: selectedText,
    right_option: right,
    wrong_options: wrongOptions
  });
});

// ====== NEXT BUTTON (with selected check) ======
nextBtn.addEventListener("click", function () {
  // Check if an option is selected (Issue 2)
  const selectedOption = quizBody.querySelector("ul.options > li.option.selected");
  if (currentIndex < TOTAL_QUESTIONS && !selectedOption) {
    alert("Please select an option before continuing.");
    return;
  }

  if (currentIndex === TOTAL_QUESTIONS - 1) {
    // Last question -> show result
    updateProgress();
    showResultScreen();
    return;
  }

  // Go to next question
  goToQuestion(currentIndex + 1);
});

// ====== PREVIOUS BUTTON (restore from localStorage) ======
prevBtn.addEventListener("click", function () {
  if (currentIndex === 0) return;
  goToQuestion(currentIndex - 1);
});

// ====== RESTART BUTTON ======
restartBtn.addEventListener("click", function () {
  currentIndex = 0;
  progress = 0;
  Ans = {};
  localStorage.removeItem(LS_KEY);

  prevBtn.style.display = "none";
  goToQuestion(0);
});

// ====== INITIALIZE ======
(function init() {
  prevBtn.style.display = "none";
  goToQuestion(0);
})();
