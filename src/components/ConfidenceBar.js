// AI Facial Expression Challenge - ConfidenceBar Component

export class ConfidenceBar {
  constructor(container) {
    this.container = container;
    this.confidence = 0;
    this.render();
  }

  setConfidence(value) {
    this.confidence = Math.max(0, Math.min(1.0, value));
    const percentage = Math.round(this.confidence * 100);

    const valElem = this.container.querySelector(".confidence-value");
    const fillElem = this.container.querySelector(".confidence-fill");

    if (valElem) {
      valElem.textContent = `${percentage}%`;
    }
    if (fillElem) {
      fillElem.style.width = `${percentage}%`;
    }
  }

  render() {
    this.container.innerHTML = `
      <div class="confidence-bar-container" id="game-confidence">
        <div class="confidence-label">
          <span>Confidence</span>
          <span class="confidence-value">0%</span>
        </div>
        <div class="confidence-track">
          <div class="confidence-fill"></div>
        </div>
      </div>
    `;
  }
}
