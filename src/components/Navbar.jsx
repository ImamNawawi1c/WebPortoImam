import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  AvatarBadge,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./Icons";

const Navbar = ({ data, onOpenContact }) => {
  const { profile, sections, footer } = data;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  const navItems = [
    { id: "home", label: "Home", show: true },
    { id: "portfolio", label: "Proyek", show: sections.portfolio },
    { id: "resume", label: "Pengalaman", show: sections.resume },
    { id: "ethical-hacking", label: "Security Labs", show: sections.ethicalHacking },
    { id: "features", label: "Tentang", show: sections.features },
    { id: "skills", label: "Keahlian", show: sections.skills },
  ].filter((item) => item.show);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 150;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [navItems.length]);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-5xl mx-auto rounded-full px-4 sm:px-6 h-16 flex items-center justify-between border transition-[background-color,border-color,box-shadow] duration-300 ${
            scrolled
              ? "bg-[#081021]/90 backdrop-blur-xl border-sky-400/25 shadow-[0_14px_40px_rgba(2,6,23,0.85)]"
              : "bg-[#081021]/65 backdrop-blur-md border-white/10"
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="flex items-center gap-3 group"
          >
            <AvatarBadge
              name={profile.brandName}
              avatarUrl={profile.avatarUrl}
              size="sm"
            />
            <span className="font-sans text-sm sm:text-base font-bold tracking-tight text-white group-hover:text-[#38bdf8] transition-colors">
              {profile.brandName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#2563eb]/20 text-[#38bdf8]"
                      : "text-[#94a3b8] hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onOpenContact("")}
              className="blue-cta text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-full"
            >
              Kontak
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden w-10 h-10 rounded-full glass-cta text-[#38bdf8] flex items-center justify-center"
              aria-label="Buka menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 md:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 left-0 bottom-0 w-[290px] bg-[#081021] border-r border-sky-400/15 p-6 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <AvatarBadge
                  name={profile.brandName}
                  avatarUrl={profile.avatarUrl}
                  size="sm"
                />
                <span className="font-sans text-base font-bold text-white">
                  {profile.brandName}
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-full glass-cta text-[#38bdf8] flex items-center justify-center"
                aria-label="Tutup menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#94a3b8] leading-relaxed py-5 border-b border-white/10">
              {footer.tagline}
            </p>

            <ul className="py-5 space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      activeId === item.id
                        ? "bg-[#2563eb]/20 text-[#38bdf8]"
                        : "text-[#cbd5e1] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-white/10">
            <p className="text-xs text-[#94a3b8] mb-3">Terhubung dengan saya</p>
            <div className="flex items-center gap-3">
              {profile.socials.github && (
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full glass-cta flex items-center justify-center text-[#cbd5e1]"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              {profile.socials.instagram && (
                <a
                  href={profile.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full glass-cta flex items-center justify-center text-[#cbd5e1]"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              )}
              {profile.socials.linkedin && (
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full glass-cta flex items-center justify-center text-[#cbd5e1]"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Navbar;
