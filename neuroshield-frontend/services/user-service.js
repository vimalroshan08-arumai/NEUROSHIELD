/**
 * User account service.
 *
 * @module services/user-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

export async function getUsers(filters = {}) {
  return api.get(API_ENDPOINTS.USERS, { params: filters });
}

export const userService = { getUsers };
