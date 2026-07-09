# AI Facial Expression Challenge (Manga Edition)

A polished, production-quality browser game built entirely client-side using MediaPipe's Face Landmarker AI model. The interface is inspired by a clean, hand-drawn **Japanese manga aesthetic** (thick black lines, pure white backgrounds, Nunito typography, speech bubbles, and chibis) rather than a futuristic cyberpunk dashboard.

The application has **no backend, database, cloud functions, or server requirements**, making it instantly deployable to static hosting platforms like **GitHub Pages**.

---

## 🎨 Design System

- **Background**: `#FFFFFF` (Pure White)
- **Primary Text & Outlines**: `#111111` (Rich Dark Gray / Black)
- **Secondary Text**: `#555555` (Slate Gray)
- **Card Backgrounds**: `#FAFAFA`
- **Borders & Outlines**: `2px solid #111111`
- **Success Color**: `#16A34A` (Green)
- **Warning Color**: `#F59E0B` (Orange)
- **Error Color**: `#DC2626` (Red)
- **Typography**: Nunito (Weights 400, 500, 600, 700) loaded dynamically from Google Fonts.

---

## 🚀 Key Features

1. **Local AI Face Tracking**: Utilizes `@mediapipe/tasks-vision` via CDN to download and run the face landmarker locally. Your webcam frames are processed 100% locally in your browser—no frames or metadata are sent online.
2. **14 Expressions & Head Poses**:
   - *Expressions*: Neutral, Happy, Big Smile, Open Mouth, Surprised, Sad, Angry, Raise Eyebrows, Blink Left, Blink Right.
   - *Head Poses*: Turn Left, Turn Right, Tilt Up, Tilt Down (detected using facial landmark geometric distance ratios).
3. **Web Audio Sound Synthesizer**: Sound effects (clicking, timer ticks, correct chime, wrong buzz, and a retro win fanfare arpeggio) are synthesized programmatically on-the-fly using the native browser **Web Audio API**. There are zero external sound file downloads, avoiding CORS or latency delays.
4. **Manga Confetti System (Party Poppers)**: A custom particle system that throws winking stars, circular bubbles, and ribbons in a hand-drawn manga style onto the screen whenever a pose is successfully held.
5. **Difficulty Settings**: Choose your target pool on the homepage before starting a challenge:
   - **EASY**: Happy, Open Mouth, Raise Eyebrows, Head Left, Head Right.
   - **MEDIUM**: Adds Surprised, Angry, Head Up, Head Down.
   - **HARD**: Adds Big Smile, Sad, Blink Left, Blink Right.
   - **ALL**: Randomly chooses 5 poses from the complete set of 13 active poses.
6. **Responsive Outlines**: Stylized camera container, circular countdown timer, and horizontal confidence gauges that adjust dynamically from desktop down to mobile viewports.

---

## 📂 Project Structure

```
├── dist/                     # Generated static build files (HTML/CSS/JS)
├── public/                   # Static public assets folder
├── src/
│   ├── assets/
│   │   └── css/
│   │       └── style.css     # Main manga-themed stylesheet
│   ├── components/
│   │   ├── Game.js           # Core state machine and game controller
│   │   ├── Camera.js         # Webcam stream loader and mesh canvas drawing
│   │   ├── Score.js          # Score dashboard & pops
│   │   ├── Timer.js          # Circular countdown timer canvas
│   │   ├── ConfidenceBar.js  # Progress fill accuracy gauge
│   │   ├── ExpressionCard.js # Target card showing chibis, details & hints
│   │   └── Results.js        # Scorecard with congratulate chibis & trophy panels
│   ├── utils/
│   │   ├── constants.js      # Threshold values & inline manga SVGs
│   │   ├── Confetti.js       # Manga particle physics drawing system
│   │   ├── SoundSynth.js     # Web Audio API synthesizer
│   │   └── ExpressionDetector.js # Landmark & blendshape checks
│   ├── App.js                # Main application wrapper
│   └── main.js               # Entry script bootstrap
├── index.html                # App skeleton and google fonts load
├── package.json              # Vite scripts & dev dependencies
└── vite.config.js            # Base configuration (relative base urls)
```

---

## 🛠️ Installation & Local Development

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser. (Or [http://localhost:5174](http://localhost:5174) if port 5173 is in use).

### 3. Build Static Package
To prepare files for hosting on GitHub Pages or other static servers:
```bash
npm run build
```
The compiled files will be output to the `dist/` directory with relative links ready to host.
