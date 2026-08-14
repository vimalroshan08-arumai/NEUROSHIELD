/**
 * Centralized error handling utilities.
 *
 * @module utils/error-handler
 */

export function getFriendlyErrorMessage(status) {
  switch (status) {
    case 401:
      return 'Your session has expired. Please sign in again.';
    case 403:
      return 'Access denied. You do not have permission to perform this action.';
    case 404:
      return 'The requested resource could not be found.';
    case 500:
      return 'NEUROSHIELD service temporarily unavailable. Please try again.';
    default:
      return 'An unexpected error occurred.';
  }
}
