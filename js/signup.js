



// Requisito 4.3: Validação de formulário e Manipulação do DOM
document.addEventListener("DOMContentLoaded", function() {
    const registrationForm = document.getElementById('registrationForm');
    const msgDiv = document.getElementById('formMsg');

    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            // Lógica de validação simples
            if(name.length < 3) {
                msgDiv.innerHTML = '<div class="alert alert-danger shadow-sm">Name is too short!</div>';
            } else {
                msgDiv.innerHTML = `<div class="alert alert-success shadow-sm">Welcome to EasyDutch, ${name}! Your registration was successful.</div>`;
                registrationForm.reset();
            }
        });
    }
});