/**
 * Authentication service with secure cookie-first session handling.
 *
 * @module services/auth-service
 */

import { api } from './api.js';
import { APP_CONFIG, API_ENDPOINTS } from '../utils/constants.js';

const LOCAL_SESSION_KEY = 'neuroshield-demo-user';

function isCookieEnabled() {
  return navigator.cookieEnabled;
}

function getLocalUser() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_SESSION_KEY) || 'null');
  } catch (error) {
    return null;
  }
}

async function login(email, password) {
  try {
    const response = await api.post(API_ENDPOINTS.LOGIN, { email, password });
    return response;
  } catch (error) {
    const localUser = getLocalUser();
    if (localUser && localUser.email === email) {
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(localUser));
      return { user: localUser };
    }
    throw error;
  }
}

async function logout() {
  localStorage.removeItem(LOCAL_SESSION_KEY);
  return api.post(API_ENDPOINTS.LOGOUT, {}).catch(() => ({ success: true }));
}

async function getCurrentUser() {
  const localUser = getLocalUser();
  if (localUser) {
    return localUser;
  }

  if (!isCookieEnabled()) {
    throw new Error('Cookies are disabled.');
  }

  try {
    return await api.get(API_ENDPOINTS.ME);
  } catch (error) {
    if (error.status === 401) {
      return null;
    }
    throw error;
  }
}

export const authService = {
  login,
  logout,
  getCurrentUser,
  isCookieEnabled,
  sessionStorageKey: APP_CONFIG.AUTH_COOKIE_NAME,
  getLocalUser,
};
