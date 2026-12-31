import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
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
  cobalt: "bg-[#2563eb] text-white border border-sky-300/30",
  cyan: "bg-[#38bdf8] text-[#041124] border border-white/30",
  indigo: "bg-[#4f46e5] text-white border border-indigo-300/30",
};

const badgeIcons = {
  datascience: Award,
  finance: Wallet,
  agritech: Leaf,
  ecommerce: ShoppingBag,
};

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

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#131d3d] via-[#0c1630] to-[#071022] p-5 pt-14 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.03]">
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-[#070f21]/85 border border-sky-400/20 p-3">
          <div className="w-6 h-6 rounded-lg bg-[#2563eb]/25 mb-2" />
          <div className="h-2 w-4/5 rounded bg-white/25 mb-1.5" />
          <div className="h-2 w-1/2 rounded bg-[#38bdf8]/50" />
        </div>
        <div className="rounded-xl bg-[#070f21]/85 border border-sky-400/20 p-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-500/25 mb-2" />
          <div className="h-2 w-3/4 rounded bg-white/25 mb-1.5" />
          <div className="h-2 w-2/3 rounded bg-[#38bdf8]/50" />
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-[#94a3b8]">
        <span className="inline-flex items-center gap-1.5">
          <ShoppingBag className="w-3.5 h-3.5 text-[#38bdf8]" />
          {item.title}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-sky-300/80">
          <ImagePlus className="w-3 h-3" />
          Preview
        </span>
      </div>
    </div>
  );
};

const FEATURED_LIMIT = 3;

const Portfolio = ({ portfolio }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const trackRef = useRef(null);
  const items = portfolio.items || [];
  const featuredItems = items.slice(0, FEATURED_LIMIT);
  const extraItems = items.slice(FEATURED_LIMIT);

  const openProject = (item) => {
    setSelectedProject(item);
    setGalleryIdx(0);
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || featuredItems.length === 0) return;
    const cardWidth = el.scrollWidth / featuredItems.length;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.max(0, Math.min(featuredItems.length - 1, idx)));
  };

  const renderProjectCard = (item, idx) => {
    const BadgeIcon = badgeIcons[item.mockupType] || Award;
    const badgeClass = badgeStyles[item.badgeTone] || badgeStyles.cobalt;

    return (
      <Reveal delay={idx * 70} className="h-full">
        <SpotlightCard
          onClick={() => openProject(item)}
          className="group rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col"
        >
          {/* Full-Bleed Top Preview */}
          <div className="relative h-48 sm:h-56 w-full overflow-hidden border-b border-white/10 bg-[#081020]">
            <ProjectPreview item={item} />

            {item.badge && (
              <span
                className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${badgeClass}`}
              >
                <BadgeIcon className="w-3.5 h-3.5" />
                <span>{item.badge}</span>
              </span>
            )}

            {item.year && (
              <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-xs font-mono text-white/95 bg-[#060a13]/75 backdrop-blur-md border border-white/15">
                {item.year}
              </span>
            )}
          </div>

          {/* Card Info */}
          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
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
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-[#38bdf8] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[#64748b] group-hover:text-[#38bdf8] transition-colors" />
              </div>

              <p className="text-sm text-[#94a3b8] leading-6 mt-2">
                {item.shortDescription || item.description}
              </p>
            </div>

            {item.techStack && item.techStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-4 pt-3.5 border-t border-white/10">
                {item.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs text-[#cbd5e1] bg-[#070d1a] border border-white/10 px-2.5 py-0.5 rounded-md"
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
  };

  const scrollToSlide = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[idx];
    if (card) {
      card.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
      setActiveSlide(idx);
    }
  };

  return (
    <section
      id="portfolio"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20"
    >
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <p className="text-xs font-mono text-[#38bdf8] mb-2">
              {portfolio.subtitle}
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight flex flex-wrap gap-x-3">
              {portfolio.title.split(" ").map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block transition-[transform,color] duration-200 hover:-translate-y-0.5 hover:text-[#38bdf8] cursor-default"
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
              className="glass-cta self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm text-[#e2e8f0]"
            >
              <GithubIcon className="w-4 h-4 text-[#38bdf8]" />
              <span>Semua Repositori</span>
              <ArrowUpRight className="w-4 h-4 text-[#38bdf8]" />
            </a>
          )}
        </div>
      </Reveal>

      {/* Mobile: Horizontal Swipe Carousel | Desktop (md+): 3-Column Grid */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0"
      >
        {featuredItems.map((item, idx) => (
          <div
            key={item.id}
            className="w-[84vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none"
          >
            {renderProjectCard(item, idx)}
          </div>
        ))}
      </div>

      {/* Mobile Swipe Indicators */}
      {featuredItems.length > 1 && (
        <div className="flex md:hidden items-center justify-between mt-4">
          <span className="text-xs text-[#94a3b8]">
            Geser untuk proyek lainnya
          </span>
          <div className="flex items-center gap-1.5">
            {featuredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Lihat proyek ${item.title}`}
                className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
                  idx === activeSlide
                    ? "w-6 bg-[#38bdf8]"
                    : "w-2 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Additional Projects (Expandable) */}
      {extraItems.length > 0 && (
        <div className="mt-7 sm:mt-9">
          {showAll && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7 mb-7">
              {extraItems.map((item, idx) => (
                <div key={item.id}>{renderProjectCard(item, idx)}</div>
              ))}
            </div>
          )}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="glass-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-[#e2e8f0]"
            >
              {showAll ? (
                <>
                  <span>Tampilkan Lebih Sedikit</span>
                  <ChevronUp className="w-4 h-4 text-[#38bdf8]" />
                </>
              ) : (
                <>
                  <span>Lihat Proyek Lainnya (+{extraItems.length})</span>
                  <ChevronDown className="w-4 h-4 text-[#38bdf8]" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel rounded-2xl max-w-2xl w-full overflow-hidden relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#060a13]/85 border border-white/20 text-[#38bdf8] hover:text-white flex items-center justify-center backdrop-blur-md"
              aria-label="Tutup detail proyek"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative h-56 sm:h-80 w-full bg-[#081020] border-b border-white/10">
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
                        <span className="text-xs text-white/90 bg-[#060a13]/80 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full truncate">
                          {selectedProject.gallery[galleryIdx]?.caption}
                        </span>
                        <div className="flex items-center gap-1.5 bg-[#060a13]/80 backdrop-blur-md border border-white/15 px-2.5 py-1.5 rounded-full">
                          {selectedProject.gallery.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setGalleryIdx(idx)}
                              aria-label={`Slide ${idx + 1}`}
                              className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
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
                  className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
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
                  <h3 className="font-sans text-2xl font-bold text-white">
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
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-3 py-1 rounded-lg bg-[#070d1a] border border-white/15 text-[#cbd5e1]"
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
                    className="blue-cta inline-flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-full"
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
                    className="glass-cta inline-flex items-center gap-2 text-[#e2e8f0] text-sm font-medium px-5 py-2.5 rounded-full"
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
