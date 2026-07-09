// AI Facial Expression Challenge - Main Game Component
import { EXPRESSIONS, GAME_CONFIG, SVGS } from "../utils/constants.js";
import { soundSynth } from "../utils/SoundSynth.js";
import { ExpressionDetector } from "../utils/ExpressionDetector.js";
import { Score } from "./Score.js";
import { Timer } from "./Timer.js";
import { Camera } from "./Camera.js";
import { ConfidenceBar } from "./ConfidenceBar.js";
import { ExpressionCard } from "./ExpressionCard.js";
import { Results } from "./Results.js";

export class Game {
  constructor(container) {
    this.container = container;
    
    // Game State
    this.currentScreen = "home"; // 'home', 'how-to-play', 'play', 'results'
    this.roundIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.roundList = [];
    this.selectedDifficulty = "easy"; // Default difficulty selection
    
    this.timeLeft = GAME_CONFIG.roundTimeSeconds;
    this.timerInterval = null;
    
    // Stats collection
    this.successfulRounds = 0;
    this.confidenceSamples = [];
    this.activeRoundOngoing = false;
    this.stableStartTimestamp = null;
    
    // Sub-components
    this.scoreComp = null;
    this.timerComp = null;
    this.cameraComp = null;
    this.confidenceComp = null;
    this.expressionComp = null;
    this.resultsComp = null;
    
    this.showHomeScreen();
  }

  showHomeScreen() {
    this.currentScreen = "home";
    this.cleanupPlayTimer();
    if (this.cameraComp) {
      this.cameraComp.stop();
      this.cameraComp = null;
    }

    this.container.innerHTML = `
      <div class="home-layout fade-in">
        <header class="home-header">
          <div class="mascot-wrapper">
            ${SVGS.MASCOT}
          </div>
          <h1 class="home-title">AI FACIAL EXPRESSION CHALLENGE</h1>
          <p class="home-subtitle">Can you fool the AI? Mimic expressions in real-time!</p>
        </header>

        <div class="manga-preview-grid">
          <div class="preview-card">
            <div class="preview-svg">${SVGS.HAPPY}</div>
            <div class="preview-label">SMILE</div>
          </div>
          <div class="preview-card">
            <div class="preview-svg">${SVGS.SURPRISED}</div>
            <div class="preview-label">SHOCK</div>
          </div>
          <div class="preview-card">
            <div class="preview-svg">${SVGS.ANGRY}</div>
            <div class="preview-label">ANGRY</div>
          </div>
          <div class="preview-card">
            <div class="preview-svg">${SVGS.SAD}</div>
            <div class="preview-label">SAD</div>
          </div>
        </div>

        <div class="difficulty-select-box">
          <span class="difficulty-label">Select Difficulty</span>
          <div class="difficulty-options">
            <button class="btn-diff ${this.selectedDifficulty === 'easy' ? 'active' : ''}" data-difficulty="easy" aria-label="Easy Difficulty">EASY</button>
            <button class="btn-diff ${this.selectedDifficulty === 'medium' ? 'active' : ''}" data-difficulty="medium" aria-label="Medium Difficulty">MEDIUM</button>
            <button class="btn-diff ${this.selectedDifficulty === 'hard' ? 'active' : ''}" data-difficulty="hard" aria-label="Hard Difficulty">HARD</button>
            <button class="btn-diff ${this.selectedDifficulty === 'all' ? 'active' : ''}" data-difficulty="all" aria-label="All Expressions">ALL</button>
          </div>
        </div>

        <div class="home-actions">
          <button id="btn-start" class="btn btn-primary" aria-label="Start Game">START CHALLENGE</button>
          <button id="btn-how-to" class="btn btn-secondary" aria-label="How to Play">HOW TO PLAY</button>
        </div>

        <footer class="home-footer">
          <p>Runs completely inside your browser. No data is sent online.</p>
        </footer>
      </div>
    `;

    this.bindHomeEvents();
  }

  bindHomeEvents() {
    const startBtn = this.container.querySelector("#btn-start");
    const howToBtn = this.container.querySelector("#btn-how-to");
    const diffButtons = this.container.querySelectorAll(".btn-diff");

    diffButtons.forEach(btn => {
      btn.addEventListener("click", (e) => {
        soundSynth.playClick();
        this.selectedDifficulty = e.target.dataset.difficulty;
        
        diffButtons.forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
      });
    });

    if (startBtn) {
      startBtn.addEventListener("click", () => {
        soundSynth.playClick();
        this.startNewChallenge();
      });
    }
    if (howToBtn) {
      howToBtn.addEventListener("click", () => {
        soundSynth.playClick();
        this.showHowToPlay();
      });
    }
  }

