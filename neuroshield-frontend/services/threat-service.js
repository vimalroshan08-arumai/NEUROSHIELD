/**
 * Threat API service.
 *
 * @module services/threat-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

/**
 * Retrieves a threat list.
 *
 * @param {object} [filters]
 * @returns {Promise<Array>}
 */
export async function getThreats(filters = {}) {
  return api.get(API_ENDPOINTS.THREATS, { params: filters });
}

export const threatService = { getThreats };
