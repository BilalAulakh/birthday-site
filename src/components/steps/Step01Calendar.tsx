"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BIRTHDAY_CONFIG } from "@/data/birthdayData";

interface Step01CalendarProps {
  onNext: () => void;
}

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export function Step01Calendar({ onNext }: Step01CalendarProps) {
  // December 2026 starts on Tuesday (index 2) and has 31 days
  const firstDayOfMonth = new Date(
    BIRTHDAY_CONFIG.birthdayYear,
    11,
    1
  ).getDay();
  const daysInMonth = 31;

  const cells: Array<number | null> = [
    ...Array.from({ length: firstDayOfMonth }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
      transition={{ duration: 0.45 }}
      className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 text-center py-4"
    >
      {/* Circular sticker */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.08, type: "spring", stiffness: 200 }}
        className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white p-1 shadow-[0_12px_30px_rgba(155,12,46,0.15)] ring-4 ring-white/90 mb-4 overflow-hidden animate-float-slow"
      >
        <Image
          src="/images/sticker-panda.jpg"
          alt="Cute Panda Sticker"
          width={256}
          height={256}
          priority
          className="w-full h-full object-cover rounded-full"
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.14 }}
        className="font-display text-3xl sm:text-4xl font-bold text-[#4a1825] mb-4"
      >
        Mark It Forever
      </motion.h2>

      {/* Calendar Card */}
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 180 }}
        className="w-full max-w-[336px] bg-white/95 backdrop-blur-md rounded-3xl px-6 py-5 shadow-[0_18px_45px_rgba(155,12,46,0.14)] border border-rose-100/90 mb-5"
      >
        <p className="text-xs font-bold tracking-[0.24em] text-[#9b0c2e] uppercase mb-4">
          {BIRTHDAY_CONFIG.birthdayMonthName}
        </p>

        {/* Weekday header */}
        <div className="grid grid-cols-7 gap-1 mb-2.5">
          {WEEKDAYS.map((day, idx) => (
            <span
              key={idx}
              className="text-[11px] font-bold text-[#8b5a67]/80"
            >
              {day}
            </span>
          ))}
        </div>

        {/* Dates grid */}
        <div className="grid grid-cols-7 gap-y-2 gap-x-1 items-center">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-8" />;
            }

            const isSpecialDay = day === BIRTHDAY_CONFIG.birthdayDay;

            if (isSpecialDay) {
              return (
                <div
                  key={day}
                  className="relative flex items-center justify-center h-8"
                >
                  {/* Bobbing tooltip "Your Day ❤️" */}
                  <motion.div
                    initial={{ y: 6, opacity: 0 }}
                    animate={{ y: [0, -3.5, 0], opacity: 1 }}
                    transition={{
                      opacity: { delay: 0.35, duration: 0.3 },
                      y: {
                        delay: 0.4,
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gradient-to-r from-[#9b0c2e] to-[#c41842] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow-md z-10"
                  >
                    Your Day ❤️
                    <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-[#ab1136] rotate-45" />
                  </motion.div>

                  {/* Pulsing ring halo */}
                  <motion.span
                    animate={{ scale: [1, 1.38, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute w-8 h-8 rounded-full bg-[#9b0c2e]/35"
                  />

                  <motion.span
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.25, type: "spring", stiffness: 280 }}
                    className="relative z-10 w-8 h-8 rounded-full bg-gradient-to-br from-[#b4143b] to-[#870826] text-white font-bold text-xs flex items-center justify-center shadow-[0_4px_14px_rgba(155,12,46,0.48)] ring-3 ring-rose-100"
                  >
                    {day}
                  </motion.span>
                </div>
              );
            }

            return (
              <span
                key={day}
                className="h-8 flex items-center justify-center text-xs font-medium text-[#5a2b37]/85"
              >
                {day}
              </span>
            );
          })}
        </div>
      </motion.div>

      {/* Stylized date below */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32 }}
        className="font-display italic text-2xl sm:text-3xl font-semibold text-[#9b0c2e] tracking-wider mb-1"
      >
        {BIRTHDAY_CONFIG.displayDateLabel}
      </motion.p>
      <p className="text-xs sm:text-sm text-[#8b5a67] mb-5">
        Save this date forever.
      </p>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={onNext}
        className="btn-shimmer px-8 py-3 rounded-full bg-gradient-to-r from-[#8f0b2a] to-[#b8163e] text-white font-semibold text-sm sm:text-base shadow-[0_12px_26px_rgba(155,12,46,0.34)] cursor-pointer"
      >
        Next →
      </motion.button>
    </motion.section>
  );
}
