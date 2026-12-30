import React, { useRef, useState } from "react";

/**
 * Interactive Glass Card with cursor-tracking electric-blue spotlight
 * and subtle 3D perspective tilt on hover.
 */
const SpotlightCard = ({
  children,
  className = "",
  onClick,
  active = false,
  tiltStrength = 7,
}) => {
  const ref = useRef(null);
  const [state, setState] = useState({
    x: 50,
    y: 50,
    rotateX: 0,
    rotateY: 0,
    hovering: false,
  });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      x: px * 100,
      y: py * 100,
      rotateX: (0.5 - py) * tiltStrength,
      rotateY: (px - 0.5) * tiltStrength,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setState((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      hovering: false,
    }));
  };

  return (
    <div
      style={{ perspective: "1000px" }}
      className="h-full"
    >
      <div
        ref={ref}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg) translateZ(0)`,
          transition: state.hovering
            ? "transform 90ms linear, border-color 200ms ease, box-shadow 200ms ease"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), border-color 240ms ease, box-shadow 240ms ease",
        }}
        className={`relative overflow-hidden glass-panel ${
          active
            ? "border-[#38bdf8]/60 shadow-[0_24px_60px_-18px_rgba(37,99,235,0.45)]"
            : ""
        } ${className}`}
      >
        {/* Cursor-tracking blue spotlight overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: state.hovering ? 1 : 0,
            background: `radial-gradient(420px circle at ${state.x}% ${state.y}%, rgba(56, 189, 248, 0.16), rgba(37, 99, 235, 0.08) 40%, transparent 72%)`,
          }}
        />

        {/* Subtle top rim highlight following cursor X */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300"
          style={{
            opacity: state.hovering || active ? 1 : 0,
            background: `radial-gradient(240px circle at ${state.x}% 0%, rgba(56, 189, 248, 0.9), transparent 75%)`,
          }}
        />

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
};

export default SpotlightCard;
