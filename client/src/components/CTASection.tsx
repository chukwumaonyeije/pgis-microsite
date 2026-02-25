/*
 * CTASection — PGIS Website
 * Design: Full-width dark CTA with glowing cyan button and GitHub link
 */

import { Github, ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 bg-[oklch(0.11_0.01_286)] relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.82 0.18 198 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 text-center">
        <p className="text-xs font-mono text-[oklch(0.82_0.18_198)] uppercase tracking-widest mb-4">
          Get Started Today
        </p>
        <h2
          className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl mx-auto"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Build Your Own
          <span className="text-[oklch(0.82_0.18_198)]"> Intelligence System</span>
        </h2>
        <p
          className="text-lg text-white/55 max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
        >
          Fork the repository, customize your baselines, and start making data-driven training decisions today. The framework is yours to adapt.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://github.com/chukwumaonyeije/pgis-manus-skill"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-md bg-[oklch(0.82_0.18_198)] text-[oklch(0.09_0.01_286)] font-bold text-base hover:bg-[oklch(0.88_0.18_198)] transition-all heartbeat glow-cyan"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Github className="w-5 h-5" />
            Explore on GitHub
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="https://DoctorsWhoCode.blog"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-md border border-white/20 text-white font-semibold text-base hover:border-[oklch(0.82_0.18_198/0.5)] hover:text-[oklch(0.82_0.18_198)] transition-all"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            DoctorsWhoCode.blog
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
