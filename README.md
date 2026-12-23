# AI Facial Expression Challenge

**Copy the face on the screen before the timer ends.** Smile, open your mouth, raise your eyebrows or turn your head, and the game checks it through your webcam. Drawn in a clean manga style.

**[Play it live](https://bhavishyasingla1.github.io/ai-facial-expression/)** (needs a webcam)

![A round: copy the open mouth expression](docs/screenshots/round.jpg)

## How to play

1. Pick a level and press **Start Challenge**.
2. Copy the expression shown on the card and hold it.
3. Finish 5 rounds and see your score.

| Level | Expressions |
|---|---|
| Easy | Happy, open mouth, raised eyebrows, head left, head right |
| Medium | Adds surprised, angry, head up, head down |
| Hard | Adds big smile, sad, left wink, right wink |
| All | 5 random ones from the full set |

![Start screen with the four levels](docs/screenshots/start.jpg)

## Run it on your computer

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/bhavishyasingla1/ai-facial-expression.git
cd ai-facial-expression
npm install
npm run dev
```

## How it works

- **[MediaPipe Face Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker)** finds points on your face and scores each expression.
- [`src/utils/ExpressionDetector.js`](src/utils/ExpressionDetector.js) decides if your face matches the card.
- Sounds are made in code with the Web Audio API, so there are no audio files.
- Built with plain JavaScript and Vite.

## Privacy

The camera is only used inside your browser. No video is uploaded or saved.

---

Made by [Bhavishya Singla](https://bhavishyasingla.com). I build things with AI and show you how. [GitHub](https://github.com/bhavishyasingla1) · [LinkedIn](https://www.linkedin.com/in/bhavishyasingla1/)
