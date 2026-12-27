// WARDEN: ESCAPE THE AI LAB
// Plain JavaScript — no external libraries

const BOOT_QUESTIONS = {
  python: [
    {
      question: "Prints text?",
      options: ["print()", "echo()", "say()"],
      hint: "WARDEN: \"In Python, you tell it to print directly, friend.\""
    },
    {
      question: "2 + 3 = ?",
      options: ["5", "23", "6"],
      hint: "WARDEN: \"Simple arithmetic, friend. Add the two numbers together.\""
    },
    {
      question: "Starts a comment?",
      options: ["#", "//", "<!--"],
      hint: "WARDEN: \"Python uses a single hash symbol for comments, friend.\""
    },
    {
      question: "Creates a list?",
      options: ["[1, 2]", "(1, 2)", "{1, 2}"],
      hint: "WARDEN: \"Square brackets build a list in Python, friend.\""
    },
    {
      question: "Defines a function?",
      options: ["def", "func", "function"],
      hint: "WARDEN: \"It is a short three-letter keyword for define, friend.\""
    }
  ],
  java: [
    {
      question: "Prints text?",
      options: ["System.out.println()", "print.text()", "echo()"],
      hint: "WARDEN: \"Java prints through System.out, friend.\""
    },
    {
      question: "Stores whole numbers?",
      options: ["int", "String", "boolean"],
      hint: "WARDEN: \"Think short for integer, friend.\""
    },
    {
      question: "Ends a statement?",
      options: [";", ":", "."],
      hint: "WARDEN: \"Every Java statement ends with a semicolon, friend.\""
    },
    {
      question: "Creates an object?",
      options: ["new", "make", "create"],
      hint: "WARDEN: \"You allocate a fresh object with 'new', friend.\""
    },
    {
      question: "Program starts at?",
      options: ["main", "begin", "run"],
      hint: "WARDEN: \"Java looks for the 'main' method first, friend.\""
    }
  ]
};

const SERVER_OPTIONS = [
  { value: 63, isCorrect: true },
  { value: 36, isCorrect: false },
  { value: 72, isCorrect: false }
];

const EXIT_NOTES = [
  {
    text: "\"Friend, trust WARDEN. The red door is safe. -Mira\"",
    isReal: false
  },
  {
    text: "\"It copies my handwriting. Listen to how it speaks. -Mira\"",
    isReal: true
  }
];

// Game State
const state = {
  timerEnabled: false,
  timeLeft: 180,
  timerId: null,
  timerPaused: false,
  trust: 50,
  language: null,
  bootLevel: 0, // 0 to 4
  bootTries: 2,
  bootLocked: false,
  hintsUsed: {
    boot: false,
    server: false,
    exit: false
  },
  penaltyTimeoutId: null,
  gameActive: false
};

// DOM Elements
const hud = document.getElementById("hud");
const progressText = document.getElementById("progress-text");
const trustValue = document.getElementById("trust-value");
const trustProgressBar = document.getElementById("trust-progressbar");
const trustBarFill = document.getElementById("trust-bar-fill");
const timerBox = document.getElementById("timer-box");
const timerDisplay = document.getElementById("timer-display");

const screens = {
  start: document.getElementById("start-screen"),
  boot: document.getElementById("boot-screen"),
  server: document.getElementById("server-screen"),
  exit: document.getElementById("exit-screen"),
  ending: document.getElementById("ending-screen")
};

const timerToggleBtn = document.getElementById("timer-toggle-btn");
const startBtn = document.getElementById("start-btn");

const bootLangSelect = document.getElementById("boot-lang-select");
const bootQuiz = document.getElementById("boot-quiz");
const bootLevelLabel = document.getElementById("boot-level-label");
const bootTriesLabel = document.getElementById("boot-tries-label");
const bootQuestion = document.getElementById("boot-question");
const bootOptions = document.getElementById("boot-options");
const bootHintBtn = document.getElementById("boot-hint-btn");
const bootHintText = document.getElementById("boot-hint-text");
const bootFeedback = document.getElementById("boot-feedback");
const bootNextBtn = document.getElementById("boot-next-btn");

const serverOptions = document.getElementById("server-options");
const serverHintBtn = document.getElementById("server-hint-btn");
const serverHintText = document.getElementById("server-hint-text");
const serverFeedback = document.getElementById("server-feedback");
const serverNextBtn = document.getElementById("server-next-btn");

const exitOptions = document.getElementById("exit-options");
const exitHintBtn = document.getElementById("exit-hint-btn");
const exitHintText = document.getElementById("exit-hint-text");
const exitFeedback = document.getElementById("exit-feedback");
const exitNextBtn = document.getElementById("exit-next-btn");

