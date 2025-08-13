const coinAudio = new Audio(
  "https://vgmsite.com/soundtracks/super-mario-bros/jyqvsmxg/01%20Coin.mp3"
);

function checkAnswer(selectedOption) {
  const correctAnswer = questions[currentQuestionIndex].answer;
  if (selectedOption === correctAnswer) {
    score++;
    // Play coin sound for correct answer
    coinAudio.currentTime = 0;
    coinAudio.play();
  }
  currentQuestionIndex++;
  scoreText.textContent = `Score: ${score}`;
  loadQuestion();
}

const questions = [
  {
    question:
      "Which of these classic arcade games was released in 1980 and features a yellow, circular protagonist who navigates a maze while eating dots and avoiding ghosts?",
    options: ["Donkey Kong", "Galaga", "Space Invaders", "Pac-Man"],
    answer: "Pac-Man",
  },
  {
    question:
      "What groundbreaking 1980s puzzle game, created by Russian software engineer Alexey Pajitnov, involves arranging falling geometric shapes to clear lines?",
    options: ["Arkanoid", "Tetris", "Bubble Bobble", "Snake"],
    answer: "Tetris",
  },
  {
    question:
      "Released in 1985 for the Nintendo Entertainment System (NES), this platformer introduced an iconic Italian plumber who embarks on a quest to rescue Princess Peach from the villainous Bowser. What is its name?",
    options: [
      "Metroid",
      "The Legend of Zelda",
      "Super Mario Bros",
      "Castlevania",
    ],
    answer: "Super Mario Bros",
  },
];

let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const scoreText = document.getElementById("score-text");
const progressBar = document.getElementById("progress-bar");
const quizContent = document.getElementById("quiz-content");
const resultsContainer = document.getElementById("results-container");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  if (currentQuestionIndex >= questions.length) {
    showResults();
    return;
  }

  const currentQuestion = questions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(option));
    optionsContainer.appendChild(button);
  });

  updateProgress();
}

function checkAnswer(selectedOption) {
  const correctAnswer = questions[currentQuestionIndex].answer;
  if (selectedOption === correctAnswer) {
    score++;
  }
  currentQuestionIndex++;
  scoreText.textContent = `Score: ${score}`;
  loadQuestion();
}

function updateProgress() {
  const progressPercentage = (currentQuestionIndex / questions.length) * 100;
  progressBar.style.width = `${progressPercentage}%`;
}

function showResults() {
  quizContent.style.display = "none";
  resultsContainer.style.display = "block";
  finalScore.textContent = `Your final score is ${score} out of ${questions.length}.`;
}

restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  scoreText.textContent = `Score: 0`;
  quizContent.style.display = "block";
  resultsContainer.style.display = "none";
  loadQuestion();
});

// Initial load
loadQuestion();
