import { SectionLabel } from "./About";

const skillGroups = [
  {
    category: "Frontend",
    icon: "🖥",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "HTML5 / CSS3", level: 92 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "REST API Design", level: 80 },
      { name: "JWT / Auth", level: 78 },
    ],
  },
  {
    category: "Database & Infra",
    icon: "🗄",
    skills: [
      { name: "MongoDB", level: 82 },
      { name: "Git & GitHub", level: 90 },
      { name: "File Handling", level: 80 },
    ],
  },
  {
    category: "Languages & AI",
    icon: "🧠",
    skills: [
      { name: "Python", level: 78 },
      { name: "C++", level: 80 },
      { name: "Prompt Engineering", level: 85 },
      { name: "Generative AI Tools", level: 80 },
    ],
  },
];

const certifications = [
  { name: "Python (HackerRank)", issuer: "HackerRank", icon: "🐍" },
  { name: "C++ Fundamentals", issuer: "HackerRank", icon: "⚡" },
  { name: "DSA Certification", issuer: "HackerRank", icon: "🏗" },
  { name: "Generative AI Workshop", issuer: "GUVI", icon: "🤖" },
  { name: "AI Tools Workshop", issuer: "GUVI", icon: "🛠" },
  { name: "Google Cloud Essentials", issuer: "Google", icon: "☁️" },
];

const achievements = [
  { title: "2nd Runner-Up — aOS Global Buildathon 2025", detail: "International hackathon, competed across 200+ teams globally" },
  { title: "Idea Phase Winner — CyborgDB Hackathon", detail: "First-place finish in the innovation & ideation track" },
  { title: "₹1,500 Prize — HackStorm Hackathon", detail: "Recognized for rapid prototyping and technical execution" },
  { title: "900+ DSA Problems Solved", detail: "LeetCode · GeeksforGeeks · CodeChef · HackerRank · Codeforces" },
  { title: "100+ Bronze Medals — SkillRack", detail: "Consistent top performance in coding practice platform" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#060810]">
      <div className="max-w-6xl mx-auto">
        <SectionLabel label="Skills" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-4 mb-14">
          Technical toolkit
        </h2>

        {/* Skill bars */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="bg-[#080c1f] border border-slate-800 rounded-xl p-6"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-lg">{group.icon}</span>
                <h3 className="font-display font-bold text-white">{group.category}</h3>
              </div>
              <div className="space-y-4">
                {group.skills.map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-mono text-xs text-slate-300">{s.name}</span>
                      <span className="font-mono text-xs text-violet-400">{s.level}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500"
                        style={{ width: `${s.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Coding profiles */}
        <div className="mb-16">
          <h3 className="font-display font-bold text-white text-lg mb-6">Coding Profiles</h3>
          <div className="flex flex-wrap gap-3">
            {[
              { name: "LeetCode", color: "text-yellow-400 border-yellow-800/40" },
              { name: "GeeksforGeeks", color: "text-green-400 border-green-800/40" },
              { name: "HackerRank", color: "text-emerald-400 border-emerald-800/40" },
              { name: "CodeChef", color: "text-orange-400 border-orange-800/40" },
              { name: "Codeforces", color: "text-blue-400 border-blue-800/40" },
              { name: "HackerEarth", color: "text-purple-400 border-purple-800/40" },
              { name: "SkillRack", color: "text-cyan-400 border-cyan-800/40" },
            ].map((p) => (
              <span
                key={p.name}
                className={`skill-pill font-mono text-xs px-3 py-1.5 bg-[#0d1230] border rounded-lg ${p.color} cursor-default`}
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="font-display font-bold text-white text-lg mb-6">Certifications</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {certifications.map((c) => (
              <div
                key={c.name}
                className="bg-[#080c1f] border border-slate-800 rounded-lg p-4 flex items-center gap-3 hover:border-violet-800/50 transition-colors"
              >
                <span className="text-2xl">{c.icon}</span>
                <div>
                  <p className="text-sm font-medium text-slate-200">{c.name}</p>
                  <p className="font-mono text-xs text-slate-500">{c.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="font-display font-bold text-white text-lg mb-6">Achievements</h3>
          <div className="space-y-3">
            {achievements.map((a) => (
              <div
                key={a.title}
                className="flex gap-4 bg-[#080c1f] border border-slate-800 rounded-lg p-4 hover:border-violet-800/40 transition-colors"
              >
                <span className="text-violet-500 mt-0.5 shrink-0 font-bold">◆</span>
                <div>
                  <p className="text-sm font-semibold text-slate-200">{a.title}</p>
                  <p className="font-mono text-xs text-slate-500 mt-0.5">{a.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
