"use client";

import React from "react";

interface CornerBlossomsProps {
  dark?: boolean;
}

const FALLING_PETALS = [
  { left: "10%", delay: "0s", duration: "13s", size: 12 },
  { left: "26%", delay: "3.2s", duration: "15s", size: 10 },
  { left: "44%", delay: "1.4s", duration: "12s", size: 11 },
  { left: "63%", delay: "5.1s", duration: "14s", size: 9 },
  { left: "78%", delay: "2.2s", duration: "16s", size: 12 },
  { left: "90%", delay: "6.4s", duration: "13.5s", size: 10 },
];

const FLOATING_HEARTS = [
  { left: "14%", delay: "0.8s", duration: "14s", size: 12 },
  { left: "34%", delay: "4.5s", duration: "16s", size: 10 },
  { left: "58%", delay: "2.4s", duration: "13s", size: 11 },
  { left: "82%", delay: "6.0s", duration: "15s", size: 13 },
];

function BlossomBranch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Branch stems */}
      <path
        d="M-10 10 C45 35, 85 52, 138 78"
        stroke="#7b3c4b"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M42 32 C68 62, 80 95, 92 130"
        stroke="#7b3c4b"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M84 52 C110 34, 136 22, 162 16"
        stroke="#7b3c4b"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Leaves */}
      <ellipse
        cx="118"
        cy="60"
        rx="10"
        ry="4.5"
        transform="rotate(-28 118 60)"
        fill="#a34960"
        opacity="0.55"
      />
      <ellipse
        cx="64"
        cy="72"
        rx="9"
        ry="4"
        transform="rotate(42 64 72)"
        fill="#a34960"
        opacity="0.5"
      />

      {/* Sakura Flower 1 */}
      <g transform="translate(36, 30)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-13"
            rx="7"
            ry="11"
            fill="#f79bb4"
            transform={`rotate(${deg})`}
          />
        ))}
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={`in-${deg}`}
            cx="0"
            cy="-10"
            rx="4"
            ry="7"
            fill="#ffd6e2"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#d9486b" />
        <circle cx="0" cy="0" r="2" fill="#ffe4b5" />
      </g>

      {/* Sakura Flower 2 */}
      <g transform="translate(88, 55) scale(0.88)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-13"
            rx="7"
            ry="11"
            fill="#f484a3"
            transform={`rotate(${deg})`}
          />
        ))}
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={`in-${deg}`}
            cx="0"
            cy="-10"
            rx="4"
            ry="7"
            fill="#ffc9d9"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#c73256" />
        <circle cx="0" cy="0" r="2" fill="#ffe4b5" />
      </g>

      {/* Sakura Flower 3 */}
      <g transform="translate(136, 76) scale(0.72)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-13"
            rx="7"
            ry="11"
            fill="#f9acc0"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4" fill="#d9486b" />
      </g>

      {/* Sakura Flower 4 */}
      <g transform="translate(90, 120) scale(0.65)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-13"
            rx="7"
            ry="11"
            fill="#f598b1"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4" fill="#c73256" />
      </g>

      {/* Sakura Flower 5 */}
      <g transform="translate(154, 20) scale(0.58)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-13"
            rx="7"
            ry="11"
            fill="#fab9ca"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4" fill="#d9486b" />
      </g>

      {/* Buds & falling petals */}
      <circle cx="176" cy="48" r="3.5" fill="#f79bb4" opacity="0.85" />
      <circle cx="62" cy="146" r="3" fill="#f484a3" opacity="0.75" />
      <ellipse
        cx="118"
        cy="108"
        rx="4"
        ry="2.5"
        transform="rotate(25 118 108)"
        fill="#f9acc0"
        opacity="0.8"
      />
    </svg>
  );
}

export function CornerBlossoms({ dark = false }: CornerBlossomsProps) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Soft ambient bokeh glow orbs */}
      <div
        className="absolute top-[12%] left-[10%] w-72 h-72 rounded-full blur-3xl animate-pulse"
        style={{
          animationDuration: "6s",
          background: dark
            ? "radial-gradient(circle, rgba(255,105,145,0.16) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(255,182,202,0.45) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[10%] right-[8%] w-80 h-80 rounded-full blur-3xl animate-pulse"
        style={{
          animationDuration: "7.5s",
          background: dark
            ? "radial-gradient(circle, rgba(255,200,150,0.12) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(244,143,177,0.32) 0%, transparent 70%)",
        }}
      />

      {/* Top-left blossom branch */}
      <div className="absolute -top-2 -left-2 w-44 h-44 sm:w-56 sm:h-56 opacity-90">
        <BlossomBranch className="w-full h-full" />
      </div>

      {/* Bottom-right blossom branch */}
      <div className="absolute -bottom-2 -right-2 w-44 h-44 sm:w-56 sm:h-56 opacity-90 rotate-180">
        <BlossomBranch className="w-full h-full" />
      </div>

      {/* Gently falling sakura petals */}
      {FALLING_PETALS.map((petal, idx) => (
        <span
          key={`petal-${idx}`}
          className="absolute top-0"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 0.7}px`,
            borderRadius: "75% 15% 75% 15%",
            background: dark
              ? "linear-gradient(135deg, rgba(255,190,210,0.45), rgba(255,120,155,0.2))"
              : "linear-gradient(135deg, #ffc4d4, #f48ca7)",
            animation: `petalFall ${petal.duration} linear ${petal.delay} infinite`,
          }}
        />
      ))}

      {/* Soft rising tiny hearts */}
      {FLOATING_HEARTS.map((heart, idx) => (
        <span
          key={`heart-${idx}`}
          className="absolute bottom-0 select-none"
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
            color: dark ? "rgba(255,180,205,0.45)" : "rgba(185,40,78,0.28)",
            animation: `floatHeartUp ${heart.duration} ease-in ${heart.delay} infinite`,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
