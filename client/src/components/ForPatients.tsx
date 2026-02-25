/*
 * ForPatients — PGIS Website
 * Design: Warm, empowering section for T2D patients
 * Safety protocols, privacy by design, fasted run criteria
 */

import { useEffect, useRef, useState } from "react";
import { Lock, AlertTriangle, Moon, Droplets, ShieldCheck } from "lucide-react";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const safetyProtocols = [
  {
    icon: Droplets,
    title: "Fasted Run Requirements",
    color: "oklch(0.82 0.18 198)",
    items: [
      "Fasting glucose >85 mg/dL before starting",
      "CGM trend stable or upward (→ or ↑)",
      "GREEN readiness status required",
      "Carry minimum 30g fast-acting glucose",
      "Check CGM every 10–15 minutes",
      "Abort immediately if glucose <70 mg/dL",
    ],
  },
  {
    icon: Moon,
    title: "Post-Strength Hypoglycemia Prevention",
    color: "oklch(0.52 0.22 295)",
    items: [
      "Bedtime fueling: 20–30g complex carbs + 10–15g protein",
      "Set CGM low alert to 75 mg/dL",
      "Keep fast-acting glucose at bedside",
      "Monitor overnight glucose trends",
    ],
  },
];

const privacyRules = [
  "Never commit personal health data to any public repository",
  "Create private local copies of your profile — add them to .gitignore",
  "Use environment variables for API keys and sensitive identifiers",
  "Fork privately on GitHub to version-control your customizations",
  "Keep your pgis_reports/ directory local and private",
];

export default function ForPatients() {
  const { ref, inView } = useInView();

  return (
    <section id="for-patients" className="py-24 bg-[oklch(0.09_0.01_286)]" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs font-mono text-[oklch(0.65_0.18_145)] uppercase tracking-widest mb-3">For People with Type 2 Diabetes</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Reclaim Agency
            <span className="text-[oklch(0.65_0.18_145)]"> Over Your Health</span>
          </h2>
          <p className="mt-4 text-base text-white/55 max-w-xl leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
            PGIS equips you with a tool to have more informed conversations with your healthcare providers. By tracking your own data and understanding the patterns it reveals, you move from passive patient to active, informed partner in your own care.
          </p>
        </div>

        {/* Safety protocols */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {safetyProtocols.map(({ icon: Icon, title, color, items }) => (
            <div
              key={title}
              className="bg-[oklch(0.13_0.01_286)] border border-white/8 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${color}18`, border: `1px solid ${color}35` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <h3 className="font-bold text-white text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{title}</h3>
              </div>
              <ul className="space-y-2.5">
                {items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-white/55" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ backgroundColor: color }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Privacy by design */}
        <div className={`grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Privacy section */}
          <div className="bg-[oklch(0.82_0.18_198/0.05)] border border-[oklch(0.82_0.18_198/0.2)] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-5 h-5 text-[oklch(0.82_0.18_198)]" />
              <h3 className="font-bold text-white text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Privacy by Design</h3>
            </div>
            <p className="text-sm text-white/55 leading-relaxed mb-4" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              PGIS is intentionally designed so that you <strong className="text-white/80">never</strong> commit your personal health data to a public repository. Your health information remains securely under your control.
            </p>
            <ul className="space-y-2">
              {privacyRules.map((rule, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/50" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                  <ShieldCheck className="w-4 h-4 text-[oklch(0.82_0.18_198)] flex-shrink-0 mt-0.5" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer + empowerment */}
          <div className="flex flex-col gap-5">
            <div className="bg-[oklch(0.82_0.16_80/0.06)] border border-[oklch(0.82_0.16_80/0.25)] rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-[oklch(0.82_0.16_80)]" />
                <span className="text-sm font-semibold text-[oklch(0.82_0.16_80)]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Medical Disclaimer</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                This system is for informational and educational purposes only. It is not medical advice and should not replace consultation with healthcare professionals. Always consult with your physician before making changes to your diabetes management or exercise routines.
              </p>
            </div>

            <div className="bg-[oklch(0.65_0.18_145/0.06)] border border-[oklch(0.65_0.18_145/0.25)] rounded-xl p-5 flex-1">
              <h3 className="font-bold text-white text-base mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Built on These Values</h3>
              <div className="space-y-2.5">
                {[
                  "Durability and longevity over speed",
                  "Metabolic stability and autonomic balance",
                  "Data-driven, algorithm-based decisions",
                  "Long-term health over short-term performance",
                ].map((value, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-white/55" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.65_0.18_145)] flex-shrink-0" />
                    {value}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