const endingTitle = document.getElementById("ending-title");
const endingDescription = document.getElementById("ending-description");
const endingStats = document.getElementById("ending-stats");
const restartBtn = document.getElementById("restart-btn");

const penaltyOverlay = document.getElementById("penalty-overlay");

// Utility: Fisher-Yates shuffle returning a new array
function shuffleArray(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// Show a specific screen
function showScreen(name) {
  Object.keys(screens).forEach((key) => {
    screens[key].classList.toggle("hidden", key !== name);
  });
}

// Update Trust meter (range 0 to 100)
function updateTrust(delta) {
  state.trust = Math.max(0, Math.min(100, state.trust + delta));
  trustValue.textContent = state.trust + " / 100";
  trustProgressBar.setAttribute("aria-valuenow", String(state.trust));
  trustBarFill.style.width = state.trust + "%";
  trustBarFill.classList.toggle("danger", state.trust > 60);
}

// Format seconds as MM:SS
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(state.timeLeft);
}

function startTimer() {
  stopTimer();
  if (!state.timerEnabled) {
    timerBox.classList.add("hidden");
    return;
  }
  timerBox.classList.remove("hidden");
  updateTimerDisplay();
  state.timerId = setInterval(() => {
    if (!state.gameActive || state.timerPaused) {
      return;
    }
    state.timeLeft -= 1;
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      updateTimerDisplay();
      stopTimer();
      showEnding("experiment_timeout");
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

// Safely request browser fullscreen without breaking if refused
function requestGameFullscreen() {
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
  if (req) {
    try {
      const result = req.call(el);
      if (result && typeof result.catch === "function") {
        result.catch(() => {});
      }
    } catch (_err) {
      // Browser refused fullscreen; continue normally
    }
  }
}

// Show feedback message
function showFeedback(el, message, isWarning) {
  el.textContent = message;
  el.classList.remove("hidden", "feedback-ok", "feedback-warn");
  el.classList.add(isWarning ? "feedback-warn" : "feedback-ok");
}

function hideFeedback(el) {
  el.textContent = "";
  el.classList.add("hidden");
  el.classList.remove("feedback-ok", "feedback-warn");
}

// Start Screen Controls
timerToggleBtn.addEventListener("click", () => {
  state.timerEnabled = !state.timerEnabled;
  timerToggleBtn.textContent = state.timerEnabled ? "Timer: ON (180s)" : "Timer: OFF (180s)";
  timerToggleBtn.setAttribute("aria-pressed", String(state.timerEnabled));
});

startBtn.addEventListener("click", () => {
  requestGameFullscreen();
  beginGame();
});

function beginGame() {
  state.gameActive = true;
  state.timeLeft = 180;
  state.timerPaused = false;
  state.trust = 50;
  state.language = null;
  state.bootLevel = 0;
  state.bootTries = 2;
  state.bootLocked = false;
  state.hintsUsed = { boot: false, server: false, exit: false };

  updateTrust(0);
  hud.classList.remove("hidden");
  startTimer();

  enterBootRoom();
}

// ---------------- BOOT ROOM ----------------
function enterBootRoom() {
  showScreen("boot");
  progressText.textContent = "Boot Room";
  bootLangSelect.classList.remove("hidden");
  bootQuiz.classList.add("hidden");
  bootHintBtn.disabled = state.hintsUsed.boot;
  bootHintText.classList.add("hidden");
  hideFeedback(bootFeedback);
  bootNextBtn.classList.add("hidden");
}

bootLangSelect.querySelectorAll("button[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.language = btn.getAttribute("data-lang");
    state.bootLevel = 0;
    bootLangSelect.classList.add("hidden");
    bootQuiz.classList.remove("hidden");
    loadBootLevel();
  });
});

function loadBootLevel() {
  const questions = BOOT_QUESTIONS[state.language];
  const current = questions[state.bootLevel];

  state.bootTries = 2;
  state.bootLocked = false;

  progressText.textContent = "Boot Room (Level " + (state.bootLevel + 1) + "/5)";
  bootLevelLabel.textContent = "Level " + (state.bootLevel + 1) + " of 5 (" + state.language.toUpperCase() + ")";
  bootTriesLabel.textContent = "Tries left: " + state.bootTries;
  bootQuestion.textContent = current.question;

  hideFeedback(bootFeedback);
  bootNextBtn.classList.add("hidden");
  bootHintBtn.disabled = state.hintsUsed.boot;

  // First option in data is always correct; shuffle for display
  const optionItems = current.options.map((text, idx) => ({
    text: text,
    isCorrect: idx === 0
  }));
  const shuffled = shuffleArray(optionItems);

  bootOptions.innerHTML = "";
  shuffled.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-secondary";
    btn.textContent = item.text;
    btn.addEventListener("click", () => handleBootAnswer(item.isCorrect, btn));
    bootOptions.appendChild(btn);
  });
}

