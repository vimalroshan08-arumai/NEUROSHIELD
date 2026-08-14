import { authService } from './neuroshield-frontend/services/auth-service.js';

const signInForm = document.getElementById('signin-form');
const signUpForm = document.getElementById('signup-form');
const signInError = document.getElementById('signin-error');
const signUpError = document.getElementById('signup-error');
const signUpSuccess = document.getElementById('signup-success');

function setStoredUser(user) {
  localStorage.setItem('neuroshield-demo-user', JSON.stringify(user));
  localStorage.setItem('neuroshield-demo-session', 'true');
}

if (signUpForm) {
  signUpForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    signUpError.textContent = '';
    signUpSuccess.textContent = '';

    const fullName = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;

    if (!fullName || !email || !password) {
      signUpError.textContent = 'Please complete all sign-up fields.';
      return;
    }

    const demoUser = {
      id: `USR-${Date.now()}`,
      name: fullName,
      email,
      roles: ['SECURITY_OPERATOR'],
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
    };

    setStoredUser(demoUser);
    signUpSuccess.textContent = 'Account created. You can sign in now.';
    signUpForm.reset();
  });
}

if (signInForm) {
  signInForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    signInError.textContent = '';

    const email = document.getElementById('signin-email').value.trim();
    const password = document.getElementById('signin-password').value;

    if (!email || !password) {
      signInError.textContent = 'Please enter your email and password.';
      return;
    }

    try {
      const response = await authService.login(email, password);
      const user = response?.user || JSON.parse(localStorage.getItem('neuroshield-demo-user') || 'null');

      if (user) {
        setStoredUser(user);
        window.location.href = './neuroshield-frontend/index.html';
        return;
      }

      signInError.textContent = 'Unable to sign in. Please create an account first.';
    } catch (error) {
      const localUser = JSON.parse(localStorage.getItem('neuroshield-demo-user') || 'null');
      if (localUser && localUser.email === email) {
        setStoredUser(localUser);
        window.location.href = './neuroshield-frontend/index.html';
        return;
      }

      signInError.textContent = 'Your session has expired. Please sign in again.';
    }
  });
}
