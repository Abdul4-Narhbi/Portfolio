import FadeIn from "../components/FadeIn";
import portfolioData from "../data/portfolioData";

function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "100px clamp(24px, 5vw, 80px)",
        background: "#f7f4ee",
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
            02 — Skills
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
            What I work with.
          </h2>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "40px",
          }}
        >
          {portfolioData.skills.map((group, i) => (
            <FadeIn key={group.category} delay={i * 0.1}>
              <p
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.75rem",
                  color: "#aaa",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: "20px",
                }}
              >
                {group.category}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="skill-chip"
                    style={{
                      display: "inline-block",
                      padding: "8px 16px",
                      background: "#fcfcfa",
                      border: "1.5px solid #ddd9d0",
                      borderRadius: "3px",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.85rem",
                      color: "#3a3530",
                      cursor: "default",
                      transition: "all 0.2s",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
