/**
 * Shared validation helpers for form and API data.
 *
 * @module utils/validators
 */

export function isRequired(value) {
  return value !== null && value !== undefined && String(value).trim() !== '';
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ''));
}

export function isIpAddress(value) {
  return /^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/.test(
    String(value || '')
  );
}

export function isCidR(value) {
  return /^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\/(3[0-2]|[12]?\d)$/.test(
    String(value || '')
  );
}

export function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    String(value || '')
  );
}

export function isBoolean(value) {
  return value === true || value === false || value === 'true' || value === 'false';
}

export function isNumber(value) {
  return Number.isFinite(Number(value));
}

export function minLength(value, length) {
  return String(value || '').length >= length;
}

export function maxLength(value, length) {
  return String(value || '').length <= length;
}

export function between(value, min, max) {
  const number = Number(value);
  return Number.isFinite(number) && number >= min && number <= max;
}
