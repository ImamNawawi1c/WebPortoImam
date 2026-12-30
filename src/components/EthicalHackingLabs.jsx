import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Lock,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const EthicalHackingLabs = ({ data }) => {
  const categories = data.categories || [];
  const modules = data.modules || [];

  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedNo, setSelectedNo] = useState(modules[0]?.no || "01");
  const detailCardRef = useRef(null);

  const visibleModules =
    activeFilter === "all"
      ? modules
      : modules.filter((m) => m.category === activeFilter);

  const activeModule =
    modules.find((m) => m.no === selectedNo) || visibleModules[0] || modules[0];

  const currentIndex = modules.findIndex((m) => m.no === activeModule?.no);

  const handleSelectFilter = (filterKey) => {
    setActiveFilter(filterKey);
    if (filterKey !== "all") {
      const firstInCat = modules.find((m) => m.category === filterKey);
      if (firstInCat) setSelectedNo(firstInCat.no);
    }
  };

  const handleSelectModule = (mod) => {
    setSelectedNo(mod.no);
    requestAnimationFrame(() => {
      detailCardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    });
  };

  const handleStep = (delta) => {
    if (modules.length === 0) return;
    const nextIdx = (currentIndex + delta + modules.length) % modules.length;
    const nextMod = modules[nextIdx];
    setSelectedNo(nextMod.no);
    if (activeFilter !== "all" && nextMod.category !== activeFilter) {
      setActiveFilter(nextMod.category);
    }
  };

  const driveFolderUrl = data.folderUrl || "#";
  const activeCategoryLabel =
    categories.find((c) => c.key === activeModule?.category)?.label || "";

  return (
    <section
      id="ethical-hacking"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-24"
    >
      {/* Section Header */}
      <Reveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#38bdf8] bg-[#2563eb]/15 border border-sky-400/25 px-3.5 py-1.5 rounded-full mb-4">
              <ShieldCheck className="w-4 h-4" />
              <span>{data.subtitle}</span>
            </span>

            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold text-white tracking-tight flex flex-wrap gap-x-3">
              {data.title.split(" ").map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block transition-[transform,color] duration-200 hover:-translate-y-1 hover:text-[#38bdf8] cursor-default"
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>

          <span className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-medium bg-[#0c1322] border border-sky-400/25 text-[#bae6fd]">
            <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" />
            <span>{modules.length} / 19 Materi Selesai</span>
          </span>
        </div>

        {/* Safety & Legal Lab Trust Banner */}
        <div className="rounded-2xl bg-[#0a1529]/90 border border-emerald-400/25 px-4 sm:px-5 py-3.5 mb-8 flex items-start sm:items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5 sm:mt-0">
            <Lock className="w-4 h-4" />
          </div>
          <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
            <span className="font-semibold text-emerald-300">
              Aman &amp; Terverifikasi:
            </span>{" "}
            {data.safetyNotice}
          </p>
        </div>
      </Reveal>

      {/* Unified Filter Tabs + Single 01–19 Overview Grid (Zero Duplication) */}
      <Reveal delay={70}>
        <div className="glass-panel rounded-2xl p-5 sm:p-6 mb-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#38bdf8]" />
              <h3 className="text-sm sm:text-base font-bold text-white">
                Daftar Materi Ethical Hacking (01–19)
              </h3>
            </div>
            <span className="text-xs text-[#94a3b8]">
              Klik materi untuk melihat ringkasan di bawah
            </span>
          </div>

          {/* Filter Pills integrated directly above the grid */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <button
              type="button"
              onClick={() => handleSelectFilter("all")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-[transform,background-color,color,border-color,box-shadow] duration-200 active:scale-95 ${
                activeFilter === "all"
                  ? "bg-[#2563eb] text-white shadow-[0_6px_20px_rgba(37,99,235,0.45)]"
                  : "bg-[#070d1a] text-[#94a3b8] border border-sky-400/15 hover:text-white hover:border-sky-400/40"
              }`}
            >
              Semua ({modules.length})
            </button>
            {categories.map((cat) => {
              const isActive = cat.key === activeFilter;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleSelectFilter(cat.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-[transform,background-color,color,border-color,box-shadow] duration-200 active:scale-95 ${
                    isActive
                      ? "bg-[#2563eb] text-white shadow-[0_6px_20px_rgba(37,99,235,0.45)]"
                      : "bg-[#070d1a] text-[#94a3b8] border border-sky-400/15 hover:text-white hover:border-sky-400/40"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Module Selector Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {visibleModules.map((mod) => {
              const isSelected = mod.no === activeModule?.no;

              return (
                <button
                  key={mod.no}
                  type="button"
                  onClick={() => handleSelectModule(mod)}
                  className={`group text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] flex items-center justify-between gap-2 transition-[transform,background-color,border-color,color] duration-150 active:scale-[0.98] ${
                    isSelected
                      ? "bg-[#2563eb]/25 border-[#38bdf8] text-white font-semibold shadow-[0_0_20px_rgba(56,189,248,0.22)]"
                      : "bg-[#070d1a]/80 border-white/10 text-[#cbd5e1] hover:border-sky-400/45 hover:text-white"
                  }`}
                >
                  <span className="truncate flex items-center gap-2">
                    <span className="font-mono text-[#38bdf8] font-bold shrink-0">
                      {mod.no}
                    </span>
                    <span className="truncate">{mod.title}</span>
                  </span>
                  <span className="text-xs text-[#64748b] group-hover:text-[#38bdf8] shrink-0">
                    ›
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Single Full-Width Detail Spotlight Card */}
      <div ref={detailCardRef} className="scroll-mt-24">
        <Reveal delay={120}>
          {activeModule && (
            <SpotlightCard
              key={activeModule.no}
              active={true}
              tiltStrength={3}
              className="rounded-2xl p-6 sm:p-8"
            >
              {/* Card Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono text-[#38bdf8]">
                    Praktikum #{activeModule.no} · {activeCategoryLabel}
                  </span>
                  <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {activeModule.title}
                  </h3>
                </div>

                {/* Quick Prev / Next Module Stepper */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Materi sebelumnya"
                    className="w-9 h-9 rounded-full glass-cta flex items-center justify-center text-[#cbd5e1] hover:text-[#38bdf8]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono text-[#94a3b8] px-1.5">
                    {activeModule.no} / 19
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Materi berikutnya"
                    className="w-9 h-9 rounded-full glass-cta flex items-center justify-center text-[#cbd5e1] hover:text-[#38bdf8]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Clean 2-Column Inner Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#94a3b8] mb-2">
                      Ringkasan Materi &amp; Tujuan
                    </p>
                    <p className="text-[#e2e8f0] text-sm sm:text-base leading-7">
                      {activeModule.summary}
                    </p>
                  </div>

                  {activeModule.tools && activeModule.tools.length > 0 && (
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#94a3b8] mb-2.5">
                        Contoh Tools yang Umum Digunakan
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeModule.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#070d1a] border border-sky-400/20 text-[#bae6fd]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-[#64748b] mt-2">
                        * Referensi tools umum pada topik ini; detail langkah
                        &amp; tools aktual praktik tersedia di dalam laporan PDF.
                      </p>
                    </div>
                  )}
                </div>

                {/* Right: Focused Google Drive CTA Box */}
                <div className="lg:col-span-5 rounded-2xl bg-[#070d1a]/85 border border-sky-400/20 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#38bdf8]">
                      Dokumentasi Praktikum
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      19 Laporan PDF
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#94a3b8] leading-6">
                    Buka folder Google Drive untuk membaca seluruh laporan
                    praktikum Ethical Hacking (01–19) secara langsung di browser.
                  </p>

                  <a
                    href={driveFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="blue-cta w-full inline-flex items-center justify-center gap-2 text-white text-sm font-semibold px-5 py-3.5 rounded-full"
                  >
                    <FolderOpen className="w-4 h-4 shrink-0" />
                    <span>Buka Folder Laporan PDF</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>

                  <p className="flex items-start gap-2 text-[11px] text-emerald-300/90 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                    <span>
                      Aman — tautan ini hanya membuka pratinjau folder laporan
                      PDF (View-Only) di Google Drive.
                    </span>
                  </p>
                </div>
              </div>
            </SpotlightCard>
          )}
        </Reveal>
      </div>
    </section>
  );
};

export default EthicalHackingLabs;
