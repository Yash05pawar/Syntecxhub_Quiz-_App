// Quiz Questions
let questions = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: 3
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Central Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets",
            "Computer Style Sheets"
        ],
        answer: 1
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Preprocessor",
            "Hyper Text Markup Language",
            "Hyper Text Multiple Language",
            "Hyper Tool Multi Language"
        ],
        answer: 1
    },
    {
        question: "What year was JavaScript created?",
        options: ["1995", "2000", "1989", "1999"],
        answer: 0
    }
];

// Randomize questions
questions = questions.sort(() => Math.random() - 0.5);

let currentQuestion = 0;
let score = 0;
let totalQuestions = questions.length;

// Select DOM
const questionBox = document.getElementById("question-box");
const questionText = document.getElementById("question");
const optionsBox = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const result = document.getElementById("result");
const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highscore");
const restartBtn = document.getElementById("restart-btn");
const progress = document.getElementById("progress");

// Load Question
function loadQuestion() {
    let q = questions[currentQuestion];
    questionText.textContent = q.question;

    // Update progress bar
    progress.style.width = ((currentQuestion + 1) / totalQuestions) * 100 + "%";

    optionsBox.innerHTML = "";
    q.options.forEach((option, index) => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.textContent = option;

        div.onclick = () => {
            document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
            div.classList.add("selected");
        };

        optionsBox.appendChild(div);
    });

    if (currentQuestion === totalQuestions - 1) {
        nextBtn.style.display = "none";
        submitBtn.style.display = "block";
    }
}

function checkAnswer() {
    let selected = document.querySelector(".option.selected");
    if (selected) {
        let index = [...optionsBox.children].indexOf(selected);
        if (index === questions[currentQuestion].answer) {
            score++;
        }
    }
}

nextBtn.onclick = () => {
    checkAnswer();
    currentQuestion++;
    loadQuestion();
};

submitBtn.onclick = () => {
    checkAnswer();
    showResult();
};

function showResult() {
    questionBox.style.display = "none";
    nextBtn.style.display = "none";
    submitBtn.style.display = "none";
    result.classList.remove("hidden");

    scoreText.textContent = `${score} / ${totalQuestions}`;

    // High score
    let highScore = localStorage.getItem("quizHighScore") || 0;
    if (score > highScore) {
        localStorage.setItem("quizHighScore", score);
        highScore = score;
    }

    highScoreText.textContent = highScore;
}

restartBtn.onclick = () => {
    location.reload(); // simple restart
};

// Start quiz
loadQuestion();
