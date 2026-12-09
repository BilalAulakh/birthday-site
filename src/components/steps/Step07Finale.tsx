"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

interface Step07FinaleProps {
  onReplay: () => void;
}

interface FireworkRocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const SPARK_COLORS = [
  "#ffccd8",
  "#ffd89b",
  "#ff6b92",
  "#ffffff",
  "#ffb3c6",
  "#ffe5a3",
];

export function Step07Finale({ onReplay }: Step07FinaleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];

    const spawnBurst = (cx: number, cy: number) => {
      const count = 52;
      const baseColor =
        SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.14;
        const speed = 1.2 + Math.random() * 4.2;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          color: i % 3 === 0 ? "#ffffff" : baseColor,
          size: 1.3 + Math.random() * 2.1,
        });
      }
    };

    const launchRocket = () => {
      rockets.push({
        x: window.innerWidth * (0.14 + Math.random() * 0.72),
        y: window.innerHeight * 0.92,
        vy: -(5.8 + Math.random() * 2.4),
        targetY: window.innerHeight * (0.16 + Math.random() * 0.34),
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
      });
    };

    // Initial celebratory bursts
    spawnBurst(window.innerWidth * 0.25, window.innerHeight * 0.24);
    spawnBurst(window.innerWidth * 0.76, window.innerHeight * 0.28);

    const rocketTimer = window.setInterval(launchRocket, 680);

    let frameId = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.99;

        // Glowing trail
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.5) {
          spawnBurst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      // Update sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.036;
        s.vx *= 0.985;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = s.alpha * 0.35;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      clearInterval(rocketTimer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center py-8"
    >
      {/* Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0"
      />

      <div className="relative z-10 flex flex-col items-center max-w-sm">
        {/* Glowing sticker avatar with breathing aura */}
        <div className="relative mb-7">
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.7, 0.35] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-4 rounded-full bg-rose-400/35 blur-2xl"
          />
          <motion.div
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 180 }}
            className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#3a0411] p-1.5 shadow-[0_0_50px_rgba(255,140,175,0.4)] ring-2 ring-white/35 overflow-hidden animate-float-slow flex items-center justify-center"
          >
            <svg viewBox="0 0 120 120" className="w-full h-full" aria-label="Birthday Finale Sticker">
              <circle cx="60" cy="60" r="58" fill="#460717" />
              {/* Floating pink hearts */}
              <path d="M27 37 C27 34 23 32 21 35 C19 32 15 34 15 37 C15 41 21 45 21 45 C21 45 27 41 27 37Z" fill="#ff7597" />
              <path d="M103 38 C103 35 99 33 97 36 C95 33 91 35 91 38 C91 42 97 46 97 46 C97 46 103 42 103 38Z" fill="#ff8fab" />
              <path d="M65 20 C65 18 62 16.5 60.5 18.8 C59 16.5 56 18 56 20 C56 23 60.5 26 60.5 26 C60.5 26 65 23 65 20Z" fill="#ff4d79" />
              <path d="M97 65 C97 63.2 94.5 62 93.5 63.6 C92.5 62 90 63.2 90 65 C90 67.4 93.5 69.8 93.5 69.8 C93.5 69.8 97 67.4 97 65Z" fill="#ffb3c6" />
              {/* Chubby white bear/cat body */}
              <ellipse cx="60" cy="87" rx="22" ry="18" fill="#ffffff" stroke="#4a2b32" strokeWidth="2.8" />
              {/* Ears */}
              <circle cx="40" cy="40" r="9" fill="#ffffff" stroke="#4a2b32" strokeWidth="2.8" />
              <circle cx="40" cy="40" r="4.5" fill="#ffb3c6" />
              <circle cx="80" cy="40" r="9" fill="#ffffff" stroke="#4a2b32" strokeWidth="2.8" />
              <circle cx="80" cy="40" r="4.5" fill="#ffb3c6" />
              {/* Head */}
              <ellipse cx="60" cy="58" rx="27" ry="23" fill="#ffffff" stroke="#4a2b32" strokeWidth="2.8" />
              {/* Happy curved eyes */}
              <path d="M44 55 Q48 51 52 55" fill="none" stroke="#4a2b32" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M68 55 Q72 51 76 55" fill="none" stroke="#4a2b32" strokeWidth="2.5" strokeLinecap="round" />
              {/* Rosy cheeks */}
              <ellipse cx="42" cy="62" rx="5" ry="3" fill="#ff99b3" opacity="0.75" />
              <ellipse cx="78" cy="62" rx="5" ry="3" fill="#ff99b3" opacity="0.75" />
              {/* Cute nose & smile */}
              <ellipse cx="60" cy="59" rx="2.6" ry="1.8" fill="#4a2b32" />
              <path d="M56 63 Q60 66 64 63" fill="none" stroke="#4a2b32" strokeWidth="2" strokeLinecap="round" />
              {/* Paws held together near chin */}
              <ellipse cx="52" cy="76" rx="7.5" ry="6" fill="#ffffff" stroke="#4a2b32" strokeWidth="2.5" />
              <ellipse cx="68" cy="76" rx="7.5" ry="6" fill="#ffffff" stroke="#4a2b32" strokeWidth="2.5" />
            </svg>
          </motion.div>
        </div>

        <motion.h2
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 drop-shadow-[0_4px_20px_rgba(255,150,180,0.4)]"
        >
          Happy Birthday ❤️
        </motion.h2>

        <motion.p
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="font-display italic text-base sm:text-lg text-rose-100/95 leading-relaxed mb-3"
        >
          May your life always be as beautiful as your heart. ✨
        </motion.p>

        <motion.p
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="font-display italic text-sm sm:text-base text-rose-200/90 mb-8"
        >
          Made with love, just for you. ❤️
        </motion.p>

        <motion.button
          type="button"
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.55 }}
          whileHover={{ scale: 1.06, y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={onReplay}
          className="btn-shimmer px-7 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md font-semibold text-sm sm:text-base shadow-lg transition cursor-pointer flex items-center gap-2"
        >
          <span>Replay The Surprise</span>
          <RotateCcw className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.section>
  );
}
