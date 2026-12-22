import React from "react";

const COIN_DIRECTIONS = [
  { x: "-18px", y: "-19px" },
  { x: "0px", y: "-26px" },
  { x: "18px", y: "-19px" },
  { x: "-23px", y: "0px" },
  { x: "23px", y: "0px" },
  { x: "-17px", y: "19px" },
  { x: "0px", y: "25px" },
  { x: "17px", y: "19px" },
];

export function CoinBurst({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`coin-burst ${className}`}>
      {COIN_DIRECTIONS.map((direction, index) => (
        <span
          key={index}
          className="coin-burst-piece"
          style={
            {
              "--coin-x": direction.x,
              "--coin-y": direction.y,
              "--coin-delay": `${index * 24}ms`,
            } as React.CSSProperties
          }
        >
          ¢
        </span>
      ))}
    </span>
  );
}

export type CharacterMood = "happy" | "worried" | "knocked-out";

export function PixelCharacter({ mood }: { mood: CharacterMood }) {
  const moodLabel = {
    happy: "happy",
    worried: "worried",
    "knocked-out": "knocked out",
  }[mood];

  return (
    <svg
      role="img"
      aria-label={`Pixel character looks ${moodLabel}`}
      viewBox="0 0 64 64"
      shapeRendering="crispEdges"
      className="pixel-character h-20 w-20 sm:h-24 sm:w-24"
    >
      <rect x="20" y="4" width="24" height="4" fill="#ffd319" />
      <rect x="12" y="8" width="40" height="4" fill="#ffd319" />
      <rect x="8" y="12" width="48" height="32" fill="#ff3cac" />
      <rect x="12" y="44" width="12" height="8" fill="#ff3cac" />
      <rect x="40" y="44" width="12" height="8" fill="#ff3cac" />
      <rect x="16" y="52" width="12" height="8" fill="#2de2e6" />
      <rect x="36" y="52" width="12" height="8" fill="#2de2e6" />
      <rect x="16" y="16" width="32" height="24" fill="#ffd8ef" />
      <rect x="20" y="20" width="4" height="8" fill="#0f0a1f" />
      <rect x="40" y="20" width="4" height="8" fill="#0f0a1f" />
      {mood === "happy" ? (
        <>
          <rect x="24" y="32" width="4" height="4" fill="#0f0a1f" />
          <rect x="28" y="36" width="8" height="4" fill="#0f0a1f" />
          <rect x="36" y="32" width="4" height="4" fill="#0f0a1f" />
        </>
      ) : mood === "worried" ? (
        <>
          <rect x="20" y="32" width="8" height="4" fill="#0f0a1f" />
          <rect x="36" y="32" width="8" height="4" fill="#0f0a1f" />
          <rect x="28" y="36" width="8" height="4" fill="#0f0a1f" />
        </>
      ) : (
        <>
          <path
            d="M18 18h4v4h4v4h-4v4h-4v-4h-4v-4h4zM42 18h4v4h4v4h-4v4h-4v-4h-4v-4h4z"
            fill="#0f0a1f"
          />
          <rect x="26" y="34" width="12" height="6" fill="#0f0a1f" />
        </>
      )}
      <rect x="4" y="20" width="4" height="12" fill="#2de2e6" />
      <rect x="56" y="20" width="4" height="12" fill="#2de2e6" />
    </svg>
  );
}
