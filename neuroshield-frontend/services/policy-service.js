/**
 * Policy management service.
 *
 * @module services/policy-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

export async function getPolicies() {
  return api.get(API_ENDPOINTS.POLICIES);
}

export async function createPolicy(payload) {
  return api.post(API_ENDPOINTS.POLICIES, payload);
}

export async function updatePolicy(id, payload) {
  return api.put(`${API_ENDPOINTS.POLICIES}/${id}`, payload);
}

export const policyService = { getPolicies, createPolicy, updatePolicy };
