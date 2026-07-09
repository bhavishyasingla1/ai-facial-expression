// AI Facial Expression Challenge - Expression Detector

export class ExpressionDetector {
  /**
   * Detects if the current face configuration matches the target expression.
   * @param {Object} blendshapes - Key-value pair of MediaPipe face blendshapes
   * @param {Array} landmarks - 478 face landmarks containing {x, y, z}
   * @param {string} targetExpressionId - ID of the target expression
   * @returns {Object} { detected: boolean, confidence: number (0 to 1) }
   */
  static detect(blendshapes, landmarks, targetExpressionId) {
    if (!blendshapes) {
      return { detected: false, confidence: 0 };
    }

    // Helper to get blendshape values safely
    const getVal = (name) => {
      const shape = blendshapes.find(b => b.categoryName === name);
      return shape ? shape.score : 0;
    };

    switch (targetExpressionId) {
      case "neutral":
        return this.detectNeutral(getVal);
      case "happy":
        return this.detectHappy(getVal);
      case "big_smile":
        return this.detectBigSmile(getVal);
      case "open_mouth":
        return this.detectOpenMouth(getVal);
      case "surprised":
        return this.detectSurprised(getVal);
      case "sad":
        return this.detectSad(getVal);
      case "angry":
        return this.detectAngry(getVal);
      case "raise_eyebrows":
        return this.detectRaiseEyebrows(getVal);
      case "blink_left":
        return this.detectBlinkLeft(getVal);
      case "blink_right":
        return this.detectBlinkRight(getVal);
      case "head_left":
      case "head_right":
      case "head_up":
      case "head_down":
        return this.detectHeadPose(landmarks, targetExpressionId);
      default:
        return { detected: false, confidence: 0 };
    }
  }

  static detectNeutral(getVal) {
    const smile = (getVal("mouthSmileLeft") + getVal("mouthSmileRight")) / 2;
    const jawOpen = getVal("jawOpen");
    const browDown = (getVal("browDownLeft") + getVal("browDownRight")) / 2;
    const browUp = (getVal("browOuterUpLeft") + getVal("browOuterUpRight") + getVal("browInnerUp")) / 3;
    const eyeBlink = (getVal("eyeBlinkLeft") + getVal("eyeBlinkRight")) / 2;

    const deviation = smile + jawOpen + browDown + browUp + eyeBlink;
    const threshold = 0.70; // was 0.45, much easier!
    const detected = deviation <= threshold;
    const confidence = Math.max(0, 1 - (deviation / threshold));
    return { detected, confidence };
  }

  static detectHappy(getVal) {
    const smile = (getVal("mouthSmileLeft") + getVal("mouthSmileRight")) / 2;
    const threshold = 0.50; // was 0.75, much easier!
    const detected = smile >= threshold;
    const confidence = Math.min(1.0, smile / threshold);
    return { detected, confidence };
  }

  static detectBigSmile(getVal) {
    const smile = (getVal("mouthSmileLeft") + getVal("mouthSmileRight")) / 2;
    const jawOpen = getVal("jawOpen");
    
    // For big smile, they should be smiling widely and have jaw open slightly (laughing/smiling)
    const detected = smile >= 0.65 && jawOpen >= 0.08; // was 0.85 & 0.12
    const score = (smile * 0.7) + (Math.min(0.3, jawOpen) / 0.3) * 0.3;
    const confidence = Math.min(1.0, score / 0.65);
    return { detected, confidence };
  }

  static detectOpenMouth(getVal) {
    const jawOpen = getVal("jawOpen");
    const threshold = 0.50; // was 0.70
    const detected = jawOpen >= threshold;
    const confidence = Math.min(1.0, jawOpen / threshold);
    return { detected, confidence };
  }

  static detectSurprised(getVal) {
    const jawOpen = getVal("jawOpen");
    const eyesWide = (getVal("eyeWideLeft") + getVal("eyeWideRight")) / 2;
    
    const detected = jawOpen >= 0.50 && eyesWide >= 0.30; // was 0.65 & 0.45
    const confidence = Math.min(1.0, ((jawOpen / 0.50) + (eyesWide / 0.30)) / 2);
    return { detected, confidence };
  }

