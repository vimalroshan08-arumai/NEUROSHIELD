/**
 * Security action service.
 *
 * @module services/action-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

export async function getActions() {
  return api.get(API_ENDPOINTS.SECURITY_ACTIONS);
}

export async function approveAction(id) {
  return api.post(`${API_ENDPOINTS.SECURITY_ACTIONS}/${id}/approve`, {});
}

export async function rejectAction(id) {
  return api.post(`${API_ENDPOINTS.SECURITY_ACTIONS}/${id}/reject`, {});
}

export const actionService = { getActions, approveAction, rejectAction };
