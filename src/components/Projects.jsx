import { useState } from "react";
import { GitFork, ExternalLink, ChevronDown, ChevronUp, Zap, CheckCircle2 } from "lucide-react";
import { projects } from "../data/portfolio";
import { useInView } from "../hooks";

export default function Projects() {
  const [ref, inView] = useInView();

  return (
    <section id="projects" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-label mb-3">03 — Projects</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-primary max-w-lg leading-tight">
            Things I've{" "}
            <span className="text-accent">built.</span>
          </h2>
          <a
            href="https://github.com/aman-sen"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm py-2.5 px-5 self-start md:self-auto"
          >
            <GitFork size={15} />
            All on GitHub
          </a>
        </div>

        <div
          ref={ref}
          className={`space-y-8 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`relative bg-surface border border-white/[0.06] rounded-2xl overflow-hidden card-hover transition-all duration-500 ${
        project.featured ? "lg:grid lg:grid-cols-5" : ""
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Accent stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, ${project.color}40, transparent)`,
        }}
      />

      {/* Main content */}
      <div className={`p-7 ${project.featured ? "lg:col-span-3" : ""}`}>
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            {project.featured && (
              <span className="inline-flex items-center gap-1 font-mono text-xs text-accent bg-accent/8 border border-accent/20 rounded-full px-3 py-1 mb-3">
                <Zap size={10} />
                Featured Project
              </span>
            )}
            <h3 className="font-syne font-bold text-xl text-primary mb-1">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-muted">{project.period}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08] text-muted hover:text-accent hover:border-accent/30 transition-all duration-200"
              aria-label="GitHub"
            >
              <GitFork size={14} />
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08] text-muted hover:text-accent hover:border-accent/30 transition-all duration-200"
                aria-label="Live Demo"
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Tagline */}
        <p className="font-syne font-medium text-sm mb-3" style={{ color: project.color }}>
          {project.tagline}
        </p>

        {/* Description */}
        <p className="font-dm text-[15px] text-muted leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 font-mono text-xs text-muted hover:text-accent transition-colors"
        >
          {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          {expanded ? "Less details" : "More details"}
        </button>

        {/* Expanded content */}
        {expanded && (
          <div className="mt-5 space-y-4 border-t border-white/[0.06] pt-5">
            <div>
              <p className="font-mono text-xs text-accent mb-3">
                Key Highlights
              </p>
              <ul className="space-y-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={14}
                      className="text-accent mt-0.5 shrink-0"
                    />
                    <span className="font-dm text-sm text-muted">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs text-accent mb-2">
                Core Challenge
              </p>
              <p className="font-dm text-sm text-muted leading-relaxed">
                {project.challenges}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Featured: visual panel */}
      {project.featured && (
        <div className="hidden lg:flex lg:col-span-2 items-center justify-center p-8 border-l border-white/[0.06] bg-surface2">
          <div className="text-center">
            {/* Mock terminal */}
            <div className="bg-[#0a0a0a] rounded-lg p-4 font-mono text-xs text-left border border-white/[0.08] w-full">
              <div className="flex gap-1.5 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="space-y-1 text-[11px]">
                <div className="text-muted">
                  <span className="text-accent">✓</span> WebRTC connected
                </div>
                <div className="text-muted">
                  <span className="text-accent">✓</span> ICE negotiation done
                </div>
                <div className="text-muted">
                  <span className="text-accent">✓</span> Room: abc-xyz-123
                </div>
                <div className="text-muted">
                  <span className="text-accent">✓</span> Peers: 3 connected
                </div>
                <div className="text-muted opacity-60">
                  <span className="text-accent animate-pulse">▶</span>{" "}
                  Streaming...
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center gap-1.5">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="font-mono text-xs text-accent/70">
                95% connection success rate
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
