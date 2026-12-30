import React, { useState } from "react";
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImagePlus,
  Leaf,
  ShoppingBag,
  Wallet,
  X,
} from "lucide-react";
import { GithubIcon } from "./Icons";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const badgeStyles = {
  cobalt:
    "bg-[#2563eb] text-white border border-sky-300/30 shadow-[0_6px_20px_rgba(37,99,235,0.55)]",
  cyan: "bg-[#38bdf8] text-[#041124] border border-white/30 shadow-[0_6px_20px_rgba(56,189,248,0.45)]",
  indigo:
    "bg-[#6366f1] text-white border border-indigo-300/30 shadow-[0_6px_20px_rgba(99,102,241,0.5)]",
};

const badgeIcons = {
  finance: Wallet,
  agritech: Leaf,
  ecommerce: ShoppingBag,
};

/**
 * Fallback visual preview when real app screenshot hasn't been uploaded yet.
 * Automatically replaced by the user's real photo once `item.image` is set.
 */
const ProjectPreview = ({ item }) => {
  if (item.image) {
    return (
      <img
        src={item.image}
        alt={`Preview ${item.title}`}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
      />
    );
  }

  if (item.mockupType === "finance") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0f2447] via-[#0c1a36] to-[#071124] p-5 pt-14 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="rounded-xl bg-[#071124]/80 border border-sky-400/20 p-3.5">
          <p className="text-[10px] font-mono text-[#38bdf8] uppercase tracking-wider">
            Ringkasan Pengeluaran
          </p>
          <p className="text-lg font-extrabold text-white mt-1">
            Rp 1.450.000
          </p>
          <div className="mt-2.5 flex items-end gap-1.5 h-10">
            {[45, 72, 38, 86, 60, 92, 54].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-[#2563eb] to-[#38bdf8]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#94a3b8]">
          <span className="inline-flex items-center gap-1.5">
            <Wallet className="w-3.5 h-3.5 text-[#38bdf8]" />
            DompetKu App Preview
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] text-sky-300/80">
            <ImagePlus className="w-3 h-3" />
            Siap ganti foto
          </span>
        </div>
      </div>
    );
  }

  if (item.mockupType === "agritech") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#072a2e] via-[#0a1f33] to-[#061221] p-5 pt-14 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="rounded-xl bg-[#061423]/80 border border-emerald-400/25 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-emerald-300 uppercase tracking-wider">
              Palm Leaf Classifier
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              CV Ready
            </span>
          </div>
          <p className="text-sm font-bold text-white mt-2">
            Deteksi Penyakit Daun Sawit
          </p>
          <div className="mt-2.5 h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#0ea5e9] to-emerald-400" />
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#94a3b8]">
          <span className="inline-flex items-center gap-1.5">
            <Leaf className="w-3.5 h-3.5 text-emerald-400" />
            Palm Guard Preview
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] text-sky-300/80">
            <ImagePlus className="w-3 h-3" />
            Siap ganti foto
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#171d45] via-[#0e1938] to-[#071022] p-5 pt-14 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.03]">
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-[#070f21]/80 border border-sky-400/20 p-3">
          <div className="w-6 h-6 rounded-lg bg-[#2563eb]/25 mb-2" />
          <div className="h-2 w-4/5 rounded bg-white/25 mb-1.5" />
          <div className="h-2 w-1/2 rounded bg-[#38bdf8]/50" />
        </div>
        <div className="rounded-xl bg-[#070f21]/80 border border-sky-400/20 p-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-500/25 mb-2" />
          <div className="h-2 w-3/4 rounded bg-white/25 mb-1.5" />
          <div className="h-2 w-2/3 rounded bg-[#38bdf8]/50" />
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px] text-[#94a3b8]">
        <span className="inline-flex items-center gap-1.5">
          <ShoppingBag className="w-3.5 h-3.5 text-[#38bdf8]" />
          {item.title} Preview
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] text-sky-300/80">
          <ImagePlus className="w-3 h-3" />
          Siap ganti foto
        </span>
      </div>
    </div>
  );
};

