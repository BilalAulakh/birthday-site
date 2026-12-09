"use client";

import React from "react";
import { motion } from "framer-motion";
import { WISHES_LIST } from "@/data/birthdayData";

interface Step02WishesProps {
  onNext: () => void;
}

export function Step02Wishes({ onNext }: Step02WishesProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
      transition={{ duration: 0.45 }}
      className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 text-center py-4"
    >
      {/* Circular sticker - Cute kawaii brown bear with floating hearts */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.08, type: "spring", stiffness: 200 }}
        className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white p-1.5 shadow-[0_12px_30px_rgba(155,12,46,0.15)] ring-4 ring-white/90 mb-4 overflow-hidden flex items-center justify-center animate-float-slow"
      >
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-label="Cute Bear with Hearts">
          <circle cx="60" cy="60" r="58" fill="#fff6f8" />
          {/* Floating hearts */}
          <path d="M26 36 C26 33 22 31 20 34 C18 31 14 33 14 36 C14 40 20 44 20 44 C20 44 26 40 26 36Z" fill="#ff6b8b" />
          <path d="M98 30 C98 27.5 94.5 26 93 28.5 C91.5 26 88 27.5 88 30 C88 33.5 93 37 93 37 C93 37 98 33.5 98 30Z" fill="#ff8aa4" />
          <path d="M64 21 C64 19 61 17.5 59.5 19.8 C58 17.5 55 19 55 21 C55 24 59.5 27 59.5 27 C59.5 27 64 24 64 21Z" fill="#f45b7f" />
          <path d="M101 58 C101 56 98.5 54.8 97.5 56.5 C96.5 54.8 94 56 94 58 C94 60.5 97.5 63 97.5 63 C97.5 63 101 60.5 101 58Z" fill="#ff9bb2" />
          {/* Lying body */}
          <ellipse cx="66" cy="78" rx="30" ry="18" fill="#c8956e" stroke="#5c3926" strokeWidth="3" />
          {/* Tail */}
          <circle cx="95" cy="72" r="5" fill="#c8956e" stroke="#5c3926" strokeWidth="2.5" />
          {/* Ears */}
          <circle cx="34" cy="44" r="9.5" fill="#c8956e" stroke="#5c3926" strokeWidth="3" />
          <circle cx="34" cy="44" r="4.5" fill="#f1b4a0" />
          <circle cx="68" cy="41" r="9.5" fill="#c8956e" stroke="#5c3926" strokeWidth="3" />
          <circle cx="68" cy="41" r="4.5" fill="#f1b4a0" />
          {/* Head */}
          <ellipse cx="51" cy="60" rx="25" ry="21" fill="#d4a079" stroke="#5c3926" strokeWidth="3" />
          {/* Snout */}
          <ellipse cx="48" cy="64" rx="8.5" ry="6.5" fill="#f5dfd0" />
          <ellipse cx="48" cy="61.5" rx="3.2" ry="2.2" fill="#5c3926" />
          <path d="M45 65 Q48 68 51 65" fill="none" stroke="#5c3926" strokeWidth="2" strokeLinecap="round" />
          {/* Happy closed eyes */}
          <path d="M35 56 Q38 53 41 56" fill="none" stroke="#5c3926" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M56 55 Q59 52 62 55" fill="none" stroke="#5c3926" strokeWidth="2.4" strokeLinecap="round" />
          {/* Rosy cheeks */}
          <ellipse cx="33" cy="63" rx="4.5" ry="2.8" fill="#ff9aa2" opacity="0.7" />
          <ellipse cx="64" cy="62" rx="4.5" ry="2.8" fill="#ff9aa2" opacity="0.7" />
          {/* Front paws */}
          <ellipse cx="37" cy="84" rx="9" ry="5.5" fill="#d4a079" stroke="#5c3926" strokeWidth="2.6" />
          <ellipse cx="58" cy="86" rx="9" ry="5.5" fill="#d4a079" stroke="#5c3926" strokeWidth="2.6" />
        </svg>
      </motion.div>

      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#4a1825] mb-1.5">
        Wishes For You ❤️
      </h2>
      <p className="text-xs sm:text-sm text-[#8b5a67] mb-5 max-w-xs">
        Because you deserve more than just one wish...
      </p>

      {/* Wish Cards with hover lift & animated beating heart */}
      <div className="w-full max-w-[356px] flex flex-col gap-3 mb-6">
        {WISHES_LIST.map((wish, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.14 + idx * 0.11,
              type: "spring",
              stiffness: 180,
              damping: 18,
            }}
            whileHover={{ scale: 1.025, x: 3 }}
            className="flex items-start gap-3 text-left bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3.5 shadow-[0_10px_24px_rgba(155,12,46,0.09)] hover:shadow-[0_12px_28px_rgba(155,12,46,0.16)] border border-rose-100/90 transition-shadow"
          >
            <motion.span
              animate={{ scale: [1, 1.22, 1] }}
              transition={{
                duration: 1.8,
                delay: idx * 0.25,
                repeat: Infinity,
              }}
              className="text-[#9b0c2e] text-sm mt-0.5 shrink-0"
            >
              ❤
            </motion.span>
            <p className="text-xs sm:text-sm font-medium text-[#4a1825] leading-relaxed">
              {wish}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={onNext}
        className="btn-shimmer px-7 py-3 rounded-full bg-gradient-to-r from-[#8f0b2a] to-[#b8163e] text-white font-semibold text-sm sm:text-base shadow-[0_12px_26px_rgba(155,12,46,0.34)] cursor-pointer flex items-center gap-2"
      >
        <span>Open Your Letter</span>
        <span>✉️</span>
      </motion.button>
    </motion.section>
  );
}
