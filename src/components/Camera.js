// AI Facial Expression Challenge - Camera Component
import { MEDIAPIPE_CONFIG } from "../utils/constants.js";
import { ConfettiSystem } from "../utils/Confetti.js";

export class Camera {
  constructor(container, onInferenceResult, onModelLoaded) {
    this.container = container;
    this.onInferenceResult = onInferenceResult;
    this.onModelLoaded = onModelLoaded;
    
    this.video = null;
    this.canvas = null;
    this.ctx = null;
    this.stream = null;
    this.confettiCanvas = null;
    this.confettiSystem = null;
    
    this.faceLandmarker = null;
    this.animationId = null;
    this.lastVideoTime = -1;
    this.isModelLoading = false;

    this.render();
    this.initDOMElements();
  }

  render() {
    this.container.innerHTML = `
      <div class="camera-container" id="camera-viewport">
        <!-- Loader Screen (Manga Styled Speech Bubble) -->
        <div class="camera-loader" id="camera-loading-screen">
          <div class="manga-bubble-container">
            <div class="manga-speed-lines"></div>
            <div class="manga-speech-bubble">
              <p>LOADING AI MODEL...</p>
              <span class="bubble-sub">STAY STILL, SENSEI!</span>
              <div class="loader-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        </div>

        <!-- Camera Permission Warning -->
        <div class="camera-error hidden" id="camera-error-screen">
          <div class="error-panel">
            <h3 class="error-title">CAMERA BLOCKED!</h3>
            <p class="error-desc">We need camera access to detect your expressions. Please check your browser permissions and refresh.</p>
            <button id="btn-retry-camera" class="btn btn-secondary">RETRY ACCESS</button>
          </div>
        </div>

        <!-- Video & Overlay Canvas -->
        <div class="video-wrapper">
          <video id="webcam-video" autoplay playsinline muted></video>
          <canvas id="mesh-canvas"></canvas>
          <canvas id="confetti-canvas"></canvas>
        </div>
      </div>
    `;
  }

