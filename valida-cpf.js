// valida-cpf.js
function validarCPF(campo) {
    const cpf = campo.value.replace(/\.|-/g,"");
    console.log('Validando CPF:', cpf);
    
    if (cpf.length !== 11) {
        campo.setCustomValidity('CPF deve ter 11 dígitos');
        return false;
    }
    
    const numerosRepetidos = [
        '00000000000', '11111111111', '22222222222', '33333333333', 
        '44444444444', '55555555555', '66666666666', '77777777777', 
        '88888888888', '99999999999'
    ];
    
    if (numerosRepetidos.includes(cpf)) {
        campo.setCustomValidity('CPF não pode ter todos números iguais');
        return false;
    }
    
    // Valida primeiro dígito
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf[i]) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf[9])) {
        campo.setCustomValidity('CPF inválido');
        return false;
    }
    
    // Valida segundo dígito
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf[i]) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf[10])) {
        campo.setCustomValidity('CPF inválido');
        return false;
    }
    
    campo.setCustomValidity('');
    return true;
}

function formatarCPF(campo) {
    let cpf = campo.value.replace(/\D/g, '');
    cpf = cpf.substring(0, 11);
    
    cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
    cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
    cpf = cpf.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    
    campo.value = cpf;
}

// CONFIGURAÇÃO DIRETA
const cpfInput = document.getElementById('cpf');
if (cpfInput) {
    cpfInput.addEventListener('input', function() {
        formatarCPF(this);
    });
    
    cpfInput.addEventListener('blur', function() {
        console.log('Validando CPF no blur...');
        validarCPF(this);
        
        // Força a mostrar a mensagem de erro
        const mensagemErro = this.parentNode.querySelector('.mensagem-erro');
        if (mensagemErro) {
            mensagemErro.textContent = this.validationMessage;
        }
    });
    
    // Também valida no submit do formulário
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(event) {
            console.log('Validando CPF no submit...');
            if (!validarCPF(cpfInput)) {
                event.preventDefault();
                cpfInput.focus();
            }
        });
    }
}