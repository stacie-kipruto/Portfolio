import { PERSONAL } from "@/lib/data";

const HIGHLIGHTS = [
  { label: "Current study", value: "Master's — Big Data & Analytics, ICMS Sydney" },
  { label: "Location",      value: PERSONAL.location },
  { label: "Experience",    value: "3+ years — Banking, Agri, Telecom" },
  { label: "Status",        value: "Open to opportunities" },
];

const PARAGRAPHS = [
  "I'm a Data Analyst and BI Specialist with a track record of turning complex datasets into clear, actionable insights. I've worked across banking, agriculture, and telecom — building dashboards, running sentiment analyses, and supporting cross-functional teams to make better data-driven decisions.",
  "I'm currently completing a Master's in Big Data and Analytics at ICMS Sydney, deepening my expertise in large-scale data engineering, advanced analytics, and machine learning pipelines.",
  "Outside of work I volunteer as an employment mentor through SSI Sydney, helping refugees and migrants navigate the Australian job market — because access to opportunity matters.",
];

export default function About() {
  return (
    <section id="about" aria-label="About me" style={{ padding: "7rem 0", position: "relative" }}>
      {/* Top divider */}
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: "2rem", right: "2rem", height: "0.5px", background: "var(--border)" }} />

      <div className="section-inner">
        {/* Section heading with decorative oversized letter */}
        <div style={{ marginBottom: "4rem", position: "relative" }}>
          <span
            aria-hidden="true"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(5rem,14vw,10rem)", fontWeight: 700, color: "rgba(155,69,114,0.06)", position: "absolute", top: "-1.5rem", left: "-0.5rem", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}
          >
            A
          </span>
          <div className="eyebrow" style={{ marginBottom: "0.75rem" }}>About me</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 600 }}>
            A bit about me
          </h2>
        </div>

        {/* about-grid columns set via CSS media query */}
        <div className="about-grid" style={{ display: "grid", gap: "4rem", alignItems: "start" }}>

          {/* Left: bio */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {PARAGRAPHS.map((text, i) => (
              <p key={i} style={{ fontSize: "1rem", color: "var(--fg-muted)", lineHeight: 1.8 }}>{text}</p>
            ))}
            <blockquote style={{ borderLeft: "2px solid var(--berry)", paddingLeft: "1.25rem", marginTop: "0.5rem" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontStyle: "italic", color: "var(--berry-light)", lineHeight: 1.5 }}>
                &ldquo;Data tells a story — my job is to make sure it&apos;s heard.&rdquo;
              </p>
            </blockquote>
          </div>

          {/* Right: highlight cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {HIGHLIGHTS.map(({ label, value }) => (
              <div
                key={label}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 1.25rem", background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: "var(--radius-md)" }}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-faint)" }}>{label}</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 400, color: "var(--fg)", textAlign: "right", maxWidth: "60%" }}>{value}</span>
              </div>
            ))}

            <div style={{ marginTop: "0.5rem", padding: "1.25rem", background: "rgba(155,69,114,0.08)", border: "0.5px solid rgba(155,69,114,0.25)", borderRadius: "var(--radius-md)" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--berry-light)", marginBottom: "0.5rem" }}>
                Currently exploring
              </p>
              <p style={{ fontSize: "0.9rem", color: "var(--fg-muted)", lineHeight: 1.6 }}>
                ML pipelines, big data engineering, and AI-powered analytics at scale.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
