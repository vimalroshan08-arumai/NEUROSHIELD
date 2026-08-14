/**
 * Global app constants and configuration.
 *
 * @module utils/constants
 */

export const APP_CONFIG = {
  API_BASE_URL: 'http://localhost:5000/api',
  API_MODE: 'mock',
  ENABLE_MOCK_API: true,
  ENABLE_REALTIME: false,
  DEFAULT_THEME: 'dark',
  DEFAULT_ROUTE: '/dashboard',
  AUTH_COOKIE_NAME: 'neuroshield_session',
  CSRF_COOKIE_NAME: 'csrf_token',
};

export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  ME: '/auth/me',
  DASHBOARD: '/dashboard',
  NETWORK_EVENTS: '/network/events',
  USERS: '/users',
  DEVICES: '/devices',
  THREATS: '/threats',
  ATTACK_CHAINS: '/attack-chains',
  TRUST_SCORES: '/trust-scores',
  POLICIES: '/policies',
  SECURITY_ACTIONS: '/security-actions',
  INCIDENTS: '/incidents',
  THREAT_INTELLIGENCE: '/threat-intelligence',
  REPORTS: '/reports',
  AUDIT_LOGS: '/audit-logs',
};

export const ROLE_PERMISSIONS = {
  ADMIN: ['*'],
  SECURITY_ANALYST: ['read:threats', 'write:threats', 'read:incidents', 'write:policies'],
  SECURITY_OPERATOR: ['read:threats', 'write:actions', 'read:devices', 'read:network'],
  VIEWER: ['read:dashboard', 'read:threats'],
};

export const SEVERITY_ORDER = {
  CRITICAL: 5,
  HIGH: 4,
  MEDIUM: 3,
  LOW: 2,
  INFO: 1,
};
