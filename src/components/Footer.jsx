import React, { useEffect, useState } from "react";
import { ArrowUp, Mail } from "lucide-react";
import {
  AvatarBadge,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./Icons";

const Footer = ({ data, onOpenContact }) => {
  const { profile, sections, footer } = data;
  const [showTop, setShowTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setScrollProgress(progress);
      setShowTop(y > 300);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { label: "Home", href: "#home", show: true },
    { label: "Proyek", href: "#portfolio", show: sections.portfolio },
    { label: "Pengalaman & Prestasi", href: "#resume", show: sections.resume },
    { label: "Security Labs", href: "#ethical-hacking", show: sections.ethicalHacking },
    { label: "Tentang", href: "#features", show: sections.features },
    { label: "Keahlian", href: "#skills", show: sections.skills },
  ].filter((l) => l.show);

  const socials = [
    { href: profile.socials.github, icon: GithubIcon, label: "GitHub" },
    { href: profile.socials.instagram, icon: InstagramIcon, label: "Instagram" },
    { href: profile.socials.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
  ].filter((s) => Boolean(s.href));

  // SVG ring metrics for Back-to-Top button
  const ringRadius = 20;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - scrollProgress);

  return (
    <>
      {/* Subtle 2px top scroll progress bar (web & mobile) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8] origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <footer className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3 mb-4">
              <AvatarBadge
                name={profile.brandName}
                avatarUrl={profile.avatarUrl}
                size="md"
              />
              <span className="font-sans text-lg font-bold text-white">
                {profile.brandName}
              </span>
            </a>
            <p className="text-sm text-[#94a3b8] leading-7 max-w-sm">
              {footer.tagline}
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full glass-cta flex items-center justify-center text-[#cbd5e1] hover:text-[#38bdf8]"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full glass-cta flex items-center justify-center text-[#cbd5e1] hover:text-[#38bdf8]"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-[#38bdf8] mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm text-[#94a3b8]">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collaboration CTA */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-sm font-semibold text-[#38bdf8] mb-4">
              Mari Berkolaborasi
            </h3>
            <p className="text-sm text-[#94a3b8] leading-6 mb-5">
              Terbuka untuk diskusi seputar Cyber Security, pengembangan web
              full-stack, dan peluang kolaborasi teknologi.
            </p>
            <button
              onClick={() => onOpenContact("")}
              className="blue-cta text-white text-sm font-semibold px-5 py-2.5 rounded-full"
            >
              Kirim Pesan
            </button>
          </div>
        </div>

        <p className="text-center text-xs sm:text-sm text-[#64748b] pt-8">
          &copy; {new Date().getFullYear()} {footer.copyrightName}. Dibuat dengan
          React, Tailwind CSS &amp; 3D Canvas.
        </p>
      </footer>

      {/* Back to Top Button with Live Scroll Progress Ring (Web & Mobile) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Kembali ke atas"
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-12 h-12 rounded-full bg-[#0a1326]/90 backdrop-blur-md text-white shadow-[0_10px_28px_rgba(2,6,23,0.85)] flex items-center justify-center transition-[opacity,transform] duration-250 active:scale-95 ${
          showTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <svg
          className="absolute inset-0 w-12 h-12 -rotate-90"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={ringRadius}
            fill="none"
            stroke="rgba(148, 163, 184, 0.2)"
            strokeWidth="2.5"
          />
          <circle
            cx="24"
            cy="24"
            r={ringRadius}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringOffset}
          />
        </svg>
        <ArrowUp className="w-4 h-4 text-[#38bdf8] relative z-10" />
      </button>
    </>
  );
};

export default Footer;
