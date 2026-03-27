

const vocabulary = [
    // GREETINGS
    { dutch: "Hallo", english: "Hello", category: "greetings", img: "https://img.icons8.com/emoji/96/waving-hand-emoji.png"}, 
    { dutch: "Spreken", english: "To Speak", category: "greetings", img: "https://img.icons8.com/color/96/microphone.png" },
    { dutch: "Huis", english: "House", category: "greetings", img: "https://img.icons8.com/color/96/home.png" },
    { dutch: "Vriend", english: "Friend", category: "greetings", img: "https://img.icons8.com/color/96/group-foreground-selected.png" },
    
    // FOOD & DRINK
    { dutch: "Koffie", english: "Coffee", category: "food", img: "https://img.icons8.com/external-flatart-icons-flat-flatarticons/96/external-coffee-coffee-shop-flatart-icons-flat-flatarticons.png" },
    { dutch: "Appel", english: "Apple", category: "food", img: "https://img.icons8.com/color/96/apple.png" },
    { dutch: "Bier", english: "Beer", category: "food", img: "https://img.icons8.com/color/96/beer.png" },
    { dutch: "Pizza", english: "Pizza", category: "food", img: "https://img.icons8.com/color/96/pizza.png" },

    // TRANSPORT & TECH
    { dutch: "Auto", english: "Car", category: "transport", img: "https://img.icons8.com/color/96/car--v1.png" },
    { dutch: "Fiets", english: "Bicycle", category: "transport", img: "https://img.icons8.com/color/96/bicycle.png" },
    { dutch: "Telefoon", english: "Phone", category: "transport", img: "https://img.icons8.com/color/96/iphone.png" },
    { dutch: "Computer", english: "Computer", category: "transport", img: "https://img.icons8.com/color/96/monitor.png" }
];

const tableBody = document.getElementById('vocabTableBody');
const searchInput = document.getElementById('vocabSearch');
const categoryFilter = document.getElementById('categoryFilter');

// Função para falar em Holandês
function speakDutch(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'nl-NL'; 
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
}

function displayVocab(data) {
    if (!tableBody) return;
    tableBody.innerHTML = ""; 
    
    data.forEach(item => {
        // Criar  o elemento da linha (tr) de forma oficial para o JS
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td style="width: 70px; text-align: center;">
                <img src="${item.img}" alt="${item.english}" style="width: 35px; height: 35px; object-fit: contain;">
            </td>
            <td class="fw-bold text-orange" style="vertical-align: middle;">${item.dutch}</td>
            <td style="vertical-align: middle;">${item.english}</td>
            <td style="vertical-align: middle;"><span class="badge bg-secondary">${item.category}</span></td>
            <td style="vertical-align: middle;">
                <button class="btn btn-sm btn-outline-warning speak-btn">
                    <i class="fas fa-volume-up"></i>
                </button>
            </td>
        `;

        // Selecionar o botão que acabámos de criar dentro desta linha
        const btn = row.querySelector('.speak-btn');
        // função de falar ao clicar
        btn.addEventListener('click', () => speakDutch(item.dutch));

        tableBody.appendChild(row);
    });
}

function filterData() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCat = categoryFilter.value;

    const filtered = vocabulary.filter(item => {
        const matchesSearch = item.dutch.toLowerCase().includes(searchTerm) || 
                             item.english.toLowerCase().includes(searchTerm);
        const matchesCat = selectedCat === "all" || item.category === selectedCat;
        return matchesSearch && matchesCat;
    });
    displayVocab(filtered);
}

if(searchInput) searchInput.addEventListener('input', filterData);
if(categoryFilter) categoryFilter.addEventListener('change', filterData);

// Inicializa a tabela ao carregar a página
displayVocab(vocabulary);