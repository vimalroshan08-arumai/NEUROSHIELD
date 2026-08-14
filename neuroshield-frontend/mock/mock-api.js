/**
 * Mock API adapter to emulate REST endpoints for offline development.
 *
 * @module mock/mock-api
 */

import { mockData } from '../services/mock-data.js';

const timeout = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function mockApiRequest(path, { method = 'GET', body } = {}) {
  await timeout(300);

  const normalized = path.replace(/\?.*$/, '');

  if (normalized === '/auth/login') {
    return { user: mockData.user, token: 'demo-token' };
  }

  if (normalized === '/auth/logout') {
    return { success: true };
  }

  if (normalized === '/auth/me') {
    return mockData.user;
  }

  if (normalized === '/dashboard') {
    return mockData.dashboard;
  }

  if (normalized === '/threats') {
    return mockData.threats;
  }

  if (normalized === '/devices') {
    return mockData.devices;
  }

  if (normalized === '/users') {
    return mockData.users;
  }

  if (normalized === '/network/events') {
    return mockData.networkEvents;
  }

  if (normalized === '/policies') {
    return mockData.policies;
  }

  if (normalized === '/security-actions') {
    return mockData.actions;
  }

  if (normalized === '/incidents') {
    return mockData.incidents;
  }

  if (normalized === '/audit-logs') {
    return mockData.auditLogs;
  }

  if (normalized === '/trust-scores') {
    return { items: [mockData.dashboard.trust], total: 1 };
  }

  return { error: 'Resource not found' };
}
