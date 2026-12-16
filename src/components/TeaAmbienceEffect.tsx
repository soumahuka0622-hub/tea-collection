"use client";

import React, { useEffect, useState } from "react";

interface LeafSpec {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  swayPx: number;
  opacity: number;
  color: string;
}

interface RippleSpec {
  id: number;
  x: number;
  y: number;
}

const FLOATING_LEAVES: LeafSpec[] = [
  { id: 1, leftPercent: 6, sizePx: 20, durationSec: 17, delaySec: -2, swayPx: 32, opacity: 0.34, color: "#B59A68" },
  { id: 2, leftPercent: 14, sizePx: 16, durationSec: 21, delaySec: -9, swayPx: -26, opacity: 0.28, color: "#8C6943" },
  { id: 3, leftPercent: 23, sizePx: 24, durationSec: 19, delaySec: -5, swayPx: 42, opacity: 0.3, color: "#6E523A" },
  { id: 4, leftPercent: 34, sizePx: 18, durationSec: 23, delaySec: -14, swayPx: -34, opacity: 0.26, color: "#B59A68" },
  { id: 5, leftPercent: 45, sizePx: 22, durationSec: 18, delaySec: -7, swayPx: 28, opacity: 0.32, color: "#9B784E" },
  { id: 6, leftPercent: 56, sizePx: 15, durationSec: 22, delaySec: -16, swayPx: -30, opacity: 0.28, color: "#7C5E42" },
  { id: 7, leftPercent: 66, sizePx: 25, durationSec: 20, delaySec: -4, swayPx: 38, opacity: 0.3, color: "#B59A68" },
  { id: 8, leftPercent: 76, sizePx: 18, durationSec: 16, delaySec: -11, swayPx: -40, opacity: 0.34, color: "#8C6943" },
  { id: 9, leftPercent: 85, sizePx: 21, durationSec: 24, delaySec: -8, swayPx: 26, opacity: 0.28, color: "#6E523A" },
  { id: 10, leftPercent: 93, sizePx: 17, durationSec: 19, delaySec: -13, swayPx: -28, opacity: 0.32, color: "#B59A68" },
];

export function TeaAmbienceEffect() {
  const [enabled, setEnabled] = useState(true);
  const [ripples, setRipples] = useState<RippleSpec[]>([]);

  useEffect(() => {
    if (!enabled) return;

    let counter = 0;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-tea-effect-toggle]")) return;

      const id = ++counter + Date.now();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 950);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [enabled]);

  return (
    <>
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        >
          {/* Drifting Botanical Tea Leaves */}
          {FLOATING_LEAVES.map((leaf) => (
            <div
              key={leaf.id}
              className="animate-tea-leaf absolute top-0"
              style={
                {
                  left: `${leaf.leftPercent}%`,
                  width: `${leaf.sizePx}px`,
                  height: `${leaf.sizePx}px`,
                  "--leaf-duration": `${leaf.durationSec}s`,
                  "--leaf-delay": `${leaf.delaySec}s`,
                  "--leaf-sway": `${leaf.swayPx}px`,
                  "--leaf-opacity": `${leaf.opacity}`,
                } as React.CSSProperties
              }
            >
              <svg
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-full drop-shadow-[0_2px_4px_rgba(73,57,45,0.12)]"
              >
                <path
                  d="M6 26C6 14 14 6 26 6C26 18 18 26 6 26Z"
                  fill={leaf.color}
                  fillOpacity="0.62"
                  stroke={leaf.color}
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 26C12 20 18 14 25 7"
                  stroke="#FFFDF9"
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ))}

          {/* Interactive Amber Tea Droplet Ripples */}
          {ripples.map((ripple) => (
            <div
              key={ripple.id}
              className="animate-tea-ripple fixed rounded-full border border-[#B59A68]/70 bg-[#9B5E2E]/10"
              style={{
                left: ripple.x,
                top: ripple.y,
                width: "44px",
                height: "44px",
                boxShadow: "0 0 18px rgba(181, 154, 104, 0.25)",
              }}
            >
              <span className="absolute inset-2 rounded-full border border-[#9B5E2E]/45" />
            </div>
          ))}
        </div>
      )}

      {/* Discreet Ambience Toggle Pill */}
      <button
        type="button"
        data-tea-effect-toggle="true"
        onClick={() => setEnabled((prev) => !prev)}
        aria-pressed={enabled}
        title={enabled ? "茶葉と紅茶のエフェクトをオフにする" : "茶葉と紅茶のエフェクトをオンにする"}
        className="font-maru fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#B59A68]/55 bg-[#FFFDF9]/92 px-3.5 py-1.5 text-[11px] tracking-wider text-[#49392D] shadow-[0_6px_20px_rgba(73,57,45,0.12)] backdrop-blur-sm transition-all hover:border-[#B59A68] hover:bg-[#FFFDF9]"
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-3.5 w-3.5 transition-colors ${
            enabled ? "text-[#B59A68]" : "text-[#82796D]"
          }`}
          aria-hidden="true"
        >
          <path
            d="M4 16C4 8.8 8.8 4 16 4C16 11.2 11.2 16 4 16Z"
            fill="currentColor"
            fillOpacity={enabled ? "0.3" : "0.1"}
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M4 16L15 5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
        <span>{enabled ? "茶葉エフェクト ON" : "茶葉エフェクト OFF"}</span>
      </button>
    </>
  );
}
