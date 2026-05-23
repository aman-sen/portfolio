import { GitFork, Link2, Mail, Heart } from "lucide-react";
import { personal } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div>
            <span className="font-syne font-bold text-lg">
              <span className="text-accent">A</span>
              <span className="text-primary">man</span>
              <span className="text-muted">.dev</span>
            </span>
            <p className="font-mono text-xs text-muted mt-1">
              Building systems that connect people.
            </p>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { Icon: GitFork, href: personal.github, label: "GitHub" },
              { Icon: Link2, href: personal.linkedin, label: "LinkedIn" },
              { Icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/[0.08] text-muted hover:text-accent hover:border-accent/25 transition-all duration-200"
                aria-label={label}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-mono text-xs text-muted flex items-center gap-1.5">
            © {year} Aman Sen · Built with{" "}
            <Heart size={10} className="text-accent fill-accent" /> in React
          </p>
        </div>
      </div>
    </footer>
  );
}
