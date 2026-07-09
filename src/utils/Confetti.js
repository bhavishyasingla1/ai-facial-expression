// AI Facial Expression Challenge - Manga Style Confetti Effect

class Particle {
  constructor(canvasWidth, canvasHeight, side) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    
    // Spawn from the bottom left or bottom right corner of the webcam container
    this.x = side === "left" ? 20 : canvasWidth - 20;
    this.y = canvasHeight - 20;
    
    // Velocity - shooting upwards and towards the center
    const angle = side === "left" 
      ? -Math.PI / 4 - (Math.random() * Math.PI / 6) // -45 to -75 degrees
      : -3 * Math.PI / 4 + (Math.random() * Math.PI / 6); // -105 to -135 degrees
      
    const speed = 8 + Math.random() * 10;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    
    // Gravity and friction
    this.gravity = 0.35;
    this.friction = 0.98;
    
    // Aesthetic properties
    this.type = Math.floor(Math.random() * 4); // 0: Star, 1: Circle, 2: Ribbon, 3: Sparkle
    this.size = 6 + Math.random() * 8;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.15;
    this.color = Math.random() > 0.4 ? "#FFFFFF" : "#FAFAFA"; // grayscale manga colors
    this.opacity = 1.0;
    this.life = 60 + Math.random() * 40; // frames
  }

  update() {
    this.vx *= this.friction;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
    this.life--;
    this.opacity = Math.max(0, this.life / 100);
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.opacity;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 1.5;
    ctx.fillStyle = this.color;

    switch (this.type) {
      case 0: // Star
        this.drawStar(ctx, 0, 0, 5, this.size, this.size / 2);
        break;
      case 1: // Circle
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 2: // Ribbon (Rectangle)
        ctx.beginPath();
        ctx.rect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 3: // Sparkle (Cross)
        ctx.beginPath();
        ctx.moveTo(-this.size / 2, 0);
        ctx.lineTo(this.size / 2, 0);
        ctx.moveTo(0, -this.size / 2);
        ctx.lineTo(0, this.size / 2);
        ctx.stroke();
        break;
    }

    ctx.restore();
  }

  drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

export class ConfettiSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.particles = [];
    this.animationId = null;
  }

  trigger() {
    // Clear any active animation
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    
    this.particles = [];
    
    // Spawn particles from both sides
    const count = 40;
    for (let i = 0; i < count; i++) {
      this.particles.push(new Particle(this.canvas.width, this.canvas.height, "left"));
      this.particles.push(new Particle(this.canvas.width, this.canvas.height, "right"));
    }

    this.loop();
  }

  loop() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Update and draw particles
    this.particles = this.particles.filter(p => {
      p.update();
      p.draw(this.ctx);
      return p.life > 0;
    });

    if (this.particles.length > 0) {
      this.animationId = requestAnimationFrame(() => this.loop());
    } else {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  clear() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles = [];
  }
}