  showHowToPlay() {
    this.currentScreen = "how-to-play";
    this.container.innerHTML = `
      <div class="how-to-layout fade-in">
        <h1 class="how-to-title">HOW TO PLAY</h1>
        
        <div class="instruction-panels">
          <div class="manga-panel">
            <div class="panel-header">
              <span class="panel-num">01</span>
              <h3 class="panel-heading">FACE THE CAMERA</h3>
            </div>
            <p class="panel-desc">Allow camera permissions. The AI model loads locally in the browser to map your face mesh.</p>
            <div class="panel-illustration">
              <svg viewBox="0 0 100 80" class="mini-ill" width="100%">
                <rect x="25" y="15" width="50" height="36" rx="4" stroke="#111111" stroke-width="2" fill="#FFFFFF" />
                <circle cx="50" cy="33" r="8" stroke="#111111" stroke-width="2" fill="none" />
                <path d="M46 31.5 L49 34.5 L55 27" stroke="#16A34A" stroke-width="2" fill="none" stroke-linecap="round" />
                <path d="M10 60 L90 60" stroke="#111111" stroke-width="1" stroke-dasharray="3 3" />
              </svg>
            </div>
          </div>

          <div class="manga-panel">
            <div class="panel-header">
              <span class="panel-num">02</span>
              <h3 class="panel-heading">COPY EXPRESSION</h3>
            </div>
            <p class="panel-desc">Look at the target expression card at the bottom. Copy it precisely—like smiling, blinking, or tilting your head!</p>
            <div class="panel-illustration">
              <svg viewBox="0 0 100 80" class="mini-ill" width="100%">
                <circle cx="50" cy="35" r="20" stroke="#111111" stroke-width="2" fill="#FFFFFF" />
                <path d="M40 30 Q44 26 48 30" stroke="#111111" stroke-width="2" fill="none" stroke-linecap="round" />
                <path d="M52 30 Q56 26 60 30" stroke="#111111" stroke-width="2" fill="none" stroke-linecap="round" />
                <path d="M42 45 Q50 53 58 45" stroke="#111111" stroke-width="2" fill="none" stroke-linecap="round" />
              </svg>
            </div>
          </div>

          <div class="manga-panel">
            <div class="panel-header">
              <span class="panel-num">03</span>
              <h3 class="panel-heading">HOLD STABLE POSE</h3>
            </div>
            <p class="panel-desc">The confidence meter shows how close you are. Hold the pose stably for 300 milliseconds to score points.</p>
            <div class="panel-illustration">
              <svg viewBox="0 0 100 80" class="mini-ill" width="100%">
                <path d="M35 15 L65 15 L60 45 Q55 53 50 53 Q45 53 40 45 Z" stroke="#111111" stroke-width="2" fill="#FFFFFF" />
                <path d="M22 20 L27 20 M24 17 L24 23 M78 20 L83 20 M80 17 L80 23" stroke="#111111" stroke-width="1.5" />
                <rect x="25" y="60" width="50" height="8" rx="2" stroke="#111111" stroke-width="2" fill="#FFFFFF" />
                <rect x="25" y="60" width="40" height="8" rx="2" fill="#16A34A" stroke="#111111" stroke-width="2" />
              </svg>
            </div>
          </div>
        </div>

        <div class="how-to-actions">
          <button id="btn-begin" class="btn btn-primary" aria-label="Begin Challenge">BEGIN CHALLENGE</button>
        </div>
      </div>
    `;

    const beginBtn = this.container.querySelector("#btn-begin");
    if (beginBtn) {
      beginBtn.addEventListener("click", () => {
        soundSynth.playClick();
        this.startNewChallenge();
      });
    }
  }

