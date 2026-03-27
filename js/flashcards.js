const cards = [
    { english: "The House", dutch: "Het Huis", example: "Het huis is groot." },
    { english: "The Dog", dutch: "De Hond", example: "De hond blaft." },
    { english: "Apple", dutch: "Appel", example: "Ik eet een appel." }
];

let currentIndex = 0;
let isFlipped = false;

// Requisito 4.3: Criar o objeto de áudio
const flipSound = new Audio('audio/flip.mp3'); 

const container = document.getElementById('flashcard-container');

function renderCard() {
    const card = cards[currentIndex];
    
    container.innerHTML = `
        <div class="card shadow-lg p-5 border-0 ${isFlipped ? 'bg-orange text-white' : 'bg-white'}" 
             id="main-card" 
             style="cursor: pointer; min-height: 250px; display: flex; align-items: center; justify-content: center; transition: 0.4s;">
            <div class="card-body text-center">
                <h6 class="text-uppercase small">${isFlipped ? 'Dutch' : 'English'}</h6>
                <h1 class="display-4 fw-bold">${isFlipped ? card.dutch : card.english}</h1>
                ${isFlipped ? `<p class="mt-3"><i>"${card.example}"</i></p>` : '<p class="mt-3 text-muted">Click to reveal</p>'}
            </div>
        </div>
    `;

    document.getElementById('main-card').addEventListener('click', () => {
        // TOCAR O SOM
        flipSound.currentTime = 0; // Reinicia o som se clicar rápido
        flipSound.play(); 
        
        isFlipped = !isFlipped;
        renderCard();
    });
}

// Navegação (Next/Prev)
document.getElementById('nextBtn').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cards.length;
    isFlipped = false;
    renderCard();
});

document.getElementById('prevBtn').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    isFlipped = false;
    renderCard();
});

renderCard();