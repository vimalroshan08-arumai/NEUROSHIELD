/**
 * Reporting service.
 *
 * @module services/report-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

export async function getReports() {
  return api.get(API_ENDPOINTS.REPORTS);
}

export async function createReport(payload) {
  return api.post(API_ENDPOINTS.REPORTS, payload);
}

export const reportService = { getReports, createReport };
