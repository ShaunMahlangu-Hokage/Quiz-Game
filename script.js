const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

//================================================
// Questions
//================================================

const quizQuestions = [
    {
        question: "Nelson is from which country?",
        answers: [
            { text: "South Africa", correct: true },
            { text: "China", correct: false },
            { text: "Orania", correct: false },
            { text: "Mamelodi", correct: false },
        ],
    },
    {
        question: "What's the country with the most Kangaroos?",
        answers: [
            { text: "USA", correct: false },
            { text: "Mamelodi", correct: false },
            { text: "Australia", correct: true },
            { text: "South Africa", correct: false },
        ],
    },
    {
        question: "Which country is Robert Mugabe from?",
        answers: [
            { text: "China", correct: false },
            { text: "Her Heart", correct: false },
            { text: "Ghana", correct: false },
            { text: "Zimbabwe", correct: true },
        ],
    },
    {
        question: "How many legs do African men have?",
        answers: [
            { text: "Two", correct: false },
            { text: "Eight", correct: false },
            { text: "Three", correct: true },
            { text: "Four", correct: false },
        ],
    },
];

// Quiz State Vars
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event Listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;
    progressBar.style.width = "0%";
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    showQuestion();
}

function showQuestion() {
    answerDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";
    questionText.textContent = currentQuestion.question;

    answersContainer.innerHTML = "";
    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");
        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);
        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    if (answerDisabled) return;
    answerDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

function showResult() {
    progressBar.style.width = "100%";
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent = score;
    const percentage = (score / quizQuestions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = "You're amazing!";
    } else if (percentage >= 80) {
        resultMessage.textContent = "Well done!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "Good effort!";
    } else {
        resultMessage.textContent = "Better luck next time!";
    }
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    startQuiz();
}