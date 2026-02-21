import FadeIn from "../components/FadeIn";
import portfolioData from "../data/portfolioData";

function About() {
  return (
    <section
      id="about"
      style={{
        padding: "100px clamp(24px, 5vw, 80px)",
        background: "#fcfcfa",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}
      >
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
            01 — About
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "#1a1814",
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            A developer who
            <br />
            <em>loves the craft.</em>
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1rem",
              color: "#5a5550",
              lineHeight: 1.8,
            }}
          >
            {portfolioData.about}
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div
            style={{
              background: "#f3f0ea",
              borderRadius: "4px",
              padding: "40px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "32px",
            }}
          >
            {[
              ["5+", "Years Experience"],
              ["30+", "Projects Shipped"],
              ["12+", "Happy Clients"],
              ["∞", "Curiosity"],
            ].map(([num, label]) => (
              <div key={label}>
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    color: "#1a1814",
                    lineHeight: 1,
                  }}
                >
                  {num}
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.8rem",
                    color: "#888",
                    marginTop: "6px",
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default About;
