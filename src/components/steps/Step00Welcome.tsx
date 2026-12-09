"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BIRTHDAY_CONFIG } from "@/data/birthdayData";

interface Step00WelcomeProps {
  onNext: () => void;
}

export function Step00Welcome({ onNext }: Step00WelcomeProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
      transition={{ duration: 0.45 }}
      className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center py-8"
    >
      {/* Circular sticker avatar with aura + floating sparkles */}
      <div className="relative mb-7">
        <motion.div
          animate={{ scale: [1, 1.14, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-3 rounded-full bg-rose-300/45 blur-xl"
        />
        <motion.span
          animate={{ y: [-4, 3, -4], rotate: [0, 12, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1 -right-2 z-20 text-base select-none"
        >
          ✨
        </motion.span>
        <motion.span
          animate={{ y: [3, -4, 3], scale: [1, 1.18, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1 -left-2 z-20 text-sm text-[#e03860] select-none"
        >
          ♥
        </motion.span>

        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.08, type: "spring", stiffness: 210, damping: 16 }}
          className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white p-1.5 shadow-[0_14px_34px_rgba(155,12,46,0.18)] ring-4 ring-white/90 overflow-hidden animate-float-slow"
        >
          <Image
            src="/images/sticker-welcome.jpg"
            alt="Birthday Celebration Sticker"
            width={256}
            height={256}
            priority
            className="w-full h-full object-cover rounded-full"
          />
        </motion.div>
      </div>

      {/* Small uppercase intro */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16 }}
        className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#a35a6c] mb-3 px-3.5 py-1 rounded-full bg-white/60 border border-rose-200/60 backdrop-blur-xs"
      >
        • A LITTLE SOMETHING FOR {BIRTHDAY_CONFIG.recipientName.toUpperCase()}
      </motion.p>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24 }}
        className="font-display text-3xl sm:text-4xl font-bold text-[#4a1825] leading-tight mb-5"
      >
        It&apos;s Your Special Day
        <motion.span
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="block mt-1 text-3xl"
        >
          ❤️
        </motion.span>
      </motion.h1>

      {/* Message */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32 }}
        className="text-sm sm:text-base text-[#6d3d4a] max-w-xs sm:max-w-sm leading-relaxed mb-8"
      >
        Today isn&apos;t just another day...
        <br />
        It&apos;s a day worth celebrating because you exist.
      </motion.p>

      {/* CTA with subtle sweep shimmer */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={onNext}
        className="btn-shimmer px-9 py-3.5 rounded-full bg-gradient-to-r from-[#8f0b2a] via-[#a91135] to-[#bf1941] text-white font-semibold text-sm sm:text-base shadow-[0_12px_28px_rgba(155,12,46,0.34)] hover:shadow-[0_14px_34px_rgba(155,12,46,0.46)] transition-all cursor-pointer"
      >
        Begin →
      </motion.button>
    </motion.section>
  );
}
