const passwordInput = document.getElementById('password');
const eyeBtn        = document.getElementById('eyeBtn');
const loginForm     = document.getElementById('loginForm');
const emailInput    = document.getElementById('email');

eyeBtn.addEventListener('click', function () {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';

  eyeBtn.innerHTML = isPassword
    ?  `
        <svg class="field__eye-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88L6.59 6.59m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
        </svg>`
    :  `
        <svg class="field__eye-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
        </svg>`;
});


loginForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const email    = emailInput.value.trim();
  const password = passwordInput.value.trim();


  clearErrors();

  let valid = true;


  if (!email) {
    showError(emailInput, 'El email es requerido.');
    valid = false;
  } else if (!isValidEmail(email)) {
    showError(emailInput, 'Ingresa un email válido.');
    valid = false;
  }


  if (!password) {
    showError(passwordInput, 'La contraseña es requerida.');
    valid = false;
  } else if (password.length < 6) {
    showError(passwordInput, 'Mínimo 6 caracteres.');
    valid = false;
  }

  if (valid) {
    console.log('Formulario válido. Email:', email);
    alert('¡Inicio de sesión exitoso! ✅');
  }
});


/**
 * 
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * 
 * @param {HTMLElement} input 
 * @param {string}      msg   
 */
function showError(input, msg) {
  input.classList.add('field__input--error');

  const errorEl = document.createElement('span');
  errorEl.classList.add('field__error-msg');
  errorEl.textContent = msg;

  
  input.closest('.field__input-wrap').insertAdjacentElement('afterend', errorEl);
}


function clearErrors() {
  
  document.querySelectorAll('.field__input--error').forEach(function (el) {
    el.classList.remove('field__input--error');
  });

  
  document.querySelectorAll('.field__error-msg').forEach(function (el) {
    el.remove();
  });
}
