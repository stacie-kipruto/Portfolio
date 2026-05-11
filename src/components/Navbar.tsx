"use client";

import { useState, useEffect } from "react";
import { NAV_ITEMS, PERSONAL } from "@/lib/data";

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerStyle: React.CSSProperties = {
    position:     "fixed",
    top:          0,
    left:         0,
    right:        0,
    zIndex:       50,
    transition:   "all 0.3s ease",
    background:   scrolled ? "rgba(26,16,32,0.9)"              : "transparent",
    backdropFilter: scrolled ? "blur(14px)"                    : "none",
    borderBottom: scrolled ? "0.5px solid rgba(180,100,145,0.18)" : "0.5px solid transparent",
  };

  // Bar transform is state-dependent, so it stays inline
  const barStyle = (i: number): React.CSSProperties => ({
    display:    "block",
    width:      22,
    height:     1.5,
    background: "var(--fg-muted)",
    borderRadius: 2,
    transition: "all 0.25s",
    transform:
      menuOpen && i === 0 ? "translateY(6.5px) rotate(45deg)"  :
      menuOpen && i === 2 ? "translateY(-6.5px) rotate(-45deg)" : "none",
    opacity: menuOpen && i === 1 ? 0 : 1,
  });

  return (
    <header style={headerStyle}>
      <nav
        className="section-inner"
        style={{ height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}
        aria-label="Main navigation"
      >
        <a
          href="#"
          aria-label="Back to top"
          style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 600, color: "var(--fg)", textDecoration: "none", letterSpacing: "0.04em" }}
        >
          {PERSONAL.initials}<span style={{ color: "var(--berry)" }}>.</span>
        </a>

        {/* Desktop links — visibility controlled by CSS (.nav-desktop) */}
        <ul className="nav-desktop" role="list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="nav-link"
                style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--fg-muted)", textDecoration: "none" }}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="nav-hire"
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--berry-light)", border: "0.5px solid var(--berry)", padding: "8px 20px", borderRadius: "var(--radius-sm)", textDecoration: "none" }}
            >
              Hire me
            </a>
          </li>
        </ul>

        {/* Mobile hamburger — visibility controlled by CSS (.nav-hamburger) */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen((p) => !p)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {[0, 1, 2].map((i) => <span key={i} style={barStyle(i)} />)}
        </button>
      </nav>

      {menuOpen && (
        <div style={{ borderTop: "0.5px solid var(--border)", background: "rgba(26,16,32,0.96)", padding: "1.5rem 2rem" }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--fg-muted)", textDecoration: "none" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--berry-light)", textDecoration: "none" }}
              >
                Hire me →
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
