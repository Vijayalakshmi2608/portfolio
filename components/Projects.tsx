"use client";
import { SectionLabel } from "./About";

const projects = [
  {
    title: "SheetPulse",
    subtitle: "Excel Analytics Platform",
    description:
      "A full-stack analytics engine that transforms raw spreadsheets into interactive visual dashboards. Eliminated manual data prep work by automating chart generation, summary extraction, and tabular filtering — cutting analyst time by 60%.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "REST API"],
    metrics: [
      { value: "60%", label: "Time saved" },
      { value: "40%", label: "Faster data ops" },
      { value: "MERN", label: "Full stack" },
    ],
    badge: "Hackathon Project",
    badgeColor: "bg-violet-600",
    featured: true,
    links: { github: "#" },
  },
  {
    title: "SheFund",
    subtitle: "Financial Platform for Rural Women",
    description:
      "A web-based microfinance tool designed to simplify loan tracking and savings management for rural women with limited digital literacy. Built with accessibility-first UI and multilingual support.",
    tags: ["React", "Node.js", "MongoDB", "Accessibility", "UX Design"],
    metrics: [
      { value: "SDG 1", label: "No Poverty" },
      { value: "SDG 5", label: "Gender Equality" },
      { value: "A11y", label: "Accessible UI" },
    ],
    badge: "Social Impact",
    badgeColor: "bg-emerald-700",
    featured: true,
    links: { github: "#" },
  },
  {
    title: "AI Automation Suite",
    subtitle: "ChatGPT-Powered Workflow Tools",
    description:
      "Built a collection of AI-assisted utilities using GPT APIs to automate repetitive Excel data tasks, including smart formula suggestion, anomaly detection, and natural language query over tabular data.",
    tags: ["Python", "OpenAI API", "Excel Automation", "Prompt Engineering"],
    metrics: [
      { value: "5+", label: "Automations built" },
      { value: "AI", label: "LLM Integrated" },
    ],
    badge: "AI / Productivity",
    badgeColor: "bg-cyan-800",
    featured: false,
    links: { github: "#" },
  },
];

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6 bg-[#060810]">
      <div className="max-w-6xl mx-auto">
        <SectionLabel label="Projects" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-4 mb-3">
          Things I&apos;ve built
        </h2>
        <p className="text-slate-500 font-mono text-sm mb-14">
          Selected work — shipped under hackathon pressure and production constraints.
        </p>

        {/* Featured */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((p) => (
            <ProjectCard key={p.title} project={p} large />
          ))}
        </div>

        {/* Rest */}
        <div className="grid md:grid-cols-3 gap-6">
          {rest.map((p) => (
            <ProjectCard key={p.title} project={p} large={false} />
          ))}
        </div>
      </div>
    </section>
  );
}

type ProjectType = (typeof projects)[0];

function ProjectCard({ project: p, large }: { project: ProjectType; large: boolean }) {
  return (
    <div
      className={`group relative bg-[#080c1f] border border-slate-800 hover:border-violet-700/50 rounded-xl overflow-hidden card-glow transition-all duration-300 ${
        large ? "p-7" : "p-5"
      }`}
    >
      {/* Badge */}
      <div className="flex items-start justify-between mb-4">
        <span
          className={`${p.badgeColor} text-white font-mono text-xs px-2.5 py-1 rounded-full`}
        >
          {p.badge}
        </span>
        <a
          href={p.links.github}
          className="text-slate-600 hover:text-violet-400 transition-colors"
          aria-label="GitHub"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>
      </div>

      <h3 className={`font-display font-bold text-white mb-1 ${large ? "text-xl" : "text-lg"}`}>
        {p.title}
      </h3>
      <p className="font-mono text-xs text-violet-400 mb-3">{p.subtitle}</p>
      <p className="text-slate-400 text-sm leading-relaxed mb-5">{p.description}</p>

      {/* Metrics */}
      {p.metrics && (
        <div className="flex gap-4 mb-5">
          {p.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <div className="font-display text-lg font-bold text-violet-300">{m.value}</div>
              <div className="font-mono text-xs text-slate-600">{m.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span
            key={t}
            className="skill-pill font-mono text-xs px-2.5 py-1 bg-[#0d1230] border border-slate-700 text-slate-400 rounded-md"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Hover glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
