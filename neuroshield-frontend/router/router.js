/**
 * Lightweight SPA router based on the History API.
 *
 * @module router/router
 */

import { store } from '../state/store.js';

const routeMap = {
  '/login': 'login',
  '/dashboard': 'dashboard',
  '/threats': 'threats',
  '/attack-chains': 'attack-chains',
  '/users': 'users',
  '/devices': 'devices',
  '/network': 'network',
  '/trust': 'trust',
  '/policies': 'policies',
  '/actions': 'actions',
  '/incidents': 'incidents',
  '/reports': 'reports',
  '/audit-logs': 'audit-logs',
  '/settings': 'settings',
};

function getRouteFromPath(pathname) {
  if (!pathname || pathname === '/') return '/dashboard';
  const match = Object.keys(routeMap).find((route) => pathname === route || pathname.startsWith(`${route}/`));
  return match || '/dashboard';
}

export function navigateTo(path) {
  const target = path.startsWith('/') ? path : `/${path}`;
  history.pushState({}, '', target);
  store.dispatch({ type: 'SET_ROUTE', payload: target });
  window.dispatchEvent(new CustomEvent('route-change', { detail: { route: target } }));
}

export function initRouter() {
  const syncRoute = () => {
    const current = getRouteFromPath(window.location.pathname);
    store.dispatch({ type: 'SET_ROUTE', payload: current });
    window.dispatchEvent(new CustomEvent('route-change', { detail: { route: current } }));
  };

  syncRoute();
  window.addEventListener('popstate', syncRoute);

  return { syncRoute };
}

export { routeMap };
