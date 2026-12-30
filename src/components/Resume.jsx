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
    {/* Glowing Timeline Node */}
    <span
      aria-hidden="true"
      className={`absolute -left-[33px] top-8 w-3.5 h-3.5 rounded-full border-2 border-[#060a13] ${
        accent === "electric"
          ? "bg-[#38bdf8] shadow-[0_0_14px_rgba(56,189,248,0.85)]"
          : "bg-[#2563eb] shadow-[0_0_14px_rgba(37,99,235,0.9)]"
      }`}
    />

    <SpotlightCard className="rounded-2xl p-7">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <h4 className="font-sans text-lg sm:text-xl font-bold text-white">
            {item.title}
          </h4>
          <p className="text-sm font-medium text-[#38bdf8] mt-1">
            {item.organization}
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-[#94a3b8] mt-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#38bdf8]/80" />
            <span>{item.location}</span>
            <span>•</span>
            <span>{item.period}</span>
          </p>
        </div>

        {item.badge && (
          <span className="self-start shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#2563eb]/20 text-[#38bdf8] border border-sky-400/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
            {item.badge}
          </span>
        )}
      </div>

      <p className="text-[#94a3b8] text-sm sm:text-[15px] leading-7 mt-4">
        {item.description}
      </p>
    </SpotlightCard>
  </div>
);

const Resume = ({ resume }) => {
  const [previewCert, setPreviewCert] = useState(null);
  const achievements = resume.achievements || [];

  return (
    <section id="resume" className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
      <Reveal>
        <div className="mb-14">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#38bdf8] bg-[#2563eb]/15 border border-sky-400/25 px-3.5 py-1.5 rounded-full mb-4">
            {resume.subtitle}
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl font-extrabold text-white tracking-tight flex flex-wrap gap-x-3">
            {resume.title.split(" ").map((word, idx) => (
              <span
                key={idx}
                className="inline-block transition-[transform,color] duration-200 hover:-translate-y-1 hover:text-[#38bdf8] cursor-default"
              >
                {word}
              </span>
            ))}
          </h2>
        </div>
      </Reveal>

      {/* Experience & Education Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Experience Column */}
        <Reveal delay={60}>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 border border-sky-400/25 flex items-center justify-center text-[#38bdf8]">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="font-sans text-2xl font-bold text-white">
                Pengalaman
              </h3>
            </div>

            <div className="space-y-6 border-l-2 border-[#2563eb]/40 pl-6 ml-2">
              {resume.experience.map((item, idx) => (
                <TimelineCard key={idx} item={item} accent="cobalt" />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Education Column */}
        <Reveal delay={140}>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 border border-sky-400/25 flex items-center justify-center text-[#38bdf8]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-sans text-2xl font-bold text-white">
                Pendidikan
              </h3>
            </div>

            <div className="space-y-6 border-l-2 border-[#38bdf8]/40 pl-6 ml-2">
              {resume.education.map((item, idx) => (
                <TimelineCard key={idx} item={item} accent="electric" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Achievements Block directly beneath Pengalaman & Pendidikan */}
      {achievements.length > 0 && (
        <Reveal delay={180} className="mt-14">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#2563eb]/20 border border-sky-400/30 flex items-center justify-center text-[#38bdf8]">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="font-sans text-2xl font-bold text-white">
                Prestasi
              </h3>
            </div>

            <div className="space-y-6">
              {achievements.map((ach) => (
                <SpotlightCard
                  key={ach.id}
                  tiltStrength={3}
                  className="rounded-2xl p-6 sm:p-7"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                    {/* Certificate Thumbnail Preview */}
                    {ach.certificateImage && (
                      <div className="lg:col-span-4">
                        <button
                          type="button"
                          onClick={() => setPreviewCert(ach)}
                          className="group relative block w-full overflow-hidden rounded-xl border border-sky-400/25 bg-[#070d1a] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
                          aria-label={`Lihat sertifikat ${ach.title}`}
                        >
                          <img
                            src={ach.certificateImage}
                            alt={`Sertifikat ${ach.title}`}
                            className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-[#060a13]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2563eb] text-white text-xs font-semibold shadow-lg">
                              <Eye className="w-3.5 h-3.5" />
                              Perbesar Sertifikat
                            </span>
                          </div>
                        </button>
                      </div>
                    )}

                    {/* Achievement Details */}
                    <div
                      className={
                        ach.certificateImage
                          ? "lg:col-span-8"
                          : "lg:col-span-12"
                      }
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/10">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#2563eb] text-white shadow-[0_6px_18px_rgba(37,99,235,0.45)]">
                              <Award className="w-3.5 h-3.5" />
                              <span>{ach.badge}</span>
                            </span>
                            {ach.projectName && (
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#38bdf8]/15 text-[#bae6fd] border border-sky-400/35">
                                Proyek: {ach.projectName}
                              </span>
                            )}
                          </div>

                          <h4 className="font-sans text-xl sm:text-2xl font-extrabold text-white">
                            {ach.title}
                          </h4>

                          <p className="text-sm sm:text-base font-semibold text-[#38bdf8] mt-1">
                            {ach.event}
                          </p>
                        </div>

                        {ach.certificateImage && (
                          <button
                            type="button"
                            onClick={() => setPreviewCert(ach)}
                            className="glass-cta inline-flex items-center gap-1.5 text-xs font-semibold text-[#e2e8f0] px-4 py-2 rounded-full shrink-0"
                          >
                            <Eye className="w-3.5 h-3.5 text-[#38bdf8]" />
                            <span>Lihat Sertifikat</span>
                          </button>
                        )}
                      </div>

                      <p className="text-[#cbd5e1] text-sm sm:text-[15px] leading-7 mt-4">
                        {ach.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 pt-4 border-t border-white/10 text-xs text-[#94a3b8]">
                        <span>{ach.organizer}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2 text-xs text-[#94a3b8]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#38bdf8]" />
                          {ach.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#38bdf8]" />
                          {ach.date}
                        </span>
                        {ach.certificateNo && (
                          <span className="font-mono text-[11px] text-[#64748b]">
                            No. {ach.certificateNo}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </Reveal>
      )}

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
