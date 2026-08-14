/**
 * Audit log service.
 *
 * @module services/audit-service
 */

import { api } from './api.js';
import { API_ENDPOINTS } from '../utils/constants.js';

export async function getAuditLogs() {
  return api.get(API_ENDPOINTS.AUDIT_LOGS);
}

export const auditService = { getAuditLogs };
