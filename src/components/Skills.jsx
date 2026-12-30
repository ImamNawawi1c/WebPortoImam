import React, { useState } from "react";
import { ArrowUpRight, Database, Layers, Shield, Terminal } from "lucide-react";
import { GithubIcon } from "./Icons";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const categoryIcons = {
  cybersecurity: Shield,
  languages: Terminal,
  frameworks: Layers,
  databases: Database,
};

const Skills = ({ skills }) => {
  const [selected, setSelected] = useState("all");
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
    <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#38bdf8] bg-[#2563eb]/15 border border-sky-400/25 px-3.5 py-1.5 rounded-full mb-4">
              {skills.subtitle}
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold text-white tracking-tight flex flex-wrap gap-x-3">
              {skills.title.split(" ").map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block transition-[transform,color] duration-200 hover:-translate-y-1 hover:text-[#38bdf8] cursor-default"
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
            className="glass-cta self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm text-[#e2e8f0]"
          >
            <GithubIcon className="w-4 h-4 text-[#38bdf8]" />
            <span>Profil GitHub</span>
            <ArrowUpRight className="w-4 h-4 text-[#38bdf8]" />
          </a>
        </div>
      </Reveal>

      {/* Interactive Category Filter Pills */}
      <Reveal delay={70}>
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          <button
            onClick={() => setSelected("all")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-[transform,background-color,color,box-shadow,border-color] duration-200 active:scale-95 ${
              selected === "all"
                ? "bg-[#2563eb] text-white shadow-[0_8px_24px_rgba(37,99,235,0.5)]"
                : "bg-[#0c1322] text-[#94a3b8] border border-sky-400/15 hover:text-white hover:border-sky-400/40"
            }`}
          >
            Semua Stack ({totalCount})
          </button>

          {skills.categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelected(cat.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-[transform,background-color,color,box-shadow,border-color] duration-200 active:scale-95 ${
                selected === cat.key
                  ? "bg-[#2563eb] text-white shadow-[0_8px_24px_rgba(37,99,235,0.5)]"
                  : "bg-[#0c1322] text-[#94a3b8] border border-sky-400/15 hover:text-white hover:border-sky-400/40"
              }`}
            >
              {cat.label} ({cat.items.length})
            </button>
          ))}
        </div>
      </Reveal>

      {/* Tech Stack Groups with Cursor Spotlight + Interactive Skill Chips */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleCategories.map((cat, idx) => {
          const Icon = categoryIcons[cat.key] || Terminal;
          return (
            <Reveal key={cat.key} delay={idx * 80}>
              <SpotlightCard className="rounded-2xl p-7 h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 border border-sky-400/25 flex items-center justify-center text-[#38bdf8]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-sans text-lg font-bold text-white">
                      {cat.label}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#64748b]">
                    {cat.items.length} tools
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cat.items.map((tech) => {
                    const isPicked = highlightedSkill === tech.name;
                    return (
                      <button
                        type="button"
                        key={tech.name}
                        onClick={() =>
                          setHighlightedSkill(isPicked ? null : tech.name)
                        }
                        className={`group/chip inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-[transform,background-color,border-color,box-shadow] duration-200 hover:-translate-y-1 active:scale-95 ${
                          isPicked
                            ? "bg-[#2563eb]/25 border-[#38bdf8] shadow-[0_0_20px_rgba(56,189,248,0.35)]"
                            : "bg-[#070d1a] border-sky-400/15 hover:border-[#38bdf8]/60 hover:bg-[#0c1830]"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full transition-transform duration-200 ${
                            isPicked
                              ? "bg-[#38bdf8] scale-125 shadow-[0_0_8px_#38bdf8]"
                              : "bg-[#38bdf8] group-hover/chip:scale-125"
                          }`}
                        />
                        <span className="text-sm font-semibold text-white">
                          {tech.name}
                        </span>
                        {tech.tag && (
                          <span className="text-[11px] text-[#94a3b8] group-hover/chip:text-[#bae6fd] transition-colors">
                            {tech.tag}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
