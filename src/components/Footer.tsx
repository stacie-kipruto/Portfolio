import { PERSONAL, SOCIAL_LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer style={{ borderTop: "0.5px solid var(--border)", padding: "2rem 0" }}>
      <div
        className="section-inner"
        style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between", alignItems: "center" }}
      >
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-faint)" }}>
          © {new Date().getFullYear()} {PERSONAL.name} — Built with Next.js &amp; love
        </p>

        <div style={{ display: "flex", gap: "1.5rem" }}>
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.url}
              aria-label={link.ariaLabel}
              className="footer-link"
              target={link.url.startsWith("http") ? "_blank" : undefined}
              rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-faint)", textDecoration: "none" }}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