  startNewChallenge() {
    this.currentScreen = "play";
    this.score = 0;
    this.roundIndex = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.successfulRounds = 0;
    this.confidenceSamples = [];
    
    // Pick the list based on difficulty
    let pool = EXPRESSIONS.filter(e => e.id !== "neutral");
    
    const easyIds = ["happy", "open_mouth", "raise_eyebrows", "head_left", "head_right"];
    const mediumIds = [...easyIds, "surprised", "angry", "head_up", "head_down"];
    const hardIds = ["big_smile", "sad", "blink_left", "blink_right", "surprised", "angry"];

    if (this.selectedDifficulty === "easy") {
      pool = pool.filter(e => easyIds.includes(e.id));
    } else if (this.selectedDifficulty === "medium") {
      pool = pool.filter(e => mediumIds.includes(e.id));
    } else if (this.selectedDifficulty === "hard") {
      pool = pool.filter(e => hardIds.includes(e.id));
    } // 'all' uses the whole pool of 13 expressions

    // Shuffle and pick 5 expressions
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    
    // Fill round list, repeating if the pool is smaller than round count
    this.roundList = [];
    for (let i = 0; i < GAME_CONFIG.roundCount; i++) {
      this.roundList.push(shuffled[i % shuffled.length]);
    }

    this.renderPlayLayout();
  }

