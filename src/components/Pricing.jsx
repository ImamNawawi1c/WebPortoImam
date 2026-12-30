import React, { useState } from "react";
import { Activity, ArrowRight, Check, Clock } from "lucide-react";

const Pricing = ({ pricing, onOrderPlan }) => {
  const plans = pricing.plans || [];
  const [selectedKey, setSelectedKey] = useState(plans[0]?.key || "basic");

  if (plans.length === 0) return null;

  const activePlan = plans.find((p) => p.key === selectedKey) || plans[0];

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Left Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 text-center lg:text-left">
          <p className="text-xs sm:text-sm font-secondary font-medium uppercase tracking-[0.2em] text-[#ff014f] mb-3">
            {pricing.subtitle}
          </p>
          <h2 className="font-secondary text-3xl sm:text-5xl font-bold text-[#c4cfde]">
            {pricing.title}
          </h2>
          <p className="text-[#878e99] text-sm sm:text-base leading-7 mt-5 max-w-md mx-auto lg:mx-0">
            Pilih paket layanan yang paling sesuai dengan kebutuhan website atau
            aplikasi kamu. Harga dan fitur dapat disesuaikan.
          </p>
        </div>

        {/* Right Interactive Pricing Card */}
        <div className="lg:col-span-7 neu-card rounded-2xl overflow-hidden">
          {/* Plan Tabs */}
          <div className="grid grid-cols-3 bg-[#1d2024] neu-shadow-sm">
            {plans.map((plan) => {
              const isActive = plan.key === activePlan.key;
              return (
                <button
                  key={plan.key}
                  onClick={() => setSelectedKey(plan.key)}
                  className={`py-5 px-3 font-primary text-sm sm:text-base font-medium transition-all duration-300 rounded-xl ${
                    isActive
                      ? "neu-tab-active"
                      : "text-[#c4cfde] hover:text-[#ff014f]"
                  }`}
                >
                  {plan.label}
                </button>
              );
            })}
          </div>

          {/* Active Plan Details */}
          <div className="p-7 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-7">
              <div>
                <h3 className="font-secondary text-2xl sm:text-3xl font-bold text-white">
                  {activePlan.title}
                </h3>
                {activePlan.subtitle && (
                  <p className="text-sm text-[#878e99] mt-1">
                    {activePlan.subtitle}
                  </p>
                )}
              </div>

              <div className="neu-shadow-sm bg-[#212428] rounded-lg px-6 py-4 self-start sm:self-center shrink-0">
                <span className="font-secondary text-2xl sm:text-3xl font-bold text-[#ff014f]">
                  {activePlan.price}
                </span>
              </div>
            </div>

            <p className="text-[#878e99] text-sm sm:text-base leading-7 mb-8">
              {activePlan.description}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {activePlan.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#c4cfde]"
                >
                  <Check className="w-4 h-4 text-[#ff014f] shrink-0 mt-1" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() =>
                onOrderPlan(`Order Paket ${activePlan.label}: ${activePlan.title}`)
              }
              className="w-full neu-btn rounded-lg py-4 px-6 text-[#ff014f] font-secondary text-sm font-semibold uppercase tracking-widest flex items-center justify-center gap-2"
            >
              ORDER NOW
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-xs text-[#878e99] font-medium">
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#ff014f]" />
                {activePlan.delivery}
              </span>
              <span className="inline-flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#ff014f]" />
                {activePlan.revisions}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
