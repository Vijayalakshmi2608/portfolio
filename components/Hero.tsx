"use client";
import { useState, useEffect } from "react";

const roles = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "Hackathon Builder",
  "AI Integration Dev",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2000);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#a78bfa 1px, transparent 1px), linear-gradient(90deg, #a78bfa 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-600/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto w-full pt-24 pb-16">
        {/* Terminal prompt badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 bg-[#0d1230] border border-violet-800/40 rounded-full">
          <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
          <span className="font-mono text-xs text-slate-400 tracking-wider">
            available for internships &amp; opportunities
          </span>
        </div>

        {/* Name */}
        <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
          Vijayalakshmi S
        </h1>

        {/* Typewriter role */}
        <div className="font-mono text-xl md:text-2xl text-violet-400 mb-6 h-8">
          <span>{displayed}</span>
          <span className="animate-blink text-violet-300">▌</span>
        </div>

        {/* Tagline */}
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
          I build{" "}
          <span className="text-slate-200 font-medium">production-grade web systems</span>{" "}
          with sharp attention to performance and UX — from zero to deployed, fast.
          Currently pursuing B.E. CSE at Agni College of Technology, Chennai.
        </p>

        {/* Stats row */}
        <div className="flex flex-wrap gap-6 mb-12">
          {[
            { value: "900+", label: "DSA Problems Solved" },
            { value: "3", label: "Hackathon Wins / Top Finishes" },
            { value: "8.68", label: "CGPA" },
            { value: "5+", label: "Certifications" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-2xl font-bold gradient-text">{s.value}</div>
              <div className="font-mono text-xs text-slate-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-lg transition-all hover:shadow-lg hover:shadow-violet-600/30 text-sm"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-slate-700 hover:border-violet-600/60 text-slate-300 hover:text-violet-400 font-medium rounded-lg transition-all text-sm"
          >
            Get in Touch
          </a>
          <a
            href="https://github.com/Vijayalakshmi2608"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200 font-medium rounded-lg transition-all text-sm flex items-center gap-2"
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center">
          <div className="flex flex-col items-center gap-1 opacity-30 animate-bounce">
            <span className="font-mono text-xs text-slate-500">scroll</span>
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
