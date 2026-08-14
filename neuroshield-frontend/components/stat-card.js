/**
 * Displays KPI metrics for the dashboard.
 *
 * @module components/stat-card
 */

class StatCard extends HTMLElement {
  static get observedAttributes() {
    return ['title', 'value', 'change', 'tone'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const title = this.getAttribute('title') || 'Metric';
    const value = this.getAttribute('value') || '0';
    const change = this.getAttribute('change') || '0';
    const tone = this.getAttribute('tone') || 'info';

    this.innerHTML = `
      <article class="stat-card ${tone}">
        <div class="stat-topline">
          <span>${title}</span>
          <span class="stat-tone ${tone}">${change}</span>
        </div>
        <strong>${value}</strong>
      </article>
    `;
  }
}

customElements.define('neuro-stat-card', StatCard);
