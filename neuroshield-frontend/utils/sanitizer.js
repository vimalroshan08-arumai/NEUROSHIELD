/**
 * Sanitization helpers to prevent unsafe rendering of user-controlled data.
 *
 * @module utils/sanitizer
 */

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeText(value) {
  return String(value ?? '').trim();
}

export function sanitizeUrl(value) {
  try {
    const url = new URL(value, window.location.origin);
    if (['http:', 'https:'].includes(url.protocol)) {
      return url.toString();
    }
  } catch (error) {
    return '#';
  }

  return '#';
}

export function sanitizeObject(input) {
  if (!input || typeof input !== 'object') return {};

  return Object.fromEntries(
    Object.entries(input).map(([key, value]) => [String(key), value])
  );
}
