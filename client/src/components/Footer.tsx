/*
 * Footer — PGIS Website
 * Design: Dark footer with links, attribution, and GitHub CTA
 */

import { Github, Activity, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[oklch(0.07_0.01_286)] border-t border-white/8 py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md bg-[oklch(0.82_0.18_198/0.15)] border border-[oklch(0.82_0.18_198/0.4)] flex items-center justify-center">
                <Activity className="w-3.5 h-3.5 text-[oklch(0.82_0.18_198)]" />
              </div>
              <span className="font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>PGIS</span>
            </div>
            <p className="text-sm text-white/40 max-w-xs leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              Performance Glycemic Intelligence System. An open-source framework for endurance athletes managing Type 2 diabetes.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-mono text-white/30 uppercase tracking-wider mb-3">Resources</p>
            <div className="space-y-2">
              {[
                { label: "GitHub Repository", href: "https://github.com/chukwumaonyeije/pgis-manus-skill" },
                { label: "DoctorsWhoCode.blog", href: "https://DoctorsWhoCode.blog" },
                { label: "README & Docs", href: "https://github.com/chukwumaonyeije/pgis-manus-skill#readme" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-white/40 hover:text-[oklch(0.82_0.18_198)] transition-colors"
                  style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
                >
                  {label}
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
              ))}
            </div>
          </div>

          {/* GitHub CTA */}
          <div className="flex flex-col justify-start">
            <p className="text-xs font-mono text-white/30 uppercase tracking-wider mb-3">Contribute</p>
            <a
              href="https://github.com/chukwumaonyeije/pgis-manus-skill"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-md border border-[oklch(0.82_0.18_198/0.4)] text-[oklch(0.82_0.18_198)] text-sm font-semibold hover:bg-[oklch(0.82_0.18_198/0.1)] transition-all w-fit"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <Github className="w-4 h-4" />
              Star on GitHub
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-white/6 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <p className="text-xs text-white/25 font-mono">
            MIT License · Built by Dr. Chukwuma Onyeije · DoctorsWhoCode.blog
          </p>
          <p className="text-xs text-white/20 font-mono">
            Not medical advice. Consult your physician.
          </p>
        </div>
      </div>
    </footer>
  );
}
