/**
 * Reusable attack-chain component.
 *
 * @module components/attack-chain
 */

class AttackChain extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = `
      <article class="panel panel-wide">
        <div class="panel-header">
          <h3>Predictive Attack Chain</h3>
          <span class="badge info">87% confidence</span>
        </div>
        <div class="chain-graph">
          <div class="chain-step complete">Failed Login</div>
          <div class="chain-step complete">Unusual Login</div>
          <div class="chain-step active">Privilege Escalation</div>
          <div class="chain-step predicted">Lateral Movement</div>
        </div>
      </article>
    `;
  }
}

customElements.define('neuro-attack-chain', AttackChain);
