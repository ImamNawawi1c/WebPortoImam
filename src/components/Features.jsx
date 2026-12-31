import React, { useRef, useState } from "react";
import {
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Shield,
} from "lucide-react";
import Reveal from "./Reveal";

const iconMap = {
  shield: Shield,
  code: Code2,
  layers: Layers,
  cpu: Cpu,
  database: Database,
  globe: Globe,
};

const OpenSpotlightColumn = ({ children }) => {
  const ref = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 20, hovering: false });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, hovering: false }));
  };

  return (
    <article
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden border-t border-white/15 pt-6 pb-4 px-3 -mx-3 rounded-xl h-full flex flex-col justify-between"
    >
      {/* Top hairline light beam following cursor X */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300"
        style={{
          opacity: spot.hovering ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% 0%, rgba(56, 189, 248, 0.95), transparent 75%)`,
        }}
      />

      {/* Borderless ambient radial blue glow following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.hovering ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(56, 189, 248, 0.14), rgba(37, 99, 235, 0.06) 45%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </article>
  );
};

const Features = ({ features, profile }) => {
  const items = features.items || [];

  return (
    <section
      id="features"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20"
    >
      {/* Bio & Intro */}
      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-[#38bdf8] mb-2">
              {features.subtitle}
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight flex flex-wrap gap-x-3">
              {features.title.split(" ").map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block transition-[transform,color] duration-200 hover:-translate-y-0.5 hover:text-[#38bdf8] cursor-default"
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[#94a3b8] text-sm sm:text-base leading-7">
              {profile.aboutMe}
            </p>
          </div>
        </div>
      </Reveal>

      {/* Open Editorial Columns with Borderless Cursor Spotlight */}
      <div className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0">
        {items.map((item, idx) => {
          const IconComponent = iconMap[item.icon] || Code2;

          return (
            <div
              key={item.id}
              className="w-[82vw] max-w-[310px] shrink-0 snap-center md:w-auto md:max-w-none"
            >
              <Reveal delay={idx * 70} className="h-full">
                <OpenSpotlightColumn>
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-lg bg-[#2563eb]/15 border border-sky-400/25 text-[#38bdf8] flex items-center justify-center shrink-0 group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                        <IconComponent className="w-4 h-4 stroke-[1.8]" />
                      </div>
                      <h3 className="font-sans text-lg sm:text-xl font-bold text-white group-hover:text-[#38bdf8] transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-[#94a3b8] text-sm leading-6">
                      {item.description}
                    </p>
                  </div>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-5 pt-4 border-t border-white/10 space-y-2">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-[#cbd5e1]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#38bdf8] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </OpenSpotlightColumn>
              </Reveal>
            </div>
          );
        })}
      </div>

      <p className="md:hidden text-xs text-[#94a3b8] mt-3">
        Geser untuk melihat semua bidang keahlian
      </p>
    </section>
  );
};

export default Features;
