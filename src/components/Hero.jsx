import React, { useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, GraduationCap, Shield } from "lucide-react";
import ParticleSphere3D from "./ParticleSphere3D";
import InteractiveName from "./InteractiveName";
import InteractiveRole from "./InteractiveRole";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./Icons";

const Hero = ({ profile, onOpenContact }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14; // subtle 3D card tilt
    const rotateX = (0.5 - py) * 12;
    setTilt({
      rotateX,
      rotateY,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  const scrollToProjects = () => {
    const el = document.getElementById("portfolio");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#060a13] bg-cyber-grid pt-28 pb-20 px-5 sm:px-8"
    >
      {/* Interactive 3D Moving Particle Sphere Background */}
      <ParticleSphere3D />

      {/* Top/Bottom Vignette for crisp typography contrast */}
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

        {/* Large Interactive 3D Portrait Centerpiece */}
        <div
          className="hero-rise relative mt-10 sm:mt-12 w-full max-w-[330px] sm:max-w-[380px] md:max-w-[410px]"
          style={{ animationDelay: "780ms", perspective: "1100px" }}
        >
          {/* Floating Left Badge (Blue Cyber Security tag) */}
          {profile.heroBadges?.[0] && (
            <a
              href="#skills"
              className="badge-float hidden sm:inline-flex items-center gap-1.5 absolute -left-12 md:-left-16 top-7 z-20 px-4 py-2 rounded-full bg-[#2563eb] text-white text-xs font-semibold tracking-wide shadow-[0_10px_28px_rgba(37,99,235,0.55)] border border-sky-300/30 hover:brightness-110 transition-[filter]"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{profile.heroBadges[0]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {/* Floating Right Badge (Electric Cyan Internship tag) */}
          {profile.heroBadges?.[1] && (
            <a
              href="#resume"
              className="badge-float-delayed hidden sm:inline-flex items-center gap-1.5 absolute -right-10 md:-right-16 bottom-16 z-20 px-4 py-2 rounded-full bg-[#38bdf8] text-[#041124] text-xs font-bold tracking-wide shadow-[0_10px_28px_rgba(56,189,248,0.45)] hover:brightness-105 transition-[filter]"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{profile.heroBadges[1]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {/* Ambient blue halo behind the large photo */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#2563eb]/40 via-[#38bdf8]/20 to-[#1d4ed8]/35 blur-2xl opacity-75"
          />

          {/* 3D Tilt Photo Card */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition:
                tilt.rotateX === 0 && tilt.rotateY === 0
                  ? "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "transform 90ms linear",
              transformStyle: "preserve-3d",
            }}
            className="relative rounded-[1.75rem] p-2 bg-gradient-to-b from-[#38bdf8]/35 via-[#1e3a8a]/30 to-[#0c1322] shadow-[0_28px_70px_-15px_rgba(3,7,18,0.95)]"
          >
            <div className="relative overflow-hidden rounded-[1.35rem] aspect-[4/5] bg-[#0c1322]">
              <img
                src={profile.heroImageUrl}
                alt={profile.fullName}
                className="w-full h-full object-cover object-[50%_38%]"
              />

              {/* Interactive blue specular sheen on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45 mix-blend-soft-light"
                style={{
                  background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(56,189,248,0.65), transparent 60%)`,
                }}
              />

              {/* Subtle bottom gradient for clean caption overlay */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060a13]/90 via-[#060a13]/40 to-transparent flex items-end justify-between p-4 sm:p-5">
                <div className="text-left">
                  <p className="text-xs font-mono text-[#38bdf8]">
                    {profile.campusShort}
                  </p>
                  <p className="text-xs sm:text-sm text-white/90 font-medium">
                    {profile.currentStatus}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-sky-200 bg-[#2563eb]/35 border border-sky-400/30 backdrop-blur-md px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
                  Active
                </span>
              </div>
            </div>
          </div>

          {/* Mobile compact badges (shown cleanly below photo on small screens) */}
          <div className="flex sm:hidden flex-wrap items-center justify-center gap-2 mt-4">
            {profile.heroBadges?.[0] && (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2563eb] text-white text-xs font-semibold">
                <Shield className="w-3 h-3" />
                {profile.heroBadges[0]}
              </span>
            )}
            {profile.heroBadges?.[1] && (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#38bdf8] text-[#041124] text-xs font-bold">
                <GraduationCap className="w-3 h-3" />
                {profile.heroBadges[1]}
              </span>
            )}
          </div>
        </div>

        {/* Bottom CTA Buttons (mirroring reference layout in iconic blue) */}
        <div
          className="hero-rise flex flex-wrap items-center justify-center gap-4 mt-9 sm:mt-10"
          style={{ animationDelay: "920ms" }}
        >
          <button
            onClick={scrollToProjects}
            className="blue-cta inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold text-sm sm:text-base"
          >
            <span>Lihat Proyek</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onOpenContact("")}
            className="glass-cta inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[#e2e8f0] font-medium text-sm sm:text-base"
          >
            <span>Kirim Pesan</span>
            <ExternalLink className="w-4 h-4 text-[#38bdf8]" />
          </button>
        </div>

        {/* Compact Social Row */}
        <div
          className="hero-rise flex items-center justify-center gap-3 mt-7"
          style={{ animationDelay: "1020ms" }}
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
