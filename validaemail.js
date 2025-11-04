function validarEmail(campo) {
    const email = campo.value;
    
    if (!email.includes('@') || !email.includes('.') || email.indexOf('@') > email.lastIndexOf('.')) {
        campo.setCustomValidity('Digite um email válido');
        return false;
    }
    
    campo.setCustomValidity('');
    return true;
}


const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', () => validarEmail(emailInput));
    
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            if (!validarEmail(emailInput)) {
                e.preventDefault();
                emailInput.focus();
            }
        });
    }
}