"use client";

import { useEffect, useRef } from "react";

const MAX_PARTICLES = 260;
const PARTICLE_SPAWN_DELAY = 55; // in ms
const TRAIL_DECAY = 0.12;
const RING_RADIUS_RATIO = 0.32;
const COLOR_PALETTE = [
  { hue: 18, saturation: 92, lightness: 65 },
  { hue: 32, saturation: 95, lightness: 68 },
  { hue: 52, saturation: 90, lightness: 60 },
  { hue: 128, saturation: 78, lightness: 63 },
  { hue: 185, saturation: 88, lightness: 64 },
  { hue: 210, saturation: 85, lightness: 62 },
  { hue: 265, saturation: 80, lightness: 70 },
  { hue: 305, saturation: 88, lightness: 68 },
  { hue: 330, saturation: 90, lightness: 68 },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  hue: number;
  saturation: number;
  lightness: number;
  accentHueShift: number;
  accentSaturationBoost: number;
  accentLightnessBoost: number;
}

const SparkleEffect = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reflectionRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const reflection = reflectionRef.current;
    if (!container || !canvas || !reflection) return;

    const ctx = canvas.getContext("2d");
    const reflectionCtx = reflection.getContext("2d");
    if (!ctx || !reflectionCtx) return;

    let viewWidth = 0;
    let viewHeight = 0;
    let frameId = 0;
    let lastSpawn = performance.now();
    const particles: Particle[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      viewWidth = rect.width;
      viewHeight = rect.height;
      const dpr = window.devicePixelRatio || 1;

      const updateCanvas = (currentCanvas: HTMLCanvasElement, context: CanvasRenderingContext2D) => {
        currentCanvas.width = rect.width * dpr;
        currentCanvas.height = rect.height * dpr;
        currentCanvas.style.width = `${rect.width}px`;
        currentCanvas.style.height = `${rect.height}px`;
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.scale(dpr, dpr);
      };

      updateCanvas(canvas, ctx);
      updateCanvas(reflection, reflectionCtx);
    };

    resize();

    const handleResize = () => resize();
    window.addEventListener("resize", handleResize);

    const observer = new ResizeObserver(() => resize());
    observer.observe(container);

    const spawnParticle = () => {
      if (!viewWidth || !viewHeight) return;
      const radius = Math.min(viewWidth, viewHeight) * RING_RADIUS_RATIO;
      const angle = Math.random() * Math.PI * 2;
      const ringCenterX = viewWidth / 2;
      const ringCenterY = viewHeight / 2;
      const offsetRadius = radius + (Math.random() - 0.5) * radius * 0.35;
      const jitter = Math.random() * 0.35 + 0.85;
      const palette = COLOR_PALETTE[Math.floor(Math.random() * COLOR_PALETTE.length)];
      const initialX = ringCenterX + Math.cos(angle) * offsetRadius;
      const initialY = ringCenterY + Math.sin(angle) * offsetRadius;
      const directionX = Math.cos(angle) * (Math.random() * 0.5 + 0.35);
      const directionY = Math.sin(angle) * (Math.random() * 0.5 + 0.35);
      particles.push({
        x: initialX,
        y: initialY,
        vx: directionX * jitter,
        vy: directionY * jitter,
        size: Math.random() * 2.8 + 1.2,
        life: 0,
        maxLife: Math.random() * 160 + 120,
        hue: palette.hue + Math.random() * 10 - 5,
        saturation: palette.saturation,
        lightness: palette.lightness,
        accentHueShift: Math.random() * 90 - 45,
        accentSaturationBoost: Math.random() * 12 + 4,
        accentLightnessBoost: Math.random() * 18 + 6,
      });
    };

    const updateParticles = () => {
      const now = performance.now();
      if (particles.length < MAX_PARTICLES && now - lastSpawn > PARTICLE_SPAWN_DELAY) {
        spawnParticle();
        spawnParticle();
        spawnParticle();
        lastSpawn = now;
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = `rgba(0,0,0,${TRAIL_DECAY})`;
      ctx.fillRect(0, 0, viewWidth, viewHeight);

      reflectionCtx.globalCompositeOperation = "source-over";
      reflectionCtx.fillStyle = `rgba(0,0,0,${TRAIL_DECAY})`;
      reflectionCtx.fillRect(0, 0, viewWidth, viewHeight);

      ctx.globalCompositeOperation = "lighter";
      reflectionCtx.globalCompositeOperation = "lighter";

      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.life += 1;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.995;
        particle.vy *= 0.995;

        const opacity = 1 - particle.life / particle.maxLife;
        if (opacity <= 0.02 || particle.y > viewHeight + 80) {
          particles.splice(i, 1);
          continue;
        }

        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size * 4.2
        );
        const innerHue = (particle.hue + particle.life * 0.25) % 360;
        const accentHue = (particle.hue + particle.accentHueShift + 360) % 360;
        const midHue = (particle.hue + 30) % 360;
        const midSaturation = Math.min(100, particle.saturation + particle.accentSaturationBoost);
        const midLightness = Math.min(90, particle.lightness + particle.accentLightnessBoost);

        gradient.addColorStop(0, `hsla(${innerHue}, 100%, ${Math.min(96, particle.lightness + 28)}%, ${opacity})`);
        gradient.addColorStop(0.28, `hsla(${midHue}, ${midSaturation}%, ${midLightness}%, ${opacity * 0.9})`);
        gradient.addColorStop(0.58, `hsla(${accentHue}, ${Math.min(100, midSaturation + 6)}%, ${Math.min(94, midLightness + 8)}%, ${opacity * 0.8})`);
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        reflectionCtx.fillStyle = gradient;
        reflectionCtx.beginPath();
        reflectionCtx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        reflectionCtx.fill();
      }

      frameId = requestAnimationFrame(updateParticles);
    };

    frameId = requestAnimationFrame(updateParticles);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 z-0">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <canvas
        ref={reflectionRef}
        className="absolute inset-0 h-full w-full opacity-45"
        style={{ transform: "scaleY(-1)", filter: "blur(12px)" }}
      />
    </div>
  );
};

export default SparkleEffect;
