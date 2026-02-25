/*
 * HowItWorks — PGIS Website
 * Design: Code block callout + feature cards with icons
 * Dark bg with panel cards, cyan/purple syntax highlights
 */

import { useEffect, useRef, useState } from "react";
import { FileText, Mic, BarChart2, Shield, Code2, Zap } from "lucide-react";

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

const features = [
  {
    icon: Zap,
    title: "Daily Readiness Assessment",
    description: "Morning reports synthesizing HRV, glucose, sleep, and training load into a single GREEN/YELLOW/RED status with specific training recommendations.",
    color: "oklch(0.82 0.18 198)",
  },
  {
    icon: FileText,
    title: "Training Prescription",
    description: "HR-based workout plans with fueling strategies tailored to your readiness status. Includes warmup/cooldown requirements and safety protocols.",
    color: "oklch(0.52 0.22 295)",
  },
  {
    icon: BarChart2,
    title: "Post-Workout Analysis",
    description: "Performance reviews assessing HR zone compliance, metabolic response, and recovery predictions with optimization recommendations.",
    color: "oklch(0.65 0.18 145)",
  },
  {
    icon: Mic,
    title: "Audio Summaries",
    description: "Podcast-style briefings using OpenAI TTS — a conversational sports medicine consultant delivering your daily readiness report.",
    color: "oklch(0.82 0.16 80)",
  },
  {
    icon: BarChart2,
    title: "Visual Reports",
    description: "Clinical performance audit presentations and infographics with dark-field design, metric comparisons, and CGM trend overlays.",
    color: "oklch(0.62 0.22 25)",
  },
  {
    icon: Shield,
    title: "Privacy by Design",
    description: "Template-only repository. Your personal health data stays local. Gitignore rules prevent accidental commits of sensitive information.",
    color: "oklch(0.82 0.18 198)",
  },
];

const codeSnippet = `from scripts.readiness_calculator import (
  ReadinessCalculator, Metrics, Baselines
)

# Initialize with your personal baselines
my_baselines = Baselines(
  hrv_baseline=YOUR_HRV,   # Track 2 weeks to establish
  rhr_baseline=YOUR_RHR,
)
calculator = ReadinessCalculator(baselines=my_baselines)

# Input today's metrics
metrics = Metrics(
  hrv=29.0,
  rhr=59.0,
  sleep_hours=7.5,
  fasting_glucose=93.0,
  doms=2,
  body_battery=77,
  cgm_trend="→",           # Stable
  recent_strength=False,
  training_load_48h="low"
)

# Get your readiness status
status, red_flags, yellow_flags = calculator.calculate(metrics)
report = calculator.format_report(metrics)
print(report)  # → 🟢 GREEN — Cleared for training`;

export default function HowItWorks() {
  const { ref, inView } = useInView();

  return (
    <section id="how-it-works" className="py-24 bg-[oklch(0.09_0.01_286)]" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs font-mono text-[oklch(0.82_0.18_198)] uppercase tracking-widest mb-3">How It Works</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              The System in
              <span className="text-[oklch(0.82_0.18_198)]"> Action</span>
            </h2>
            <p className="text-base text-white/50 max-w-sm" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              Six integrated capabilities, one unified decision framework.
            </p>
          </div>
        </div>

        {/* Feature cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {features.map(({ icon: Icon, title, description, color }, i) => (
            <div
              key={title}
              className={`p-5 rounded-xl bg-[oklch(0.13_0.01_286)] border border-white/8 hover:border-white/15 hover:-translate-y-1 transition-all duration-300 group ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${100 + i * 80}ms` }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                style={{ background: `${color}18`, border: `1px solid ${color}35` }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <h3 className="font-bold text-white text-base mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{title}</h3>
              <p className="text-sm text-white/50 leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>{description}</p>
            </div>
          ))}
        </div>

        {/* Code block section */}
        <div className={`grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 items-start transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-5 h-5 text-[oklch(0.82_0.18_198)]" />
              <span className="font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Get Started in Minutes</span>
            </div>
            <p className="text-base text-white/60 leading-relaxed mb-6" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              The readiness calculator is the core decision engine. Clone the repository, set your personal baselines, and run your first assessment with a handful of lines of Python.
            </p>
            <div className="clinical-note">
              <p className="text-sm text-white/65 leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                <strong className="text-[oklch(0.82_0.18_198)]">Prerequisites:</strong> Python 3.8+, OpenAI API key (for audio generation), a CGM device (e.g., Dexcom), and a fitness tracker with HRV/HR/sleep tracking (e.g., Garmin).
              </p>
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href="https://github.com/chukwumaonyeije/pgis-manus-skill"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[oklch(0.82_0.18_198)] text-[oklch(0.09_0.01_286)] font-bold text-sm hover:bg-[oklch(0.88_0.18_198)] transition-all"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Clone Repository
              </a>
              <a
                href="https://github.com/chukwumaonyeije/pgis-manus-skill#readme"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-white/20 text-white/70 font-semibold text-sm hover:border-white/40 hover:text-white transition-all"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Read the Docs
              </a>
            </div>
          </div>

          {/* Code block */}
          <div className="code-block text-xs leading-relaxed overflow-x-auto">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/8">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[oklch(0.62_0.22_25)]" />
                <span className="w-3 h-3 rounded-full bg-[oklch(0.82_0.16_80)]" />
                <span className="w-3 h-3 rounded-full bg-[oklch(0.65_0.18_145)]" />
              </div>
              <span className="text-white/30 text-xs font-mono ml-2">readiness_example.py</span>
            </div>
            <pre className="text-white/75 whitespace-pre-wrap">
              {codeSnippet.split('\n').map((line, i) => {
                // Simple syntax coloring
                const colored = line
                  .replace(/(from|import|as)/g, '<span style="color:oklch(0.52 0.22 295)">$1</span>')
                  .replace(/(#.*$)/g, '<span style="color:oklch(0.6 0.01 286)">$1</span>')
                  .replace(/(".*?")/g, '<span style="color:oklch(0.82 0.16 80)">$1</span>')
                  .replace(/(\d+\.?\d*)/g, '<span style="color:oklch(0.82 0.18 198)">$1</span>');
                return (
                  <div key={i} dangerouslySetInnerHTML={{ __html: colored }} />
                );
              })}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
