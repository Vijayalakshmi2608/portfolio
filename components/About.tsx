"use client";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionLabel label="About" />

        <div className="mt-12 grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
              Engineering systems that{" "}
              <span className="gradient-text">scale and ship.</span>
            </h2>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I am a third-year Computer Science student based in Chennai, with a genuine obsession
                for building things that work end-to-end. My path into development wasn&apos;t passive — I
                started competing in hackathons early, shipping real products under pressure and learning
                to iterate fast.
              </p>
              <p>
                At Zidio Development, I built core features for a production Excel analytics platform — reducing
                data processing latency by 40% through optimized API design and async patterns in Node.js.
                That internship sharpened my instinct for writing code that performs, not just code that runs.
              </p>
              <p>
                Beyond work, I&apos;ve solved 900+ algorithmic problems across platforms to keep my problem-solving
                toolkit sharp, and I regularly build AI-integrated tools to explore what&apos;s possible at the
                intersection of LLMs and product.
              </p>
            </div>

            {/* Quick facts */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { label: "Location", value: "Chennai, Tamil Nadu" },
                { label: "Degree", value: "B.E. CSE, 2024–2028" },
                { label: "College", value: "Agni College of Technology" },
                { label: "CGPA", value: "8.68 / 10" },
              ].map((f) => (
                <div key={f.label} className="bg-[#080c1f] border border-slate-800 rounded-lg p-3">
                  <div className="font-mono text-xs text-violet-400/70 mb-0.5">{f.label}</div>
                  <div className="text-sm text-slate-200 font-medium">{f.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual card */}
          <div className="relative">
            <div className="bg-[#080c1f] border border-violet-900/30 rounded-2xl p-6 border-gradient">
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800">
                <span className="w-3 h-3 rounded-full bg-red-500/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="font-mono text-xs text-slate-500 ml-2">profile.json</span>
              </div>
              <pre className="font-mono text-xs leading-6 text-slate-300">
                <span className="text-slate-500">{"{"}</span>{"\n"}
                {"  "}<span className="text-violet-400">&quot;name&quot;</span>
                <span className="text-slate-400">: </span>
                <span className="text-emerald-400">&quot;Vijayalakshmi S&quot;</span>,{"\n"}
                {"  "}<span className="text-violet-400">&quot;role&quot;</span>
                <span className="text-slate-400">: </span>
                <span className="text-emerald-400">&quot;Full Stack Developer&quot;</span>,{"\n"}
                {"  "}<span className="text-violet-400">&quot;stack&quot;</span>
                <span className="text-slate-400">: </span>
                <span className="text-slate-300">[</span>{"\n"}
                {"    "}<span className="text-emerald-400">&quot;React&quot;</span>,{"\n"}
                {"    "}<span className="text-emerald-400">&quot;Node.js&quot;</span>,{"\n"}
                {"    "}<span className="text-emerald-400">&quot;MongoDB&quot;</span>,{"\n"}
                {"    "}<span className="text-emerald-400">&quot;Express.js&quot;</span>{"\n"}
                {"  "}],{"\n"}
                {"  "}<span className="text-violet-400">&quot;interests&quot;</span>
                <span className="text-slate-400">: </span>
                <span className="text-slate-300">[</span>{"\n"}
                {"    "}<span className="text-emerald-400">&quot;AI Integration&quot;</span>,{"\n"}
                {"    "}<span className="text-emerald-400">&quot;System Design&quot;</span>,{"\n"}
                {"    "}<span className="text-emerald-400">&quot;Open Source&quot;</span>{"\n"}
                {"  "}],{"\n"}
                {"  "}<span className="text-violet-400">&quot;openToWork&quot;</span>
                <span className="text-slate-400">: </span>
                <span className="text-cyan-400">true</span>{"\n"}
                <span className="text-slate-500">{"}"}</span>
              </pre>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-violet-600 text-white font-mono text-xs px-3 py-1.5 rounded-full float shadow-lg shadow-violet-600/40">
              🏆 Hackathon Winner
            </div>
            <div className="absolute -bottom-4 -left-4 bg-[#0d1230] border border-violet-800/40 text-slate-300 font-mono text-xs px-3 py-1.5 rounded-full float shadow-lg" style={{ animationDelay: "2s" }}>
              900+ Problems Solved
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-violet-500 text-sm">{'<'}</span>
      <span className="font-mono text-xs text-violet-400 tracking-widest uppercase">{label}</span>
      <span className="font-mono text-violet-500 text-sm">{'/>'}</span>
      <div className="flex-1 h-px bg-gradient-to-r from-violet-800/40 to-transparent" />
    </div>
  );
}