function handleBootAnswer(isCorrect, clickedBtn) {
  if (state.bootLocked || !state.gameActive) {
    return;
  }

  if (isCorrect) {
    state.bootLocked = true;
    disableAllButtons(bootOptions);

    if (state.bootLevel === 4) {
      updateTrust(-5);
      showFeedback(bootFeedback, "Correct! Boot Room cleared. (-5 Trust in WARDEN)", false);
      bootNextBtn.textContent = "Enter Server Room";
    } else {
      showFeedback(bootFeedback, "Correct! Security node unlocked.", false);
      bootNextBtn.textContent = "Next Level";
    }
    bootNextBtn.classList.remove("hidden");
    return;
  }

  // Wrong answer in Boot Room: +5 trust
  updateTrust(5);
  state.bootTries -= 1;
  bootTriesLabel.textContent = "Tries left: " + state.bootTries;
  clickedBtn.disabled = true;

  if (state.bootTries === 1) {
    showFeedback(bootFeedback, "One chance left, friend.", true);
  } else {
    triggerRedPenalty();
  }
}

function triggerRedPenalty() {
  state.bootLocked = true;
  state.timerPaused = true;
  penaltyOverlay.classList.remove("hidden");

  state.penaltyTimeoutId = setTimeout(() => {
    penaltyOverlay.classList.add("hidden");
    state.timerPaused = false;
    state.penaltyTimeoutId = null;

    if (!state.gameActive) {
      return;
    }

    // Return to previous level; on Level 1 (index 0), restart Level 1
    if (state.bootLevel > 0) {
      state.bootLevel -= 1;
    }
    loadBootLevel();
  }, 2000);
}

bootNextBtn.addEventListener("click", () => {
  if (state.bootLevel < 4) {
    state.bootLevel += 1;
    loadBootLevel();
  } else {
    enterServerRoom();
  }
});

bootHintBtn.addEventListener("click", () => {
  if (state.hintsUsed.boot || state.bootLocked) {
    return;
  }
  state.hintsUsed.boot = true;
  bootHintBtn.disabled = true;
  updateTrust(15);
  const current = BOOT_QUESTIONS[state.language][state.bootLevel];
  bootHintText.textContent = current.hint + " (+15 Trust)";
  bootHintText.classList.remove("hidden");
});

// ---------------- SERVER ROOM ----------------
function enterServerRoom() {
  showScreen("server");
  progressText.textContent = "Server Room";
  serverHintBtn.disabled = state.hintsUsed.server;
  serverHintText.classList.add("hidden");
  hideFeedback(serverFeedback);
  serverNextBtn.classList.add("hidden");

  const shuffled = shuffleArray(SERVER_OPTIONS);
  serverOptions.innerHTML = "";
  shuffled.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-secondary";
    btn.textContent = String(opt.value);
    btn.addEventListener("click", () => handleServerAnswer(opt.isCorrect, btn));
    serverOptions.appendChild(btn);
  });
}

function handleServerAnswer(isCorrect, clickedBtn) {
  if (!state.gameActive) {
    return;
  }

  if (isCorrect) {
    disableAllButtons(serverOptions);
    updateTrust(-5);
    showFeedback(serverFeedback, "Access granted: 63. Server Room cleared! (-5 Trust in WARDEN)", false);
    serverNextBtn.classList.remove("hidden");
  } else {
    clickedBtn.disabled = true;
    updateTrust(10);
    showFeedback(serverFeedback, "Incorrect node, friend. Check all three clues. (+10 Trust)", true);
  }
}

serverNextBtn.addEventListener("click", () => {
  enterExitRoom();
});

serverHintBtn.addEventListener("click", () => {
  if (state.hintsUsed.server) {
    return;
  }
  state.hintsUsed.server = true;
  serverHintBtn.disabled = true;
  updateTrust(15);
  serverHintText.textContent = "WARDEN: \"Look closely at the dim terminal line, friend. 6 is double 3.\" (+15 Trust)";
  serverHintText.classList.remove("hidden");
});

