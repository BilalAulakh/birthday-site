"use client";

import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BIRTHDAY_CONFIG } from "@/data/birthdayData";
import { CornerBlossoms } from "@/components/CornerBlossoms";
import { TopNav } from "@/components/TopNav";
import { LoadingScreen } from "@/components/steps/LoadingScreen";
import { Step00Welcome } from "@/components/steps/Step00Welcome";
import { Step01Calendar } from "@/components/steps/Step01Calendar";
import { Step02Wishes } from "@/components/steps/Step02Wishes";
import { Step03Letter } from "@/components/steps/Step03Letter";
import { Step04Balloons } from "@/components/steps/Step04Balloons";
import { Step05Memories } from "@/components/steps/Step05Memories";
import { Step06Constellation } from "@/components/steps/Step06Constellation";
import { Step07Finale } from "@/components/steps/Step07Finale";
import { soundEngine } from "@/lib/soundEngine";

export default function BirthdaySurprisePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const isFinale = !isLoading && currentStep === 7;

  const handleToggleMusic = () => {
    const nowPlaying = soundEngine.toggleMusic();
    setIsMusicPlaying(nowPlaying);
  };

  const handleBegin = () => {
    if (!soundEngine.getIsPlaying()) {
      soundEngine.startMusic();
      setIsMusicPlaying(true);
    }
    setCurrentStep(1);
  };

  const handleReplay = () => {
    setCurrentStep(0);
    setIsLoading(true);
  };

  return (
    <main
      className="relative min-h-screen w-full flex flex-col overflow-hidden transition-colors duration-700"
      style={{
        background: isFinale
          ? "radial-gradient(circle at 50% 35%, #53081c 0%, #2d020d 55%, #170106 100%)"
          : "radial-gradient(circle at 50% 30%, #fff8fa 0%, #fde9ef 55%, #fad7e2 100%)",
      }}
    >
      <CornerBlossoms dark={isFinale} />

      {/* Top Navigation & Music Button */}
      {!isLoading ? (
        <TopNav
          currentStep={currentStep}
          totalSteps={BIRTHDAY_CONFIG.totalSteps}
          onSelectStep={(step) => setCurrentStep(step)}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
          dark={isFinale}
        />
      ) : (
        <div className="relative z-30 w-full flex justify-end pt-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={isMusicPlaying ? "Mute music" : "Play music"}
            className="w-9 h-9 rounded-full bg-white/90 text-[#9b0c2e] border border-rose-200/70 shadow-sm flex items-center justify-center cursor-pointer"
          >
            <span className="text-sm">{isMusicPlaying ? "♪" : "♩"}</span>
          </button>
        </div>
      )}

      {/* Main Centered Container */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingScreen
              key="loading"
              onComplete={() => {
                setIsLoading(false);
                setCurrentStep(0);
              }}
            />
          ) : currentStep === 0 ? (
            <Step00Welcome key="step-00" onNext={handleBegin} />
          ) : currentStep === 1 ? (
            <Step01Calendar
              key="step-01"
              onNext={() => setCurrentStep(2)}
            />
          ) : currentStep === 2 ? (
            <Step02Wishes
              key="step-02"
              onNext={() => setCurrentStep(3)}
            />
          ) : currentStep === 3 ? (
            <Step03Letter
              key="step-03"
              onNext={() => setCurrentStep(4)}
            />
          ) : currentStep === 4 ? (
            <Step04Balloons
              key="step-04"
              onNext={() => setCurrentStep(5)}
            />
          ) : currentStep === 5 ? (
            <Step05Memories
              key="step-05"
              onNext={() => setCurrentStep(6)}
            />
          ) : currentStep === 6 ? (
            <Step06Constellation
              key="step-06"
              onNext={() => setCurrentStep(7)}
            />
          ) : (
            <Step07Finale key="step-07" onReplay={handleReplay} />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
