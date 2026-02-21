import portfolioData from "../data/portfolioData";

function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "80px clamp(24px, 5vw, 80px) 60px",
        background: "linear-gradient(160deg, #fcfcfa 0%, #f3f0ea 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative shapes */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "8%",
          width: "320px",
          height: "320px",
          borderRadius: "50%",
          background: "radial-gradient(circle, #e8f0f4 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "5%",
          width: "180px",
          height: "180px",
          border: "1.5px solid #ddd9d0",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "760px" }}>
        <div style={{ opacity: 1, animation: "fadeUp 0.8s ease forwards" }}>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.8rem",
              color: "#888",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Available for work ✦
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#1a1814",
              letterSpacing: "-0.02em",
              marginBottom: "12px",
            }}
          >
            {portfolioData.name}
          </h1>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "#6b6560",
              marginBottom: "28px",
            }}
          >
            {portfolioData.title}
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem",
              color: "#5a5550",
              lineHeight: 1.75,
              maxWidth: "560px",
              marginBottom: "48px",
            }}
          >
            {portfolioData.tagline}
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a
              href="#projects"
              className="cta-btn"
              style={{
                display: "inline-block",
                padding: "14px 32px",
                background: "#1a1814",
                color: "#fcfcfa",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem",
                fontWeight: 500,
                textDecoration: "none",
                borderRadius: "3px",
                transition: "background 0.2s",
                letterSpacing: "0.02em",
              }}
            >
              View My Work
            </a>
            <a
              href="#contact"
              style={{
                display: "inline-block",
                padding: "14px 32px",
                border: "1.5px solid #c8c3bb",
                color: "#1a1814",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem",
                fontWeight: 500,
                textDecoration: "none",
                borderRadius: "3px",
                transition: "all 0.2s",
                letterSpacing: "0.02em",
              }}
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          animation: "bounce 2s infinite",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.7rem",
            color: "#aaa",
            letterSpacing: "0.1em",
          }}
        >
          SCROLL
        </span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, #aaa, transparent)",
          }}
        />
      </div>
    </section>
  );
}

export default Hero;
