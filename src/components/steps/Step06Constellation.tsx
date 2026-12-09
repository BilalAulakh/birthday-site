"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface Step06ConstellationProps {
  onNext: () => void;
}

interface HeartParticle {
  tx: number;
  ty: number;
  tz: number;
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  phase: number;
  isStar: boolean;
}

const PARTICLE_COLORS = [
  "#9b0c2e",
  "#c81d48",
  "#e34b72",
  "#f07897",
  "#7d0723",
  "#ffb3c6",
];

export function Step06Constellation({ onNext }: Step06ConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 340;
    const height = 340;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Generate volumetric 3D heart particles
    const particles: HeartParticle[] = [];
    const total = 560;

    for (let i = 0; i < total; i++) {
      const t = (i / total) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );

      const shell = i % 3 === 0 ? 1 : 0.78 + Math.random() * 0.28;
      const spread = (Math.random() - 0.5) * 1.35;
      const zDepth = (Math.random() - 0.5) * 8.5 * Math.sin(t * 0.5 + 0.5);

      const scale = 7.5;
      const tx = (hx * shell + spread) * scale;
      const ty = (hy * shell + spread) * scale;
      const tz = zDepth * scale;

      particles.push({
        tx,
        ty,
        tz,
        x: (Math.random() - 0.5) * 320,
        y: (Math.random() - 0.5) * 320,
        z: (Math.random() - 0.5) * 180,
        size: 1.2 + Math.random() * 2.1,
        color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
        phase: Math.random() * Math.PI * 2,
        isStar: i % 16 === 0,
      });
    }

    let rotY = 0;
    let rotX = 0.08;
    let velY = 0.009;
    let velX = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let frameId = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.006;
      rotY += velY;
      rotX += velX;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    let tick = 0;
    const render = () => {
      tick += 0.03;
      ctx.clearRect(0, 0, width, height);

      if (!isDragging) {
        rotY += velY;
        rotX += velX;
        velY = velY * 0.96 + 0.008 * 0.04;
        velX *= 0.94;
      }

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Gentle heartbeat scale pulse
      const beat = 1 + 0.03 * Math.sin(tick * 1.4);

      const projected: Array<{
        px: number;
        py: number;
        depth: number;
        size: number;
        color: string;
        alpha: number;
        isStar: boolean;
      }> = [];

      const starPoints: Array<{ px: number; py: number }> = [];

      for (const p of particles) {
        p.x += (p.tx - p.x) * 0.068;
        p.y += (p.ty - p.y) * 0.068;
        p.z += (p.tz - p.z) * 0.068;

        const sx = p.x * beat;
        const sy = p.y * beat;
        const sz = p.z * beat;

        const x1 = sx * cosY - sz * sinY;
        const z1 = sz * cosY + sx * sinY;
        const y2 = sy * cosX - z1 * sinX;
        const z2 = z1 * cosX + sy * sinX;

        const fov = 340;
        const perspective = fov / (fov + z2 + 40);
        const px = width / 2 + x1 * perspective;
        const py = height / 2 + y2 * perspective + 8;

        const twinkle = 0.72 + 0.28 * Math.sin(tick * 2.2 + p.phase);
        projected.push({
          px,
          py,
          depth: z2,
          size: p.size * perspective,
          color: p.color,
          alpha: Math.min(1, Math.max(0.28, perspective * twinkle)),
          isStar: p.isStar,
        });

        if (p.isStar) {
          starPoints.push({ px, py });
        }
      }

      // Draw faint constellation threads between nearby star nodes
      ctx.strokeStyle = "rgba(180, 35, 75, 0.14)";
      ctx.lineWidth = 0.7;
      for (let i = 0; i < starPoints.length; i++) {
        for (let j = i + 1; j < starPoints.length; j++) {
          const dx = starPoints[i].px - starPoints[j].px;
          const dy = starPoints[i].py - starPoints[j].py;
          const dist = Math.hypot(dx, dy);
          if (dist < 42) {
            ctx.beginPath();
            ctx.moveTo(starPoints[i].px, starPoints[i].py);
            ctx.lineTo(starPoints[j].px, starPoints[j].py);
            ctx.stroke();
          }
        }
      }

      projected.sort((a, b) => b.depth - a.depth);

      for (const pt of projected) {
        if (pt.isStar) {
          ctx.globalAlpha = pt.alpha * 0.35;
          ctx.fillStyle = "#ff8fab";
          ctx.beginPath();
          ctx.arc(pt.px, pt.py, Math.max(2, pt.size * 2.3), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, Math.max(0.8, pt.size), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
      transition={{ duration: 0.45 }}
      className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 text-center py-4"
    >
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#4a1825] mb-1.5">
        Constellation
      </h2>
      <p className="text-xs sm:text-sm text-[#8b5a67] mb-2 max-w-xs">
        Touch or drag to move your heart constellation ✨
      </p>

      {/* Interactive 3D Heart Particle Canvas with soft glow */}
      <div className="relative flex items-center justify-center my-1">
        <div className="pointer-events-none absolute w-56 h-56 rounded-full bg-rose-300/25 blur-3xl" />
        <canvas
          ref={canvasRef}
          className="relative z-10 w-[310px] h-[310px] sm:w-[340px] sm:h-[340px] touch-none cursor-grab active:cursor-grabbing"
        />
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={onNext}
        className="btn-shimmer mt-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#8f0b2a] to-[#b8163e] text-white font-semibold text-sm sm:text-base shadow-[0_12px_26px_rgba(155,12,46,0.34)] cursor-pointer"
      >
        Continue →
      </motion.button>
    </motion.section>
  );
}
