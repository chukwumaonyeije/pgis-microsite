/*
 * NavBar — PGIS Website
 * Design: Clinical Brutalism / dark obsidian, cyan accent, Space Grotesk
 * Sticky top nav with logo, section links, and GitHub CTA
 */

import { useState, useEffect } from "react";
import { Github, Menu, X, Activity } from "lucide-react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "What is PGIS", href: "#what-is-pgis" },
    { label: "The Story", href: "#the-story" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Open Source", href: "#open-source" },
    { label: "For Patients", href: "#for-patients" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.09_0.01_286/0.95)] backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-md bg-[oklch(0.82_0.18_198/0.15)] border border-[oklch(0.82_0.18_198/0.4)] flex items-center justify-center group-hover:bg-[oklch(0.82_0.18_198/0.25)] transition-colors">
            <Activity className="w-4 h-4 text-[oklch(0.82_0.18_198)]" />
          </div>
          <span
            className="font-bold text-lg tracking-tight text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            PGIS
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 hover:text-[oklch(0.82_0.18_198)] transition-colors font-medium"
              style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* GitHub CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/chukwumaonyeije/pgis-manus-skill"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-md border border-[oklch(0.82_0.18_198/0.5)] text-[oklch(0.82_0.18_198)] text-sm font-semibold hover:bg-[oklch(0.82_0.18_198/0.1)] transition-all"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white/70 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[oklch(0.11_0.01_286)] border-b border-white/10 px-4 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm text-white/70 hover:text-[oklch(0.82_0.18_198)] border-b border-white/5 last:border-0 transition-colors"
              style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com/chukwumaonyeije/pgis-manus-skill"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 mt-3 px-4 py-2 rounded-md border border-[oklch(0.82_0.18_198/0.5)] text-[oklch(0.82_0.18_198)] text-sm font-semibold w-full justify-center"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Github className="w-4 h-4" />
            View on GitHub
          </a>
        </div>
      )}
    </header>
  );
}
