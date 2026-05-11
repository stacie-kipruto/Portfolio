import type { Project } from "@/types";
import { PROJECTS } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" aria-label="Selected projects" style={{ padding: "7rem 0", background: "var(--bg-subtle)", position: "relative" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: "2rem", right: "2rem", height: "0.5px", background: "var(--border)" }} />

      <div className="section-inner">
        <div style={{ marginBottom: "3.5rem" }}>
          <div className="eyebrow" style={{ marginBottom: "0.75rem" }}>Work</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 600 }}>
            Selected projects
          </h2>
        </div>

        {/* projects-grid columns set via CSS media query */}
        <div className="projects-grid" style={{ display: "grid", gap: "1.25rem" }}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700, color: "rgba(155,69,114,0.2)", lineHeight: 1 }}>
          {String(index).padStart(2, "0")}
        </span>
        <div style={{ display: "flex", gap: "1rem" }}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="proj-link" aria-label={`${project.title} on GitHub`}>
              GitHub ↗
            </a>
          )}
          {project.live && project.live !== "/" && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="proj-link" aria-label={`${project.title} live demo`}>
              Live ↗
            </a>
          )}
        </div>
      </div>

      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 600, color: "var(--fg)", marginBottom: "0.75rem", lineHeight: 1.2 }}>
        {project.title}
      </h3>

      <p style={{ fontSize: "0.88rem", color: "var(--fg-muted)", lineHeight: 1.75, flex: 1, marginBottom: "1.5rem" }}>
        {project.description}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {project.tech.map((tag) => (
          <span
            key={tag}
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 2, background: "var(--berry-dim)", color: "var(--berry-light)", border: "0.5px solid rgba(155,69,114,0.3)" }}
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
