import { authService } from './services/auth-service.js';

const form = document.getElementById('login-form');
const errorBox = document.getElementById('login-error');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
      errorBox.textContent = 'Please enter your email and password.';
      return;
    }

    try {
      errorBox.textContent = '';
      const response = await authService.login(email, password);
      if (response?.user) {
        window.location.href = './index.html';
      } else {
        errorBox.textContent = 'Verification failed. Please try again.';
      }
    } catch (error) {
      errorBox.textContent = 'Your session has expired. Please sign in again.';
    }
  });
}