  initDOMElements() {
    this.video = this.container.querySelector("#webcam-video");
    this.canvas = this.container.querySelector("#mesh-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.confettiCanvas = this.container.querySelector("#confetti-canvas");
    this.confettiSystem = new ConfettiSystem(this.confettiCanvas);
    
    const retryBtn = this.container.querySelector("#btn-retry-camera");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        this.startWebcam();
      });
    }
  }

  // Lazy-load MediaPipe Face Landmarker
  async loadModel() {
    if (this.faceLandmarker) return;
    this.isModelLoading = true;
    this.showLoading(true);

    try {
      // Import ES modules from jsDelivr CDN
      const visionModule = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/vision_bundle.mjs");
      const { FilesetResolver, FaceLandmarker } = visionModule;

      const vision = await FilesetResolver.forVisionTasks(MEDIAPIPE_CONFIG.wasmUrl);
      
      this.faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: MEDIAPIPE_CONFIG.modelUrl,
          delegate: "GPU"
        },
        outputFaceBlendshapes: true,
        outputFacialTransformationMatrixes: true,
        runningMode: "VIDEO",
        numFaces: 1
      });

      this.isModelLoading = false;
      this.showLoading(false);
      if (this.onModelLoaded) this.onModelLoaded();
    } catch (error) {
      console.error("Failed to load MediaPipe model:", error);
      this.showError("Failed to initialize AI model. Please check network connection.");
    }
  }

  async start() {
    await this.loadModel();
    await this.startWebcam();
  }

  async startWebcam() {
    this.showErrorScreen(false);
    try {
      const constraints = {
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user"
        },
        audio: false
      };
      
      this.stream = await navigator.mediaDevices.getUserMedia(constraints);
      this.video.srcObject = this.stream;
      this.video.addEventListener("loadedmetadata", () => {
        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;
        if (this.confettiCanvas) {
          this.confettiCanvas.width = this.video.videoWidth;
          this.confettiCanvas.height = this.video.videoHeight;
        }
        this.video.play();
        this.startInferenceLoop();
      });
    } catch (err) {
      console.error("Error accessing webcam:", err);
      this.showErrorScreen(true);
    }
  }

  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    if (this.video) {
      this.video.srcObject = null;
    }
    if (this.confettiSystem) {
      this.confettiSystem.clear();
    }
  }

  triggerConfetti() {
    if (this.confettiSystem) {
      this.confettiSystem.trigger();
    }
  }

  startInferenceLoop() {
    const loop = async () => {
      if (!this.faceLandmarker || !this.video || this.video.paused) {
        this.animationId = requestAnimationFrame(loop);
        return;
      }

      const now = performance.now();
      if (this.video.currentTime !== this.lastVideoTime) {
        this.lastVideoTime = this.video.currentTime;
        
        try {
          const results = this.faceLandmarker.detectForVideo(this.video, now);
          this.processResults(results);
        } catch (error) {
          console.error("Inference frame drop:", error);
        }
      }

      this.animationId = requestAnimationFrame(loop);
    };

    this.animationId = requestAnimationFrame(loop);
  }

  processResults(results) {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    const hasFace = results && results.faceLandmarks && results.faceLandmarks.length > 0;
    
    if (hasFace) {
      const landmarks = results.faceLandmarks[0];
      const blendshapes = results.faceBlendshapes && results.faceBlendshapes.length > 0
        ? results.faceBlendshapes[0].categories
        : null;

      // Draw specialized manga pencil-sketch face mesh
      this.drawMangaFaceMesh(landmarks);
      
      if (this.onInferenceResult) {
        this.onInferenceResult(blendshapes, landmarks);
      }
    } else {
      if (this.onInferenceResult) {
        this.onInferenceResult(null, null);
      }
    }
  }

  drawMangaFaceMesh(landmarks) {
    // We import connection constants dynamically from MediaPipe tasks-vision if available,
    // or draw key feature landmarks with clean manga outlines.
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Set styling: Manga pencil sketch lines (thin, low opacity, black/gray)
    ctx.lineWidth = 1;

    // Helper to draw connection lines
    const drawPath = (indices, close = false, color = "rgba(17, 17, 17, 0.4)") => {
      ctx.strokeStyle = color;
      ctx.beginPath();
      for (let i = 0; i < indices.length; i++) {
        const pt = landmarks[indices[i]];
        if (!pt) continue;
        if (i === 0) {
          ctx.moveTo(pt.x * w, pt.y * h);
        } else {
          ctx.lineTo(pt.x * w, pt.y * h);
        }
      }
      if (close && indices.length > 2) {
        ctx.closePath();
      }
      ctx.stroke();
    };

    // Landmark Indexes for outlines:
    // Left eye outline
    const leftEye = [33, 160, 158, 133, 153, 144];
    // Right eye outline
    const rightEye = [362, 385, 387, 263, 373, 380];
    // Left Eyebrow
    const leftEyebrow = [70, 63, 105, 66, 107];
    // Right Eyebrow
    const rightEyebrow = [336, 296, 334, 293, 300];
    // Outer Lips
    const outerLips = [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 308, 324, 318, 402, 317, 14, 87, 178, 95];
    // Face Oval / Jawline
    const faceOval = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];

    // 1. Draw subtle background face tesselation (faint grid)
    // To make it look like a manga comic grid draft, we draw random scattered cross-hatch connections or thin links
    ctx.strokeStyle = "rgba(17, 17, 17, 0.08)";
    ctx.beginPath();
    // We only connect a subset of points to keep it from getting too cluttered
    for (let i = 0; i < landmarks.length; i += 12) {
      const pt1 = landmarks[i];
      const pt2 = landmarks[(i + 4) % landmarks.length];
      if (pt1 && pt2) {
        ctx.moveTo(pt1.x * w, pt1.y * h);
        ctx.lineTo(pt2.x * w, pt2.y * h);
      }
    }
    ctx.stroke();

    // 2. Draw prominent outlines (eyes, lips, brows, face boundary)
    drawPath(leftEye, true, "#111111");
    drawPath(rightEye, true, "#111111");
    drawPath(leftEyebrow, false, "#111111");
    drawPath(rightEyebrow, false, "#111111");
    drawPath(outerLips, true, "#111111");
    drawPath(faceOval, false, "rgba(17, 17, 17, 0.6)");

    // 3. Draw Pupils/Iris as simple dots
    const drawPupil = (idx) => {
      const pt = landmarks[idx];
      if (pt) {
        ctx.fillStyle = "#111111";
        ctx.beginPath();
        ctx.arc(pt.x * w, pt.y * h, 3, 0, 2 * Math.PI);
        ctx.fill();
      }
    };
    drawPupil(468); // Left iris center
    drawPupil(473); // Right iris center
  }

  showLoading(show) {
    const screen = this.container.querySelector("#camera-loading-screen");
    if (screen) {
      if (show) screen.classList.remove("hidden");
      else screen.classList.add("hidden");
    }
  }

  showErrorScreen(show) {
    const screen = this.container.querySelector("#camera-error-screen");
    if (screen) {
      if (show) screen.classList.remove("hidden");
      else screen.classList.add("hidden");
    }
  }

  showError(msg) {
    const screen = this.container.querySelector("#camera-error-screen");
    const desc = this.container.querySelector(".error-desc");
    if (screen && desc) {
      desc.textContent = msg;
      screen.classList.remove("hidden");
    }
  }
}
