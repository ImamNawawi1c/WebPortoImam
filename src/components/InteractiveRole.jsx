import React, { useEffect, useRef, useState } from "react";
import { Code2, Layers, Shield } from "lucide-react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&*";

const roleIcons = {
  shield: Shield,
  code: Code2,
  layers: Layers,
};

/**
 * Interactive Hero Role:
 * - Cycles smoothly across Imam's roles with a subtle cyber-decode scramble animation
 * - Clicking any role pill (or the headline itself) jumps immediately & triggers the decode effect
 * - Pauses auto-cycling while the user hovers over the role pills
 */
const InteractiveRole = ({ roles = [] }) => {
  const safeRoles =
    roles.length > 0
      ? roles
      : [
          { label: "Cyber Security", headline: "Cyber Security Enthusiast.", icon: "shield" },
          { label: "Web Dev", headline: "Web Developer.", icon: "code" },
          { label: "Full-Stack", headline: "Full-Stack Developer.", icon: "layers" },
        ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [displayText, setDisplayText] = useState(safeRoles[0].headline);
  const [paused, setPaused] = useState(false);
  const scrambleTimerRef = useRef(null);

  // Cyber-decode text scramble whenever activeIdx changes
  useEffect(() => {
    const target = safeRoles[activeIdx]?.headline || "";
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setDisplayText(target);
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(14, Math.min(26, target.length));

    if (scrambleTimerRef.current) clearInterval(scrambleTimerRef.current);

    scrambleTimerRef.current = setInterval(() => {
      frame += 1;
      const revealedCount = Math.floor((frame / totalFrames) * target.length);

      const nextText = target
        .split("")
        .map((ch, i) => {
          if (ch === " " || ch === "." || ch === "&") return ch;
          if (i < revealedCount) return ch;
          return SCRAMBLE_CHARS[
            Math.floor(Math.random() * SCRAMBLE_CHARS.length)
          ];
        })
        .join("");

      setDisplayText(nextText);

      if (frame >= totalFrames) {
        clearInterval(scrambleTimerRef.current);
        setDisplayText(target);
      }
    }, 28);

    return () => {
      if (scrambleTimerRef.current) clearInterval(scrambleTimerRef.current);
    };
  }, [activeIdx]);

  // Auto-cycle every 3.4s when not hovered
  useEffect(() => {
    if (paused || safeRoles.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % safeRoles.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [paused, safeRoles.length]);

  const handleCycleClick = () => {
    setActiveIdx((prev) => (prev + 1) % safeRoles.length);
  };

  return (
    <div
      className="hero-rise flex flex-col items-center mt-3 sm:mt-4"
      style={{ animationDelay: "580ms" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Interactive Editorial Serif Italic Headline */}
      <button
        type="button"
        onClick={handleCycleClick}
        title="Klik untuk ganti role"
        className="group relative inline-flex items-center justify-center font-serif italic text-2xl sm:text-4xl md:text-[46px] text-[#dbeafe] hover:text-[#38bdf8] leading-tight tracking-wide transition-colors cursor-pointer px-2"
      >
        <span>{displayText}</span>
        <span
          aria-hidden="true"
          className="inline-block w-[2.5px] h-[0.85em] bg-[#38bdf8] ml-1.5 rounded-full animate-pulse shadow-[0_0_12px_#38bdf8]"
        />
        {/* Animated blue accent underline on hover */}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-3/4 bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent transition-[width] duration-300"
        />
      </button>

      {/* Interactive Role Selector Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
        {safeRoles.map((role, idx) => {
          const isActive = idx === activeIdx;
          const Icon = roleIcons[role.icon] || Code2;
          return (
            <button
              key={role.label}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-[transform,background-color,border-color,color,box-shadow] duration-200 active:scale-95 ${
                isActive
                  ? "bg-[#2563eb]/25 text-[#38bdf8] border border-[#38bdf8]/55 shadow-[0_0_20px_rgba(56,189,248,0.28)] scale-[1.04]"
                  : "bg-[#0c1322]/75 text-[#94a3b8] border border-white/10 hover:text-white hover:border-sky-400/35"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{role.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default InteractiveRole;
