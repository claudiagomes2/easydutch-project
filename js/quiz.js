
// Requisito 4.3: Dados estruturados em Array de Objetos 
const questions = [
    { q: "How do you say 'Bread' in Dutch?", options: ["Kaas", "Brood", "Melk", "Wijn"], correct: 1 },
    { q: "What does 'Dank u' mean?", options: ["Please", "Hello", "Thank you", "Goodbye"], correct: 2 },
    { q: "Which color is 'Oranje'?", options: ["Red", "Orange", "Blue", "Green"], correct: 1 },
    { q: "How do you say 'Good morning'?", options: ["Goedenavond", "Goedenacht", "Goedemorgen", "Hoi"], correct: 2 },
    { q: "What is 'Fiets'?", options: ["Car", "Boat", "Bicycle", "Plane"], correct: 2 }
];

let currentQuestion = 0;
let score = 0;

// Configuração dos Sons - Caminho relativo correto para a estrutura de pastas
const soundCorrect = new Audio('./audio/correct.mp3');
const soundWrong = new Audio('./audio/wrong.mp3');
const soundVictory = new Audio('./audio/victory.mp3');

function loadQuestion() {
    const questionText = document.getElementById("question-text");
    const optionsDiv = document.getElementById("options-container");
    const currentQNum = document.getElementById("current-q-num");

    if (!questionText || !optionsDiv) return;

    const qData = questions[currentQuestion];
    questionText.innerText = qData.q; // Alteração dinâmica de conteúdo
    if(currentQNum) currentQNum.innerText = currentQuestion + 1;
    
    optionsDiv.innerHTML = ""; 

    // Ciclo para criar elementos dinamicamente 
    qData.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.className = "btn btn-outline-dark py-3 fw-bold mb-2 w-100";
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index); // Evento click 
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].correct) {
        score++;
        soundCorrect.play();
    } else {
        soundWrong.play();
    }

    currentQuestion++;
    
    // Contadores e estatísticas dinâmicas (Requisito 4.4) 
    const progress = (currentQuestion / questions.length) * 100;
    const progressBar = document.getElementById("quiz-progress");
    if(progressBar) progressBar.style.width = progress + "%";

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    const questionSection = document.getElementById("question-section");
    const resultSection = document.getElementById("result-section");
    const resultTitle = resultSection.querySelector("h3");
    const scoreDisplay = document.getElementById("final-score");

    questionSection.classList.add("d-none"); // Esconder componente 
    resultSection.classList.remove("d-none"); // Mostrar componente 
    scoreDisplay.innerText = score;

    // Estrutura Condicional para Feedback Personalizado 
    if (score === 5) {
        resultTitle.innerText = "Uitstekend! (Excellent!) 🏆";
        resultTitle.className = "text-success fw-bold";
        soundVictory.play(); 
    } 
    else if (score >= 3) {
        resultTitle.innerText = "Goed gedaan! (Well done!) 👍";
        resultTitle.className = "text-primary fw-bold";
    } 
    else {
        resultTitle.innerText = "Blijf oefenen! (Keep practicing!) 📚";
        resultTitle.className = "text-warning fw-bold";
    }
}

// Iniciar o quiz quando a página carrega
document.addEventListener("DOMContentLoaded", loadQuestion);