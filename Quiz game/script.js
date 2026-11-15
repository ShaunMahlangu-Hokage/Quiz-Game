const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButon =document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan =document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

//================================================
//Questions
//================================================

const quizQuestions =[
    {
        question:"Nelson is from which country?",
        answers: [
            {text: "South Africa", correct: true},
            {text: "China", correct: false},
            {text: "Orania", correct: false},
            {text: "Mamelodi", correct: false},
        ],
    },
    {
        question:"What's the best country?",
        answers: [
            {text: "USA", correct: false},
            {text: "Mamelodi", correct: true},
            {text: "Australia", correct: false},
            {text: "South Africa", correct: false},
        ],
    },
    {
        question:"What's the 2nd best country?",
        answers: [
            {text: "China", correct: false},
            {text: "Her Heart", correct: true},
            {text: "Ghana", correct: false},
            {text: "Zimbabwe", correct: false},
        ],
    },
    {
        question:"How many legs does do Africans men have?",
        answers: [
            {text: "Two", correct: false},
            {text: "Eight", correct: false},
            {text: "Three", correct: true},
            {text: "Four", correct: false},
        ],
    },
]