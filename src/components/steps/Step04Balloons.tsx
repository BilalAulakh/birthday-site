"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BALLOON_WISHES } from "@/data/birthdayData";
import { soundEngine } from "@/lib/soundEngine";

interface Step04BalloonsProps {
  onNext: () => void;
}

const CONFETTI_PIECES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${(i * 3.4) % 100}%`,
  delay: `${(i % 7) * 0.1}s`,
  color: ["#9b0c2e", "#f484a3", "#ffd1dc", "#e23b63", "#ffffff", "#f7d08a"][
    i % 6
  ],
  size: 6 + (i % 4) * 2,
}));

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function Step04Balloons({ onNext }: Step04BalloonsProps) {
  const [poppedIds, setPoppedIds] = useState<number[]>([]);
  const [justPoppedId, setJustPoppedId] = useState<number | null>(null);

  const allPopped = poppedIds.length === BALLOON_WISHES.length;

  const handlePop = (id: number) => {
    if (poppedIds.includes(id)) return;
    soundEngine.playPopSound();
    setJustPoppedId(id);
    const updated = [...poppedIds, id];
    setPoppedIds(updated);
    if (updated.length === BALLOON_WISHES.length) {
      window.setTimeout(() => soundEngine.playChimeSound(), 200);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
      transition={{ duration: 0.45 }}
      className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center py-4 overflow-hidden"
    >
      {/* Celebration confetti shower when all 6 balloons are popped */}
      {allPopped && (
        <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
          {CONFETTI_PIECES.map((piece) => (
            <motion.span
              key={piece.id}
              initial={{ y: -20, opacity: 1, rotate: 0 }}
              animate={{
                y: "105vh",
                opacity: [1, 1, 0],
                rotate: 420,
                x: [0, piece.id % 2 === 0 ? 30 : -30, 0],
              }}
              transition={{
                duration: 3.4,
                delay: parseFloat(piece.delay),
                ease: "easeOut",
              }}
              className="absolute top-0 rounded-sm"
              style={{
                left: piece.left,
                width: piece.size,
                height: piece.size * 0.65,
                backgroundColor: piece.color,
              }}
            />
          ))}
        </div>
      )}

      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#4a1825] mb-1.5">
        Six Little Wishes 🎈
      </h2>
      <p className="text-xs sm:text-sm text-[#8b5a67] mb-6">
        Pop each shining balloon to reveal a wish.
      </p>

      {/* 3x2 Balloon / Wish Grid */}
      <div className="w-full max-w-[388px] grid grid-cols-3 gap-3 sm:gap-3.5 mb-6">
        {BALLOON_WISHES.map((balloon, idx) => {
          const isPopped = poppedIds.includes(balloon.id);
          const showBurst = justPoppedId === balloon.id;

          return (
            <div
              key={balloon.id}
              className="relative min-h-[126px] flex items-center justify-center"
            >
              {/* Radial pop burst particles */}
              {showBurst && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
                  {BURST_ANGLES.map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    return (
                      <motion.span
                        key={angle}
                        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                        animate={{
                          x: Math.cos(rad) * 38,
                          y: Math.sin(rad) * 38,
                          scale: 0,
                          opacity: 0,
                        }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="absolute w-2 h-2 rounded-full"
                        style={{ backgroundColor: balloon.gradientTo }}
                      />
                    );
                  })}
                </div>
              )}

              <AnimatePresence mode="wait">
                {!isPopped ? (
                  <motion.button
                    key={`balloon-${balloon.id}`}
                    type="button"
                    onClick={() => handlePop(balloon.id)}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      y: [0, idx % 2 === 0 ? -6 : 6, 0],
                      rotate: [-1.5, 1.5, -1.5],
                    }}
                    exit={{
                      scale: 1.45,
                      opacity: 0,
                      transition: { duration: 0.16 },
                    }}
                    transition={{
                      y: {
                        duration: 2.8 + (idx % 3) * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      rotate: {
                        duration: 3.4 + (idx % 2) * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    whileHover={{ scale: 1.09 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Pop balloon ${balloon.id}`}
                    className="flex flex-col items-center cursor-pointer focus:outline-none group"
                  >
                    {/* Glossy Balloon */}
                    <div
                      className="relative w-20 h-24 rounded-[50%_50%_50%_50%/45%_45%_55%_55%] shadow-[0_14px_24px_rgba(155,12,46,0.24)] transition-transform"
                      style={{
                        background: `radial-gradient(circle at 32% 28%, ${balloon.highlightColor} 0%, ${balloon.gradientFrom} 28%, ${balloon.gradientTo} 100%)`,
                      }}
                    >
                      {/* Specular shine */}
                      <div className="absolute top-3 left-3.5 w-3.5 h-6 rounded-full bg-white/45 rotate-[24deg] blur-[0.5px]" />
                      <div className="absolute top-10 left-2.5 w-1.5 h-2 rounded-full bg-white/35 rotate-[20deg]" />
                    </div>
                    {/* Balloon knot */}
                    <div
                      className="w-2.5 h-2 -mt-0.5 rotate-180"
                      style={{
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                        backgroundColor: balloon.gradientTo,
                      }}
                    />
                    {/* Wavy SVG string */}
                    <svg width="12" height="28" viewBox="0 0 12 28" className="-mt-0.5">
                      <path
                        d="M6 0 Q9 7 5 14 T6 28"
                        fill="none"
                        stroke="rgba(166,118,131,0.65)"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </motion.button>
                ) : (
                  <motion.div
                    key={`wish-${balloon.id}`}
                    initial={{ scale: 0.6, opacity: 0, rotate: -4 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 16 }}
                    className="w-full h-full min-h-[118px] bg-white/95 backdrop-blur-sm rounded-2xl p-2.5 shadow-[0_10px_24px_rgba(155,12,46,0.12)] border border-rose-100/90 flex items-center justify-center relative overflow-hidden"
                  >
                    <p className="font-handwriting text-[15px] sm:text-base text-[#4a1825] leading-snug">
                      {balloon.wish}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Footer revealed once all 6 balloons are popped */}
      <AnimatePresence>
        {allPopped && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, type: "spring" }}
            className="flex flex-col items-center"
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#4a1825] mb-1">
              6 Wishes... Just For You ❤️
            </h3>
            <p className="text-xs sm:text-sm text-[#8b5a67] mb-4">
              Ready for the memories?
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={onNext}
              className="btn-shimmer px-7 py-3 rounded-full bg-gradient-to-r from-[#8f0b2a] to-[#b8163e] text-white font-semibold text-sm sm:text-base shadow-[0_12px_26px_rgba(155,12,46,0.34)] cursor-pointer"
            >
              See The Memories →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
