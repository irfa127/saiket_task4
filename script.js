const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language",
            "Hyper Text Machine Language"
        ],
        correctAnswer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: [
            "HTML",
            "JQuery",
            "CSS",
            "XML"
        ],
        correctAnswer: 2
    },
    {
        question: "Which of the following is a JavaScript data type?",
        options: [
            "Number",
            "String",
            "Boolean",
            "All of the above"
        ],
        correctAnswer: 3
    }
];

let currentQuestionIndex = 0;
let score = 0;
let userSelectedOption = null;

const questionEl = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");
const scoreEl = document.getElementById("score");
const totalQuestionsEl = document.getElementById("total-questions");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
    userSelectedOption = null;
    nextBtn.disabled = true;
    optionsContainer.innerHTML = "";
    
    const currentQuizData = quizData[currentQuestionIndex];
    questionEl.innerText = `${currentQuestionIndex + 1}. ${currentQuizData.question}`;
    
    currentQuizData.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(index));
        optionsContainer.appendChild(button);
    });
}

function selectOption(index) {
    if (userSelectedOption !== null) return; // Prevent changing answer
    
    userSelectedOption = index;
    nextBtn.disabled = false;
    
    const optionBtns = document.querySelectorAll(".option-btn");
    const correctIndex = quizData[currentQuestionIndex].correctAnswer;
    
    optionBtns.forEach((btn, i) => {
        if (i === correctIndex) {
            btn.classList.add("correct");
        } else if (i === userSelectedOption) {
            btn.classList.add("wrong");
        }
        btn.disabled = true;
    });

    if (userSelectedOption === correctIndex) {
        score++;
    }
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    quizArea.classList.add("hidden");
    resultArea.classList.remove("hidden");
    scoreEl.innerText = score;
    totalQuestionsEl.innerText = quizData.length;
}

restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    quizArea.classList.remove("hidden");
    resultArea.classList.add("hidden");
    loadQuestion();
});

// Initialize Quiz
loadQuestion();
