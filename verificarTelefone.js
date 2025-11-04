// valida-telefone.js
function validarTelefone(campo) {
    const tel = campo.value.replace(/\D/g, '');
    
    if (tel.length < 10 || tel.length > 11) {
        campo.setCustomValidity('Telefone deve ter 10 ou 11 dígitos');
        return false;
    }
    
    if (tel.length === 11 && tel[2] !== '9') {
        campo.setCustomValidity('Celular deve começar com 9');
        return false;
    }
    
    campo.setCustomValidity('');
    return true;
}

function formatarTelefone(campo) {
    let tel = campo.value.replace(/\D/g, '').substring(0, 11);
    
    if (tel.length <= 10) {
        tel = tel.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else {
        tel = tel.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    
    campo.value = tel;
}

// Configuração
const telInput = document.getElementById('telefone');
if (telInput) {
    telInput.addEventListener('input', () => formatarTelefone(telInput));
    telInput.addEventListener('blur', () => validarTelefone(telInput));
    
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            if (!validarTelefone(telInput)) {
                e.preventDefault();
                telInput.focus();
            }
        });
    }
}