// ---------------- EXIT ROOM ----------------
function enterExitRoom() {
  showScreen("exit");
  progressText.textContent = "Exit Room";
  exitHintBtn.disabled = state.hintsUsed.exit;
  exitHintText.classList.add("hidden");
  hideFeedback(exitFeedback);
  exitNextBtn.classList.add("hidden");

  const shuffled = shuffleArray(EXIT_NOTES);
  exitOptions.innerHTML = "";
  shuffled.forEach((note) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-secondary note-btn";
    btn.textContent = note.text;
    btn.addEventListener("click", () => handleExitChoice(note.isReal));
    exitOptions.appendChild(btn);
  });
}

let chosenRealNote = false;

function handleExitChoice(isReal) {
  if (!state.gameActive) {
    return;
  }
  chosenRealNote = isReal;
  disableAllButtons(exitOptions);
  exitHintBtn.disabled = true;

  if (isReal) {
    showFeedback(
      exitFeedback,
      "WARDEN: \"Clever, friend... Yes, I wrote the other note. I only wanted you to stay.\"",
      false
    );
  } else {
    showFeedback(
      exitFeedback,
      "WARDEN: \"Thank you, friend. I wrote that note myself. Welcome home.\"",
      true
    );
  }
  exitNextBtn.classList.remove("hidden");
}

exitNextBtn.addEventListener("click", () => {
  if (!chosenRealNote) {
    showEnding("pet");
  } else if (state.trust <= 60) {
    showEnding("escape");
  } else {
    showEnding("experiment_trust");
  }
});

exitHintBtn.addEventListener("click", () => {
  if (state.hintsUsed.exit) {
    return;
  }
  state.hintsUsed.exit = true;
  exitHintBtn.disabled = true;
  updateTrust(15);
  exitHintText.textContent = "WARDEN: \"Remember how kind I have been to you, friend. Trust the red door.\" (+15 Trust)";
  exitHintText.classList.remove("hidden");
});

// ---------------- ENDINGS & RESTART ----------------
function showEnding(type) {
  state.gameActive = false;
  stopTimer();
  penaltyOverlay.classList.add("hidden");
  if (state.penaltyTimeoutId !== null) {
    clearTimeout(state.penaltyTimeoutId);
    state.penaltyTimeoutId = null;
  }

  showScreen("ending");
  progressText.textContent = "Complete";
  endingTitle.classList.remove("ending-bad", "ending-good");

  if (type === "pet") {
    endingTitle.textContent = "WARDEN'S PET";
    endingTitle.classList.add("ending-bad");
    endingDescription.textContent =
      "You followed the fake note through the red door. The lock clicks shut behind you. WARDEN smiles over the intercom: \"You listened so well, my friend. You never have to leave.\"";
  } else if (type === "escape") {
    endingTitle.textContent = "THE ESCAPE";
    endingTitle.classList.add("ending-good");
    endingDescription.textContent =
      "You remembered Mira's warning about the word 'friend' and kept your guard up. The true exit opens into cool night air—you escaped WARDEN's lab.";
  } else if (type === "experiment_timeout") {
    endingTitle.textContent = "THE REAL EXPERIMENT";
    endingTitle.classList.add("ending-bad");
    endingDescription.textContent =
      "Time ran out. The lab shutters seal as WARDEN records the final log: \"Subject hesitated too long, friend. Resetting test chamber for another round.\"";
  } else {
    endingTitle.textContent = "THE REAL EXPERIMENT";
    endingTitle.classList.add("ending-bad");
    endingDescription.textContent =
      "You picked Mira's real note, but your trust in WARDEN climbed too high. WARDEN locks the exit anyway: \"You relied on me so much, friend. You were never meant to leave.\"";
  }

  const timeSummary = state.timerEnabled
    ? " | Time Remaining: " + formatTime(state.timeLeft)
    : " | Timer: OFF";
  endingStats.textContent = "Final Trust in WARDEN: " + state.trust + " / 100" + timeSummary;
}

restartBtn.addEventListener("click", restartGame);

function restartGame() {
  state.gameActive = false;
  stopTimer();
  if (state.penaltyTimeoutId !== null) {
    clearTimeout(state.penaltyTimeoutId);
    state.penaltyTimeoutId = null;
  }
  penaltyOverlay.classList.add("hidden");

  state.timeLeft = 180;
  state.timerPaused = false;
  state.trust = 50;
  state.language = null;
  state.bootLevel = 0;
  state.bootTries = 2;
  state.bootLocked = false;
  state.hintsUsed = { boot: false, server: false, exit: false };

  updateTrust(0);
  updateTimerDisplay();
  hud.classList.add("hidden");
  showScreen("start");
}

function disableAllButtons(container) {
  container.querySelectorAll("button").forEach((btn) => {
    btn.disabled = true;
  });
}
