/*
 * StorySection — PGIS Website
 * Design: Editorial long-form section with pull quotes, clinical notes, author card
 * Slightly lighter bg panel to differentiate from hero
 */

import { useEffect, useRef, useState } from "react";
import { Quote, User } from "lucide-react";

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

export default function StorySection() {
  const { ref, inView } = useInView();

  return (
    <section id="the-story" className="py-24 bg-[oklch(0.11_0.01_286)]" ref={ref}>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12">

          {/* Left: Author card + sticky sidebar */}
          <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <div className="sticky top-24">
              {/* Author card */}
              <div className="bg-[oklch(0.14_0.01_286)] border border-white/10 rounded-xl p-5 mb-6">
                <div className="w-14 h-14 rounded-full bg-[oklch(0.82_0.18_198/0.15)] border-2 border-[oklch(0.82_0.18_198/0.4)] flex items-center justify-center mb-4">
                  <User className="w-7 h-7 text-[oklch(0.82_0.18_198)]" />
                </div>
                <h3 className="font-bold text-white text-base mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Dr. Chukwuma Onyeije</h3>
                <p className="text-xs text-[oklch(0.82_0.18_198)] font-mono mb-3">Maternal–Fetal Medicine Specialist</p>
                <div className="space-y-2 text-xs text-white/50" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                  <p>Physician-Developer · DoctorsWhoCode.blog</p>
                  <p>Endurance Athlete · Type 2 Diabetes (24 yrs)</p>
                  <p>Goal: Half Marathon · Thanksgiving 2026</p>
                </div>
              </div>

              {/* Key stats */}
              <div className="space-y-3">
                {[
                  { label: "Age", value: "60" },
                  { label: "T2D Diagnosis", value: "24 years" },
                  { label: "Diet", value: "Vegan" },
                  { label: "Philosophy", value: "Durability over speed" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-xs text-white/40 font-mono uppercase tracking-wider">{label}</span>
                    <span className="text-xs text-white/80 font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Story content */}
          <div className={`transition-all duration-700 delay-150 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-xs font-mono text-[oklch(0.82_0.18_198)] uppercase tracking-widest mb-3">The Story</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              From Patient Data
              <br />
              to <span className="text-[oklch(0.82_0.18_198)]">Open Source</span>
            </h2>

            <div className="space-y-6 text-base text-white/65 leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              <p>
                As a physician-developer and a 60-year-old endurance athlete living with Type 2 diabetes for over two decades, I have navigated a unique intersection of medicine, technology, and personal health. My journey is a constant balancing act between the drive for athletic performance and the non-negotiable demands of glycemic control.
              </p>

              {/* Pull quote */}
              <blockquote className="relative pl-6 py-2 my-8">
                <Quote className="absolute top-0 left-0 w-4 h-4 text-[oklch(0.82_0.18_198)] opacity-60" />
                <p className="text-xl text-white/90 italic leading-relaxed font-light" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                  "The most powerful tools are often the ones we build ourselves, born from a deep understanding of the problem we aim to solve."
                </p>
                <footer className="mt-3 text-sm text-[oklch(0.82_0.18_198)] font-mono">— Dr. Chukwuma Onyeije</footer>
              </blockquote>

              <p>
                At the heart of my work with <a href="https://DoctorsWhoCode.blog" target="_blank" rel="noopener noreferrer" className="text-[oklch(0.82_0.18_198)] hover:underline">DoctorsWhoCode.blog</a> is a core belief: physicians must transition from being passive consumers of technology to active builders. We are the ones in the trenches of clinical care, and we possess an unmatched understanding of the intricate workflows and unmet needs within healthcare.
              </p>

              <p>
                PGIS is my personal embodiment of this principle. It is a direct response to the realization that existing commercial solutions, while excellent for general fitness, lacked the specific, nuanced integration of metabolic data required for an aging athlete managing a chronic condition like diabetes. I needed a system that prioritized not just speed, but <strong className="text-white/85">durability</strong>; not just performance, but <strong className="text-white/85">metabolic stability and long-term health</strong>.
              </p>

              {/* Clinical note */}
              <div className="clinical-note my-8">
                <p className="text-sm text-white/70 leading-relaxed">
                  <strong className="text-[oklch(0.82_0.18_198)]">Clinical Context:</strong> After 24 years of well-controlled Type 2 diabetes, the physiological demands of endurance training introduce unique risks — including nocturnal hypoglycemia after strength sessions, impaired recovery at age 60, and the complex interplay between exercise-induced glucose fluctuations and autonomic balance. PGIS was built to navigate these risks with precision.
                </p>
              </div>

              <p>
                The decision to publish PGIS on GitHub is a deliberate act of transparency. By open-sourcing the core logic, we invite scrutiny, collaboration, and trust. You can see the precise algorithms that translate raw data into a readiness score — a stark contrast to proprietary systems where the decision-making process is opaque.
              </p>

              {/* Second pull quote */}
              <blockquote className="relative pl-6 py-2 my-8">
                <Quote className="absolute top-0 left-0 w-4 h-4 text-[oklch(0.52_0.22_295)] opacity-60" />
                <p className="text-xl text-white/90 italic leading-relaxed font-light" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                  "Technical literacy is professional self-defense. Physicians who code are physicians who lead."
                </p>
                <footer className="mt-3 text-sm text-[oklch(0.52_0.22_295)] font-mono">— DoctorsWhoCode.blog Philosophy</footer>
              </blockquote>

              <p>
                Technology in medicine should not replace the clinician's judgment — it should augment it. It should restore our presence with the patient, powered by data-driven insights. PGIS is my contribution to this vision, and I invite you to explore, adapt, and build upon it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
