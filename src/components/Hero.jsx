import { GitFork, Link2, Mail, ArrowDown, ExternalLink } from "lucide-react";
import { useTypewriter } from "../hooks";
import { personal } from "../data/portfolio";

export default function Hero() {
  const typed = useTypewriter(personal.heroHeadlines);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center grid-bg overflow-hidden"
    >
      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,106,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Dot accent top right */}
      <div className="absolute top-24 right-16 w-48 h-48 opacity-20 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 200 200" fill="none">
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 6 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={16 + col * 32}
                cy={16 + row * 32}
                r={2}
                fill="#00d46a"
                opacity={0.5}
              />
            ))
          )}
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-16">
          {/* Left: Text */}
          <div className="flex-1 max-w-2xl">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 bg-accent/8 border border-accent/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="font-mono text-xs text-accent">
                Open to internship opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="font-syne font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-4">
              Hi, I'm{" "}
              <span className="text-gradient">Aman Sen.</span>
            </h1>

            {/* Typewriter */}
            <div className="h-10 mb-6">
              <p className="font-mono text-xl text-muted">
                <span className="text-primary">&gt; </span>
                {typed}
                <span className="animate-blink text-accent">_</span>
              </p>
            </div>

            {/* Bio */}
            <p className="font-dm text-[17px] text-muted leading-relaxed mb-10 max-w-xl">
              I build real-time systems and full-stack applications that solve
              meaningful problems. B.Tech CSE student at{" "}
              <span className="text-primary">IIIT Manipur</span> — turning
              complex technical challenges into clean, production-ready software.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-primary"
              >
                View My Work
                <ExternalLink size={15} />
              </button>
              <a href="mailto:asen15334@gmail.com" className="btn-outline">
                Get In Touch
                <Mail size={15} />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-muted font-mono text-xs">find me on</span>
              <div className="w-8 h-px bg-white/10" />
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors duration-200"
                aria-label="GitHub"
              >
                <GitFork size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Link2 size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="text-muted hover:text-accent transition-colors duration-200"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Right: Profile Card */}
          <div className="lg:flex-shrink-0 animate-float">
            <div className="relative">
              {/* Glow behind card */}
              <div className="absolute inset-0 bg-accent/10 rounded-2xl blur-3xl scale-110 pointer-events-none" />

              <div className="relative w-72 bg-surface border border-white/[0.08] rounded-2xl p-6 backdrop-blur-sm">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-accent/30 to-indigo/30 border border-accent/20 flex items-center justify-center mb-4 text-3xl font-syne font-bold text-accent">
                  AS
                </div>

                <p className="font-syne font-semibold text-primary text-lg mb-0.5">
                  Aman Sen
                </p>
                <p className="font-mono text-xs text-accent mb-3">
                  Full-Stack Developer
                </p>
                <p className="font-dm text-sm text-muted mb-4">
                  IIIT Manipur · CSE '27
                </p>

                <div className="border-t border-white/[0.06] pt-4 grid grid-cols-2 gap-3">
                  <Stat label="CPI" value="8.06" />
                  <Stat label="Projects" value="2+" />
                  <Stat label="Stack" value="MERN" />
                  <Stat label="Batch" value="2027" />
                </div>

                {/* Status */}
                <div className="mt-4 flex items-center gap-2 bg-accent/5 rounded-lg px-3 py-2">
                  <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                  <span className="font-mono text-xs text-accent/80">
                    Available for work
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted">
        <span className="font-mono text-xs">scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="font-mono text-xs text-muted">{label}</p>
      <p className="font-syne font-semibold text-primary text-sm">{value}</p>
    </div>
  );
}
