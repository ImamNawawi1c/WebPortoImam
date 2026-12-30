import React, { useState } from "react";

/**
 * Interactive Hero Name:
 * 1. Staggered popup entrance per letter on load
 * 2. Continuous gentle floating wave motion (pure GPU transform)
 * 3. Magnetic wave lift + electric blue glow following hovered letter & neighbors
 * 4. Click/tap 3D pop bounce on any letter
 */
const InteractiveName = ({ text = "IMAM NAWAWI" }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [bouncingMap, setBouncingMap] = useState({});

  const words = text.toUpperCase().split(" ");
  let runningIdx = 0;

  const triggerBounce = (idx) => {
    setBouncingMap((prev) => ({ ...prev, [idx]: (prev[idx] || 0) + 1 }));
    setTimeout(() => {
      setBouncingMap((prev) => {
        const next = { ...prev };
        delete next[idx];
        return next;
      });
    }, 520);
  };

  const getHoverStyle = (idx) => {
    if (hoveredIdx === null) {
      return {
        transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)",
      };
    }
    const dist = Math.abs(idx - hoveredIdx);
    if (dist === 0) {
      return {
        transform: "translate3d(0, -16px, 0) scale(1.22) rotate(-4deg)",
        color: "#38bdf8",
        textShadow: "0 0 28px rgba(56, 189, 248, 0.85), 0 0 10px rgba(37, 99, 235, 0.9)",
      };
    }
    if (dist === 1) {
      const dir = idx < hoveredIdx ? -2.5 : 2.5;
      return {
        transform: `translate3d(0, -9px, 0) scale(1.1) rotate(${dir}deg)`,
        color: "#7dd3fc",
        textShadow: "0 0 18px rgba(56, 189, 248, 0.45)",
      };
    }
    if (dist === 2) {
      return {
        transform: "translate3d(0, -3px, 0) scale(1.03) rotate(0deg)",
      };
    }
    return {
      transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)",
    };
  };

  return (
    <h1
      aria-label={text}
      onMouseLeave={() => setHoveredIdx(null)}
      className="font-sans font-extrabold tracking-[-0.02em] text-4xl sm:text-6xl md:text-7xl lg:text-[86px] leading-[1.05] select-none flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-7 gap-y-2 py-2"
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-flex items-baseline">
          {word.split("").map((char, cIdx) => {
            const idx = runningIdx++;
            const isSecondWord = wIdx > 0;
            const isBouncing = Boolean(bouncingMap[idx]);
            const enterDelay = 90 + idx * 55;
            const waveDelay = enterDelay + 560;

            return (
              <span
                key={`${wIdx}-${cIdx}`}
                aria-hidden="true"
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => triggerBounce(idx)}
                className="letter-pop cursor-pointer inline-block px-[1px] sm:px-[2px]"
                style={{ animationDelay: `${enterDelay}ms` }}
              >
                {/* Ambient continuous wave wrapper */}
                <span
                  className="letter-wave inline-block"
                  style={{ animationDelay: `${waveDelay}ms` }}
                >
                  {/* Interactive magnetic hover + click pop layer */}
                  <span
                    className={`inline-block transition-[transform,color,text-shadow] duration-200 ease-out will-change-transform ${
                      isBouncing ? "letter-click-pop" : ""
                    } ${
                      isSecondWord
                        ? "text-[#60a5fa] drop-shadow-[0_0_20px_rgba(37,99,235,0.45)]"
                        : "text-white drop-shadow-[0_4px_20px_rgba(37,99,235,0.22)]"
                    }`}
                    style={getHoverStyle(idx)}
                  >
                    {char}
                  </span>
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
};

export default InteractiveName;
