import { Users, Megaphone, GraduationCap, BookOpen } from "lucide-react";
import { experience } from "../data/portfolio";
import { useInView } from "../hooks";

const ICON_MAP = { Users, Megaphone, GraduationCap, BookOpen };

const TYPE_COLORS = {
  Leadership: "#00d46a",
  Ambassador: "#6366f1",
  Education: "#f59e0b",
};

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section id="experience" className="py-28 relative">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="section-label mb-3">04 — Experience</div>
        <h2 className="font-syne font-bold text-4xl md:text-5xl text-primary mb-16 max-w-lg leading-tight">
          Where I've{" "}
          <span className="text-accent">shown up.</span>
        </h2>

        <div
          ref={ref}
          className={`relative transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-accent/10 to-transparent" />

          <div className="space-y-10">
            {experience.map((item, i) => {
              const Icon = ICON_MAP[item.icon] || BookOpen;
              const color = TYPE_COLORS[item.type] || "#00d46a";

              return (
                <div
                  key={item.id}
                  className="relative pl-16 md:pl-20"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-3 md:left-5 top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center bg-[#0a0a0a]"
                    style={{ borderColor: color }}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: color }}
                    />
                  </div>

                  {/* Card */}
                  <div className="bg-surface border border-white/[0.06] rounded-xl p-6 card-hover">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div className="flex items-start gap-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: `${color}14` }}
                        >
                          <Icon size={15} style={{ color }} />
                        </div>
                        <div>
                          <h3 className="font-syne font-semibold text-primary">
                            {item.role}
                          </h3>
                          <p className="font-dm text-sm text-muted">
                            {item.org}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className="font-mono text-xs px-2.5 py-1 rounded-full border"
                          style={{
                            color,
                            borderColor: `${color}30`,
                            background: `${color}08`,
                          }}
                        >
                          {item.type}
                        </span>
                        <span className="font-mono text-xs text-muted whitespace-nowrap">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2 ml-11">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="font-dm text-sm text-muted flex items-start gap-2"
                        >
                          <span style={{ color }} className="mt-1 shrink-0 text-xs">
                            →
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