const Portfolio = ({ portfolio }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const items = portfolio.items || [];

  const openProject = (item) => {
    setSelectedProject(item);
    setGalleryIdx(0);
  };

  return (
    <section id="portfolio" className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#38bdf8] bg-[#2563eb]/15 border border-sky-400/25 px-3.5 py-1.5 rounded-full mb-4">
              {portfolio.subtitle}
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold text-white tracking-tight flex flex-wrap gap-x-3">
              {portfolio.title.split(" ").map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block transition-[transform,color] duration-200 hover:-translate-y-1 hover:text-[#38bdf8] cursor-default"
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>

          {portfolio.githubUrl && (
            <a
              href={portfolio.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-cta self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm text-[#e2e8f0]"
            >
              <GithubIcon className="w-4 h-4 text-[#38bdf8]" />
              <span>Semua Repositori</span>
              <ArrowUpRight className="w-4 h-4 text-[#38bdf8]" />
            </a>
          )}
        </div>
      </Reveal>

      {/* Reference-Style Project Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {items.map((item, idx) => {
          const BadgeIcon = badgeIcons[item.mockupType] || Award;
          const badgeClass =
            badgeStyles[item.badgeTone] || badgeStyles.cobalt;

          return (
            <Reveal key={item.id} delay={idx * 90}>
              <SpotlightCard
                onClick={() => openProject(item)}
                className="group rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col"
              >
                {/* Full-Bleed Top Preview with Overlaid Category Badge & Year */}
                <div className="relative h-56 sm:h-60 w-full overflow-hidden border-b border-white/10 bg-[#081020]">
                  <ProjectPreview item={item} />

                  {/* Top-Left Category / Achievement Badge */}
                  {item.badge && (
                    <span
                      className={`absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide ${badgeClass}`}
                    >
                      <BadgeIcon className="w-3.5 h-3.5" />
                      <span>{item.badge}</span>
                    </span>
                  )}

                  {/* Top-Right Date / Year Glass Pill */}
                  {item.year && (
                    <span className="absolute top-3.5 right-3.5 z-10 px-3 py-1 rounded-full text-[11px] font-mono font-medium text-white/95 bg-[#060a13]/75 backdrop-blur-md border border-white/15">
                      {item.year}
                    </span>
                  )}
                </div>

                {/* Dark Bottom Content Block (matching reference card structure) */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {item.logo && (
                          <img
                            src={item.logo}
                            alt={`Logo ${item.title}`}
                            className="w-7 h-7 rounded-lg object-cover border border-sky-400/30 shrink-0"
                          />
                        )}
                        <h3 className="font-sans text-xl font-extrabold text-white tracking-tight group-hover:text-[#38bdf8] transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="w-5 h-5 shrink-0 text-[#64748b] group-hover:text-[#38bdf8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[transform,color]" />
                    </div>

                    <p className="text-sm text-[#94a3b8] leading-6 mt-2.5">
                      {item.shortDescription || item.description}
                    </p>
                  </div>

                  {item.techStack && item.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/10">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium text-[#cbd5e1] bg-[#070d1a] border border-sky-400/15 px-2.5 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel rounded-3xl max-w-2xl w-full overflow-hidden relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#060a13]/80 border border-white/20 text-[#38bdf8] hover:text-white flex items-center justify-center backdrop-blur-md"
              aria-label="Tutup detail proyek"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 sm:h-80 w-full bg-[#081020] border-b border-white/10">
              {selectedProject.gallery && selectedProject.gallery.length > 0 ? (
                <>
                  <img
                    src={selectedProject.gallery[galleryIdx]?.src}
                    alt={
                      selectedProject.gallery[galleryIdx]?.caption ||
                      selectedProject.title
                    }
                    className="w-full h-full object-contain bg-[#060a13]"
                  />

                  {selectedProject.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIdx((prev) =>
                            prev === 0
                              ? selectedProject.gallery.length - 1
                              : prev - 1
                          )
                        }
                        aria-label="Gambar sebelumnya"
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#060a13]/80 border border-white/20 text-white hover:text-[#38bdf8] flex items-center justify-center backdrop-blur-md"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIdx(
                            (prev) => (prev + 1) % selectedProject.gallery.length
                          )
                        }
                        aria-label="Gambar berikutnya"
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#060a13]/80 border border-white/20 text-white hover:text-[#38bdf8] flex items-center justify-center backdrop-blur-md"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      <div className="absolute bottom-3 inset-x-4 z-20 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-white/90 bg-[#060a13]/80 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full truncate">
                          {selectedProject.gallery[galleryIdx]?.caption}
                        </span>
                        <div className="flex items-center gap-1.5 bg-[#060a13]/80 backdrop-blur-md border border-white/15 px-2.5 py-1.5 rounded-full">
                          {selectedProject.gallery.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setGalleryIdx(idx)}
                              aria-label={`Slide ${idx + 1}`}
                              className={`h-2 rounded-full transition-all ${
                                idx === galleryIdx
                                  ? "w-5 bg-[#38bdf8]"
                                  : "w-2 bg-white/30 hover:bg-white/60"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <ProjectPreview item={selectedProject} />
              )}

              {selectedProject.badge && (
                <span
                  className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold ${
                    badgeStyles[selectedProject.badgeTone] || badgeStyles.cobalt
                  }`}
                >
                  {selectedProject.badge}
                </span>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  {selectedProject.logo && (
                    <img
                      src={selectedProject.logo}
                      alt={`Logo ${selectedProject.title}`}
                      className="w-9 h-9 rounded-xl object-cover border border-sky-400/35 shrink-0"
                    />
                  )}
                  <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                {selectedProject.year && (
                  <span className="text-xs font-mono text-[#38bdf8] bg-[#2563eb]/15 border border-sky-400/25 px-3 py-1 rounded-full shrink-0">
                    {selectedProject.year}
                  </span>
                )}
              </div>

              <p className="text-[#cbd5e1] leading-7 text-sm sm:text-base mb-6">
                {selectedProject.description}
              </p>

              {selectedProject.techStack && (
                <div className="flex flex-wrap gap-2 mb-7">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#070d1a] border border-sky-400/20 text-[#cbd5e1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="blue-cta inline-flex items-center gap-2 text-white text-sm font-semibold px-6 py-3 rounded-full"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Lihat di GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-cta inline-flex items-center gap-2 text-[#e2e8f0] text-sm font-medium px-6 py-3 rounded-full"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-4 h-4 text-[#38bdf8]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
