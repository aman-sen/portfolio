import { Code2, Layout, Server, Database, Terminal } from "lucide-react";
import { skills } from "../data/portfolio";
import { useInView } from "../hooks";

const ICON_MAP = { Code2, Layout, Server, Database, Terminal };

const TECH_LOGOS = {
  C: "🔵",
  "C++": "🔷",
  Python: "🐍",
  JavaScript: "⚡",
  React: "⚛️",
  HTML5: "🟧",
  CSS3: "🔵",
  "Responsive Design": "📱",
  "Node.js": "🟢",
  "Express.js": "⬛",
  "RESTful APIs": "🔗",
  WebRTC: "📡",
  "Socket.io": "🔌",
  MongoDB: "🍃",
  MySQL: "🐬",
  Git: "🔶",
  GitHub: "⬛",
  Linux: "🐧",
  macOS: "🍎",
  "Agile Development": "🔄",
};

export default function Skills() {
  const [ref, inView] = useInView();

  return (
    <section id="skills" className="py-28 relative">
      {/* Subtle grid accent */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="section-label mb-3">02 — Skills</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-primary max-w-md leading-tight">
            What I work{" "}
            <span className="text-accent">with.</span>
          </h2>
          <p className="font-dm text-muted text-sm max-w-xs text-right hidden md:block">
            My current tech stack — built for real-world, production-grade
            applications.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {skills.map((group, i) => {
            const Icon = ICON_MAP[group.icon] || Code2;
            return (
              <div
                key={group.category}
                className="bg-surface border border-white/[0.06] rounded-xl p-6 card-hover"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon size={15} className="text-accent" />
                  </div>
                  <p className="font-syne font-semibold text-primary text-sm">
                    {group.category}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 font-dm text-xs text-muted bg-white/[0.04] border border-white/[0.07] rounded-md px-3 py-1.5 hover:border-accent/25 hover:text-primary transition-all duration-200 cursor-default"
                    >
                      <span className="text-base leading-none">
                        {TECH_LOGOS[item] || "•"}
                      </span>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Summary card spanning full width on lg */}
          <div className="md:col-span-2 lg:col-span-3 bg-gradient-to-r from-accent/5 via-transparent to-indigo/5 border border-white/[0.06] rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="font-mono text-5xl opacity-30">{"</>"}</div>
            <div>
              <p className="font-syne font-semibold text-primary mb-1">
                Currently exploring
              </p>
              <p className="font-dm text-muted text-sm leading-relaxed">
                TypeScript, Next.js, Redis, Docker — and deepening expertise in
                system design, distributed systems, and cloud deployment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
