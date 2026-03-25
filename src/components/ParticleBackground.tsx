"use client";

import { useRef, useEffect, useState } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  maxOpacity: number;
  color: string;
  life: number;
  maxLife: number;
}

function createParticle(width: number, height: number): Particle {
  const isRed = Math.random() > 0.4;
  const maxOpacity = 0.15 + Math.random() * 0.45;
  return {
    x: Math.random() * width,
    y: height + Math.random() * 40,
    size: 1.5 + Math.random() * 3,
    speedY: -(0.3 + Math.random() * 0.8),
    speedX: (Math.random() - 0.5) * 0.4,
    opacity: 0,
    maxOpacity,
    color: isRed
      ? `rgba(200, 16, 46, OPACITY)`
      : `rgba(180, 180, 180, OPACITY)`,
    life: 0,
    maxLife: 300 + Math.random() * 400,
  };
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: Particle[] = [];
    const MAX_PARTICLES = 60;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    // Seed initial particles
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = createParticle(canvas.width, canvas.height);
      p.y = Math.random() * canvas.height;
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }

    function animate() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.speedX;
        p.y += p.speedY;

        // Fade in then out
        const lifeRatio = p.life / p.maxLife;
        if (lifeRatio < 0.1) {
          p.opacity = p.maxOpacity * (lifeRatio / 0.1);
        } else if (lifeRatio > 0.7) {
          p.opacity = p.maxOpacity * (1 - (lifeRatio - 0.7) / 0.3);
        } else {
          p.opacity = p.maxOpacity;
        }

        if (p.life >= p.maxLife || p.y < -10) {
          particles[i] = createParticle(canvas.width, canvas.height);
          continue;
        }

        const colorStr = p.color.replace("OPACITY", p.opacity.toFixed(3));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = colorStr;
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(200,16,46,0.15) 0%, transparent 60%), linear-gradient(to top, #0A0A0A, #1A1A1A)",
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    />
  );
}
