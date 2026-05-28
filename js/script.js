// ================================
// SELECIONANDO OS ELEMENTOS
// ================================

const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailGroup = document.getElementById('emailGroup');
const passwordGroup = document.getElementById('passwordGroup');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const togglePassword = document.getElementById('togglePassword');
const btnLogin = document.getElementById('btnLogin');
const btnLoader = document.getElementById('btnLoader');
const alertMessage = document.getElementById('alertMessage');

// ================================
// MOSTRAR/ESCONDER SENHA
// ================================

togglePassword.addEventListener('click', function(){
    const icon = togglePassword.querySelector('.material-icons');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.textContent = 'visibility_off';
    } else {
        passwordInput.type = 'password';
        icon.textContent = 'visibility';
    }
});

// ================================
// FUNÇÕES DE VALIDAÇÃO
// ================================

function showError(group, errorElement, message) {
    group.classList.remove('success');
    group.classList.add('error');
    errorElement.textContent = message;
}

function showSuccess(group, errorElement) {
    group.classList.remove('error');
    group.classList.add('success');
    errorElement.textContent = '';
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ================================
// VALIDAÇÃO DO FORMULÁRIO 
// ================================

function validateForm() {
    let isValid = true;

    // Validando e-mail
    if (emailInput.value.trim() === '') {
        showError(emailGroup, emailError, 'O e-mail é obrigatório');
        isValid = false;
    }   else if (!isValidEmail(emailInput.value)) {
        showError(emailGroup, emailError, 'Digite um e-mail válido');
        isValid = false;
    }   else {
        showSuccess(emailGroup, emailError);
    }

    // Validando senha
    if (passwordInput.value.trim() === '') {
        showError(passwordGroup, passwordError, 'A senha é obrigatória');
        isValid = false;
    }   else if (passwordInput.value.length < 6) {
        showError (passwordGroup, passwordError, 'A senha deve ter no mínimo 6 caracteres');
        isValid = false;
    }   else {
        showSuccess (passwordGroup, passwordError);
    }
    
    return isValid;
}

// ================================
// ENVIO DO FORMULÁRIO
// ================================

form.addEventListener('submit', function(event) {
    event.preventDefault();

    if (!validateForm()) return;

    // Mostra o loding
    btnLogin.disabled = true;
    btnLoader.style.display = 'flex';
    btnLogin.querySelector('.btn-text').style.display = 'none';

    // Simula uma requisiçãoao servidor
    setTimeout(function() {

        // Esconde o loading
        btnLoader.style.display = 'none';
        btnLogin.querySelector('.btn-text').style.display = 'block';
        btnLogin.disabled = false;
        
        // Mostramensagem de sucesse
        alertMessage.className = 'alert success';
        alertMessage.textContent = '✅ Login realizado com sucesso!';

    }, 2000);

});

// ================================
// VALIDAÇÃO EM TEMPO REAL
// ================================

emailInput.addEventListener('input', function() {
    if (emailInput.value.trim() === '') {
        showError(emailGroup, emailError, 'O e-mail é obrigatório');
    } else if (!isValidEmail(emailInput.value)) {
        showError(emailGroup, emailError, 'Digite um e-mail válido');
    } else {
        showSuccess(emailGroup, emailError);
    }
});

passwordInput.addEventListener('input', function() {
    if (passwordInput.value.trim() === '') {
        showError(passwordGroup, passwordError, 'A senha é obrigatória');
    } else if (passwordInput.value.length < 6) {
        showError(passwordGroup, passwordError, 'A senha deve ter no mínimo 6 caracteres ');
    } else {
        showSuccess(passwordGroup, passwordError);
    }
});