"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { MEMORIES } from "@/data/birthdayData";

interface Step05MemoriesProps {
  onNext: () => void;
}

export function Step05Memories({ onNext }: Step05MemoriesProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + MEMORIES.length) % MEMORIES.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % MEMORIES.length);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
      transition={{ duration: 0.45 }}
      className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 text-center py-4"
    >
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#4a1825] mb-1.5">
        Our Memories ❤️
      </h2>
      <p className="text-xs sm:text-sm text-[#8b5a67] mb-5">
        Some moments stay forever in our hearts.
      </p>

      {/* 2x2 Memories Grid */}
      <div className="w-full max-w-[366px] grid grid-cols-2 gap-3.5 mb-6">
        {MEMORIES.map((memory, idx) => (
          <motion.button
            key={memory.id}
            type="button"
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: 0.08 + idx * 0.09,
              type: "spring",
              stiffness: 180,
            }}
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setSelectedIdx(idx)}
            className="group relative aspect-square rounded-2xl overflow-hidden bg-white shadow-[0_14px_30px_rgba(120,20,45,0.18)] hover:shadow-[0_18px_38px_rgba(155,12,46,0.28)] border-2 border-white/95 cursor-pointer focus:outline-none transition-shadow"
          >
            <Image
              src={memory.src}
              alt={memory.alt}
              width={400}
              height={400}
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
            />
            <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/75 backdrop-blur-xs text-[#9b0c2e] text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
              ♥
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#360814]/88 via-[#360814]/38 to-transparent flex items-end justify-center p-2.5">
              <span className="font-handwriting text-white text-sm sm:text-[15px] leading-tight drop-shadow">
                {memory.caption}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={onNext}
        className="btn-shimmer px-8 py-3 rounded-full bg-gradient-to-r from-[#8f0b2a] to-[#b8163e] text-white font-semibold text-sm sm:text-base shadow-[0_12px_26px_rgba(155,12,46,0.34)] cursor-pointer"
      >
        Continue →
      </motion.button>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label="Close memory preview"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex items-center justify-center w-full max-w-md"
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous memory"
                className="absolute left-1 sm:-left-12 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/75 transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.div
                key={MEMORIES[selectedIdx].id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="w-[82vw] max-w-[360px] flex flex-col items-center"
              >
                <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)] border-2 border-white/25 bg-[#2a0710]">
                  <Image
                    src={MEMORIES[selectedIdx].src}
                    alt={MEMORIES[selectedIdx].alt}
                    width={600}
                    height={600}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-handwriting text-white text-2xl mt-4 drop-shadow">
                  {MEMORIES[selectedIdx].caption}
                </p>
              </motion.div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next memory"
                className="absolute right-1 sm:-right-12 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/75 transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
