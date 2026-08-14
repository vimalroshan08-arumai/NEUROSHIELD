/**
 * Application shell for the SOC console.
 *
 * @module components/app-shell
 */

import { store } from '../state/store.js';
import { formatNumber } from '../utils/formatters.js';

class AppShell extends HTMLElement {
  constructor() {
    super();
    this.unsubscribe = null;
  }

  connectedCallback() {
    this.unsubscribe = store.subscribe(() => this.render());
    this.render();
  }

  disconnectedCallback() {
    if (this.unsubscribe) this.unsubscribe();
  }

  render() {
    const state = store.getState();
    const route = state.route || '/dashboard';
    const user = state.user || { name: 'Security Analyst' };

    this.innerHTML = `
      <div class="app-shell">
        <aside class="sidebar">
          <div class="brand-row">
            <div class="brand-icon">N</div>
            <div>
              <div class="brand-name">NEUROSHIELD</div>
              <div class="brand-subtitle">SOC Console</div>
            </div>
          </div>

          <nav class="nav">
            <a class="nav-item ${route === '/dashboard' ? 'active' : ''}" href="/dashboard">Dashboard</a>
            <a class="nav-item ${route === '/threats' ? 'active' : ''}" href="/threats">Threats</a>
            <a class="nav-item ${route === '/attack-chains' ? 'active' : ''}" href="/attack-chains">Attack Chains</a>
            <a class="nav-item ${route === '/network' ? 'active' : ''}" href="/network">Network</a>
            <a class="nav-item ${route === '/devices' ? 'active' : ''}" href="/devices">Devices</a>
            <a class="nav-item ${route === '/users' ? 'active' : ''}" href="/users">Users</a>
            <a class="nav-item ${route === '/trust' ? 'active' : ''}" href="/trust">Trust</a>
            <a class="nav-item ${route === '/policies' ? 'active' : ''}" href="/policies">Policies</a>
            <a class="nav-item ${route === '/actions' ? 'active' : ''}" href="/actions">Actions</a>
            <a class="nav-item ${route === '/incidents' ? 'active' : ''}" href="/incidents">Incidents</a>
            <a class="nav-item ${route === '/reports' ? 'active' : ''}" href="/reports">Reports</a>
            <a class="nav-item ${route === '/audit-logs' ? 'active' : ''}" href="/audit-logs">Audit</a>
          </nav>
        </aside>

        <main class="main-panel">
          <header class="topbar">
            <div>
              <div class="eyebrow">Predictive Security Loop</div>
              <h1>Threat Operations Center</h1>
            </div>
            <div class="topbar-actions">
              <button class="button secondary" id="theme-toggle" type="button">Toggle Theme</button>
              <div class="user-chip">
                <span class="status-dot success"></span>
                <span>${user.name}</span>
              </div>
            </div>
          </header>

          <section class="content-shell">
            <neuro-dashboard></neuro-dashboard>
          </section>
        </main>
      </div>
    `;

    this.querySelector('#theme-toggle')?.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('neuroshield-theme', next);
    });

    const links = this.querySelectorAll('.nav-item');
    links.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const href = link.getAttribute('href');
        if (href) {
          window.history.pushState({}, '', href);
          store.dispatch({ type: 'SET_ROUTE', payload: href });
        }
      });
    });

    const overview = store.getState().dashboard?.overview;
    if (overview) {
      const statTarget = this.querySelector('.content-shell');
      if (statTarget) {
        statTarget.innerHTML = `
          <div class="stats-grid">
            <neuro-stat-card title="Active Threats" value="${formatNumber(overview.activeThreats)}" change="+12%" tone="danger"></neuro-stat-card>
            <neuro-stat-card title="Critical Incidents" value="${formatNumber(overview.criticalIncidents)}" change="+2" tone="critical"></neuro-stat-card>
            <neuro-stat-card title="Monitored Devices" value="${formatNumber(overview.monitoredDevices)}" change="+18" tone="info"></neuro-stat-card>
            <neuro-stat-card title="Network Events" value="${formatNumber(overview.networkEvents)}" change="+9%" tone="warning"></neuro-stat-card>
            <neuro-stat-card title="Average Trust Score" value="${overview.averageTrustScore}/100" change="-11" tone="success"></neuro-stat-card>
            <neuro-stat-card title="Predicted Attacks" value="${formatNumber(overview.predictedAttacks)}" change="+3" tone="secondary"></neuro-stat-card>
          </div>
          <div class="dashboard-grid">
            <neuro-threat-card></neuro-threat-card>
            <neuro-attack-chain></neuro-attack-chain>
            <neuro-trust-score
              entity-id="device-22"
              score="41"
              previous-score="82"
              risk-level="HIGH"
              timestamp="2026-08-14T10:25:00Z"></neuro-trust-score>
            <div class="panel panel-wide">
              <div class="panel-header">
                <h3>Zero-Trust Enforcement</h3>
              </div>
              <div class="policy-stack">
                <div class="policy-state allow"><span>ALLOW</span><small>Low-risk maintenance session</small></div>
                <div class="policy-state verify"><span>VERIFY</span><small>Privileged access requires MFA</small></div>
                <div class="policy-state restrict"><span>RESTRICT</span><small>Finance endpoints require step-up controls</small></div>
                <div class="policy-state block"><span>BLOCK</span><small>Credential abuse pattern detected</small></div>
                <div class="policy-state isolate"><span>ISOLATE</span><small>Critical host quarantine pending approval</small></div>
              </div>
            </div>
          </div>
        `;
      }
    }
  }
}

customElements.define('neuro-app-shell', AppShell);
