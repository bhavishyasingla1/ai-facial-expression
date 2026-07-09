// AI Facial Expression Challenge - Constants

// SVGs for Manga Illustrations
export const SVGS = {
  MASCOT: `
    <svg viewBox="0 0 100 100" class="manga-svg" width="100%" height="100%">
      <!-- Head -->
      <circle cx="50" cy="45" r="30" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Cat-like ears -->
      <path d="M28 20 L20 35 M24 23 L22 30" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <path d="M28 20 L38 27" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <path d="M72 20 L80 35" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <path d="M72 20 L62 27" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Hair/Tuft -->
      <path d="M45 15 Q50 8 55 15" stroke="#111111" stroke-width="2" fill="none" />
      <!-- Eyes (Happy arcs) -->
      <path d="M38 42 Q42 37 46 42" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <path d="M54 42 Q58 37 62 42" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Rosy cheeks (manga lines) -->
      <path d="M32 48 L35 52 M35 48 L38 52" stroke="#111111" stroke-width="1.5" />
      <path d="M62 48 L65 52 M65 48 L68 52" stroke="#111111" stroke-width="1.5" />
      <!-- Mouth (Cute w shape) -->
      <path d="M47 50 Q50 53 53 50" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Body & Waving Hand -->
      <path d="M35 74 Q30 85 20 82" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <path d="M65 74 Q75 62 82 52" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Waving indicator lines -->
      <path d="M85 45 Q88 48 86 52 M88 42 Q92 46 89 51" stroke="#111111" stroke-width="1.5" fill="none" />
      <!-- Torso outline -->
      <path d="M35 74 L38 90 L62 90 L65 74" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Sparkles -->
      <path d="M12 25 L16 25 M14 23 L14 27" stroke="#111111" stroke-width="1.5" />
      <path d="M85 25 L89 25 M87 23 L87 27" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  CELEBRATE_MASCOT: `
    <svg viewBox="0 0 120 120" class="manga-svg" width="100%" height="100%">
      <!-- Speed/Action burst background lines -->
      <path d="M10 60 L22 60 M98 60 L110 60 M60 10 V22 M60 98 V110 M25 25 L35 35 M85 25 L95 35 M25 95 L35 85 M85 95 L95 85" stroke="#111111" stroke-width="1.5" />
      
      <!-- Chibi Head -->
      <circle cx="60" cy="55" r="28" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      
      <!-- Party Hat -->
      <path d="M60 27 L50 7 L70 7 Z" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <circle cx="60" cy="4" r="3" stroke="#111111" stroke-width="2" fill="#FFFFFF" />
      <path d="M54 20 Q60 15 66 20" stroke="#111111" stroke-width="1.5" />
      
      <!-- Winking/Happy closed eyes -->
      <path d="M46 51 Q50 46 54 51" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <path d="M66 51 Q70 46 74 51" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      
      <!-- Huge open happy mouth -->
      <path d="M50 63 Q60 78 70 63 Z" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <path d="M54 67 Q60 73 66 67" stroke="#DC2626" stroke-width="2" fill="none" />
      
      <!-- Cheeks lines -->
      <path d="M40 58 L43 62 M43 58 L46 62" stroke="#111111" stroke-width="1.5" />
      <path d="M74 58 L77 62 M77 58 L80 62" stroke="#111111" stroke-width="1.5" />
      
      <!-- Raised Waving Arms -->
      <path d="M36 82 C30 72 22 70 20 74 C18 78 24 82 32 86" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <path d="M84 82 C90 72 98 70 100 74 C102 78 96 82 88 86" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      
      <!-- Body / Clothes (manga lines) -->
      <path d="M44 82 L48 105 H72 L76 82" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      
      <!-- Confetti sparkles on sides -->
      <path d="M15 40 L19 40 M17 38 L17 42" stroke="#111111" stroke-width="1.5" />
      <path d="M101 40 L105 40 M103 38 L103 42" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  TROPHY: `
    <svg viewBox="0 0 120 120" class="manga-svg" width="100%" height="100%">
      <!-- Sparkle stars -->
      <path d="M20 30 L26 30 M23 27 L23 33" stroke="#111111" stroke-width="1.5" />
      <path d="M100 25 L106 25 M103 22 L103 28" stroke="#111111" stroke-width="1.5" />
      <path d="M15 80 L19 80 M17 78 L17 82" stroke="#111111" stroke-width="1.5" />
      <!-- Trophy Cup -->
      <path d="M40 30 L80 30 L75 65 Q70 80 60 80 Q50 80 45 65 Z" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Handles -->
      <path d="M40 38 H30 C22 38 22 55 30 55 H42" stroke="#111111" stroke-width="2.5" fill="none" />
      <path d="M80 38 H90 C98 38 98 55 90 55 H78" stroke="#111111" stroke-width="2.5" fill="none" />
      <!-- Stem -->
      <path d="M60 80 V95" stroke="#111111" stroke-width="2.5" fill="none" />
      <!-- Base -->
      <rect x="42" y="95" width="36" height="12" rx="4" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <rect x="35" y="107" width="50" height="6" rx="2" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Details / Manga lines -->
      <path d="M55 40 H65 M50 48 H70 M53 56 H67" stroke="#111111" stroke-width="1.5" />
      <!-- Speed/Action lines around -->
      <path d="M12 50 H24 M96 50 H108 M60 10 V18" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  NEUTRAL: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Eyes -->
      <circle cx="38" cy="45" r="3" fill="#111111" />
      <circle cx="62" cy="45" r="3" fill="#111111" />
      <!-- Eyebrows (flat) -->
      <line x1="33" y1="37" x2="43" y2="37" stroke="#111111" stroke-width="2" stroke-linecap="round" />
      <line x1="57" y1="37" x2="67" y2="37" stroke="#111111" stroke-width="2" stroke-linecap="round" />
      <!-- Mouth (neutral straight line) -->
      <line x1="43" y1="62" x2="57" y2="62" stroke="#111111" stroke-width="2.5" stroke-linecap="round" />
      <!-- Speech bubble (silent '...') -->
      <path d="M72 20 Q80 12 90 20 Q95 28 85 32 Q82 31 78 30 Z" stroke="#111111" stroke-width="1.5" fill="#FFFFFF" />
      <circle cx="81" cy="22" r="1" fill="#111111" />
      <circle cx="85" cy="22" r="1" fill="#111111" />
      <circle cx="89" cy="22" r="1" fill="#111111" />
    </svg>
  `,
  HAPPY: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Smiling Eyes (^ ^) -->
      <path d="M32 46 Q38 38 44 46" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <path d="M56 46 Q62 38 68 46" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Cheeks -->
      <path d="M28 54 L31 58 M32 54 L35 58" stroke="#111111" stroke-width="1.5" />
      <path d="M65 54 L68 58 M69 54 L72 58" stroke="#111111" stroke-width="1.5" />
      <!-- Mouth (curved smile) -->
      <path d="M40 60 Q50 70 60 60" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Sparkles -->
      <path d="M78 28 L82 28 M80 26 L80 30" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  SAD: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Sad eyes (downward slopes) -->
      <path d="M32 46 Q38 52 44 46" stroke="#111111" stroke-width="2" fill="none" stroke-linecap="round" />
      <path d="M56 46 Q62 52 68 46" stroke="#111111" stroke-width="2" fill="none" stroke-linecap="round" />
      <!-- Eyebrows (slanted upwards in middle) -->
      <path d="M30 38 Q38 34 44 40" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <path d="M56 40 Q62 34 70 38" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Tear droplets -->
      <path d="M33 52 C33 55 31 57 29 57 C27 57 27 55 29 52 Z" stroke="#111111" stroke-width="1.5" fill="#FFFFFF" />
      <!-- Frowning mouth -->
      <path d="M42 66 Q50 58 58 66" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
    </svg>
  `,
  SURPRISED: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Wide open eyes -->
      <circle cx="37" cy="44" r="5" stroke="#111111" stroke-width="2" fill="none" />
      <circle cx="37" cy="44" r="2" fill="#111111" />
      <circle cx="63" cy="44" r="5" stroke="#111111" stroke-width="2" fill="none" />
      <circle cx="63" cy="44" r="2" fill="#111111" />
      <!-- Raised eyebrows -->
      <path d="M30 32 Q37 26 44 32" stroke="#111111" stroke-width="2" fill="none" stroke-linecap="round" />
      <path d="M56 32 Q63 26 70 32" stroke="#111111" stroke-width="2" fill="none" stroke-linecap="round" />
      <!-- Big open circular mouth -->
      <ellipse cx="50" cy="65" rx="7" ry="10" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Action lines -->
      <path d="M12 25 L18 29 M88 25 L82 29 M50 8 M50 14" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  ANGRY: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Slanted angry eyes -->
      <path d="M30 46 L42 49" stroke="#111111" stroke-width="3.5" fill="none" stroke-linecap="round" />
      <path d="M70 46 L58 49" stroke="#111111" stroke-width="3.5" fill="none" stroke-linecap="round" />
      <circle cx="36" cy="50" r="2.5" fill="#111111" />
      <circle cx="64" cy="50" r="2.5" fill="#111111" />
      <!-- Fury forehead mark -->
      <path d="M75 22 L79 26 M79 22 L75 26" stroke="#DC2626" stroke-width="1.5" />
      <path d="M77 20 H81 M79 18 V22" stroke="#DC2626" stroke-width="1.5" />
      <!-- Angled mouth -->
      <path d="M40 66 L50 62 L60 66" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Shadow/gritted teeth detail -->
      <line x1="45" y1="64" x2="55" y2="64" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  BIG_SMILE: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Closed happy eyes -->
      <path d="M30 43 Q37 34 44 43" stroke="#111111" stroke-width="3" fill="none" stroke-linecap="round" />
      <path d="M56 43 Q63 34 70 43" stroke="#111111" stroke-width="3" fill="none" stroke-linecap="round" />
      <!-- Huge open smiling mouth showing teeth line -->
      <path d="M36 56 Q50 78 64 56 Z" stroke="#111111" stroke-width="2.5" fill="#FAFAFA" />
      <line x1="36" y1="56" x2="64" y2="56" stroke="#111111" stroke-width="2.5" />
      <line x1="42" y1="62" x2="58" y2="62" stroke="#111111" stroke-width="1.5" opacity="0.5" />
      <!-- Cheeks -->
      <path d="M26 50 L29 54 M29 50 L32 54" stroke="#111111" stroke-width="1.5" />
      <path d="M68 50 L71 54 M71 50 L74 54" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  OPEN_MOUTH: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Simple dot eyes -->
      <circle cx="38" cy="43" r="3" fill="#111111" />
      <circle cx="62" cy="43" r="3" fill="#111111" />
      <!-- Giant open mouth -->
      <ellipse cx="50" cy="65" rx="14" ry="16" stroke="#111111" stroke-width="2.5" fill="#111111" />
      <!-- Tongue detail -->
      <path d="M42 74 Q50 68 58 74" stroke="#FFFFFF" stroke-width="2.5" fill="none" />
    </svg>
  `,
  RAISE_EYEBROWS: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Normal dot eyes -->
      <circle cx="38" cy="47" r="3" fill="#111111" />
      <circle cx="62" cy="47" r="3" fill="#111111" />
      <!-- Eyebrows raised very high -->
      <path d="M28 29 Q38 18 45 28" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <path d="M55 28 Q62 18 72 29" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Subtle sweat droplet -->
      <path d="M76 40 Q77 43 75 45 Q73 43 75 40" stroke="#111111" stroke-width="1.5" fill="none" />
      <!-- Neutral smile -->
      <path d="M43 62 Q50 67 57 62" stroke="#111111" stroke-width="2" fill="none" stroke-linecap="round" />
    </svg>
  `,
  BLINK_LEFT: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Left eye winking (straight line) -->
      <line x1="30" y1="45" x2="44" y2="45" stroke="#111111" stroke-width="3" stroke-linecap="round" />
      <!-- Right eye open -->
      <circle cx="62" cy="45" r="4.5" fill="#111111" />
      <!-- Small smile -->
      <path d="M42 60 Q50 68 58 60" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Fun sparkles -->
      <path d="M22 30 L26 30 M24 28 L24 32" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  BLINK_RIGHT: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Left eye open -->
      <circle cx="38" cy="45" r="4.5" fill="#111111" />
      <!-- Right eye winking (straight line) -->
      <line x1="56" y1="45" x2="70" y2="45" stroke="#111111" stroke-width="3" stroke-linecap="round" />
      <!-- Small smile -->
      <path d="M42 60 Q50 68 58 60" stroke="#111111" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <!-- Fun sparkles -->
      <path d="M78 30 L82 30 M80 28 L80 32" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  HEAD_LEFT: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Shifted face features to the left side (x-direction shifted) -->
      <circle cx="28" cy="46" r="3" fill="#111111" />
      <circle cx="48" cy="46" r="3" fill="#111111" />
      <line x1="33" y1="62" x2="43" y2="62" stroke="#111111" stroke-width="2" />
      <!-- Speed motion lines on the right, indicating turning left -->
      <path d="M72 40 H84 M76 50 H88 M70 60 H80" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  HEAD_RIGHT: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Shifted face features to the right side (x-direction shifted) -->
      <circle cx="52" cy="46" r="3" fill="#111111" />
      <circle cx="72" cy="46" r="3" fill="#111111" />
      <line x1="57" y1="62" x2="67" y2="62" stroke="#111111" stroke-width="2" />
      <!-- Speed motion lines on the left, indicating turning right -->
      <path d="M16 40 H28 M12 50 H24 M20 60 H30" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  HEAD_UP: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Shifted face features UP -->
      <circle cx="38" cy="34" r="3" fill="#111111" />
      <circle cx="62" cy="34" r="3" fill="#111111" />
      <path d="M44 48 Q50 45 56 48" stroke="#111111" stroke-width="2" fill="none" />
      <!-- Nostril marks (tilt indicator) -->
      <circle cx="48" cy="40" r="1" fill="#111111" />
      <circle cx="52" cy="40" r="1" fill="#111111" />
      <!-- Speed lines at the bottom pointing up -->
      <path d="M45 88 V80 M50 90 V82 M55 88 V80" stroke="#111111" stroke-width="1.5" />
    </svg>
  `,
  HEAD_DOWN: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="50" r="38" stroke="#111111" stroke-width="2.5" fill="#FFFFFF" />
      <!-- Shifted face features DOWN -->
      <circle cx="38" cy="62" r="3" fill="#111111" />
      <circle cx="62" cy="62" r="3" fill="#111111" />
      <line x1="43" y1="74" x2="57" y2="74" stroke="#111111" stroke-width="2" />
      <!-- Furrowed forehead lines at the top, indicating tilt down -->
      <path d="M42 24 H58 M45 29 H55" stroke="#111111" stroke-width="1.5" />
      <!-- Speed lines at top pointing down -->
      <path d="M45 10 V16 M50 8 V14 M55 10 V16" stroke="#111111" stroke-width="1.5" />
    </svg>
  `
};

// Expression definitions
export const EXPRESSIONS = [
  {
    id: "neutral",
    name: "Neutral",
    difficulty: "Easy",
    description: "Keep your face completely relaxed.",
    hint: "Relax your mouth, eyes, and eyebrows.",
    svg: SVGS.NEUTRAL
  },
  {
    id: "happy",
    name: "Happy",
    difficulty: "Easy",
    description: "Make a classic smiling face.",
    hint: "Smile wider to raise your cheek corners.",
    svg: SVGS.HAPPY
  },
  {
    id: "big_smile",
    name: "Big Smile",
    difficulty: "Medium",
    description: "Smile as wide as you can!",
    hint: "Show your teeth and open your mouth slightly while smiling.",
    svg: SVGS.BIG_SMILE
  },
  {
    id: "open_mouth",
    name: "Open Mouth",
    difficulty: "Easy",
    description: "Open your jaw wide.",
    hint: "Drop your chin to open your mouth as wide as possible.",
    svg: SVGS.OPEN_MOUTH
  },
  {
    id: "surprised",
    name: "Surprised",
    difficulty: "Medium",
    description: "Show a look of shock or disbelief.",
    hint: "Open your mouth wide and open your eyes as wide as you can!",
    svg: SVGS.SURPRISED
  },
  {
    id: "sad",
    name: "Sad",
    difficulty: "Medium",
    description: "Show a frowning or sorrowful face.",
    hint: "Pull your eyebrows together and make a downward frown.",
    svg: SVGS.SAD
  },
  {
    id: "angry",
    name: "Angry",
    difficulty: "Medium",
    description: "Show a look of deep frustration or anger.",
    hint: "Frown deeply and pull your eyebrows downward.",
    svg: SVGS.ANGRY
  },
  {
    id: "raise_eyebrows",
    name: "Raise Eyebrows",
    difficulty: "Easy",
    description: "Arch your eyebrows high up.",
    hint: "Widen your forehead and pull your brows upward.",
    svg: SVGS.RAISE_EYEBROWS
  },
  {
    id: "blink_left",
    name: "Blink Left",
    difficulty: "Medium",
    description: "Wink with your left eye only.",
    hint: "Keep your right eye open while fully closing your left eye.",
    svg: SVGS.BLINK_LEFT
  },
  {
    id: "blink_right",
    name: "Blink Right",
    difficulty: "Medium",
    description: "Wink with your right eye only.",
    hint: "Keep your left eye open while fully closing your right eye.",
    svg: SVGS.BLINK_RIGHT
  },
  {
    id: "head_left",
    name: "Head Left",
    difficulty: "Easy",
    description: "Turn your head to the left.",
    hint: "Turn your face to point toward the left side of the screen.",
    svg: SVGS.HEAD_LEFT
  },
  {
    id: "head_right",
    name: "Head Right",
    difficulty: "Easy",
    description: "Turn your head to the right.",
    hint: "Turn your face to point toward the right side of the screen.",
    svg: SVGS.HEAD_RIGHT
  },
  {
    id: "head_up",
    name: "Head Up",
    difficulty: "Easy",
    description: "Tilt your head up.",
    hint: "Raise your chin and look toward the ceiling.",
    svg: SVGS.HEAD_UP
  },
  {
    id: "head_down",
    name: "Head Down",
    difficulty: "Easy",
    description: "Tilt your head down.",
    hint: "Lower your chin toward your chest.",
    svg: SVGS.HEAD_DOWN
  }
];

// MediaPipe Assets
export const MEDIAPIPE_CONFIG = {
  wasmUrl: "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm",
  modelUrl: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
};

// Game Configuration
export const GAME_CONFIG = {
  roundCount: 5,        // Number of rounds in a single challenge
  roundTimeSeconds: 10,  // Time to complete each round
  stableMsThreshold: 300 // Required milliseconds of stable prediction
};
