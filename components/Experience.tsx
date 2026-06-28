import { SectionLabel } from "./About";

const experience = [
  {
    role: "Full Stack Development Intern",
    company: "Zidio Development",
    type: "Remote Internship",
    period: "May 2025 – June 2025",
    description:
      "Joined a product team to build and launch core features for a production Excel analytics platform. Owned the data ingestion pipeline, responsive dashboard UI, and authentication flow end-to-end.",
    bullets: [
      "Reduced server-side data processing latency by 40% through async batching and query optimization in Node.js + Express",
      "Built a file upload module supporting multi-format Excel parsing with client-side validation and error recovery",
      "Implemented JWT-based authentication with role-scoped access, protecting 8 API endpoints",
      "Delivered responsive dashboard components in React with real-time chart updates using Chart.js",
      "Collaborated in a 4-person agile team; contributed 15+ PRs across 2 sprint cycles using Git flow",
    ],
    tech: ["MERN Stack", "REST APIs", "JWT Auth", "Git", "Agile"],
  },
];

const education = [
  {
    degree: "Bachelor of Engineering — Computer Science & Engineering",
    institution: "Agni College of Technology",
    period: "Sept 2024 – May 2028",
    detail: "CGPA: 9.32 / 10",
    courses: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Management Systems",
      "Object-Oriented Programming",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionLabel label="Experience" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-4 mb-14">
          Where I&apos;ve worked
        </h2>

        {/* Work experience */}
        <div className="space-y-8 mb-20">
          {experience.map((e) => (
            <div
              key={e.company}
              className="relative bg-[#080c1f] border border-slate-800 hover:border-violet-800/50 rounded-xl p-7 transition-colors duration-300"
            >
              {/* Top bar */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{e.role}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-violet-400 font-medium text-sm">{e.company}</span>
                    <span className="text-slate-600 text-xs">·</span>
                    <span className="text-slate-500 text-xs font-mono">{e.type}</span>
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-500 bg-[#0d1230] px-3 py-1.5 rounded-full border border-slate-800 whitespace-nowrap">
                  {e.period}
                </span>
              </div>

              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{e.description}</p>

              {/* Bullets */}
              <ul className="space-y-2.5 mb-5">
                {e.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-300">
                    <span className="text-violet-500 mt-0.5 shrink-0">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {e.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-2.5 py-1 bg-violet-900/20 border border-violet-800/30 text-violet-300 rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <SectionLabel label="Education" />
        <div className="mt-8 space-y-6">
          {education.map((e) => (
            <div
              key={e.institution}
              className="bg-[#080c1f] border border-slate-800 rounded-xl p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{e.degree}</h3>
                  <p className="text-violet-400 font-medium text-sm mt-1">{e.institution}</p>
                  <p className="text-emerald-400 font-mono text-sm mt-1">{e.detail}</p>
                </div>
                <span className="font-mono text-xs text-slate-500 bg-[#0d1230] px-3 py-1.5 rounded-full border border-slate-800 whitespace-nowrap">
                  {e.period}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {e.courses.map((c) => (
                  <span
                    key={c}
                    className="font-mono text-xs px-2.5 py-1 bg-[#0d1230] border border-slate-700 text-slate-400 rounded-md"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
