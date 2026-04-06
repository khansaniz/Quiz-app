const question = [
    {
        question: "Which is largest animal in the world?",
        answers: [  
            { text: "Shark", correct: false },
            { text: "Blue whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false }
        ]
    },
    {
        question: "What is the capital of Pakistan?",
        answers: [
            { text: "Karachi", correct: false },
            { text: "Lahore", correct: false },
            { text: "Islamabad", correct: true },
            { text: "Peshawar", correct: false }
        ]
    },
    {
        question: "How many days are in a week?",
        answers: [
            { text: "5", correct: false },
            { text: "6", correct: false },
            { text: "7", correct: true },
            { text: "8", correct: false }
        ]
    },
    {
        question: "What is the currency of Japan?",
        answers: [
            { text: "Dollar", correct: false },
            { text: "Won", correct: false },
            { text: "Yen", correct: true },
            { text: "Rupee", correct: false }
        ]
    },
    {
        question: "Which is the longest river in the world?",
        answers: [
            { text: "Amazon River", correct: false },
            { text: "Nile River", correct: true },
            { text: "Yangtze River", correct: false },
            { text: "Indus River", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Venus", correct: false }
        ]
    },
    {
        question: "Who invented the telephone?",
        answers: [
            { text: "Albert Einstein", correct: false },
            { text: "Alexander Graham Bell", correct: true },
            { text: "Isaac Newton", correct: false },
            { text: "Nikola Tesla", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextbutton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextbutton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();

    let currentQuestion = question[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    // FIX: wrong property
    questionElement.innerHTML =
        questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        // FIX: answerButton -> answerButtons
        answerButtons.appendChild(button);

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextbutton.style.display = "none";

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {   
    const selectedBtn = e.target;

    
    const iscorrect =
        selectedBtn.dataset.correct === "true";

    if (iscorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {

        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    nextbutton.style.display = "block";
}

function showScore() {
    resetState();

    
    questionElement.innerHTML =
        `You scored ${score} out of ${question.length}!`;

    nextbutton.innerHTML = "Play Again";
    nextbutton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;

    if (currentQuestionIndex < question.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextbutton.addEventListener("click", () => {

    if (currentQuestionIndex < question.length) {
        handleNextButton();
    } else {
        startQuiz();
    }

});

startQuiz();