"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2700;

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        window.setTimeout(onComplete, 280);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [onComplete]);

  const subtitle =
    progress < 55 ? "Just a little surprise..." : "Made with love ❤️";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
      transition={{ duration: 0.45 }}
      className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center min-h-[82vh]"
    >
      {/* Heart loader with glowing aura + spinning crimson arc */}
      <div className="relative w-36 h-36 flex items-center justify-center mb-8">
        {/* Soft pulsing glow behind heart */}
        <motion.div
          animate={{ scale: [1, 1.22, 1], opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-4 rounded-full bg-rose-300/50 blur-xl"
        />

        {/* Outer soft ring */}
        <div className="absolute inset-2.5 rounded-full border-2 border-rose-200/80" />

        {/* Spinning crimson arc */}
        <svg
          className="absolute inset-0 w-full h-full animate-spin-slow"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#9b0c2e"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="98 188"
          />
        </svg>

        {/* Orbiting sparkles & tiny hearts */}
        <motion.span
          animate={{ y: [-3, 3, -3], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute top-3 right-3 text-rose-500 text-xs"
        >
          ♥
        </motion.span>
        <motion.span
          animate={{ y: [3, -3, 3], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.1, repeat: Infinity }}
          className="absolute bottom-4 left-3 text-rose-400 text-xs"
        >
          ✨
        </motion.span>

        {/* 3D glossy pulsing heart */}
        <div className="animate-pulse-heart relative z-10">
          <svg
            width="58"
            height="58"
            viewBox="0 0 64 64"
            className="drop-shadow-[0_8px_18px_rgba(155,12,46,0.45)]"
          >
            <defs>
              <radialGradient id="heart3d" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ff7391" />
                <stop offset="45%" stopColor="#c8103c" />
                <stop offset="100%" stopColor="#6c041c" />
              </radialGradient>
            </defs>
            <path
              d="M32 56C32 56 8 40.5 8 22.5C8 14.5 14.5 8 22.5 8C27.2 8 30.8 10.4 32 13.5C33.2 10.4 36.8 8 41.5 8C49.5 8 56 14.5 56 22.5C56 40.5 32 56 32 56Z"
              fill="url(#heart3d)"
            />
            <ellipse
              cx="22"
              cy="19"
              rx="5"
              ry="2.8"
              transform="rotate(-25 22 19)"
              fill="rgba(255,255,255,0.45)"
            />
          </svg>
        </div>
      </div>

      {/* Heading */}
      <motion.h1
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.12 }}
        className="font-display text-2xl sm:text-3xl font-bold text-[#4a1825] max-w-xs sm:max-w-sm leading-snug mb-3"
      >
        Preparing something special for you...
      </motion.h1>

      {/* Dynamic subtitle */}
      <motion.p
        key={subtitle}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-sm sm:text-base text-[#8b5a67] italic mb-7 h-6"
      >
        {subtitle}
      </motion.p>

      {/* Shimmering Progress bar */}
      <div className="w-64 sm:w-72 h-2.5 bg-white/80 rounded-full overflow-hidden shadow-inner border border-rose-200/70 mb-2.5 p-0.5">
        <div
          className="h-full bg-gradient-to-r from-[#8f0b2a] via-[#c91c48] to-[#eb4b73] rounded-full transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <span className="text-xs font-semibold tracking-wider text-[#8b5a67]">
        {progress}%
      </span>
    </motion.div>
  );
}
