"use client";

import React from "react";
import { Music, VolumeX } from "lucide-react";

interface TopNavProps {
  currentStep: number;
  totalSteps: number;
  onSelectStep: (step: number) => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  dark?: boolean;
}

export function TopNav({
  currentStep,
  totalSteps,
  onSelectStep,
  isMusicPlaying,
  onToggleMusic,
  dark = false,
}: TopNavProps) {
  const steps = Array.from({ length: totalSteps }, (_, i) => i);

  return (
    <header className="relative z-30 w-full flex items-center justify-center pt-4 pb-2 px-4">
      <nav
        aria-label="Birthday story progress"
        className={`flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 rounded-full backdrop-blur-md transition-colors duration-500 shadow-sm ${
          dark
            ? "bg-white/15 border border-white/25 shadow-[0_8px_28px_rgba(0,0,0,0.22)]"
            : "bg-white/85 border border-rose-200/80 shadow-[0_8px_24px_rgba(155,12,46,0.08)]"
        }`}
      >
        {steps.map((step) => {
          const isActive = step === currentStep;
          const label = step.toString().padStart(2, "0");
          return (
            <button
              key={step}
              type="button"
              onClick={() => onSelectStep(step)}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-300 cursor-pointer flex items-center justify-center ${
                isActive
                  ? "bg-[#9b0c2e] text-white shadow-md scale-105 ring-2 ring-[#9b0c2e]/25"
                  : dark
                    ? "text-white/70 hover:text-white hover:bg-white/10"
                    : "text-[#8b5a67] hover:text-[#9b0c2e] hover:bg-rose-100/70"
              }`}
              aria-current={isActive ? "step" : undefined}
              title={`Step ${label}`}
            >
              {label}
            </button>
          );
        })}
      </nav>

      {/* Music toggle button on the right */}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={isMusicPlaying ? "Mute background music" : "Play background music"}
        title={isMusicPlaying ? "Music On (click to pause)" : "Play Music"}
        className={`absolute right-4 sm:right-6 top-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm cursor-pointer ${
          dark
            ? "bg-white/15 text-white border border-white/25 hover:bg-white/25"
            : "bg-white/90 text-[#9b0c2e] border border-rose-200/70 hover:bg-white"
        } ${isMusicPlaying ? "ring-2 ring-[#9b0c2e]/30" : ""}`}
      >
        {isMusicPlaying ? (
          <Music className="w-4 h-4 animate-pulse" />
        ) : (
          <VolumeX className="w-4 h-4 opacity-70" />
        )}
      </button>
    </header>
  );
}
