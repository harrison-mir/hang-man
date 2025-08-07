const words = ["Empire", "Sin", "Fear", "You loser", "War", "background", "border", "document"];
const backgroundImages = [
  "0.png",
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
];

let selectedWord = "";
let hiddenWord = [];
let errors = 0;
let maxErrors = 7;
let score = 0;

const wordDisplay = document.getElementById("wordDisplay");
const keyboard = document.getElementById("keyboard");
const hangmanImg = document.getElementById("hangmanImg");
const result = document.getElementById("result");
const restartBtn = document.getElementById("restart");
const scoreDisplay = document.getElementById("score");
const errorDisplay = document.getElementById("fails");

function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)].toUpperCase();
}

function initGame() {
  selectedWord = getRandomWord();
  hiddenWord = selectedWord.split("").map((char) => (char === " " ? " " : "_"));
  errors = 0;
  updateDisplay();
  generateKeyboard();
  result.textContent = "";
  hangmanImg.style.backgroundPosition = `0px`;
  errorDisplay.textContent = errors;
}

function updateDisplay() {
  wordDisplay.textContent = hiddenWord.join(" ");
}

function generateKeyboard() {
  const keys = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  keyboard.innerHTML = "";

  for (let char of keys) {
    const button = document.createElement("button");
    button.textContent = char;
    button.className = "key";
    button.addEventListener("click", () => handleGuess(char, button));
    keyboard.appendChild(button);
  }
}

function handleGuess(letter, button) {
  button.disabled = true;

  if (selectedWord.includes(letter)) {
    selectedWord.split("").forEach((char, idx) => {
      if (char === letter) {
        hiddenWord[idx] = letter;
        score++;
      }
    });

    updateDisplay();
    scoreDisplay.textContent = score;

    if (!hiddenWord.includes("_")) {
      result.textContent = "You Win!";
      disableAllKeys();
      score += 10;
    }
  } else {
    errors++;
    errorDisplay.textContent = errors;

    hangmanImg.style.backgroundImage = `url(./images/${backgroundImages[errors]})`;

    if (errors === maxErrors) {
      result.textContent = `You Lose! Get better noob! The word was: "${selectedWord}"`;
      revealAnswer();
      disableAllKeys();
    }
  }
}

function disableAllKeys() {
  const keys = document.querySelectorAll(".key");
  keys.forEach((btn) => (btn.disabled = true));
}

function revealAnswer() {
  hiddenWord = selectedWord.split("");
  updateDisplay();
}

restartBtn.addEventListener("click", () => {
  initGame();
  score = 0;
  scoreDisplay.textContent = score;
});

initGame();
