import FadeIn from "../components/FadeIn";
import portfolioData from "../data/portfolioData";

function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "100px clamp(24px, 5vw, 80px)",
        background: "#fcfcfa",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <FadeIn>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.75rem",
              color: "#aaa",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            03 — Projects
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "#1a1814",
              lineHeight: 1.1,
              marginBottom: "56px",
            }}
          >
            Things I've built.
          </h2>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
            gap: "24px",
          }}
        >
          {portfolioData.projects.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.08}>
              <div
                className="project-card"
                style={{
                  background: p.color,
                  borderRadius: "4px",
                  padding: "36px",
                  transition: "all 0.3s ease",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "16px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      color: "#1a1814",
                    }}
                  >
                    {p.title}
                  </h3>
                  <span style={{ fontSize: "1.1rem", color: p.accent }}>↗</span>
                </div>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.92rem",
                    color: "#5a5550",
                    lineHeight: 1.7,
                    marginBottom: "24px",
                  }}
                >
                  {p.description}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.72rem",
                        color: p.accent,
                        background: `${p.accent}18`,
                        padding: "4px 10px",
                        borderRadius: "2px",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