  static detectSad(getVal) {
    const frown = (getVal("mouthFrownLeft") + getVal("mouthFrownRight")) / 2;
    const browDown = (getVal("browDownLeft") + getVal("browDownRight")) / 2;
    const smile = (getVal("mouthSmileLeft") + getVal("mouthSmileRight")) / 2;

    const score = Math.max(frown, browDown);
    const detected = (frown >= 0.22 || browDown >= 0.25) && smile < 0.25; // was 0.35/0.40 and <0.15
    const confidence = smile >= 0.25 ? 0 : Math.min(1.0, score / 0.25);
    return { detected, confidence };
  }

  static detectAngry(getVal) {
    const browDown = (getVal("browDownLeft") + getVal("browDownRight")) / 2;
    const threshold = 0.40; // was 0.60
    const detected = browDown >= threshold;
    const confidence = Math.min(1.0, browDown / threshold);
    return { detected, confidence };
  }

  static detectRaiseEyebrows(getVal) {
    const browUp = (getVal("browOuterUpLeft") + getVal("browOuterUpRight") + getVal("browInnerUp")) / 3;
    const threshold = 0.35; // was 0.50
    const detected = browUp >= threshold;
    const confidence = Math.min(1.0, browUp / threshold);
    return { detected, confidence };
  }

  static detectBlinkLeft(getVal) {
    const blinkL = getVal("eyeBlinkLeft");
    const blinkR = getVal("eyeBlinkRight");
    
    const detected = blinkL >= 0.55 && blinkR <= 0.45; // was 0.75 & 0.35
    
    let confidence = 0;
    if (detected) {
      confidence = 1.0;
    } else {
      confidence = Math.min(1.0, (blinkL / 0.55) * Math.max(0, 1 - (blinkR / 0.45)));
    }
    return { detected, confidence };
  }

  static detectBlinkRight(getVal) {
    const blinkL = getVal("eyeBlinkLeft");
    const blinkR = getVal("eyeBlinkRight");
    
    const detected = blinkR >= 0.55 && blinkL <= 0.45; // was 0.75 & 0.35
    
    let confidence = 0;
    if (detected) {
      confidence = 1.0;
    } else {
      confidence = Math.min(1.0, (blinkR / 0.55) * Math.max(0, 1 - (blinkL / 0.45)));
    }
    return { detected, confidence };
  }

  static detectHeadPose(landmarks, pose) {
    if (!landmarks || landmarks.length < 455) {
      return { detected: false, confidence: 0 };
    }

    // Key landmark points
    const nose = landmarks[4];
    const leftCheek = landmarks[234]; // Left of screen
    const rightCheek = landmarks[454]; // Right of screen
    const forehead = landmarks[10];
    const chin = landmarks[152];

    if (!nose || !leftCheek || !rightCheek || !forehead || !chin) {
      return { detected: false, confidence: 0 };
    }

    // Horizontal ratio (0 on left cheek, 1 on right cheek)
    const ratioX = (nose.x - leftCheek.x) / (rightCheek.x - leftCheek.x);
    // Vertical ratio (0 on forehead, 1 on chin)
    const ratioY = (nose.y - forehead.y) / (chin.y - forehead.y);

    let detected = false;
    let confidence = 0;

    switch (pose) {
      case "head_left":
        // Turn head left -> nose moves to camera's right (larger ratioX) due to mirroring
        detected = ratioX > 0.57;
        confidence = Math.min(1.0, Math.max(0, (ratioX - 0.52) / (0.57 - 0.52)));
        break;
      case "head_right":
        // Turn head right -> nose moves to camera's left (smaller ratioX) due to mirroring
        detected = ratioX < 0.43;
        confidence = Math.min(1.0, Math.max(0, (0.48 - ratioX) / (0.48 - 0.43)));
        break;
      case "head_up":
        // Tilt head up -> nose moves closer to forehead (smaller ratioY)
        detected = ratioY < 0.43; // was 0.38
        confidence = Math.min(1.0, Math.max(0, (0.48 - ratioY) / (0.48 - 0.43)));
        break;
      case "head_down":
        // Tilt head down -> nose moves closer to chin (larger ratioY)
        detected = ratioY > 0.52; // was 0.55
        confidence = Math.min(1.0, Math.max(0, (ratioY - 0.47) / (0.52 - 0.47)));
        break;
    }

    return { detected, confidence };
  }
}
