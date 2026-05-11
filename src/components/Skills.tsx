import { SKILLS } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills and technologies" style={{ padding: "7rem 0", position: "relative" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: "2rem", right: "2rem", height: "0.5px", background: "var(--border)" }} />

      <div className="section-inner">
        <div style={{ marginBottom: "3.5rem" }}>
          <div className="eyebrow" style={{ marginBottom: "0.75rem" }}>Stack</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 600 }}>
            Skills &amp; technologies
          </h2>
        </div>

        {/* skills-grid columns set via CSS media query */}
        <div className="skills-grid" style={{ display: "grid", gap: "1rem" }}>
          {SKILLS.map(({ category, items }) => (
            <div
              key={category}
              style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: "var(--radius-md)", padding: "1.5rem", position: "relative", overflow: "hidden" }}
            >
              {/* Decorative oversized first letter */}
              <span
                aria-hidden="true"
                style={{ position: "absolute", top: "-0.5rem", right: "0.5rem", fontFamily: "var(--font-display)", fontSize: "4.5rem", fontWeight: 700, color: "rgba(155,69,114,0.05)", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}
              >
                {category[0]}
              </span>

              <h3 style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--berry-light)", marginBottom: "1rem", position: "relative", zIndex: 1 }}>
                {category}
              </h3>

              <ul style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", listStyle: "none", margin: 0, padding: 0, position: "relative", zIndex: 1 }} role="list">
                {items.map((item) => (
                  <li
                    key={item}
                    style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 300, padding: "5px 12px", borderRadius: "var(--radius-sm)", background: "rgba(255,255,255,0.03)", border: "0.5px solid var(--border)", color: "var(--fg-muted)" }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
