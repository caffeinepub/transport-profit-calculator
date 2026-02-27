import React, { useEffect, useRef } from 'react';

const SplashBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
      pulse: number;
      pulseSpeed: number;
    }

    const amberColors = [
      'rgba(245, 158, 11,',   // amber-500
      'rgba(251, 191, 36,',   // amber-400
      'rgba(217, 119, 6,',    // amber-600
      'rgba(255, 255, 255,',  // white
    ];

    const createParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.6 + 0.1,
      color: amberColors[Math.floor(Math.random() * amberColors.length)],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
    });

    for (let i = 0; i < 80; i++) {
      particles.push(createParticle());
    }

    // Road lane lines state
    interface LaneLine {
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      width: number;
    }

    const laneLines: LaneLine[] = [];
    const numLanes = 5;
    for (let i = 0; i < numLanes; i++) {
      for (let j = 0; j < 6; j++) {
        laneLines.push({
          x: (canvas.width / (numLanes + 1)) * (i + 1),
          y: j * (canvas.height / 5) - canvas.height * 0.1,
          length: canvas.height * 0.12,
          speed: 1.2 + i * 0.3,
          opacity: 0.08 + Math.random() * 0.12,
          width: 2 + Math.random() * 2,
        });
      }
    }

    let glowPulse = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Deep navy gradient background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bgGrad.addColorStop(0, '#050d1a');
      bgGrad.addColorStop(0.5, '#0a1628');
      bgGrad.addColorStop(1, '#0d1f3c');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      glowPulse += 0.015;

      // Ambient amber glow at center-bottom (like headlights)
      const glowIntensity = 0.12 + Math.sin(glowPulse) * 0.04;
      const centerGlow = ctx.createRadialGradient(
        canvas.width / 2, canvas.height * 0.75,
        0,
        canvas.width / 2, canvas.height * 0.75,
        canvas.width * 0.6
      );
      centerGlow.addColorStop(0, `rgba(245, 158, 11, ${glowIntensity})`);
      centerGlow.addColorStop(0.5, `rgba(217, 119, 6, ${glowIntensity * 0.4})`);
      centerGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Top amber glow
      const topGlowIntensity = 0.08 + Math.sin(glowPulse + 1.5) * 0.03;
      const topGlow = ctx.createRadialGradient(
        canvas.width / 2, 0,
        0,
        canvas.width / 2, 0,
        canvas.width * 0.5
      );
      topGlow.addColorStop(0, `rgba(251, 191, 36, ${topGlowIntensity})`);
      topGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Perspective road lane lines converging to vanishing point
      const vp = { x: canvas.width / 2, y: canvas.height * 0.42 };
      const numRoadLanes = 7;
      for (let i = 0; i <= numRoadLanes; i++) {
        const t = i / numRoadLanes;
        const bottomX = canvas.width * t;
        const laneOpacity = 0.06 + Math.sin(glowPulse + i) * 0.02;

        ctx.beginPath();
        ctx.moveTo(vp.x, vp.y);
        ctx.lineTo(bottomX, canvas.height);
        ctx.strokeStyle = `rgba(245, 158, 11, ${laneOpacity})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Animated dashed center lane lines
      for (const line of laneLines) {
        line.y += line.speed;
        if (line.y > canvas.height + line.length) {
          line.y = -line.length * 2;
          line.x = (canvas.width / (numLanes + 1)) * (laneLines.indexOf(line) % numLanes + 1);
        }

        // Perspective scale based on y position
        const progress = Math.max(0, (line.y - canvas.height * 0.4) / (canvas.height * 0.6));
        const scaledWidth = line.width * progress;
        const scaledLength = line.length * progress;

        if (progress > 0.05) {
          ctx.beginPath();
          ctx.moveTo(line.x, line.y);
          ctx.lineTo(line.x, line.y + scaledLength);
          ctx.strokeStyle = `rgba(245, 158, 11, ${line.opacity * progress})`;
          ctx.lineWidth = scaledWidth;
          ctx.stroke();
        }
      }

      // Floating particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const currentOpacity = p.opacity * (0.7 + Math.sin(p.pulse) * 0.3);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${currentOpacity})`;
        ctx.fill();
      }

      // Subtle grid overlay
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.025)';
      ctx.lineWidth = 0.5;
      const gridSize = 60;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ willChange: 'transform' }}
    />
  );
};

export default SplashBackground;
