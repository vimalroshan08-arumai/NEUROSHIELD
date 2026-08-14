/**
 * Derived selectors for central state.
 *
 * @module state/selectors
 */

export function getThreatSummary(state) {
  return state.threats?.reduce(
    (summary, threat) => {
      summary[threat.severity] = (summary[threat.severity] || 0) + 1;
      return summary;
    },
    {}
  ) || {};
}

export function getCriticalThreats(state) {
  return state.threats.filter((threat) => threat.severity === 'CRITICAL');
}

export function getFilteredThreats(state, filters = {}) {
  const { severity, status } = filters;

  return state.threats.filter((threat) => {
    const matchesSeverity = !severity || threat.severity === severity;
    const matchesStatus = !status || threat.status === status;
    return matchesSeverity && matchesStatus;
  });
}
