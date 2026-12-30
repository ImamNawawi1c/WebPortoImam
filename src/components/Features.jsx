import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Shield,
} from "lucide-react";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const iconMap = {
  shield: Shield,
  code: Code2,
  layers: Layers,
  cpu: Cpu,
  database: Database,
  globe: Globe,
};

const Features = ({ features, profile }) => {
  const items = features.items || [];
  const [activeId, setActiveId] = useState(items[0]?.id || "cyber-security");
  const activeItem = items.find((i) => i.id === activeId) || items[0];

  return (
    <section id="features" className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
      {/* Intro & Bio Block */}
      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#38bdf8] bg-[#2563eb]/15 border border-sky-400/25 px-3.5 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
              {features.subtitle}
            </span>

            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight flex flex-wrap gap-x-3 gap-y-1">
              {features.title.split(" ").map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block transition-[transform,color] duration-200 hover:-translate-y-1 hover:text-[#38bdf8] cursor-default"
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[#94a3b8] text-base sm:text-lg leading-8">
              {profile.aboutMe}
            </p>
          </div>
        </div>
      </Reveal>

      {/* 3 Interactive Spotlight Cards (clickable to inspect details) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item, idx) => {
          const IconComponent = iconMap[item.icon] || Code2;
          const isActive = item.id === activeId;

          return (
            <Reveal key={item.id} delay={idx * 90}>
              <SpotlightCard
                active={isActive}
                onClick={() => setActiveId(item.id)}
                className="group rounded-2xl p-7 sm:p-8 cursor-pointer h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-[background-color,color,transform,box-shadow] duration-250 ${
                        isActive
                          ? "bg-[#2563eb] text-white shadow-[0_0_24px_rgba(37,99,235,0.6)] scale-105"
                          : "bg-[#2563eb]/15 border border-sky-400/25 text-[#38bdf8] group-hover:bg-[#2563eb] group-hover:text-white group-hover:scale-105"
                      }`}
                    >
                      <IconComponent className="w-6 h-6 stroke-[1.8]" />
                    </div>

                    <span
                      className={`text-[11px] font-medium px-2.5 py-1 rounded-full transition-colors ${
                        isActive
                          ? "bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8]/40"
                          : "text-[#64748b] group-hover:text-[#94a3b8]"
                      }`}
                    >
                      {isActive ? "Aktif" : "Klik detail"}
                    </span>
                  </div>

                  <h3
                    className={`font-sans text-xl font-bold mb-3 transition-colors ${
                      isActive
                        ? "text-[#38bdf8]"
                        : "text-white group-hover:text-[#38bdf8]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="text-[#94a3b8] text-sm sm:text-[15px] leading-7">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold">
                  <span
                    className={
                      isActive
                        ? "text-[#38bdf8]"
                        : "text-[#64748b] group-hover:text-[#cbd5e1]"
                    }
                  >
                    Lihat ruang lingkup
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isActive
                        ? "text-[#38bdf8] translate-x-1"
                        : "text-[#64748b] group-hover:translate-x-1 group-hover:text-[#38bdf8]"
                    }`}
                  />
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      {/* Interactive Live Focus Detail Panel */}
      {activeItem && (
        <Reveal delay={160} className="mt-6">
          <div
            key={activeItem.id}
            className="hero-rise glass-panel rounded-2xl p-6 sm:p-8 border-[#38bdf8]/25"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-mono text-[#38bdf8] mb-2">
                  Fokus Utama · {activeItem.title}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                  {(activeItem.highlights || []).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#e2e8f0] bg-[#070d1a]/80 border border-sky-400/15 rounded-xl p-3.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" />
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-6">
                <p className="text-xs font-mono text-[#94a3b8] mb-3">
                  Tools &amp; Stack Terkait
                </p>
                <div className="flex flex-wrap gap-2">
                  {(activeItem.tools || []).map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#2563eb]/15 text-[#bae6fd] border border-sky-400/25 hover:bg-[#2563eb] hover:text-white transition-colors cursor-default"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
};

export default Features;
