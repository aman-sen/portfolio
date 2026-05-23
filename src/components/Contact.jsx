import { useState } from "react";
import { Mail, GitFork, Link2, Send, MapPin, CheckCircle } from "lucide-react";
import { personal } from "../data/portfolio";
import { useInView } from "../hooks";

export default function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = form;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Hi Aman,\n\nMy name is ${name} (${email}).\n\n${message}`
    );
    window.open(
      `mailto:${personal.email}?subject=${subject}&body=${body}`,
      "_blank"
    );
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-label mb-3">05 — Contact</div>
        <h2 className="font-syne font-bold text-4xl md:text-5xl text-primary mb-6 max-w-lg leading-tight">
          Let's build something{" "}
          <span className="text-accent">together.</span>
        </h2>
        <p className="font-dm text-muted text-[17px] mb-16 max-w-xl leading-relaxed">
          Whether you're looking for a determined intern, a collaborator on an
          exciting project, or just want to connect — my inbox is open.
        </p>

        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-10 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Form */}
          <div className="bg-surface border border-white/[0.06] rounded-2xl p-7">
            <p className="font-mono text-xs text-accent mb-5">
              $ send_message --to aman
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-mono text-xs text-muted block mb-1.5">
                  name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 font-dm text-sm text-primary placeholder-muted/50 focus:outline-none focus:border-accent/40 focus:bg-accent/[0.03] transition-all duration-200"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-muted block mb-1.5">
                  email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 font-dm text-sm text-primary placeholder-muted/50 focus:outline-none focus:border-accent/40 focus:bg-accent/[0.03] transition-all duration-200"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-muted block mb-1.5">
                  message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="What would you like to discuss?"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg px-4 py-3 font-dm text-sm text-primary placeholder-muted/50 focus:outline-none focus:border-accent/40 focus:bg-accent/[0.03] transition-all duration-200 resize-none"
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full justify-center"
              >
                {sent ? (
                  <>
                    <CheckCircle size={15} />
                    Opening mail client...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right: links & info */}
          <div className="space-y-6">
            <div className="bg-surface border border-white/[0.06] rounded-xl p-6">
              <p className="font-mono text-xs text-accent mb-4">
                Direct channels
              </p>
              <div className="space-y-4">
                <ContactLink
                  Icon={Mail}
                  label="Email"
                  value={personal.email}
                  href={`mailto:${personal.email}`}
                />
                <ContactLink
                  Icon={GitFork}
                  label="GitHub"
                  value="github.com/aman-sen"
                  href={personal.github}
                />
                <ContactLink
                  Icon={Link2}
                  label="LinkedIn"
                  value="linkedin.com/in/aman-sen143"
                  href={personal.linkedin}
                />
                <ContactLink
                  Icon={MapPin}
                  label="Location"
                  value="Bhagalpur, Bihar, IN"
                  href={null}
                />
              </div>
            </div>

            {/* Availability notice */}
            <div className="bg-gradient-to-br from-accent/8 to-transparent border border-accent/15 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2.5 h-2.5 bg-accent rounded-full animate-pulse" />
                <span className="font-mono text-xs text-accent">
                  Currently available
                </span>
              </div>
              <p className="font-syne font-semibold text-primary mb-2">
                Open to opportunities
              </p>
              <p className="font-dm text-sm text-muted leading-relaxed">
                Actively seeking summer internships and freelance projects. I
                respond within 24 hours.
              </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Response time", value: "< 24h" },
                { label: "Availability", value: "Flexible" },
                { label: "Location", value: "Remote OK" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="bg-surface border border-white/[0.06] rounded-lg p-3 text-center"
                >
                  <p className="font-syne font-bold text-sm text-primary mb-0.5">
                    {value}
                  </p>
                  <p className="font-mono text-xs text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ Icon, label, value, href }) {
  const content = (
    <div className="flex items-center gap-3 group">
      <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-muted group-hover:text-accent group-hover:border-accent/30 transition-all duration-200">
        <Icon size={14} />
      </div>
      <div>
        <p className="font-mono text-xs text-muted">{label}</p>
        <p className="font-dm text-sm text-primary group-hover:text-accent transition-colors duration-200">
          {value}
        </p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
}
