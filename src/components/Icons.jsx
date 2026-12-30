import React from "react";

export const GithubIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const TwitterIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

export const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const AvatarBadge = ({ name = "I", avatarUrl = "", size = "md" }) => {
  const initial = (name || "I").trim().charAt(0).toUpperCase();
  const dims =
    size === "lg"
      ? "w-14 h-14 text-xl"
      : size === "sm"
      ? "w-10 h-10 text-base"
      : "w-12 h-12 text-lg";

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className={`${dims} rounded-full object-cover object-top border border-sky-400/35`}
      />
    );
  }

  return (
    <div
      className={`${dims} rounded-full flex items-center justify-center font-sans font-bold text-white border border-sky-400/35 bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] shrink-0`}
    >
      {initial}
    </div>
  );
};

export const DeveloperIllustration = ({ name = "Imam" }) => (
  <div className="relative w-full max-w-[460px] mx-auto">
    <div className="neu-card rounded-2xl p-6 sm:p-8 border border-white/[0.04]">
      {/* Window header */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-black/40">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff014f]" />
          <span className="w-3 h-3 rounded-full bg-amber-400/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
        </div>
        <span className="text-xs font-mono text-[#878e99] tracking-wider">
          portfolio.config.js
        </span>
      </div>

      {/* Code preview */}
      <pre className="text-xs sm:text-sm font-mono leading-7 text-[#c4cfde] overflow-x-auto">
        <code>
          <span className="text-[#ff014f]">const</span>{" "}
          <span className="text-sky-300">developer</span> = {"{\n"}
          {"  "}name:{" "}
          <span className="text-emerald-300">&apos;{name}&apos;</span>,{"\n"}
          {"  "}role:{" "}
          <span className="text-emerald-300">&apos;Full-Stack Dev&apos;</span>,
          {"\n"}
          {"  "}focus: [
          <span className="text-amber-300">&apos;React&apos;</span>,{" "}
          <span className="text-amber-300">&apos;Node.js&apos;</span>],{"\n"}
          {"  "}cleanCode: <span className="text-purple-300">true</span>,{"\n"}
          {"  "}openToWork: <span className="text-purple-300">true</span>,{"\n"}
          {"};"}
        </code>
      </pre>

      {/* Bottom stats strip */}
      <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-black/40">
        <div className="neu-inset rounded-lg py-3 px-2 text-center">
          <p className="text-lg font-bold text-[#ff014f] font-secondary">10+</p>
          <p className="text-[11px] text-[#878e99] mt-0.5">Projects</p>
        </div>
        <div className="neu-inset rounded-lg py-3 px-2 text-center">
          <p className="text-lg font-bold text-white font-secondary">UI/UX</p>
          <p className="text-[11px] text-[#878e99] mt-0.5">Responsive</p>
        </div>
        <div className="neu-inset rounded-lg py-3 px-2 text-center">
          <p className="text-lg font-bold text-emerald-400 font-secondary">
            Fast
          </p>
          <p className="text-[11px] text-[#878e99] mt-0.5">Modern Stack</p>
        </div>
      </div>
    </div>
  </div>
);
