
const readline = require("readline");

// Create interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// array of objects with questions and annswers
const questions = [
  {
    question: "What is 5 * 130?",
    options: ["A. 600", "B. 650", "C. 750 "],
    answer: "B"
  },
  {
    question: "What is the largest animal?",
    options: ["A. Blue whale", "B. Elephant", "C. Dolphin"],
    answer: "A"
  },
  {
    question: "What is the hardest element?",
    options: ["A. Titanium", "B. Steel", "C. Diamond"],
    answer: "C"
  }
];


let currentIndex = 0;
let score = 0;
let timeUp = false;


// start game
function initiateGame() {
  console.log("Welcome to the Trivia Game!");
  console.log("You are being timed. Answer the questions before you run out of time. Good luck!");
 
  startTimer(30000); 
  triviaQuestions();
}

// time check
function startTimer(duration) {
  setTimeout(() => {
    timeUp = true;
    console.log("Time's up!");
    endGame();
  }, duration);
}


function triviaQuestions() {
  // Stop if time is up
  if (timeUp) return;

  // End if no more questions
  if (currentIndex >= questions.length) {
    endGame();
    return;
  }

  const currentQuestion = questions[currentIndex];

  console.log(`Question ${currentIndex + 1}:`);
  console.log(currentQuestion.question);


  currentQuestion.options.forEach(option => console.log(option));

  rl.question("Your answer (A, B, C): ", (input) => {
    checkAnswer(input, currentQuestion.answer);
  });
}


function checkAnswer(userInput, correctAnswer) {
  if (timeUp) return;

  const answer = userInput.trim().toUpperCase();

  if (answer === correctAnswer) {
    console.log("Correct!");
    // add score points
    score++;
  } else {
    console.log(`Incorrect! Correct answer was ${correctAnswer}`);
  }

  currentIndex++;
    triviaQuestions();

}

// end game
function endGame() {

  console.log("Game Over!!");
  console.log(`Your Score: ${score}/${questions.length}`);


  const results = questions.map((q, index) => {
    return `Q${index + 1}: ${q.question}`;
  });

  console.log("Questions you attempted:");
  results.forEach(r => console.log(r));

  const percentage = ((score / questions.length) * 100).toFixed(2);
  console.log(`Score Percentage: ${percentage}%`);


  rl.close();
}

// start the game
initiateGame();