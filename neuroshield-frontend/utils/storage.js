/**
 * Safe browser storage helpers.
 *
 * @module utils/storage
 */

export function readStoredValue(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

export function writeStoredValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Ignore storage errors safely without exposing secrets.
  }
}
