import { api } from './services/api.js';
import { authService } from './services/auth-service.js';
import { store } from './state/store.js';
import { initRouter } from './router/router.js';

const appRoot = document.getElementById('app');

async function bootstrapApp() {
  if (!appRoot) return;

  const localUser = authService.getLocalUser();

  if (!localUser) {
    window.location.href = '../index.html';
    return;
  }

  appRoot.innerHTML = '<neuro-app-shell></neuro-app-shell>';

  store.dispatch({ type: 'APP_INIT' });

  try {
    const currentUser = await authService.getCurrentUser();
    if (currentUser) {
      store.dispatch({ type: 'AUTH_SUCCESS', payload: currentUser });
    } else {
      store.dispatch({ type: 'AUTH_REQUIRED' });
      window.location.href = '../index.html';
      return;
    }
  } catch (error) {
    console.error('Session validation failed', error);
    store.dispatch({ type: 'AUTH_REQUIRED' });
    window.location.href = '../index.html';
    return;
  }

  initRouter();
  api.get('/dashboard').catch(() => {
    store.dispatch({ type: 'LOAD_DASHBOARD_FALLBACK' });
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', bootstrapApp);
}
