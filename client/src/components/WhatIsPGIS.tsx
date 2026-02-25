/*
 * WhatIsPGIS — PGIS Website
 * Design: Asymmetric two-column layout, data table, clinical note box
 * Dark obsidian bg, cyan accents, IBM Plex Sans body
 */

import { useEffect, useRef, useState } from "react";
import { Activity, Heart, Moon, Dumbbell, TrendingUp } from "lucide-react";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const dataStreams = [
  { icon: Activity, label: "Metabolic", metrics: "CGM readings, fasting glucose, glucose trends", source: "Dexcom CGM", color: "oklch(0.82 0.18 198)" },
  { icon: Heart, label: "Cardiac", metrics: "Heart Rate Variability (HRV), resting heart rate", source: "Garmin Watch", color: "oklch(0.62 0.22 25)" },
  { icon: Moon, label: "Recovery", metrics: "Sleep duration & quality, Body Battery, DOMS", source: "Garmin / Manual", color: "oklch(0.52 0.22 295)" },
  { icon: Dumbbell, label: "Training Load", metrics: "Recent workout history, strength sessions", source: "Manual Input", color: "oklch(0.82 0.16 80)" },
];

const statusLevels = [
  {
    color: "#4caf50",
    label: "GREEN",
    title: "Full Training Clearance",
    description: "All metrics within 10% of baseline. Sleep ≥7 hrs, glucose stable. Proceed with planned training.",
    className: "status-green",
  },
  {
    color: "#ffc107",
    label: "YELLOW",
    title: "Modified Training",
    description: "Metrics 10–15% off baseline. Sleep 6–7 hrs. Reduce intensity and duration, avoid fasted training.",
    className: "status-yellow",
  },
  {
    color: "#f44336",
    label: "RED",
    title: "Rest & Recovery",
    description: "Metrics >15% off baseline. Sleep <6 hrs, glucose unstable. Complete rest, focus on recovery.",
    className: "status-red",
  },
];

export default function WhatIsPGIS() {
  const { ref, inView } = useInView();

  return (
    <section id="what-is-pgis" className="py-24 bg-[oklch(0.09_0.01_286)]" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs font-mono text-[oklch(0.82_0.18_198)] uppercase tracking-widest mb-3">What is PGIS?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            A Decision Engine for the
            <span className="text-[oklch(0.82_0.18_198)]"> Athlete-Patient</span>
          </h2>
        </div>

        {/* Asymmetric two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 mb-16">
          {/* Left: prose + data streams */}
          <div className={`transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <p className="text-lg text-white/70 leading-relaxed mb-6" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              PGIS is an integrated, data-driven decision-support framework designed to answer a critical question every morning: <em className="text-white/90 not-italic font-medium">"What training is safe and effective for my body today?"</em>
            </p>
            <p className="text-base text-white/60 leading-relaxed mb-8" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              It is not a commercial app, but a personal algorithm that synthesizes multiple, critical data streams to provide a clear, actionable recommendation. The system was built on a foundational principle: <strong className="text-white/80 font-semibold">Logs before Intelligence</strong> — disciplined data collection precedes any meaningful insight.
            </p>

            {/* Data streams grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {dataStreams.map(({ icon: Icon, label, metrics, source, color }, i) => (
                <div
                  key={label}
                  className={`p-4 rounded-lg bg-[oklch(0.13_0.01_286)] border border-white/8 hover:border-white/15 transition-all duration-300 group transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${200 + i * 80}ms` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <span className="font-semibold text-white text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{label}</span>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed mb-1">{metrics}</p>
                  <p className="text-xs font-mono" style={{ color: `${color}` }}>Source: {source}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Traffic light panel */}
          <div className={`transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="bg-[oklch(0.13_0.01_286)] border border-white/10 rounded-xl p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp className="w-4 h-4 text-[oklch(0.82_0.18_198)]" />
                <span className="text-sm font-semibold text-white/80" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Readiness Status Model</span>
              </div>

              <div className="space-y-4">
                {statusLevels.map(({ color, label, title, description, className }) => (
                  <div key={label} className={`p-4 rounded-lg border ${className === 'status-green' ? 'bg-[oklch(0.65_0.18_145/0.08)] border-[oklch(0.65_0.18_145/0.25)]' : className === 'status-yellow' ? 'bg-[oklch(0.82_0.16_80/0.08)] border-[oklch(0.82_0.16_80/0.25)]' : 'bg-[oklch(0.62_0.22_25/0.08)] border-[oklch(0.62_0.22_25/0.25)]'}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-3 h-3 rounded-full pulse-dot" style={{ backgroundColor: color }} />
                      <span className={`status-badge ${className} text-xs py-0.5 px-2`}>{label}</span>
                      <span className="text-sm font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{title}</span>
                    </div>
                    <p className="text-xs text-white/50 leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>

              <div className="clinical-note mt-5">
                <p className="text-xs text-white/60 leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                  <strong className="text-[oklch(0.82_0.18_198)]">Clinical Note:</strong> The traffic-light model gates daily training decisions, preventing overtraining, hypoglycemia, and injury while optimizing metabolic adaptation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
