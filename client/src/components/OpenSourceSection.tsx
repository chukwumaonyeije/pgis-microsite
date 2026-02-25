/*
 * OpenSourceSection — PGIS Website
 * Design: Dark panel with principles list, GitHub stats, and call to action
 * Diagonal clip-path top, cyan/purple accents
 */

import { useEffect, useRef, useState } from "react";
import { Github, GitFork, Eye, Star, CheckCircle2 } from "lucide-react";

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

const principles = [
  {
    title: "Transparency over the Black Box",
    description: "You can see the precise algorithms that translate raw data into a readiness score. As clinicians, we should demand to understand the logic behind the tools we use.",
  },
  {
    title: "A Foundation, Not a Fortress",
    description: "Fork it, adapt the algorithms for different patient profiles, integrate new data sources, or build entirely new applications upon this framework.",
  },
  {
    title: "Physicians Must Build, Not Just Consume",
    description: "Technical literacy is professional self-defense. PGIS is a working example of what happens when a clinician applies engineering discipline to a personal health challenge.",
  },
  {
    title: "Logs Before Intelligence",
    description: "Data discipline precedes AI insight. PGIS enforces structured data collection as a prerequisite to any meaningful algorithmic recommendation.",
  },
];

const repoFiles = [
  { path: "references/user_profile.md", desc: "TEMPLATE — Your personal baseline profile" },
  { path: "references/readiness_algorithm.md", desc: "Decision logic documentation" },
  { path: "references/visual_style_guide.md", desc: "Design specifications for reports" },
  { path: "scripts/readiness_calculator.py", desc: "Core readiness logic engine" },
  { path: "scripts/audio_summary_generator.py", desc: "TTS audio generation (OpenAI)" },
  { path: "templates/slide_template.md", desc: "Presentation structure template" },
  { path: "SKILL.md", desc: "Complete skill documentation" },
];

export default function OpenSourceSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="open-source"
      className="py-24 bg-[oklch(0.11_0.01_286)]"
      ref={ref}
    >
      <div className="container">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xs font-mono text-[oklch(0.52_0.22_295)] uppercase tracking-widest mb-3">For Physicians Who Code</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight max-w-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Why Open Source
            <span className="text-[oklch(0.52_0.22_295)]"> Matters</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
          {/* Left: principles */}
          <div className={`transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <p className="text-base text-white/60 leading-relaxed mb-8" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              The decision to place the PGIS framework on GitHub is rooted in the mission to empower both clinicians and patients. For physician-developers, this project serves as both a practical tool and a call to action.
            </p>
            <div className="space-y-5">
              {principles.map(({ title, description }, i) => (
                <div
                  key={title}
                  className={`flex gap-4 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${200 + i * 100}ms` }}
                >
                  <CheckCircle2 className="w-5 h-5 text-[oklch(0.52_0.22_295)] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-white text-sm mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>{description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* DoctorsWhoCode philosophy callout */}
            <div className="mt-10 p-5 rounded-xl bg-[oklch(0.52_0.22_295/0.08)] border border-[oklch(0.52_0.22_295/0.25)]">
              <p className="text-sm font-semibold text-[oklch(0.52_0.22_295)] mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>DoctorsWhoCode.blog — Core Philosophy</p>
              <ol className="space-y-1.5 text-sm text-white/55" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                {[
                  "Physicians must build, not just consume, technology.",
                  "AI should restore presence in medicine — not replace it.",
                  "Technical literacy is professional self-defense.",
                  "Workflows should be engineered deliberately.",
                  "Logs before intelligence (data discipline precedes AI insight).",
                  "Compassion and precision are not mutually exclusive.",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[oklch(0.52_0.22_295)] font-mono text-xs mt-0.5">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: repo structure + GitHub CTA */}
          <div className={`transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            {/* GitHub card */}
            <div className="bg-[oklch(0.13_0.01_286)] border border-white/10 rounded-xl p-5 mb-5">
              <div className="flex items-center gap-3 mb-4">
                <Github className="w-6 h-6 text-white" />
                <div>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>chukwumaonyeije/pgis-manus-skill</p>
                  <p className="text-xs text-white/40 font-mono">MIT License · Open Source</p>
                </div>
              </div>
              <p className="text-xs text-white/50 mb-4 leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                Performance Glycemic Intelligence System — An integrated decision-support framework for optimizing endurance training while managing Type 2 diabetes.
              </p>
              <div className="flex gap-4 mb-5 text-xs text-white/40 font-mono">
                <span className="flex items-center gap-1"><Star className="w-3 h-3" /> Star</span>
                <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> Fork</span>
                <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> Watch</span>
              </div>
              <a
                href="https://github.com/chukwumaonyeije/pgis-manus-skill"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-md bg-[oklch(0.82_0.18_198)] text-[oklch(0.09_0.01_286)] font-bold text-sm hover:bg-[oklch(0.88_0.18_198)] transition-all"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <Github className="w-4 h-4" />
                View Repository
              </a>
            </div>

            {/* Repo file tree */}
            <div className="bg-[oklch(0.07_0.01_286)] border border-white/8 rounded-xl p-4">
              <p className="text-xs font-mono text-white/30 mb-3 uppercase tracking-wider">Repository Structure</p>
              <div className="space-y-2">
                {repoFiles.map(({ path, desc }) => (
                  <div key={path} className="flex gap-3 items-start">
                    <span className="text-[oklch(0.52_0.22_295)] font-mono text-xs mt-0.5 flex-shrink-0">›</span>
                    <div>
                      <p className="text-xs font-mono text-[oklch(0.82_0.18_198)]">{path}</p>
                      <p className="text-xs text-white/35">{desc}</p>
                    </div>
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
