import React, { useRef, useState } from "react";
import { ArrowUpRight, Database, Layers, Shield, Terminal } from "lucide-react";
import { GithubIcon } from "./Icons";
import Reveal from "./Reveal";

const categoryIcons = {
  cybersecurity: Shield,
  languages: Terminal,
  frameworks: Layers,
  databases: Database,
};

const OpenSkillBlock = ({ children }) => {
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
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-t border-white/10 pt-5 pb-4 px-3 -mx-3 rounded-xl"
    >
      {/* Top hairline light beam following cursor X */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300"
        style={{
          opacity: spot.hovering ? 1 : 0,
          background: `radial-gradient(260px circle at ${spot.x}% 0%, rgba(56, 189, 248, 0.9), transparent 75%)`,
        }}
      />

      {/* Soft borderless ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.hovering ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(56, 189, 248, 0.11), rgba(37, 99, 235, 0.05) 45%, transparent 72%)`,
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
};

const Skills = ({ skills }) => {
  const [selected, setSelected] = useState(
    skills.categories[0]?.key || "cybersecurity"
  );
  const [highlightedSkill, setHighlightedSkill] = useState(null);

  const visibleCategories =
    selected === "all"
      ? skills.categories
      : skills.categories.filter((c) => c.key === selected);

  const totalCount = skills.categories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20"
    >
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="text-xs font-mono text-[#38bdf8] mb-2">
              {skills.subtitle}
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight flex flex-wrap gap-x-3">
              {skills.title.split(" ").map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block transition-[transform,color] duration-200 hover:-translate-y-0.5 hover:text-[#38bdf8] cursor-default"
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>

          <a
            href={skills.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-cta self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm text-[#e2e8f0]"
          >
            <GithubIcon className="w-4 h-4 text-[#38bdf8]" />
            <span>Profil GitHub</span>
            <ArrowUpRight className="w-4 h-4 text-[#38bdf8]" />
          </a>
        </div>
      </Reveal>

      {/* Category Filter Pills */}
      <Reveal delay={50}>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-2 sm:pb-0 mb-8">
          {skills.categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelected(cat.key)}
              className={`shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                selected === cat.key
                  ? "bg-[#2563eb] text-white"
                  : "bg-[#0c1322] text-[#94a3b8] border border-white/10 hover:text-white"
              }`}
            >
              {cat.label} ({cat.items.length})
            </button>
          ))}

          <button
            type="button"
            onClick={() => setSelected("all")}
            className={`shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
              selected === "all"
                ? "bg-[#2563eb] text-white"
                : "bg-[#0c1322] text-[#94a3b8] border border-white/10 hover:text-white"
            }`}
          >
            Semua ({totalCount})
          </button>
        </div>
      </Reveal>

      {/* Open Tech Stack Rows with Borderless Cursor Spotlight */}
      <div
        className={`grid grid-cols-1 ${
          visibleCategories.length > 1 ? "md:grid-cols-2 gap-8" : "gap-6"
        }`}
      >
        {visibleCategories.map((cat, idx) => {
          const Icon = categoryIcons[cat.key] || Terminal;
          return (
            <Reveal key={cat.key} delay={idx * 50}>
              <OpenSkillBlock>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#38bdf8]" />
                    <h3 className="font-sans text-sm sm:text-base font-bold text-white">
                      {cat.label}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#64748b]">
                    {cat.items.length} tools
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((tech) => {
                    const isPicked = highlightedSkill === tech.name;
                    return (
                      <button
                        type="button"
                        key={tech.name}
                        onClick={() =>
                          setHighlightedSkill(isPicked ? null : tech.name)
                        }
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-[transform,background-color,border-color] duration-150 hover:-translate-y-0.5 active:scale-95 ${
                          isPicked
                            ? "bg-[#2563eb]/20 border-[#38bdf8]"
                            : "bg-[#0c1322]/90 border-white/10 hover:border-sky-400/50"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                        <span className="text-xs sm:text-sm font-semibold text-white">
                          {tech.name}
                        </span>
                        {tech.tag && (
                          <span className="text-xs text-[#94a3b8]">
                            {tech.tag}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </OpenSkillBlock>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
