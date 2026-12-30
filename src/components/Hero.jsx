import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  GraduationCap,
  Layers,
  Shield,
  Terminal,
} from "lucide-react";
import ParticleSphere3D from "./ParticleSphere3D";
import InteractiveName from "./InteractiveName";
import InteractiveRole from "./InteractiveRole";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./Icons";

const DeckCardContent = ({ slide, fullName }) => {
  if (slide.type === "id-card") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0e2042] via-[#09152b] to-[#050b17] p-5 sm:p-6 flex flex-col justify-between text-left">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#38bdf8]">
            <Terminal className="w-3.5 h-3.5" />
            {slide.topLabel}
          </span>
          <span className="text-[11px] font-mono text-[#94a3b8]">VERIFIED</span>
        </div>

        <div className="space-y-3 my-auto py-3">
          <div>
            <p className="text-xs text-[#94a3b8]">Developer Identity</p>
            <p className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
              {fullName}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {(slide.stats || []).map((st) => (
              <div
                key={st.label}
                className="rounded-xl bg-[#060d1c]/90 border border-sky-400/15 p-2.5"
              >
                <p className="text-[11px] text-[#94a3b8]">{st.label}</p>
                <p className="text-xs sm:text-sm font-bold text-white mt-0.5 truncate">
                  {st.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#94a3b8]">
          <span>{slide.caption}</span>
          <span className="text-[#38bdf8] font-mono">↻</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <img
        src={slide.src}
        alt={slide.caption || fullName}
        draggable={false}
        style={{ objectPosition: slide.objectPosition || "50% 40%" }}
        className="w-full h-full object-cover select-none"
      />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060a13]/90 via-[#060a13]/40 to-transparent flex items-end justify-between p-4">
        <div className="text-left">
          <p className="text-xs font-mono text-[#38bdf8]">{slide.topLabel}</p>
          <p className="text-xs sm:text-sm text-white/95 font-medium">
            {slide.caption}
          </p>
        </div>
      </div>
    </>
  );
};

const Hero = ({ profile, onOpenContact }) => {
  const cardRef = useRef(null);
  const touchStartX = useRef(null);

  const deck =
    profile.heroDeck && profile.heroDeck.length > 0
      ? profile.heroDeck
      : [
          {
            id: "default-photo",
            type: "photo",
            src: profile.heroImageUrl,
            topLabel: profile.campusShort,
            caption: profile.currentStatus,
          },
        ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [exitingSlide, setExitingSlide] = useState(null);
  const [exitDirection, setExitDirection] = useState("right");
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
  });

  const hasMultiple = deck.length > 1;
  const activeSlide = deck[currentIdx];
  const nextSlide = deck[(currentIdx + 1) % deck.length];

  const shuffleCard = (direction = "right") => {
    if (!hasMultiple || exitingSlide) return;
    setExitDirection(direction);
    setExitingSlide(deck[currentIdx]);
    setCurrentIdx((prev) => (prev + 1) % deck.length);
    setTimeout(() => {
      setExitingSlide(null);
    }, 450);
  };

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 10,
      rotateY: (px - 0.5) * 12,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || !hasMultiple) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 36) {
      shuffleCard(delta < 0 ? "left" : "right");
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById("portfolio");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[88vh] sm:min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#060a13] bg-cyber-grid pt-24 pb-12 sm:pt-28 sm:pb-16 px-5 sm:px-8"
    >
      {/* Interactive 3D Moving Particle Sphere Background */}
      <ParticleSphere3D />

      {/* Top/Bottom Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060a13]/70 via-transparent to-[#060a13]"
      />

      {/* Main Centered Hero Composition */}
      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center">
        {/* Name on Top — Staggered Popup + Living Wave + Magnetic Hover */}
        <InteractiveName text={profile.fullName || "IMAM NAWAWI"} />

        {/* Interactive Role Switcher & Cyber-Decode Serif Subtitle */}
        <InteractiveRole roles={profile.interactiveRoles} />

        {/* Large Interactive 3D Stacked Deck Portrait Centerpiece */}
        <div
          className="hero-rise relative mt-7 sm:mt-10 w-full max-w-[270px] sm:max-w-[350px] md:max-w-[380px]"
          style={{ animationDelay: "760ms", perspective: "1100px" }}
        >
          {/* Floating Left Badge */}
          {profile.heroBadges?.[0] && (
            <a
              href="#skills"
              className="badge-float hidden sm:inline-flex items-center gap-1.5 absolute -left-14 md:-left-20 top-7 z-30 px-4 py-2 rounded-full bg-[#2563eb] text-white text-xs font-semibold tracking-wide shadow-[0_10px_28px_rgba(37,99,235,0.45)] border border-sky-300/30 hover:brightness-110 transition-[filter]"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{profile.heroBadges[0]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {/* Floating Right Badge */}
          {profile.heroBadges?.[1] && (
            <a
              href="#resume"
              className="badge-float-delayed hidden sm:inline-flex items-center gap-1.5 absolute -right-12 md:-right-16 bottom-16 z-30 px-4 py-2 rounded-full bg-[#38bdf8] text-[#041124] text-xs font-bold tracking-wide shadow-[0_10px_28px_rgba(56,189,248,0.4)] hover:brightness-105 transition-[filter]"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{profile.heroBadges[1]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {/* Ambient subtle blue backdrop */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#2563eb]/35 via-[#38bdf8]/15 to-[#1d4ed8]/30 blur-2xl opacity-70"
          />

          {/* Stacked Deck Back Layers (peeking behind the active card!) */}
          {hasMultiple && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[1.75rem] border border-sky-400/20 bg-[#0b152a]/70"
                style={{
                  transform: "translate3d(16px, 12px, -40px) rotate(5.5deg) scale(0.93)",
                  opacity: 0.45,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[1.75rem] p-2 border border-sky-400/25 bg-[#0e1b36]/90 overflow-hidden shadow-xl transition-transform duration-300"
                style={{
                  transform: exitingSlide
                    ? "translate3d(2px, 2px, -10px) rotate(1deg) scale(0.985)"
                    : "translate3d(9px, 7px, -20px) rotate(3deg) scale(0.965)",
                  opacity: 0.8,
                }}
              >
                <div className="w-full h-full rounded-[1.35rem] overflow-hidden opacity-55">
                  <DeckCardContent
                    slide={nextSlide}
                    fullName={profile.fullName}
                  />
                </div>
              </div>
            </>
          )}

          {/* Active Interactive Front Card (Click / Tap / Swipe to Shuffle) */}
          <div
            ref={cardRef}
            role={hasMultiple ? "button" : undefined}
            tabIndex={hasMultiple ? 0 : undefined}
            aria-label={
              hasMultiple
                ? `Ganti kartu foto (${currentIdx + 1} dari ${deck.length})`
                : profile.fullName
            }
            onClick={() => shuffleCard("right")}
            onKeyDown={(e) => {
              if (hasMultiple && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                shuffleCard("right");
              }
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition:
                tilt.rotateX === 0 && tilt.rotateY === 0
                  ? "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "transform 90ms linear",
              transformStyle: "preserve-3d",
              touchAction: "manipulation",
            }}
            className={`relative z-10 rounded-[1.75rem] p-2 bg-gradient-to-b from-[#38bdf8]/35 via-[#1e3a8a]/30 to-[#0c1322] shadow-[0_24px_60px_-15px_rgba(3,7,18,0.95)] ${
              hasMultiple
                ? "cursor-pointer active:scale-[0.985] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
                : ""
            }`}
          >
            <div className="relative overflow-hidden rounded-[1.35rem] aspect-[4/5] bg-[#0c1322]">
              <DeckCardContent
                slide={activeSlide}
                fullName={profile.fullName}
              />

              {/* Desktop Hover Specular Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-0 opacity-40 mix-blend-soft-light"
                style={{
                  background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(56,189,248,0.6), transparent 60%)`,
                }}
              />
            </div>
          </div>

          {/* Tossing Outgoing Card Layer (Stacked Deck Shuffle Animation) */}
          {exitingSlide && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-20 rounded-[1.75rem] p-2 bg-gradient-to-b from-[#38bdf8]/40 via-[#1e3a8a]/35 to-[#0c1322] shadow-2xl ${
                exitDirection === "left"
                  ? "deck-toss-left"
                  : "deck-toss-right"
              }`}
            >
              <div className="relative overflow-hidden rounded-[1.35rem] aspect-[4/5] bg-[#0c1322]">
                <DeckCardContent
                  slide={exitingSlide}
                  fullName={profile.fullName}
                />
              </div>
            </div>
          )}

          {/* Floating Interactive Shuffle Pill (z-30, never covered by back deck cards) */}
          {hasMultiple && (
            <button
              type="button"
              onClick={() => shuffleCard("right")}
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full bg-[#0a162e]/95 backdrop-blur-md text-white text-xs font-semibold border border-sky-400/50 shadow-[0_10px_28px_rgba(37,99,235,0.45)] hover:bg-[#2563eb] hover:border-sky-300/60 active:scale-95 transition-[background-color,border-color,transform]"
            >
              <Layers className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>Ganti Foto</span>
              <span className="font-mono text-[11px] text-[#38bdf8] bg-white/10 px-1.5 py-0.5 rounded-full">
                {currentIdx + 1}/{deck.length}
              </span>
            </button>
          )}

          {/* Mobile compact badges */}
          <div className="flex sm:hidden flex-wrap items-center justify-center gap-2 mt-9">
            {profile.heroBadges?.[0] && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#2563eb] text-white text-xs font-semibold">
                <Shield className="w-3 h-3" />
                {profile.heroBadges[0]}
              </span>
            )}
            {profile.heroBadges?.[1] && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#38bdf8] text-[#041124] text-xs font-bold">
                <GraduationCap className="w-3 h-3" />
                {profile.heroBadges[1]}
              </span>
            )}
          </div>
        </div>

        {/* Bottom CTA Buttons */}
        <div
          className="hero-rise flex flex-wrap items-center justify-center gap-3.5 mt-10 sm:mt-12"
          style={{ animationDelay: "880ms" }}
        >
          <button
            onClick={scrollToProjects}
            className="blue-cta inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-white font-semibold text-sm sm:text-base"
          >
            <span>Lihat Proyek</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onOpenContact("")}
            className="glass-cta inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-[#e2e8f0] font-medium text-sm sm:text-base"
          >
            <span>Kirim Pesan</span>
            <ExternalLink className="w-4 h-4 text-[#38bdf8]" />
          </button>
        </div>

        {/* Compact Social Row */}
        <div
          className="hero-rise flex items-center justify-center gap-3 mt-6"
          style={{ animationDelay: "980ms" }}
        >
          {profile.socials.github && (
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Imam Nawawi"
              className="w-10 h-10 rounded-full glass-cta flex items-center justify-center text-[#94a3b8] hover:text-[#38bdf8]"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
          {profile.socials.instagram && (
            <a
              href={profile.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Imam Nawawi"
              className="w-10 h-10 rounded-full glass-cta flex items-center justify-center text-[#94a3b8] hover:text-[#38bdf8]"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
          )}
          {profile.socials.linkedin && (
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Imam Nawawi"
              className="w-10 h-10 rounded-full glass-cta flex items-center justify-center text-[#94a3b8] hover:text-[#38bdf8]"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