  renderPlayLayout() {
    this.container.innerHTML = `
      <div class="play-layout fade-in">
        <header class="play-top-bar">
          <div id="score-mount"></div>
          <div class="round-tracker" aria-live="polite">ROUND <span id="round-num">1</span>/${GAME_CONFIG.roundCount}</div>
          <div id="timer-mount"></div>
        </header>

        <!-- Camera Container -->
        <div class="camera-mount-wrapper">
          <div id="camera-mount"></div>
          
          <!-- Large manga text overlay for round result feedback -->
          <div class="round-feedback hidden" id="round-feedback-overlay">
            <div class="feedback-bubble">
              <span class="feedback-text" id="feedback-message">SUCCESS!</span>
            </div>
          </div>
        </div>

        <!-- Dashboard / Under-camera controls -->
        <div class="dashboard-bar">
          <div id="confidence-mount"></div>
          <div id="expression-mount"></div>
        </div>

        <!-- Mute Toggle -->
        <button id="btn-mute" class="sound-toggle" aria-label="Toggle Sound">
          <svg viewBox="0 0 24 24" class="sound-icon" width="24" height="24" fill="none" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <line x1="23" y1="9" x2="17" y2="15"></line>
            <line x1="17" y1="9" x2="23" y2="15"></line>
          </svg>
        </button>
      </div>
    `;

    // Mount sub-components
    this.scoreComp = new Score(this.container.querySelector("#score-mount"));
    this.timerComp = new Timer(this.container.querySelector("#timer-mount"));
    this.confidenceComp = new ConfidenceBar(this.container.querySelector("#confidence-mount"));
    this.expressionComp = new ExpressionCard(this.container.querySelector("#expression-mount"));
    
    // Set sound icon matching current state
    this.updateSoundIcon();

    const muteBtn = this.container.querySelector("#btn-mute");
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        const isMuted = soundSynth.toggleMute();
        this.updateSoundIcon(isMuted);
      });
    }

    // Initialize Camera Component with model load triggers
    this.cameraComp = new Camera(
      this.container.querySelector("#camera-mount"),
      (blendshapes, landmarks) => this.handleInferenceFrame(blendshapes, landmarks),
      () => this.startRound()
    );

    // Start camera stream (loads model, then starts stream)
    this.cameraComp.start();
  }

  updateSoundIcon(isMuted = soundSynth.isMuted) {
    const muteBtn = this.container.querySelector("#btn-mute");
    if (!muteBtn) return;
    
    if (isMuted) {
      muteBtn.innerHTML = `
        <svg viewBox="0 0 24 24" class="sound-icon" width="24" height="24" fill="none" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>
      `;
    } else {
      muteBtn.innerHTML = `
        <svg viewBox="0 0 24 24" class="sound-icon" width="24" height="24" fill="none" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        </svg>
      `;
    }
  }

  startRound() {
    if (this.roundIndex >= GAME_CONFIG.roundCount) {
      this.finishChallenge();
      return;
    }

    this.activeRoundOngoing = true;
    this.stableStartTimestamp = null;
    this.timeLeft = GAME_CONFIG.roundTimeSeconds;

    // Update Round Counter
    const roundNumElem = this.container.querySelector("#round-num");
    if (roundNumElem) roundNumElem.textContent = this.roundIndex + 1;

    // Set Target Expression Card
    const targetExpr = this.roundList[this.roundIndex];
    this.expressionComp.setExpression(targetExpr);

    // Reset components
    this.timerComp.setTime(this.timeLeft, GAME_CONFIG.roundTimeSeconds);
    this.confidenceComp.setConfidence(0);

    // Hide feedback overlay
    this.showFeedbackOverlay(false);

    // Setup active play countdown timer
    this.cleanupPlayTimer();
    this.timerInterval = setInterval(() => {
      this.timeLeft -= 1.0;
      
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.timerComp.setTime(this.timeLeft, GAME_CONFIG.roundTimeSeconds);
        this.handleRoundTimeout();
      } else {
        this.timerComp.setTime(this.timeLeft, GAME_CONFIG.roundTimeSeconds);
        // Play tick sound on full seconds
        if (Math.ceil(this.timeLeft) <= 5) {
          soundSynth.playTick();
        }
      }
    }, 1000);
  }

  handleInferenceFrame(blendshapes, landmarks) {
    if (!this.activeRoundOngoing) return;

    const targetExpr = this.roundList[this.roundIndex];
    if (!targetExpr) return;

    // Detect target expression criteria match
    const { detected, confidence } = ExpressionDetector.detect(blendshapes, landmarks, targetExpr.id);
    
    // Accumulate confidence for statistics
    this.confidenceSamples.push(confidence);

    // Update UI bar
    this.confidenceComp.setConfidence(confidence);

    if (detected) {
      if (this.stableStartTimestamp === null) {
        this.stableStartTimestamp = performance.now();
      } else {
        const duration = performance.now() - this.stableStartTimestamp;
        if (duration >= GAME_CONFIG.stableMsThreshold) {
          // Success triggered!
          this.handleRoundSuccess();
        }
      }
    } else {
      this.stableStartTimestamp = null;
    }
  }

  handleRoundSuccess() {
    this.activeRoundOngoing = false;
    this.cleanupPlayTimer();
    soundSynth.playCorrect();

    // Trigger manga party poppers confetti on the webcam overlay
    if (this.cameraComp) {
      this.cameraComp.triggerConfetti();
    }

    // Score computation: base points + time remaining bonus
    const timeBonus = Math.round(this.timeLeft * 10);
    const roundScore = 100 + timeBonus;
    this.score += roundScore;
    
    this.successfulRounds++;
    this.streak++;
    if (this.streak > this.maxStreak) this.maxStreak = this.streak;

    // Update score indicator with pop animation
    this.scoreComp.setScore(this.score);

    // Trigger visual highlights
    this.expressionComp.triggerSuccess();
    this.showFeedbackOverlay(true, "SUCCESS!", "success");

    // Wait and advance
    setTimeout(() => {
      this.roundIndex++;
      this.startRound();
    }, 1500);
  }

  handleRoundTimeout() {
    this.activeRoundOngoing = false;
    this.cleanupPlayTimer();
    soundSynth.playWrong();

    this.streak = 0; // Break the streak
    
    this.showFeedbackOverlay(true, "TIME'S UP!", "timeout");

    // Wait and advance
    setTimeout(() => {
      this.roundIndex++;
      this.startRound();
    }, 1500);
  }

  showFeedbackOverlay(show, message = "", type = "success") {
    const overlay = this.container.querySelector("#round-feedback-overlay");
    const msgElem = this.container.querySelector("#feedback-message");
    
    if (overlay && msgElem) {
      if (show) {
        msgElem.textContent = message;
        overlay.className = `round-feedback feedback-${type} fade-in`;
      } else {
        overlay.className = "round-feedback hidden";
      }
    }
  }

  cleanupPlayTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  finishChallenge() {
    this.currentScreen = "results";
    this.cleanupPlayTimer();
    if (this.cameraComp) {
      this.cameraComp.stop();
      this.cameraComp = null;
    }

    // Compute stats
    const totalRounds = GAME_CONFIG.roundCount;
    const accuracy = this.successfulRounds / totalRounds;
    
    const avgConfidence = this.confidenceSamples.length > 0
      ? this.confidenceSamples.reduce((sum, val) => sum + val, 0) / this.confidenceSamples.length
      : 0;

    // Render results
    this.resultsComp = new Results(
      this.container,
      () => {
        soundSynth.playClick();
        this.startNewChallenge();
      },
      () => {
        soundSynth.playClick();
        this.showHomeScreen();
      }
    );

    this.resultsComp.show({
      rounds: totalRounds,
      score: this.score,
      accuracy,
      avgConfidence,
      streak: this.maxStreak
    });
  }
}
