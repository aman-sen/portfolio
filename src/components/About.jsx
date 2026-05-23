import { useInView } from "../hooks";
import { personal, coursework } from "../data/portfolio";
import { MapPin, GraduationCap, Target, Cpu } from "lucide-react";

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Label */}
        <div className="section-label mb-3">01 — About</div>
        <h2 className="font-syne font-bold text-4xl md:text-5xl text-primary mb-16 max-w-lg leading-tight">
          The person behind{" "}
          <span className="text-accent">the code.</span>
        </h2>

        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-12 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Story */}
          <div className="space-y-6">
            <p className="font-dm text-[17px] text-muted leading-relaxed">
              I'm a Computer Science student at{" "}
              <span className="text-primary font-medium">IIIT Manipur</span>{" "}
              with a deep interest in building systems that handle real-world
              complexity — not just CRUD apps, but real-time communication
              platforms, scalable APIs, and seamless user experiences.
            </p>
            <p className="font-dm text-[17px] text-muted leading-relaxed">
              My journey started with C/C++ fundamentals, but I quickly moved
              toward full-stack web development — drawn to how technology can
              connect people. My{" "}
              <span className="text-primary font-medium">
                WebRTC Video Conference App
              </span>{" "}
              became a turning point: architecting a production-level system
              from peer negotiation to multi-user session management taught me
              how real infrastructure works under pressure.
            </p>
            <p className="font-dm text-[17px] text-muted leading-relaxed">
              Beyond code, I was elected{" "}
              <span className="text-primary font-medium">
                General Secretary of Hostel Affairs
              </span>
              , representing 500+ students — because great software is built by
              people who can communicate, lead, and understand real user needs.
            </p>

            {/* Quick info */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <InfoCard
                Icon={MapPin}
                label="Based in"
                value="Bhagalpur, Bihar"
              />
              <InfoCard
                Icon={GraduationCap}
                label="University"
                value="IIIT Manipur"
              />
              <InfoCard Icon={Target} label="Focus" value="Full-Stack & Systems" />
              <InfoCard Icon={Cpu} label="Currently" value="B.Tech CSE '27" />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Coursework */}
            <div className="bg-surface border border-white/[0.06] rounded-xl p-6">
              <p className="font-mono text-xs text-accent mb-4">
                $ cat coursework.txt
              </p>
              <div className="flex flex-wrap gap-2">
                {coursework.map((c) => (
                  <span
                    key={c}
                    className="font-mono text-xs bg-white/[0.04] border border-white/[0.08] text-muted px-3 py-1.5 rounded-md"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Club memberships */}
            <div className="bg-surface border border-white/[0.06] rounded-xl p-6">
              <p className="font-mono text-xs text-accent mb-4">
                $ whoami --clubs
              </p>
              <ul className="space-y-3">
                <ClubItem name="Coding Club" desc="IIIT Manipur" />
                <ClubItem
                  name="Google Developer Groups (GDG)"
                  desc="IIIT Manipur Chapter"
                />
              </ul>
            </div>

            {/* CTA card */}
            <div className="bg-gradient-to-br from-accent/8 to-indigo/8 border border-accent/15 rounded-xl p-6">
              <p className="font-syne font-semibold text-primary mb-2">
                Currently seeking
              </p>
              <p className="font-dm text-muted text-sm leading-relaxed mb-4">
                Full-stack internship roles where I can contribute to real
                products, learn from experienced engineers, and grow fast.
              </p>
              <a
                href="mailto:asen15334@gmail.com"
                className="btn-primary text-sm py-2.5 px-5 inline-flex"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 bg-surface/50 border border-white/[0.06] rounded-lg p-3">
      <Icon size={15} className="text-accent mt-0.5 shrink-0" />
      <div>
        <p className="font-mono text-xs text-muted">{label}</p>
        <p className="font-dm text-sm text-primary font-medium">{value}</p>
      </div>
    </div>
  );
}

function ClubItem({ name, desc }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-accent font-mono text-sm">→</span>
      <div>
        <p className="font-dm text-sm text-primary">{name}</p>
        <p className="font-mono text-xs text-muted">{desc}</p>
      </div>
    </div>
  );
}
