/**
 * Incident service.
 *
 * @module services/incident-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

export async function getIncidents() {
  return api.get(API_ENDPOINTS.INCIDENTS);
}

export const incidentService = { getIncidents };
