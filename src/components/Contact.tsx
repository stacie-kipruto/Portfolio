"use client";

// "use client" is needed here because this component uses React state (useState)
// to show a success message after the form is submitted.

import { useState, type SubmitEvent } from "react";
import { PERSONAL, SOCIAL_LINKS } from "@/lib/data";

type FormState = "idle" | "sent";

export default function Contact() {
  const [state, setState] = useState<FormState>("idle");

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data    = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio — ${data.get("subject") ?? "Hello"}`);
    const body    = encodeURIComponent(`Name: ${data.get("name")}\n\nMessage:\n${data.get("message")}`);
    // Opens the user's email client with the message pre-filled.
    // Swap this for a real API (e.g. Resend) when you're ready.
    window.location.href = `mailto:${PERSONAL.email}?subject=${subject}&body=${body}`;
    setState("sent");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <section id="contact" aria-label="Contact" style={{ padding: "7rem 0 5rem", background: "var(--bg-subtle)", position: "relative" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: "2rem", right: "2rem", height: "0.5px", background: "var(--border)" }} />

      <div className="section-inner">
        <div style={{ marginBottom: "3.5rem" }}>
          <div className="eyebrow" style={{ marginBottom: "0.75rem" }}>Contact</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 600, marginBottom: "0.75rem" }}>
            Let&apos;s work together
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--fg-muted)", maxWidth: 460, lineHeight: 1.7 }}>
            Open to full-time roles, freelance projects, and collaborations. I&apos;ll reply within 48 hours.
          </p>
        </div>

        {/* contact-grid columns set via CSS media query */}
        <div className="contact-grid" style={{ display: "grid", gap: "4rem", alignItems: "start" }}>

          {/* Contact details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {[
              { label: "Email",    value: PERSONAL.email,    href: `mailto:${PERSONAL.email}` },
              { label: "Phone",    value: PERSONAL.phone },
              { label: "Location", value: PERSONAL.location },
            ].map(({ label, value, href }) => (
              <div key={label}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--berry-light)", marginBottom: "0.35rem" }}>
                  {label}
                </p>
                {href
                  ? <a href={href} style={{ fontSize: "0.95rem", color: "var(--fg-muted)", textDecoration: "none" }}>{value}</a>
                  : <p style={{ fontSize: "0.95rem", color: "var(--fg-muted)" }}>{value}</p>
                }
              </div>
            ))}

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {SOCIAL_LINKS.filter((l) => !l.url.startsWith("mailto")).map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.ariaLabel}
                  className="contact-social"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--fg-faint)", textDecoration: "none" }}
                >
                  {link.name} →
                </a>
              ))}
            </div>
          </div>

          {/* Form / success state */}
          {state === "sent" ? (
            <div style={{ background: "rgba(155,69,114,0.08)", border: "0.5px solid rgba(155,69,114,0.25)", borderRadius: "var(--radius-md)", padding: "3rem", textAlign: "center" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--berry-light)", marginBottom: "0.5rem" }}>
                Message sent.
              </p>
              <p style={{ fontSize: "0.9rem", color: "var(--fg-muted)", marginBottom: "1.5rem" }}>
                Your email client should have opened. I&apos;ll be in touch soon.
              </p>
              <button
                onClick={() => setState("idle")}
                style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--berry-light)", background: "none", border: "none", cursor: "pointer" }}
              >
                Send another →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }} noValidate>
              {[
                { id: "name",    label: "Name",    type: "text", placeholder: "Your name"          },
                { id: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="field-label">
                    {f.label} <span style={{ color: "var(--berry)" }}>*</span>
                  </label>
                  <input
                    id={f.id}
                    name={f.id}
                    type={f.type}
                    placeholder={f.placeholder}
                    required
                    className="contact-input"
                  />
                </div>
              ))}

              <div>
                <label htmlFor="message" className="field-label">
                  Message <span style={{ color: "var(--berry)" }}>*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project or opportunity..."
                  className="contact-input"
                  style={{ resize: "none" }}
                />
              </div>

              <button type="submit" className="contact-submit">
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
