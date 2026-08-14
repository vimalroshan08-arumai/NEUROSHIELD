/**
 * Action creators for the central state store.
 *
 * @module state/actions
 */

export const authenticationActions = {
  authSuccess: (user) => ({ type: 'AUTH_SUCCESS', payload: user }),
  authRequired: () => ({ type: 'AUTH_REQUIRED' }),
};

export const dashboardActions = {
  setDashboard: (dashboard) => ({ type: 'SET_DASHBOARD', payload: dashboard }),
};
