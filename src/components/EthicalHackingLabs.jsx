import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  FolderOpen,
  Lock,
  Terminal,
} from "lucide-react";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const EthicalHackingLabs = ({ data }) => {
  const categories = data.categories || [];
  const modules = data.modules || [];

  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedNo, setSelectedNo] = useState(modules[0]?.no || "01");
  const [mobileExpanded, setMobileExpanded] = useState(false);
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

  // On mobile (< sm), collapse "Semua" to 6 modules by default so it doesn't stack 19 rows
  const shouldCollapseMobile =
    activeFilter === "all" && !mobileExpanded && visibleModules.length > 6;

  return (
    <section
      id="ethical-hacking"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20"
    >
      {/* Section Header */}
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-mono text-[#38bdf8] mb-2">
              {data.subtitle}
            </p>

            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight flex flex-wrap gap-x-3">
              {data.title.split(" ").map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block transition-[transform,color] duration-200 hover:-translate-y-0.5 hover:text-[#38bdf8] cursor-default"
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>

          <span className="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-[#bae6fd] bg-[#0c1322] border border-white/10">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>{modules.length} / 19 Materi Selesai</span>
          </span>
        </div>

        {/* Single Verified Safety Banner (no duplicate notice below) */}
        <div className="rounded-xl bg-[#0a1529]/85 border border-emerald-400/25 px-4 py-3 mb-6 flex items-start sm:items-center gap-3">
          <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
            <span className="font-semibold text-emerald-300">
              Aman &amp; Terverifikasi:
            </span>{" "}
            {data.safetyNotice}
          </p>
        </div>
      </Reveal>

      {/* Unified Filter Tabs + Compact Mobile / Full Desktop 01–19 Grid */}
      <Reveal delay={60}>
        <div className="glass-panel rounded-2xl p-4 sm:p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#38bdf8]" />
              <h3 className="text-sm sm:text-base font-bold text-white">
                Daftar Materi Ethical Hacking (01–19)
              </h3>
            </div>
            <span className="text-xs text-[#94a3b8]">
              Klik materi untuk ringkasan
            </span>
          </div>

          {/* Filter Pills (horizontal scroll on narrow screens, wrap on desktop) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-2 sm:pb-0 mb-4">
            <button
              type="button"
              onClick={() => handleSelectFilter("all")}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeFilter === "all"
                  ? "bg-[#2563eb] text-white"
                  : "bg-[#070d1a] text-[#94a3b8] border border-white/10 hover:text-white"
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
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[#2563eb] text-white"
                      : "bg-[#070d1a] text-[#94a3b8] border border-white/10 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Module Grid: 2 compact cols on mobile (6 items collapsed), 3 full cols on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
            {visibleModules.map((mod, idx) => {
              const isSelected = mod.no === activeModule?.no;
              const hiddenOnMobile = shouldCollapseMobile && idx >= 6;

              return (
                <button
                  key={mod.no}
                  type="button"
                  onClick={() => handleSelectModule(mod)}
                  className={`${
                    hiddenOnMobile ? "hidden sm:flex" : "flex"
                  } group text-left px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border text-xs sm:text-[13px] items-center justify-between gap-1.5 transition-colors ${
                    isSelected
                      ? "bg-[#2563eb]/20 border-[#38bdf8] text-white font-semibold"
                      : "bg-[#070d1a]/80 border-white/10 text-[#cbd5e1] hover:border-sky-400/45 hover:text-white"
                  }`}
                >
                  <span className="truncate flex items-center gap-1.5 sm:gap-2">
                    <span className="font-mono text-[#38bdf8] font-bold shrink-0">
                      {mod.no}
                    </span>
                    <span className="truncate">{mod.title}</span>
                  </span>
                  <span className="hidden sm:inline text-xs text-[#64748b] group-hover:text-[#38bdf8] shrink-0">
                    ›
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Expand / Collapse Button */}
          {activeFilter === "all" && visibleModules.length > 6 && (
            <button
              type="button"
              onClick={() => setMobileExpanded((prev) => !prev)}
              className="sm:hidden mt-3 w-full py-2.5 px-4 rounded-xl bg-[#070d1a] border border-sky-400/25 text-xs font-semibold text-[#38bdf8] flex items-center justify-center gap-1.5"
            >
              {mobileExpanded ? (
                <>
                  <span>Ringkas daftar materi</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>
                    Lihat semua {visibleModules.length} materi (
                    {visibleModules.length - 6} lainnya)
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </Reveal>

      {/* Single Full-Width Detail Card */}
      <div ref={detailCardRef} className="scroll-mt-24">
        <Reveal delay={100}>
          {activeModule && (
            <SpotlightCard
              key={activeModule.no}
              active={true}
              tiltStrength={3}
              className="rounded-2xl p-5 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono text-[#38bdf8]">
                    Praktikum #{activeModule.no} · {activeCategoryLabel}
                  </span>
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-white mt-1">
                    {activeModule.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Materi sebelumnya"
                    className="w-8 h-8 rounded-full glass-cta flex items-center justify-center text-[#cbd5e1] hover:text-[#38bdf8]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono tabular-nums text-[#94a3b8] px-1">
                    {activeModule.no} / 19
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Materi berikutnya"
                    className="w-8 h-8 rounded-full glass-cta flex items-center justify-center text-[#cbd5e1] hover:text-[#38bdf8]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mt-5">
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <p className="text-xs font-mono text-[#94a3b8] mb-1.5">
                      Ringkasan Materi &amp; Tujuan
                    </p>
                    <p className="text-[#e2e8f0] text-sm sm:text-[15px] leading-7">
                      {activeModule.summary}
                    </p>
                  </div>

                  {activeModule.tools && activeModule.tools.length > 0 && (
                    <div>
                      <p className="text-xs font-mono text-[#94a3b8] mb-2">
                        Contoh Tools yang Umum Digunakan
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeModule.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#070d1a] border border-white/15 text-[#bae6fd]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-[#64748b] mt-2">
                        * Referensi tools umum pada topik ini; detail praktik
                        aktual tersedia di dalam laporan PDF.
                      </p>
                    </div>
                  )}
                </div>

                {/* Right: Direct Google Drive Folder CTA (clean hairline divider, no nested box) */}
                <div className="lg:col-span-5 pt-5 border-t border-white/10 lg:pt-0 lg:border-t-0 lg:border-l lg:border-white/10 lg:pl-7 space-y-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[#38bdf8]">
                      Dokumentasi PDF
                    </span>
                    <span className="text-[#94a3b8] font-mono">
                      View-Only · Drive
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#94a3b8] leading-6">
                    Buka folder Google Drive untuk membaca seluruh 19 laporan
                    praktikum Ethical Hacking langsung di browser.
                  </p>

                  <a
                    href={driveFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="blue-cta w-full inline-flex items-center justify-center gap-2 text-white text-sm font-semibold px-5 py-3 rounded-full"
                  >
                    <FolderOpen className="w-4 h-4 shrink-0" />
                    <span>Buka Folder Laporan PDF</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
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
