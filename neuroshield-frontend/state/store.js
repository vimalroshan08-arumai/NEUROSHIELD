/**
 * Lightweight event-driven state store.
 *
 * @module state/store
 */

class Store {
  constructor() {
    this.state = {
      user: null,
      auth: { isAuthenticated: false },
      dashboard: null,
      threats: [],
      devices: [],
      users: [],
      networkEvents: [],
      policies: [],
      incidents: [],
      actions: [],
      trustScores: {},
      loading: {},
      errors: {},
      route: '/',
    };

    this.listeners = new Set();
  }

  dispatch(action) {
    const { type, payload } = action;

    switch (type) {
      case 'AUTH_SUCCESS':
        this.state.user = payload;
        this.state.auth = { isAuthenticated: true };
        break;
      case 'AUTH_REQUIRED':
        this.state.user = null;
        this.state.auth = { isAuthenticated: false };
        break;
      case 'SET_ROUTE':
        this.state.route = payload;
        break;
      case 'SET_LOADING':
        this.state.loading[payload.key] = payload.value;
        break;
      case 'SET_ERROR':
        this.state.errors[payload.key] = payload.value;
        break;
      case 'SET_THREATS':
        this.state.threats = payload || [];
        break;
      case 'SET_NETWORK_EVENTS':
        this.state.networkEvents = payload || [];
        break;
      case 'SET_DEVICES':
        this.state.devices = payload || [];
        break;
      case 'SET_USERS':
        this.state.users = payload || [];
        break;
      case 'SET_POLICIES':
        this.state.policies = payload || [];
        break;
      case 'SET_INCIDENTS':
        this.state.incidents = payload || [];
        break;
      case 'SET_ACTIONS':
        this.state.actions = payload || [];
        break;
      case 'SET_DASHBOARD':
        this.state.dashboard = payload;
        break;
      case 'SET_TRUST_SCORES':
        this.state.trustScores = payload || {};
        break;
      default:
        break;
    }

    this.emit(type, payload);
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emit(type, payload) {
    this.listeners.forEach((listener) => listener({ type, payload, state: this.state }));
  }

  getState() {
    return this.state;
  }
}

export const store = new Store();
