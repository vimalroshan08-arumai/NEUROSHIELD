/**
 * Network event service.
 *
 * @module services/network-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

export async function getNetworkEvents(filters = {}) {
  return api.get(API_ENDPOINTS.NETWORK_EVENTS, { params: filters });
}

export const networkService = { getNetworkEvents };
