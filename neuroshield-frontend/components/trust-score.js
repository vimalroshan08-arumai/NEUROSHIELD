/**
 * Displays dynamic trust score and contributing factors.
 *
 * @module components/trust-score
 */

class TrustScore extends HTMLElement {
  static get observedAttributes() {
    return ['entity-id', 'score', 'previous-score', 'risk-level', 'timestamp'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const score = Number(this.getAttribute('score') || 0);
    const previousScore = Number(this.getAttribute('previous-score') || score);
    const riskLevel = (this.getAttribute('risk-level') || 'Caution').toUpperCase();
    const diff = previousScore - score;
    const timestamp = this.getAttribute('timestamp') || new Date().toISOString();

    this.innerHTML = `
      <article class="panel">
        <div class="panel-header">
          <h3>Dynamic Trust</h3>
          <span class="badge ${riskLevel.toLowerCase() === 'high' ? 'danger' : 'warning'}">${riskLevel}</span>
        </div>
        <div class="trust-score-block">
          <div class="trust-number">${score} <small>/ 100</small></div>
          <div class="trust-change">↓ ${diff} points</div>
          <div class="trust-meta">Updated ${new Date(timestamp).toLocaleString()}</div>
        </div>
        <ul class="factor-list">
          <li>Failed authentication</li>
          <li>Abnormal network behavior</li>
          <li>Privilege escalation attempt</li>
        </ul>
      </article>
    `;
  }
}

customElements.define('neuro-trust-score', TrustScore);
