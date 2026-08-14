/**
 * Monitoring abstraction for real-time updates.
 *
 * Allows WebSocket/SSE/polling implementations without changing the UI contract.
 *
 * @module services/realtime-service
 */

import { APP_CONFIG } from '../utils/constants.js';

class RealtimeService {
  constructor() {
    this.listeners = new Map();
    this.interval = null;
    this.enabled = APP_CONFIG.ENABLE_REALTIME;
  }

  subscribe(eventName, callback) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }

    this.listeners.get(eventName).add(callback);

    return () => {
      this.listeners.get(eventName)?.delete(callback);
    };
  }

  emit(eventName, payload) {
    const handlers = this.listeners.get(eventName) || new Set();
    handlers.forEach((handler) => handler(payload));
  }

  startPolling(fetcher, intervalMs = 15000) {
    if (!this.enabled || typeof fetcher !== 'function') {
      return;
    }

    this.stopPolling();
    this.interval = setInterval(() => {
      fetcher().catch(() => undefined);
    }, intervalMs);
  }

  stopPolling() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}

export const realtimeService = new RealtimeService();
