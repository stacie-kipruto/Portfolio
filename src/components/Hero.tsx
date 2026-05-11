import { PERSONAL, SOCIAL_LINKS } from "@/lib/data";

const STATS = [
  { value: "3+",  label: "Years experience" },
  { value: "4+",  label: "Industries"       },
  { value: "10+", label: "Projects"         },
  { value: "AU",  label: "Based in"         },
];

const statCard: React.CSSProperties = {
  background:   "var(--bg-card)",
  border:       "0.5px solid var(--border)",
  borderRadius: "var(--radius-md)",
  padding:      "1.25rem",
  display:      "flex",
  flexDirection: "column",
};

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      style={{ minHeight: "100svh", display: "flex", alignItems: "center", paddingTop: 68, position: "relative", overflow: "hidden" }}
    >
      {/* Decorative radial glow */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", top: "-10%", right: "-5%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(155,69,114,0.12) 0%, transparent 65%)", pointerEvents: "none" }}
      />
      {/* Decorative corner bracket */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", top: 88, left: "2rem", width: 24, height: 24, borderTop: "1px solid var(--border-hi)", borderLeft: "1px solid var(--border-hi)" }}
      />

      <div className="section-inner" style={{ width: "100%", padding: "4rem 2rem" }}>
        {/* hero-grid columns set via CSS media query */}
        <div className="hero-grid" style={{ display: "grid", gap: "3rem", alignItems: "center" }}>

          {/* Left column: copy */}
          <div>
            <div className="eyebrow animate-fade-up delay-1" style={{ marginBottom: "1.5rem" }}>
              {PERSONAL.title}
            </div>

            <h1
              className="animate-fade-up delay-2"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3.2rem,8vw,6.5rem)", fontWeight: 700, lineHeight: 1.0, marginBottom: "1.5rem" }}
            >
              Stacey<br />
              <span style={{ color: "var(--berry)", fontStyle: "italic" }}>Kipruto.</span>
            </h1>

            <p
              className="animate-fade-up delay-3"
              style={{ fontSize: "1.05rem", color: "var(--fg-muted)", lineHeight: 1.75, maxWidth: 480, marginBottom: "2.5rem" }}
            >
              {PERSONAL.tagline}
            </p>

            <div className="animate-fade-up delay-4" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3rem" }}>
              <a
                href="#projects"
                style={{ background: "var(--berry)", color: "var(--fg)", fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "var(--radius-sm)", textDecoration: "none", border: "1px solid var(--berry)" }}
              >
                View my work
              </a>
              <a
                href="#contact"
                style={{ background: "transparent", color: "var(--fg-muted)", fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", padding: "14px 28px", borderRadius: "var(--radius-sm)", textDecoration: "none", border: "0.5px solid var(--border-hi)" }}
              >
                Get in touch
              </a>
            </div>

            <div className="animate-fade-up delay-5" style={{ display: "flex", gap: "1.75rem" }}>
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  aria-label={link.ariaLabel}
                  className="hero-social"
                  target={link.url.startsWith("http") ? "_blank" : undefined}
                  rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--fg-faint)", textDecoration: "none" }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right column: stat cards */}
          <div
            className="animate-fade-up delay-5 hero-stats"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}
          >
            {STATS.map(({ value, label }) => (
              <div key={label} style={statCard}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", fontWeight: 700, color: "var(--berry-light)", lineHeight: 1, display: "block", marginBottom: 6 }}>
                  {value}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--fg-faint)" }}>
                  {label}
                </span>
              </div>
            ))}

            {/* Availability indicator — spans both columns */}
            <div style={{ ...statCard, gridColumn: "1 / -1", flexDirection: "row", alignItems: "center", gap: 12 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--berry)", flexShrink: 0, animation: "pulse-dot 2s ease-in-out infinite" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--berry-light)" }}>
                Available for opportunities
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
