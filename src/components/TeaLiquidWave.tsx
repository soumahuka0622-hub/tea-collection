import React from "react";

interface TeaLiquidWaveProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * 琥珀色の紅茶が静かに揺らめくような液体ウェーブ装飾。
 */
export function TeaLiquidWave({
  className = "",
  tone = "light",
}: TeaLiquidWaveProps) {
  const topFill = tone === "dark" ? "#8E5528" : "#B59A68";
  const bottomFill = tone === "dark" ? "#B59A68" : "#8E5528";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-12 w-full overflow-hidden sm:h-16 ${className}`}
    >
      <svg
        viewBox="0 0 1600 120"
        preserveAspectRatio="none"
        className="animate-tea-wave-slow absolute inset-y-0 left-0 h-full w-[160%] opacity-25"
      >
        <path
          d="M0,56 C220,104 420,12 680,58 C940,104 1180,14 1440,56 L1600,64 L1600,120 L0,120 Z"
          fill={topFill}
        />
      </svg>
      <svg
        viewBox="0 0 1600 120"
        preserveAspectRatio="none"
        className="animate-tea-wave-reverse absolute inset-y-0 left-0 h-full w-[160%] opacity-20"
      >
        <path
          d="M0,74 C260,26 520,108 820,66 C1100,26 1340,98 1600,60 L1600,120 L0,120 Z"
          fill={bottomFill}
        />
      </svg>
    </div>
  );
}

/**
 * 立ちのぼる紅茶の湯気と香りを表す控えめなアニメーション装飾。
 */
export function TeaSteamWisps() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center gap-12 overflow-hidden pb-6 sm:gap-20"
    >
      {[0, 1, 2].map((index) => (
        <svg
          key={index}
          viewBox="0 0 40 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-tea-steam h-20 w-8 text-[#F8F5EF]/45 sm:h-24"
          style={{ animationDelay: `${index * 1.6}s` }}
        >
          <path
            d="M20 84C10 68 28 54 18 38C10 24 25 14 20 4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}
