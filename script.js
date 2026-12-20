const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: 1
    },
    {
        question: "Which language makes web pages interactive?",
        options: ["CSS", "HTML", "JavaScript", "SQL"],
        answer: 2
    },
    {
        question: "Which tag is used for a paragraph?",
        options: ["<h1>", "<p>", "<div>", "<br>"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "#", "//", "**"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

document.getElementById("start-btn").addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
document.getElementById("restart-btn").addEventListener("click", restartQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    showQuestion();
}

function showQuestion() {
    nextButton.classList.add("hide");
    questionElement.textContent =
        questions[currentQuestion].question;

    optionsElement.innerHTML = "";

    questions[currentQuestion].options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;

        button.addEventListener("click", () => checkAnswer(index, button));

        optionsElement.appendChild(button);
    });
}

function checkAnswer(selectedIndex, selectedButton) {
    const correctAnswer = questions[currentQuestion].answer;
    const allButtons = optionsElement.querySelectorAll("button");

    allButtons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === correctAnswer) {
        score++;
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("wrong");
        allButtons[correctAnswer].classList.add("correct");
    }

    nextButton.classList.remove("hide");
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    scoreElement.textContent =
        "Your Score: " + score + " / " + questions.length;
}

function restartQuiz() {
    startQuiz();
}