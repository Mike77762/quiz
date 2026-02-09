// Domande del quiz
const questions = [
    {
        question: "Qual è il metodo corretto per stampare sulla console?",
        answers: ["console.print()", "console.log()", "print()", "log()"],
        correct: 1
    },
    {
        question: "Quale operatore si usa per confrontare valore E tipo?",
        answers: ["==", "=", "===", "!="],
        correct: 2
    },
    {
        question: "Come si dichiara una variabile in JavaScript?",
        answers: ["var, let, const", "int, float", "string, number", "dim, set"],
        correct: 0
    },
    {
        question: "Quale metodo aggiunge un elemento alla fine di un array?",
        answers: ["add()", "push()", "append()", "insert()"],
        correct: 1
    },
    {
        question: "Cosa significa DOM?",
        answers: ["Data Object Model", "Document Object Model", "Display Object Method", "Digital Online Mode"],
        correct: 1
    },
    {
        question: "Quale keyword si usa per creare una funzione?",
        answers: ["func", "def", "function", "create"],
        correct: 2
    },
    {
        question: "Quale metodo si usa per selezionare un elemento per ID?",
        answers: ["getElement()", "getElementById()", "selectId()", "findId()"],
        correct: 1
    },
    {
        question: "Quale è un tipo di dato in JavaScript?",
        answers: ["String", "Character", "Float", "Long"],
        correct: 0
    },
    {
        question: "Come si scrive un commento su una riga in JS?",
        answers: ["<!-- -->", "/* */", "//", "#"],
        correct: 2
    },
    {
        question: "Quale metodo converte una stringa in numero?",
        answers: ["toNumber()", "parseInt()", "convert()", "number()"],
        correct: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Elementi DOM
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const questionText = document.getElementById('questionText');
const answersContainer = document.getElementById('answers');
const currentQuestionEl = document.getElementById('currentQuestion');
const totalQuestionsEl = document.getElementById('totalQuestions');
const progressEl = document.getElementById('progress');
const scoreValueEl = document.getElementById('scoreValue');
const percentageEl = document.getElementById('percentage');
const resultTitleEl = document.getElementById('resultTitle');
const resultMessageEl = document.getElementById('resultMessage');
const resultIconEl = document.getElementById('resultIcon');

// Inizia quiz
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    totalQuestionsEl.textContent = questions.length;
    showQuestion();
}

function showQuestion() {
    selectedAnswer = null;
    nextBtn.disabled = true;
    
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressEl.style.width = progress + '%';
    
    answersContainer.innerHTML = '';
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(btn);
    });
}

function selectAnswer(index) {
    if (selectedAnswer !== null) return;
    
    selectedAnswer = index;
    nextBtn.disabled = false;
    
    const buttons = answersContainer.querySelectorAll('.answer-btn');
    const correctIndex = questions[currentQuestionIndex].correct;
    
    buttons.forEach((btn, i) => {
        btn.classList.add('disabled');
        if (i === correctIndex) {
            btn.classList.add('correct');
        }
        if (i === index && i !== correctIndex) {
            btn.classList.add('wrong');
        }
    });
    
    if (index === correctIndex) {
        score++;
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    scoreValueEl.textContent = score;
    const percentage = Math.round((score / questions.length) * 100);
    percentageEl.textContent = percentage + '%';
    
    if (percentage >= 80) {
        resultIconEl.textContent = '🏆';
        resultTitleEl.textContent = 'Eccellente!';
        resultMessageEl.textContent = 'Hai un\'ottima conoscenza di JavaScript!';
    } else if (percentage >= 60) {
        resultIconEl.textContent = '👍';
        resultTitleEl.textContent = 'Bravo!';
        resultMessageEl.textContent = 'Buon risultato, continua così!';
    } else {
        resultIconEl.textContent = '📚';
        resultTitleEl.textContent = 'Continua a studiare!';
        resultMessageEl.textContent = 'Con un po\' più di pratica migliorerai!';
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}