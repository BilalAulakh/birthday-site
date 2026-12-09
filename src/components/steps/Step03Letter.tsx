"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LETTER_TEXT } from "@/data/birthdayData";
import { soundEngine } from "@/lib/soundEngine";

interface Step03LetterProps {
  onNext: () => void;
}

export function Step03Letter({ onNext }: Step03LetterProps) {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const [typedCount, setTypedCount] = useState(0);

  const isTypingDone = typedCount >= LETTER_TEXT.length;

  useEffect(() => {
    if (phase !== "open") return;
    if (typedCount >= LETTER_TEXT.length) return;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, 32);

    return () => clearTimeout(timer);
  }, [phase, typedCount]);

  const handleOpenEnvelope = () => {
    if (phase !== "closed") return;
    soundEngine.playChimeSound();
    setPhase("opening");
    window.setTimeout(() => {
      setPhase("open");
    }, 620);
  };

  const handleSkipTyping = () => {
    if (!isTypingDone) {
      setTypedCount(LETTER_TEXT.length);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
      transition={{ duration: 0.45 }}
      className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 text-center py-4"
    >
      <AnimatePresence mode="wait">
        {phase !== "open" ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94, y: -18 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#4a1825] mb-2">
              A Letter from My Heart
            </h2>
            <p className="text-xs sm:text-sm text-[#8b5a67] mb-7">
              Click the envelope to open ❤️
            </p>

            {/* Interactive 3D Crimson Envelope */}
            <motion.button
              type="button"
              onClick={handleOpenEnvelope}
              whileHover={phase === "closed" ? { scale: 1.04, y: -5 } : undefined}
              whileTap={phase === "closed" ? { scale: 0.97 } : undefined}
              aria-label="Open birthday letter envelope"
              style={{ perspective: 900 }}
              className="relative w-[306px] sm:w-[348px] h-[206px] sm:h-[226px] rounded-2xl shadow-[0_22px_50px_rgba(120,10,36,0.34)] cursor-pointer group focus:outline-none"
            >
              {/* Envelope back body */}
              <div
                className="absolute inset-0 rounded-2xl overflow-hidden"
                style={{
                  background:
                    "linear-gradient(155deg, #8e0a2a 0%, #6d041d 65%, #520214 100%)",
                }}
              />

              {/* Peeking cream letter sliding up when opening */}
              <motion.div
                initial={{ y: 12, opacity: 0 }}
                animate={
                  phase === "opening"
                    ? { y: -48, opacity: 1 }
                    : { y: 12, opacity: 0 }
                }
                transition={{ duration: 0.48, ease: "easeOut" }}
                className="absolute inset-x-4 top-3 h-36 rounded-xl bg-[#fffcf8] shadow-md border border-rose-200 flex items-start justify-center pt-4"
              >
                <span className="font-handwriting text-lg text-[#9b0c2e]">
                  For Samia Rubab ❤️
                </span>
              </motion.div>

              {/* Front side & bottom pocket folds */}
              <svg
                viewBox="0 0 340 220"
                className="absolute inset-0 w-full h-full rounded-2xl pointer-events-none"
                preserveAspectRatio="none"
              >
                <polygon
                  points="0,0 170,115 0,220"
                  fill="#870a27"
                  opacity="0.92"
                />
                <polygon
                  points="340,0 170,115 340,220"
                  fill="#870a27"
                  opacity="0.92"
                />
                <polygon
                  points="0,220 170,108 340,220"
                  fill="#70051f"
                />
              </svg>

              {/* Animated 3D Top Flap */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={phase === "opening" ? { rotateX: 180 } : { rotateX: 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                }}
                className="absolute inset-x-0 top-0 h-[126px] pointer-events-none z-20"
              >
                <svg
                  viewBox="0 0 340 126"
                  className="w-full h-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.22)]"
                  preserveAspectRatio="none"
                >
                  <polygon
                    points="0,0 340,0 170,122"
                    fill="#ad1237"
                    stroke="#5e0319"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Gold wax seal with pulsing crimson heart */}
                <motion.div
                  animate={
                    phase === "closed" ? { scale: [1, 1.07, 1] } : { scale: 0.7, opacity: 0 }
                  }
                  transition={
                    phase === "closed"
                      ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
                      : { duration: 0.25 }
                  }
                  className="absolute left-1/2 -translate-x-1/2 bottom-1 w-12 h-12 rounded-full bg-gradient-to-br from-[#fde7aa] via-[#ebd089] to-[#c79942] shadow-[0_6px_14px_rgba(0,0,0,0.34)] flex items-center justify-center ring-4 ring-[#f7dfa0]/30"
                >
                  <span className="text-[#9b0c2e] text-lg leading-none">❤</span>
                </motion.div>
              </motion.div>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="letter-paper"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.48, type: "spring", stiffness: 170 }}
            className="w-full max-w-[356px] flex flex-col items-center"
          >
            {/* Cream ruled stationery paper */}
            <div
              onClick={handleSkipTyping}
              title={isTypingDone ? undefined : "Tap to reveal full letter"}
              className="w-full ruled-paper rounded-2xl p-5 sm:p-6 shadow-[0_20px_48px_rgba(120,20,45,0.18)] border border-rose-200/80 text-left relative cursor-pointer"
            >
              {/* Miniature wax seal stamp in top-right */}
              <div className="absolute -top-3 -right-2 w-9 h-9 rounded-full bg-gradient-to-br from-[#fce5a6] via-[#e4be6d] to-[#c4923a] shadow-md flex items-center justify-center ring-2 ring-white/80">
                <span className="text-[#9b0c2e] text-sm">❤</span>
              </div>

              {/* Dashed inner border */}
              <div className="border border-dashed border-rose-200/90 rounded-xl p-4 min-h-[298px]">
                <pre className="font-typewriter text-[13px] sm:text-sm text-[#4a1825] whitespace-pre-wrap leading-[32px] m-0">
                  {LETTER_TEXT.slice(0, typedCount)}
                  {!isTypingDone && (
                    <span className="inline-block w-1.5 h-4 bg-[#9b0c2e] ml-0.5 align-middle animate-pulse" />
                  )}
                </pre>
              </div>
            </div>

            {/* Next CTA once typing completes */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: isTypingDone ? 1 : 0,
                y: isTypingDone ? 0 : 10,
              }}
              transition={{ duration: 0.35 }}
              className="mt-6"
            >
              <motion.button
                type="button"
                disabled={!isTypingDone}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={onNext}
                className="btn-shimmer px-8 py-3 rounded-full bg-gradient-to-r from-[#8f0b2a] to-[#b8163e] text-white font-semibold text-sm sm:text-base shadow-[0_12px_26px_rgba(155,12,46,0.34)] cursor-pointer disabled:pointer-events-none"
              >
                Next →
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
