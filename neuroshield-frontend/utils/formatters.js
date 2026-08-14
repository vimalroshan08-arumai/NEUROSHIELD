/**
 * Formatting helpers for values used in the SOC UI.
 *
 * @module utils/formatters
 */

export function formatDate(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatNumber(value, digits = 0) {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(Number(value || 0));
}

export function formatPercent(value) {
  return `${Math.round(Number(value || 0))}%`;
}

export function riskLabel(score) {
  if (score >= 80) return 'Trusted';
  if (score >= 60) return 'Caution';
  if (score >= 40) return 'Restricted';
  if (score >= 20) return 'High Risk';
  return 'Critical';
}

export function severityText(value) {
  return String(value || 'info').toUpperCase();
}
