import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { AvatarBadge } from "./Icons";

const Testimonial = ({ testimonial }) => {
  const items = testimonial.items || [];
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;

  const current = items[index];
  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <section id="testimonial" className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
      <div className="text-center mb-14">
        <p className="text-xs sm:text-sm font-secondary font-medium uppercase tracking-[0.2em] text-[#ff014f] mb-3">
          {testimonial.subtitle}
        </p>
        <h2 className="font-secondary text-3xl sm:text-5xl font-bold text-[#c4cfde]">
          {testimonial.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Profile Card */}
        <div className="lg:col-span-4 neu-card rounded-2xl p-7 flex flex-col justify-between">
          <div className="mb-6">
            {current.avatar ? (
              <img
                src={current.avatar}
                alt={current.name}
                className="w-full h-56 object-cover rounded-xl"
              />
            ) : (
              <div className="w-full h-48 rounded-xl bg-[#191c20] neu-inset flex items-center justify-center">
                <AvatarBadge name={current.name} size="lg" />
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-secondary uppercase tracking-widest text-[#ff014f] mb-2">
              {current.company}
            </p>
            <h3 className="font-secondary text-2xl font-bold text-white">
              {current.name}
            </h3>
            <p className="text-sm text-[#878e99] mt-1">{current.position}</p>
          </div>
        </div>

        {/* Right Quote Card */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          <div className="hidden lg:flex items-center justify-between mb-6">
            <Quote className="w-16 h-16 text-white/10" />
            {items.length > 1 && (
              <div className="flex items-center gap-4">
                <button
                  onClick={prev}
                  className="w-14 h-14 rounded-md neu-btn flex items-center justify-center text-[#878e99]"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="w-14 h-14 rounded-md neu-btn flex items-center justify-center text-[#878e99]"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          <div className="neu-card rounded-2xl p-7 sm:p-10 flex-1 flex flex-col justify-center">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/40">
              <div>
                <h4 className="font-secondary text-xl sm:text-2xl font-semibold text-white">
                  {current.projectTitle}
                </h4>
                <p className="text-xs sm:text-sm text-[#878e99] mt-1">
                  {current.meta}
                </p>
              </div>

              <div className="inline-flex items-center gap-1 px-4 py-2 rounded-md neu-shadow-sm bg-[#212428] self-start sm:self-center">
                {Array.from({ length: current.rating || 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
            </div>

            <p className="text-[#878e99] text-base sm:text-lg leading-8 mt-6">
              &ldquo;{current.quote}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      {items.length > 1 && (
        <div className="flex items-center justify-center gap-3 mt-10">
          {items.map((item, idx) => (
            <button
              key={item.id || idx}
              onClick={() => setIndex(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-3 rounded-full transition-all duration-300 ${
                idx === index
                  ? "w-7 bg-[#ff014f]"
                  : "w-3 bg-[#191b1e] neu-inset hover:bg-white/20"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Testimonial;
