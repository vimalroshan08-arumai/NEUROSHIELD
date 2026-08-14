/**
 * Displays a threat summary card.
 *
 * @module components/threat-card
 */

class ThreatCard extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = `
      <article class="panel">
        <div class="panel-header">
          <h3>AI Threats</h3>
          <span class="badge danger">18 active</span>
        </div>
        <div class="list-stack">
          <div class="threat-item">
            <div>
              <strong>Credential Dumping</strong>
              <small>Privilege escalation</small>
            </div>
            <span class="risk-label critical">CRITICAL</span>
          </div>
          <div class="threat-item">
            <div>
              <strong>Unusual Login</strong>
              <small>Execution</small>
            </div>
            <span class="risk-label high">HIGH</span>
          </div>
          <div class="threat-item">
            <div>
              <strong>Lateral Access</strong>
              <small>Predicted next stage</small>
            </div>
            <span class="risk-label medium">MEDIUM</span>
          </div>
        </div>
      </article>
    `;
  }
}

customElements.define('neuro-threat-card', ThreatCard);
