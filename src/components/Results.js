// AI Facial Expression Challenge - Results Component
import { SVGS } from "../utils/constants.js";
import { ConfettiSystem } from "../utils/Confetti.js";
import { soundSynth } from "../utils/SoundSynth.js";

export class Results {
  constructor(container, onRestart, onGoHome) {
    this.container = container;
    this.onRestart = onRestart;
    this.onGoHome = onGoHome;
    this.confettiSystem = null;
  }

  show(stats) {
    this.stats = stats;
    this.render();
    this.bindEvents();

    // Play retro major arpeggio victory fanfare
    soundSynth.playVictory();

    // Setup and trigger full-screen-overlay party popper confetti on results card
    const canvas = this.container.querySelector("#results-confetti");
    if (canvas) {
      canvas.width = canvas.offsetWidth || 480;
      canvas.height = canvas.offsetHeight || 600;
      this.confettiSystem = new ConfettiSystem(canvas);
      
      // Trigger dual-stage party poppers!
      this.confettiSystem.trigger();
      setTimeout(() => {
        if (this.confettiSystem) this.confettiSystem.trigger();
      }, 400);
    }
  }

  render() {
    if (!this.stats) return;

    const { rounds, score, accuracy, avgConfidence, streak } = this.stats;

    this.container.innerHTML = `
      <div class="results-container-relative fade-in">
        <!-- Confetti overlay for Results Screen -->
        <canvas id="results-confetti"></canvas>

        <div class="results-layout">
          <!-- Celebratory Character panel at top -->
          <div class="manga-celebration-panel">
            <div class="celebration-mascot-box">
              ${SVGS.CELEBRATE_MASCOT}
            </div>
            
            <div class="celebration-speech-bubble">
              <h2 class="celebration-bubble-title">YOU DID IT, SENSEI!</h2>
              <p class="celebration-bubble-body">Awesome face control! The AI was completely fooled.</p>
            </div>
          </div>

          <header class="manga-header">
            <div class="trophy-illustration">
              ${SVGS.TROPHY}
            </div>
            <h1 class="results-title">CHALLENGE COMPLETE!</h1>
          </header>

          <div class="stats-panel">
            <div class="panel-border-decor"></div>
            <h2 class="panel-title">STATISTICS</h2>
            
            <div class="stats-list">
              <div class="stat-item">
                <span class="stat-name">Rounds Completed</span>
                <span class="stat-value">${rounds}</span>
              </div>
              <div class="stat-item">
                <span class="stat-name">Longest Streak</span>
                <span class="stat-value">${streak} rounds</span>
              </div>
              <div class="stat-item">
                <span class="stat-name">Average Confidence</span>
                <span class="stat-value">${Math.round(avgConfidence * 100)}%</span>
              </div>
              <div class="stat-item">
                <span class="stat-name">Clear Rate</span>
                <span class="stat-value">${Math.round(accuracy * 100)}%</span>
              </div>
              <div class="stat-item final-score-item">
                <span class="stat-name">FINAL SCORE</span>
                <span class="stat-value score-highlight">${score}</span>
              </div>
            </div>
          </div>

          <div class="results-actions">
            <button id="btn-replay" class="btn btn-primary" aria-label="Replay Challenge">REPLAY</button>
            <button id="btn-home" class="btn btn-secondary" aria-label="Back to Home">HOME</button>
          </div>
        </div>
      </div>
    `;
  }

  bindEvents() {
    const replayBtn = this.container.querySelector("#btn-replay");
    const homeBtn = this.container.querySelector("#btn-home");

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        if (this.confettiSystem) this.confettiSystem.clear();
        if (this.onRestart) this.onRestart();
      });
    }
    if (homeBtn) {
      homeBtn.addEventListener("click", () => {
        if (this.confettiSystem) this.confettiSystem.clear();
        if (this.onGoHome) this.onGoHome();
      });
    }
  }
}
