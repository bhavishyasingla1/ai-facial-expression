// AI Facial Expression Challenge - Score Component

export class Score {
  constructor(container) {
    this.container = container;
    this.score = 0;
    this.render();
  }

  setScore(newScore) {
    if (this.score !== newScore) {
      this.score = newScore;
      const numElem = this.container.querySelector(".score-num");
      if (numElem) {
        numElem.textContent = this.score;
        numElem.classList.add("scale-pop");
        setTimeout(() => {
          numElem.classList.remove("scale-pop");
        }, 200);
      }
    }
  }

  render() {
    this.container.innerHTML = `
      <div class="score-box" id="game-score">
        <div class="score-label">SCORE</div>
        <div class="score-num">${this.score}</div>
      </div>
    `;
  }
}
