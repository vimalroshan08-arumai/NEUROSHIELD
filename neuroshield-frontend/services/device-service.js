/**
 * Device inventory service.
 *
 * @module services/device-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

export async function getDevices(filters = {}) {
  return api.get(API_ENDPOINTS.DEVICES, { params: filters });
}

export const deviceService = { getDevices };
