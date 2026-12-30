import React, { useState } from "react";
import {
  Award,
  Briefcase,
  Calendar,
  Eye,
  GraduationCap,
  MapPin,
  Trophy,
  X,
} from "lucide-react";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const TimelineCard = ({ item, accent = "cobalt" }) => (
  <div className="relative">
    <span
      aria-hidden="true"
      className={`hidden sm:block absolute -left-[33px] top-7 w-3 h-3 rounded-full border-2 border-[#060a13] ${
        accent === "electric" ? "bg-[#38bdf8]" : "bg-[#2563eb]"
      }`}
    />

    <SpotlightCard className="rounded-2xl p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 pb-4 border-b border-white/10">
        <div>
          <h4 className="font-sans text-lg font-bold text-white">
            {item.title}
          </h4>
          <p className="text-sm font-medium text-[#38bdf8] mt-1">
            {item.organization}
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-[#94a3b8] mt-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#38bdf8]/80" />
            <span>{item.location}</span>
            <span>·</span>
            <span>{item.period}</span>
          </p>
        </div>

        {item.badge && (
          <span className="self-start shrink-0 px-3 py-1 rounded-full text-xs font-medium bg-[#2563eb]/15 text-[#bae6fd] border border-sky-400/25">
            {item.badge}
          </span>
        )}
      </div>

      <p className="text-[#94a3b8] text-sm leading-7 mt-4">
        {item.description}
      </p>
    </SpotlightCard>
  </div>
);

const AchievementCard = ({ ach, onPreview }) => (
  <SpotlightCard tiltStrength={3} className="rounded-2xl p-5 sm:p-7">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
      {ach.certificateImage && (
        <div className="lg:col-span-4">
          <button
            type="button"
            onClick={() => onPreview(ach)}
            className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#070d1a] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            aria-label={`Lihat sertifikat ${ach.title}`}
          >
            <img
              src={ach.certificateImage}
              alt={`Sertifikat ${ach.title}`}
              className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#060a13]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2563eb] text-white text-xs font-semibold">
                <Eye className="w-3.5 h-3.5" />
                Perbesar Sertifikat
              </span>
            </div>
          </button>
        </div>
      )}

      <div className={ach.certificateImage ? "lg:col-span-8" : "lg:col-span-12"}>
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#2563eb] text-white">
                <Award className="w-3.5 h-3.5" />
                <span>{ach.badge}</span>
              </span>
              {ach.projectName && (
                <span className="inline-flex items-center text-xs font-medium px-3 py-1 rounded-full bg-[#070d1a] text-[#bae6fd] border border-sky-400/30">
                  Proyek: {ach.projectName}
                </span>
              )}
            </div>

            <h4 className="font-sans text-lg sm:text-2xl font-bold text-white">
              {ach.title}
            </h4>

            <p className="text-sm font-semibold text-[#38bdf8] mt-1">
              {ach.event}
            </p>
          </div>

          {ach.certificateImage && (
            <button
              type="button"
              onClick={() => onPreview(ach)}
              className="glass-cta inline-flex items-center gap-1.5 text-xs font-medium text-[#e2e8f0] px-3.5 py-2 rounded-full shrink-0"
            >
              <Eye className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>Lihat Sertifikat</span>
            </button>
          )}
        </div>

        <p className="text-[#cbd5e1] text-sm leading-7 mt-3.5">
          {ach.description}
        </p>

        <div className="mt-4 pt-3.5 border-t border-white/10 space-y-1.5 text-xs text-[#94a3b8]">
          <p>{ach.organizer}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#38bdf8]" />
              {ach.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#38bdf8]" />
              {ach.date}
            </span>
            {ach.certificateNo && (
              <span className="font-mono text-xs text-[#64748b]">
                No. {ach.certificateNo}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  </SpotlightCard>
);

const Resume = ({ resume }) => {
  const [previewCert, setPreviewCert] = useState(null);
  const [mobileTab, setMobileTab] = useState("prestasi");
  const achievements = resume.achievements || [];

  const mobileTabs = [
    { key: "prestasi", label: "Prestasi", icon: Trophy },
    { key: "pengalaman", label: "Pengalaman", icon: Briefcase },
    { key: "pendidikan", label: "Pendidikan", icon: GraduationCap },
  ];

  return (
    <section
      id="resume"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20"
    >
      <Reveal>
        <div className="mb-8 sm:mb-12">
          <p className="text-xs font-mono text-[#38bdf8] mb-2">
            {resume.subtitle}
          </p>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight flex flex-wrap gap-x-3">
            {"Pengalaman, Pendidikan & Prestasi".split(" ").map((word, idx) => (
              <span
                key={idx}
                className="inline-block transition-[transform,color] duration-200 hover:-translate-y-0.5 hover:text-[#38bdf8] cursor-default"
              >
                {word}
              </span>
            ))}
          </h2>
        </div>
      </Reveal>

      {/* Mobile Compact Tab Switcher (< lg) so it takes 1 card height instead of 3 stacked sections */}
      <div className="lg:hidden">
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#0c1322] border border-white/10 mb-5">
          {mobileTabs.map(({ key, label, icon: Icon }) => {
            const isActive = mobileTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMobileTab(key)}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#2563eb] text-white"
                    : "text-[#94a3b8] hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {mobileTab === "prestasi" && (
          <div className="space-y-5">
            {achievements.map((ach) => (
              <AchievementCard
                key={ach.id}
                ach={ach}
                onPreview={setPreviewCert}
              />
            ))}
          </div>
        )}

        {mobileTab === "pengalaman" && (
          <div className="space-y-5">
            {resume.experience.map((item, idx) => (
              <TimelineCard key={idx} item={item} accent="cobalt" />
            ))}
          </div>
        )}

        {mobileTab === "pendidikan" && (
          <div className="space-y-5">
            {resume.education.map((item, idx) => (
              <TimelineCard key={idx} item={item} accent="electric" />
            ))}
          </div>
        )}
      </div>

      {/* Desktop Layout (lg+): Full 2-Column Pengalaman & Pendidikan + Prestasi Showcase */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-2 gap-10">
          <Reveal delay={50}>
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-[#2563eb]/15 border border-sky-400/25 flex items-center justify-center text-[#38bdf8]">
                  <Briefcase className="w-4 h-4" />
                </div>
                <h3 className="font-sans text-xl font-bold text-white">
                  Pengalaman
                </h3>
              </div>
              <div className="space-y-6 border-l-2 border-[#2563eb]/35 pl-6 ml-2">
                {resume.experience.map((item, idx) => (
                  <TimelineCard key={idx} item={item} accent="cobalt" />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-[#2563eb]/15 border border-sky-400/25 flex items-center justify-center text-[#38bdf8]">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className="font-sans text-xl font-bold text-white">
                  Pendidikan
                </h3>
              </div>
              <div className="space-y-6 border-l-2 border-[#38bdf8]/35 pl-6 ml-2">
                {resume.education.map((item, idx) => (
                  <TimelineCard key={idx} item={item} accent="electric" />
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {achievements.length > 0 && (
          <Reveal delay={160} className="mt-12">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-[#2563eb]/15 border border-sky-400/25 flex items-center justify-center text-[#38bdf8]">
                  <Trophy className="w-4 h-4" />
                </div>
                <h3 className="font-sans text-xl font-bold text-white">
                  Prestasi
                </h3>
              </div>
              <div className="space-y-6">
                {achievements.map((ach) => (
                  <AchievementCard
                    key={ach.id}
                    ach={ach}
                    onPreview={setPreviewCert}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>

      {/* Certificate Lightbox Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="glass-panel rounded-2xl max-w-4xl w-full overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div className="truncate">
                <p className="text-sm font-bold text-white truncate">
                  {previewCert.title}
                </p>
                <p className="text-xs text-[#38bdf8] truncate">
                  {previewCert.event}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Tutup sertifikat"
                className="w-9 h-9 rounded-full glass-cta text-[#38bdf8] flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 sm:p-5 bg-[#060a13] flex items-center justify-center">
              <img
                src={previewCert.certificateImage}
                alt={`Sertifikat ${previewCert.title}`}
                className="max-h-[75vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Resume;
