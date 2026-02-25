/*
 * HeroSection — PGIS Website
 * Design: Full-bleed hero with generated image, animated CGM line, traffic light badge
 * Dark text on dark bg — all text is white/cyan for contrast
 */

import { useEffect, useRef, useState } from "react";
import { Github, ArrowDown, Activity } from "lucide-react";

const HERO_IMAGE = "https://files.manuscdn.com/user_upload_by_module/session_file/109699472/IDYFbbyVnlrJxbrV.png";

function CGMLine() {
  return (
    <svg
      viewBox="0 0 600 60"
      className="w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,40 L60,38 L90,20 L110,42 L140,35 L180,38 L220,30 L260,36 L300,28 L340,34 L380,32 L420,36 L460,30 L500,34 L540,32 L600,33"
        fill="none"
        stroke="oklch(0.82 0.18 198)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="cgm-line"
      />
      {/* Glow duplicate */}
      <path
        d="M0,40 L60,38 L90,20 L110,42 L140,35 L180,38 L220,30 L260,36 L300,28 L340,34 L380,32 L420,36 L460,30 L500,34 L540,32 L600,33"
        fill="none"
        stroke="oklch(0.82 0.18 198 / 0.3)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="cgm-line"
        style={{ animationDelay: "0.1s" }}
      />
    </svg>
  );
}

function MetricBadge({ label, value, unit, delay = 0 }: { label: string; value: string; unit?: string; delay?: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className={`flex flex-col gap-0.5 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
    >
      <span className="text-xs text-white/40 uppercase tracking-widest font-mono">{label}</span>
      <span className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        {value}
        {unit && <span className="text-sm text-white/50 ml-1 font-normal">{unit}</span>}
      </span>
    </div>
  );
}

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Hero image with overlay */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="PGIS — Performance Glycemic Intelligence System hero image showing a physician's wrist with Garmin watch, CGM data, and Python code"
          className="w-full h-full object-cover object-center"
        />
        {/* Multi-layer gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.09_0.01_286/0.92)] via-[oklch(0.09_0.01_286/0.7)] to-[oklch(0.09_0.01_286/0.4)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.09_0.01_286)] via-transparent to-[oklch(0.09_0.01_286/0.3)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top spacer for nav */}
        <div className="h-16" />

        {/* Main hero content */}
        <div className="flex-1 flex items-center">
          <div className="container">
            <div className="max-w-2xl">
              {/* Status badge */}
              <div
                className={`inline-flex items-center gap-2 mb-6 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
              >
                <span className="status-badge status-green">
                  <span className="w-2 h-2 rounded-full bg-[oklch(0.65_0.18_145)] pulse-dot" />
                  System Active
                </span>
                <span className="text-xs text-white/40 font-mono">v1.0 · Open Source</span>
              </div>

              {/* Main headline */}
              <h1
                className={`text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-6 transition-all duration-700 delay-100 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Performance
                <br />
                <span className="text-[oklch(0.82_0.18_198)] text-glow-cyan">Glycemic</span>
                <br />
                Intelligence
              </h1>

              {/* Subheadline */}
              <p
                className={`text-lg md:text-xl text-white/70 leading-relaxed mb-8 max-w-xl transition-all duration-700 delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
              >
                An open-source, data-driven decision framework for optimizing endurance training while managing Type 2 diabetes. Built by a physician. For athletes and patients.
              </p>

              {/* CTA buttons */}
              <div
                className={`flex flex-wrap gap-4 mb-12 transition-all duration-700 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                <a
                  href="https://github.com/chukwumaonyeije/pgis-manus-skill"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-md bg-[oklch(0.82_0.18_198)] text-[oklch(0.09_0.01_286)] font-bold text-sm hover:bg-[oklch(0.88_0.18_198)] transition-all heartbeat"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <Github className="w-4 h-4" />
                  Explore on GitHub
                </a>
                <a
                  href="#the-story"
                  className="flex items-center gap-2 px-6 py-3 rounded-md border border-white/20 text-white font-semibold text-sm hover:border-[oklch(0.82_0.18_198/0.6)] hover:text-[oklch(0.82_0.18_198)] transition-all"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Read the Story
                </a>
              </div>

              {/* Live metrics strip */}
              <div
                className={`flex gap-8 transition-all duration-700 delay-400 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              >
                <MetricBadge label="HRV Baseline" value="30–31" unit="ms" delay={600} />
                <MetricBadge label="Glucose Target" value="<100" unit="mg/dL" delay={700} />
                <MetricBadge label="Aerobic HR Zone" value="118–128" unit="bpm" delay={800} />
              </div>
            </div>
          </div>
        </div>

        {/* CGM line separator */}
        <div className="relative z-10 w-full px-0 opacity-60">
          <CGMLine />
        </div>

        {/* Scroll indicator */}
        <div className="relative z-10 flex justify-center pb-8">
          <a
            href="#what-is-pgis"
            className="flex flex-col items-center gap-2 text-white/30 hover:text-[oklch(0.82_0.18_198)] transition-colors group"
            aria-label="Scroll down"
          >
            <span className="text-xs font-mono tracking-widest uppercase">Discover PGIS</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
