/**
 * Trust score service.
 *
 * @module services/trust-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

export async function getTrustScores(filters = {}) {
  return api.get(API_ENDPOINTS.TRUST_SCORES, { params: filters });
}

export const trustService = { getTrustScores };
