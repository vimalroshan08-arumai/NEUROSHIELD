/**
 * Centralized REST API client for NEUROSHIELD.
 *
 * Uses a single request pipeline for base URL, auth, CSRF, retry, and error handling.
 *
 * @module services/api
 */

import { APP_CONFIG } from '../utils/constants.js';
import { sanitizeUrl } from '../utils/sanitizer.js';

const DEFAULT_TIMEOUT = 20000;

const API_MODE = APP_CONFIG.API_MODE || 'mock';
const BASE_URL = APP_CONFIG.API_BASE_URL || '';

const buildUrl = (path) => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!BASE_URL) {
    return normalized;
  }

  return `${BASE_URL.replace(/\/$/, '')}${normalized}`;
};

const getHeaders = (method, extraHeaders = {}) => {
  const headers = {
    Accept: 'application/json',
    ...extraHeaders,
  };

  if (!['GET', 'HEAD'].includes(method.toUpperCase())) {
    headers['Content-Type'] = 'application/json';
  }

  const csrfToken = document.cookie
    .split('; ')
    .find((row) => row.startsWith('csrf_token='));

  if (csrfToken) {
    headers['X-CSRF-Token'] = decodeURIComponent(csrfToken.split('=')[1]);
  }

  return headers;
};

const parseResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const data = await response.json();
    return data;
  }

  if (response.status === 204) {
    return null;
  }

  return response.text();
};

const shouldRetry = (status) => status === 408 || status === 429 || status >= 500;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(path, options = {}) {
  const { method = 'GET', body, headers = {}, timeout = DEFAULT_TIMEOUT, retries = 1, signal } = options;
  const url = sanitizeUrl(buildUrl(path));

  let attempt = 0;

  while (attempt <= retries) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    const requestSignal = signal || controller.signal;

    try {
      const response = await fetch(url, {
        method,
        credentials: 'include',
        headers: getHeaders(method, headers),
        body: body ? JSON.stringify(body) : undefined,
        signal: requestSignal,
      });

      clearTimeout(timeoutId);

      const payload = await parseResponse(response);

      if (!response.ok) {
        const error = new Error(payload?.detail || payload?.message || `HTTP ${response.status}`);
        error.status = response.status;
        error.payload = payload;

        if (shouldRetry(response.status) && attempt < retries) {
          attempt += 1;
          await wait(250 * attempt);
          continue;
        }

        throw error;
      }

      return payload;
    } catch (error) {
      clearTimeout(timeoutId);

      if (error.name === 'AbortError') {
        throw new Error('Request timed out.');
      }

      if (attempt < retries && shouldRetry(error.status)) {
        attempt += 1;
        await wait(250 * attempt);
        continue;
      }

      throw error;
    }
  }

  throw new Error('Request failed unexpectedly.');
}

export const api = {
  /**
   * Performs a GET request.
   *
   * @param {string} path
   * @param {object} [options]
   * @returns {Promise<any>}
   */
  get: (path, options = {}) => request(path, { ...options, method: 'GET' }),

  /**
   * Performs a POST request.
   *
   * @param {string} path
   * @param {object} [body]
   * @param {object} [options]
   * @returns {Promise<any>}
   */
  post: (path, body, options = {}) => request(path, { ...options, method: 'POST', body }),

  /**
   * Performs a PUT request.
   *
   * @param {string} path
   * @param {object} [body]
   * @param {object} [options]
   * @returns {Promise<any>}
   */
  put: (path, body, options = {}) => request(path, { ...options, method: 'PUT', body }),

  /**
   * Performs a PATCH request.
   *
   * @param {string} path
   * @param {object} [body]
   * @param {object} [options]
   * @returns {Promise<any>}
   */
  patch: (path, body, options = {}) => request(path, { ...options, method: 'PATCH', body }),

  /**
   * Performs a DELETE request.
   *
   * @param {string} path
   * @param {object} [options]
   * @returns {Promise<any>}
   */
  delete: (path, options = {}) => request(path, { ...options, method: 'DELETE' }),

  /**
   * Performs a raw request with the centralized API client.
   *
   * @param {string} path
   * @param {object} options
   * @returns {Promise<any>}
   */
  request,

  /**
   * Exposes the configured API mode.
   */
  mode: API_MODE,
};

export { buildUrl };
