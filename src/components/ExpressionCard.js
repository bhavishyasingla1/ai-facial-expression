// AI Facial Expression Challenge - ExpressionCard Component

export class ExpressionCard {
  constructor(container) {
    this.container = container;
    this.expression = null;
    this.renderEmpty();
  }

  setExpression(expression) {
    this.expression = expression;
    this.render();
  }

  triggerSuccess() {
    const cardElem = this.container.querySelector(".expression-card");
    if (cardElem) {
      cardElem.classList.add("success-flash");
      setTimeout(() => {
        cardElem.classList.remove("success-flash");
      }, 500);
    }
  }

  renderEmpty() {
    this.container.innerHTML = `
      <div class="expression-card empty-card" id="game-expression-card">
        <p class="placeholder-text">Waiting for game to start...</p>
      </div>
    `;
  }

  render() {
    if (!this.expression) return;

    const diffClass = this.expression.difficulty.toLowerCase();

    this.container.innerHTML = `
      <div class="expression-card" id="game-expression-card">
        <div class="expression-illustration">
          ${this.expression.svg}
        </div>
        <div class="expression-details">
          <div class="expression-title-row">
            <h2 class="expression-name">${this.expression.name}</h2>
            <span class="difficulty-badge badge-${diffClass}">${this.expression.difficulty}</span>
          </div>
          <p class="expression-description">${this.expression.description}</p>
          <div class="expression-hint-box">
            <span class="hint-tag">HINT</span>
            <span class="hint-text">"${this.expression.hint}"</span>
          </div>
        </div>
      </div>
    `;
  }
}
