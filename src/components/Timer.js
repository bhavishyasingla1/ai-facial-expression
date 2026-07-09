// AI Facial Expression Challenge - Timer Component

export class Timer {
  constructor(container) {
    this.container = container;
    this.timeLeft = 15;
    this.totalTime = 15;
    this.render();
    this.canvas = this.container.querySelector("canvas");
    this.ctx = this.canvas.getContext("2d");
    this.draw();
  }

  setTime(timeLeft, totalTime = 15) {
    this.timeLeft = timeLeft;
    this.totalTime = totalTime;
    this.draw();
  }

  render() {
    this.container.innerHTML = `
      <div class="timer-box" id="game-timer">
        <canvas width="70" height="70" aria-label="Timer"></canvas>
      </div>
    `;
  }

  draw() {
    if (!this.ctx || !this.canvas) return;

    const ctx = this.ctx;
    const size = 70;
    const center = size / 2;
    const radius = 28;

    ctx.clearRect(0, 0, size, size);

    // Draw background circle (light gray line)
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = "#EEEEEE";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw active timer progress outline
    const progress = Math.max(0, Math.min(1.0, this.timeLeft / this.totalTime));
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (2 * Math.PI * progress);

    ctx.beginPath();
    ctx.arc(center, center, radius, startAngle, endAngle);
    
    // Critical state is in the final second (<= 1.0s)
    const isCritical = this.timeLeft <= 1.0 && this.timeLeft > 0;
    ctx.strokeStyle = isCritical ? "#DC2626" : "#111111";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Draw text inside
    ctx.fillStyle = isCritical ? "#DC2626" : "#111111";
    ctx.font = "bold 20px 'Nunito', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    // Show integer ceiling of remaining time
    const displayNum = Math.max(0, Math.ceil(this.timeLeft));
    ctx.fillText(displayNum, center, center);
  }
}
